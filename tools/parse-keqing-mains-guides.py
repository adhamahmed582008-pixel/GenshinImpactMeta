#!/usr/bin/env python3
"""Parse KQM quick guides into structured build data.

Reads  /workspace/genshin-app-data/kqm/html/*.html
Writes /workspace/genshin-app-data/kqm-extracted.json
"""
import glob, json, os, re
from html.parser import HTMLParser

BLOCK = {"p", "li", "tr", "div", "h1", "h2", "h3", "h4", "h5", "br", "table", "ul", "ol"}
HEAD = {"h1": 1, "h2": 2, "h3": 3, "h4": 4, "h5": 5}


class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.out = []
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "nav", "footer", "svg"):
            self.skip += 1
        if tag in BLOCK:
            self.out.append("\n")
        if tag in HEAD:
            self.out.append("#" * HEAD[tag] + " ")
        if tag in ("strong", "b"):
            self.out.append("«")

    def handle_endtag(self, tag):
        if tag in ("script", "style", "nav", "footer", "svg") and self.skip:
            self.skip -= 1
        if tag in BLOCK:
            self.out.append("\n")
        if tag in ("strong", "b"):
            self.out.append("»")

    def handle_data(self, d):
        if not self.skip:
            self.out.append(d)


def to_text(html):
    p = Text()
    p.feed(html)
    txt = "".join(p.out)
    for a, b in (("\u2019", "'"), ("\u2018", "'"), ("\u201c", '"'), ("\u201d", '"'),
                 ("\u2014", "-"), ("\u2013", "-"), ("\u00a0", " ")):
        txt = txt.replace(a, b)
    txt = re.sub(r"[ \t]+", " ", txt)
    txt = txt.replace("««", "«").replace("»»", "»")
    return [ln.strip() for ln in txt.split("\n") if ln.strip()]


def sections(lines):
    out = []
    cur = (0, "", [])
    for ln in lines:
        m = re.match(r"^(#{1,5})\s+(.*)$", ln)
        if m:
            out.append(cur)
            cur = (len(m.group(1)), m.group(2).strip(), [])
        else:
            cur[2].append(ln)
    out.append(cur)
    return out


def section_until(secs, name, stop_levels=(1,)):
    for i, (lvl, head, body) in enumerate(secs):
        if head.lower() == name.lower():
            acc = list(body)
            for l2, h2, b2 in secs[i + 1:]:
                if l2 in stop_levels:
                    break
                acc.append("#" * l2 + " " + h2)
                acc.extend(b2)
            return acc
    return []


def label_of(line):
    m = re.match(r"«(.*?)»", line)
    return m.group(1).strip() if m else None


def strip_marks(s):
    return re.sub(r"[«»]", "", s).strip()


def strip_pc(s):
    return re.sub(r"^\s*(4pc|2pc|4-piece|2-piece)\s+", "", s.strip(), flags=re.I)


def match_prefix(seg, catalog):
    low = seg.lower()
    for name in catalog:
        if low.startswith(name.lower()):
            return name
    return None


def names_from_label(label, catalog):
    out = []
    for seg in label.split(","):
        seg = strip_pc(seg).strip()
        seg = re.sub(r"\s*\([^)]*\)\s*$", "", seg)
        hit = match_prefix(seg, catalog)
        if hit:
            out.append(hit)
    return out


def run_of_names(after, catalog, limit=8):
    out = []
    for seg in after.split(","):
        hit = match_prefix(seg.strip(), catalog)
        if hit:
            out.append(hit)
        if len(out) >= limit:
            break
    return out


def extract_group(line, catalog):
    """Return (label, [names]) for one artifact/weapon paragraph, or (None, [])."""
    line = line.strip()
    if not line or line.startswith("#"):
        return None, []
    label = label_of(line)
    if label is not None:
        after = line.split("»", 1)[1] if "»" in line else ""
        names = names_from_label(label, catalog) or run_of_names(after, catalog)
        return strip_marks(label), names
    # unlabelled table row: "4pc Crimson Witch of Flames (4CW)..." or "Staff of HomaBest in slot..."
    head = line[:90]
    if re.match(r"^(4|2)pc\b", head):
        best = None
        for name in catalog:
            i = head.find(name)
            if i >= 0 and (best is None or i < best[0]):
                best = (i, name)
        if best:
            i, name = best
            return line[:i + len(name)].strip(), [name]
        return None, []
    hit = match_prefix(head, catalog)
    if hit:
        return hit, [hit]
    return None, []


def load_names():
    arts = [json.load(open(f))["name"] for f in glob.glob("/workspace/genshin-app-data/source/artifacts/*.json")]
    weps = [json.load(open(f))["name"] for f in glob.glob("/workspace/genshin-app-data/source/weapons/*.json")]
    chars = json.load(open("/workspace/genshin-app-data/roster.json"))
    return (sorted({a for a in arts if a}, key=len, reverse=True),
            sorted({w for w in weps if w}, key=len, reverse=True),
            sorted({c["name"] for c in chars if c.get("name")}, key=len, reverse=True))


def names_in(text, catalog):
    found = []
    rest = text
    for name in catalog:
        if name and name in rest:
            found.append(name)
            rest = rest.replace(name, "\0")
    return found


BAD_START = re.compile(r"^(Note|Sample|This|The |These|Rotation|You |If |Check|Also|In |For |With |At |Due|Only|It )", re.I)


def main():
    ARTIFACTS, WEAPONS, CHARS = load_names()
    out = {}
    for path in sorted(glob.glob("/workspace/genshin-app-data/kqm/html/*.html")):
        slug = os.path.basename(path)[:-len("-quickguide.html")]
        lines = to_text(open(path, encoding="utf-8", errors="ignore").read())
        secs = sections(lines)
        name = slug
        for lvl, head, body in secs:
            if lvl == 1 and head.lower().endswith("quick guide"):
                name = re.sub(r"\s+Quick Guide$", "", head, flags=re.I)
                break
        updated = None
        for ln in lines[:80]:
            m = re.search(r"Updated for Version\s*(.+)$", ln)
            if m:
                updated = strip_marks(m.group(1)).strip()
                break

        rec = {"slug": slug, "name": name, "updatedFor": updated, "talentPriority": None,
               "artifacts": [], "weapons": [], "teams": []}

        # talent priority
        for ln in section_until(secs, "Level and Talent Priority", stop_levels=(1, 2, 3, 4)):
            if ln.startswith("#"):
                continue
            s = strip_marks(ln)
            if s and ("≥" in s or ">" in s or "=" in s):
                rec["talentPriority"] = s
                break
        if not rec["talentPriority"]:
            for ln in lines:
                if re.search(r"(Normal Attack|Skill|Burst).*(≥|>>|>)", ln):
                    rec["talentPriority"] = strip_marks(ln)
                    break

        # artifacts
        art_body = section_until(secs, "Artifact Sets", stop_levels=(1,)) or \
                   section_until(secs, "Artifacts", stop_levels=(1,))
        for ln in art_body:
            label, names = extract_group(ln, ARTIFACTS)
            if not names:
                continue
            rec["artifacts"].append({
                "label": label or ("BiS" if not rec["artifacts"] else "Alternative"),
                "sets": names[:6],
                "note": strip_marks(ln)[:400],
            })

        # weapons
        wep_body = section_until(secs, "Weapons", stop_levels=(1,))
        for ln in wep_body:
            label, names = extract_group(ln, WEAPONS)
            if not names:
                continue
            rec["weapons"].append({
                "label": label or names[0],
                "weapons": names[:8],
                "note": strip_marks(ln)[:400],
            })

        # teams
        team_i = None
        for i, (lvl, head, body) in enumerate(secs):
            if head.lower() == "teams" and lvl == 1:
                team_i = i
                break
        if team_i is not None:
            arche = None
            comps, rots = [], []
            pending_rot = None
            for lvl, head, body in secs[team_i + 1:]:
                if lvl == 1:
                    break
                if lvl == 2:
                    if arche and (comps or rots):
                        rec["teams"].append({"archetype": arche, "comps": comps, "rotations": rots})
                    arche, comps, rots = head, [], []
                for ln in body:
                    if ln.startswith("#"):
                        continue
                    text = strip_marks(ln)
                    text = re.sub(r"^\(?C\d\+?\)?\s+", "", text).strip()
                    if not text:
                        continue
                    if re.match(r"^Sample Rotation", text, re.I):
                        if len(text) < 70:
                            pending_rot = text
                        else:
                            rots.append(text[:400])
                        continue
                    if pending_rot:
                        rots.append((pending_rot + ": " + text)[:400])
                        pending_rot = None
                        continue
                    if BAD_START.match(text) or len(text) > 260:
                        continue
                    if re.search(r"\s-\s", text):
                        members = names_in(text, CHARS)
                        if len(members) >= 3 and match_prefix(text.strip(), CHARS):
                            comps.append({"line": text[:260], "members": members[:6]})
            if arche and (comps or rots):
                rec["teams"].append({"archetype": arche, "comps": comps, "rotations": rots})

        out[slug] = rec

    json.dump(out, open("/workspace/genshin-app-data/kqm-extracted.json", "w"), ensure_ascii=False, indent=1)

    incomplete = [k for k, v in out.items() if not v["talentPriority"] or not v["artifacts"] or not v["weapons"]]
    print("parsed", len(out), "| incomplete:", len(incomplete))
    print(incomplete)
    for key in ("neuvillette", "hu-tao", "albedo", "furina"):
        r = out[key]
        print("=====", r["name"], "| updated:", r["updatedFor"], "| prio:", r["talentPriority"])
        print("  arts:", [(a["label"], a["sets"]) for a in r["artifacts"][:4]])
        print("  weps:", [(w["label"], w["weapons"][:3]) for w in r["weapons"][:4]])
        print("  teams:", [(t["archetype"], len(t["comps"]), len(t["rotations"])) for t in r["teams"]])
        for t in r["teams"]:
            if t["comps"]:
                print("   comp:", t["comps"][0]["line"][:110])
                print("   rot :", (t["rotations"][:1] or [""])[0][:160])
                break


if __name__ == "__main__":
    main()
