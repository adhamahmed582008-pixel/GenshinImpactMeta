// Lore graph: characters, factions, regions and in-game mention edges.
// Every 'mentioned_by' edge is a real 'About X' voice line, text included.
export const loreGraph = {
 "meta": {
  "source": "In-game voice lines and character records (genshin-db v7.3)",
  "mentionEdges": 46,
  "questNodes": 0,
  "note": "Quest and event nodes are not included: no reachable source verifies quest participation."
 },
 "nodes": [
  {
   "id": "arlecchino",
   "type": "character",
   "label": "Arlecchino",
   "element": "Pyro",
   "region": "Snezhnaya",
   "faction": "Fatui",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "faction-0",
   "type": "faction",
   "label": "Fatui"
  },
  {
   "id": "region-0",
   "type": "region",
   "label": "Snezhnaya"
  },
  {
   "id": "barbara",
   "type": "character",
   "label": "Barbara",
   "element": "Hydro",
   "region": "Mondstadt",
   "faction": "Church of Favonius",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "faction-1",
   "type": "faction",
   "label": "Church of Favonius"
  },
  {
   "id": "region-1",
   "type": "region",
   "label": "Mondstadt"
  },
  {
   "id": "bennett",
   "type": "character",
   "label": "Bennett",
   "element": "Pyro",
   "region": "Mondstadt",
   "faction": "Adventurers' Guild",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "faction-2",
   "type": "faction",
   "label": "Adventurers' Guild"
  },
  {
   "id": "charlotte",
   "type": "character",
   "label": "Charlotte",
   "element": "Cryo",
   "region": "Fontaine",
   "faction": "The Steambird",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "faction-3",
   "type": "faction",
   "label": "The Steambird"
  },
  {
   "id": "region-2",
   "type": "region",
   "label": "Fontaine"
  },
  {
   "id": "chevreuse",
   "type": "character",
   "label": "Chevreuse",
   "element": "Pyro",
   "region": "Fontaine",
   "faction": "Special Security and Surveillance Patrol",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "faction-4",
   "type": "faction",
   "label": "Special Security and Surveillance Patrol"
  },
  {
   "id": "chiori",
   "type": "character",
   "label": "Chiori",
   "element": "Geo",
   "region": "Inazuma",
   "faction": "Court of Fontaine",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "faction-5",
   "type": "faction",
   "label": "Court of Fontaine"
  },
  {
   "id": "region-3",
   "type": "region",
   "label": "Inazuma"
  },
  {
   "id": "clorinde",
   "type": "character",
   "label": "Clorinde",
   "element": "Electro",
   "region": "Fontaine",
   "faction": "Trial Court",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "faction-6",
   "type": "faction",
   "label": "Trial Court"
  },
  {
   "id": "diluc",
   "type": "character",
   "label": "Diluc",
   "element": "Pyro",
   "region": "Mondstadt",
   "faction": "Dawn Winery",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "faction-7",
   "type": "faction",
   "label": "Dawn Winery"
  },
  {
   "id": "emilie",
   "type": "character",
   "label": "Emilie",
   "element": "Dendro",
   "region": "Fontaine",
   "faction": "Court of Fontaine",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "eula",
   "type": "character",
   "label": "Eula",
   "element": "Cryo",
   "region": "Mondstadt",
   "faction": "Knights of Favonius",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "faction-8",
   "type": "faction",
   "label": "Knights of Favonius"
  },
  {
   "id": "flins",
   "type": "character",
   "label": "Flins",
   "element": "Electro",
   "region": "Nod-Krai",
   "faction": "Lightkeepers",
   "rarity": 5,
   "inRoster": true
  },
  {
   "id": "faction-9",
   "type": "faction",
   "label": "Lightkeepers"
  },
  {
   "id": "region-4",
   "type": "region",
   "label": "Nod-Krai"
  },
  {
   "id": "freminet",
   "type": "character",
   "label": "Freminet",
   "element": "Cryo",
   "region": "Fontaine",
   "faction": "Hotel Bouffes d'ete",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "faction-10",
   "type": "faction",
   "label": "Hotel Bouffes d'ete"
  },
  {
   "id": "furina",
   "type": "character",
   "label": "Furina",
   "element": "Hydro",
   "region": "Fontaine",
   "faction": "Court of Fontaine",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "jean",
   "type": "character",
   "label": "Jean",
   "element": "Anemo",
   "region": "Mondstadt",
   "faction": "Knights of Favonius",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "kaeya",
   "type": "character",
   "label": "Kaeya",
   "element": "Cryo",
   "region": "Mondstadt",
   "faction": "Knights of Favonius",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "lynette",
   "type": "character",
   "label": "Lynette",
   "element": "Anemo",
   "region": "Fontaine",
   "faction": "Hotel Bouffes d'ete",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "lyney",
   "type": "character",
   "label": "Lyney",
   "element": "Pyro",
   "region": "Fontaine",
   "faction": "Hotel Bouffes d'ete",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "mika",
   "type": "character",
   "label": "Mika",
   "element": "Cryo",
   "region": "Mondstadt",
   "faction": "Knights of Favonius",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "mitya",
   "type": "character",
   "label": "Mitya",
   "element": "Electro",
   "region": "Snezhnaya",
   "faction": "Royal Energy Commission of Snezhnaya",
   "rarity": 5,
   "inRoster": true
  },
  {
   "id": "faction-11",
   "type": "faction",
   "label": "Royal Energy Commission of Snezhnaya"
  },
  {
   "id": "navia",
   "type": "character",
   "label": "Navia",
   "element": "Geo",
   "region": "Fontaine",
   "faction": "Spina di Rosula",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "faction-12",
   "type": "faction",
   "label": "Spina di Rosula"
  },
  {
   "id": "neuvillette",
   "type": "character",
   "label": "Neuvillette",
   "element": "Hydro",
   "region": "Fontaine",
   "faction": "Court of Fontaine",
   "rarity": 5,
   "inRoster": true
  },
  {
   "id": "noelle",
   "type": "character",
   "label": "Noelle",
   "element": "Geo",
   "region": "Mondstadt",
   "faction": "Knights of Favonius",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "razor",
   "type": "character",
   "label": "Razor",
   "element": "Electro",
   "region": "Mondstadt",
   "faction": "Wolvendom",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "faction-13",
   "type": "faction",
   "label": "Wolvendom"
  },
  {
   "id": "rosaria",
   "type": "character",
   "label": "Rosaria",
   "element": "Cryo",
   "region": "Mondstadt",
   "faction": "Church of Favonius",
   "rarity": 4,
   "inRoster": false
  },
  {
   "id": "sigewinne",
   "type": "character",
   "label": "Sigewinne",
   "element": "Hydro",
   "region": "Fontaine",
   "faction": "Fortress of Meropide",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "faction-14",
   "type": "faction",
   "label": "Fortress of Meropide"
  },
  {
   "id": "tartaglia",
   "type": "character",
   "label": "Tartaglia",
   "element": "Hydro",
   "region": "Snezhnaya",
   "faction": "Fatui",
   "rarity": 5,
   "inRoster": false
  },
  {
   "id": "varka",
   "type": "character",
   "label": "Varka",
   "element": "Anemo",
   "region": "Mondstadt",
   "faction": "Knights of Favonius",
   "rarity": 5,
   "inRoster": true
  },
  {
   "id": "wriothesley",
   "type": "character",
   "label": "Wriothesley",
   "element": "Cryo",
   "region": "Fontaine",
   "faction": "Fortress of Meropide",
   "rarity": 5,
   "inRoster": true
  }
 ],
 "edges": [
  {
   "source": "arlecchino",
   "target": "faction-0",
   "type": "faction_ally"
  },
  {
   "source": "arlecchino",
   "target": "region-0",
   "type": "region"
  },
  {
   "source": "barbara",
   "target": "faction-1",
   "type": "faction_ally"
  },
  {
   "source": "barbara",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "bennett",
   "target": "faction-2",
   "type": "faction_ally"
  },
  {
   "source": "bennett",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "charlotte",
   "target": "faction-3",
   "type": "faction_ally"
  },
  {
   "source": "charlotte",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "chevreuse",
   "target": "faction-4",
   "type": "faction_ally"
  },
  {
   "source": "chevreuse",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "chiori",
   "target": "faction-5",
   "type": "faction_ally"
  },
  {
   "source": "chiori",
   "target": "region-3",
   "type": "region"
  },
  {
   "source": "clorinde",
   "target": "faction-6",
   "type": "faction_ally"
  },
  {
   "source": "clorinde",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "diluc",
   "target": "faction-7",
   "type": "faction_ally"
  },
  {
   "source": "diluc",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "emilie",
   "target": "faction-5",
   "type": "faction_ally"
  },
  {
   "source": "emilie",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "eula",
   "target": "faction-8",
   "type": "faction_ally"
  },
  {
   "source": "eula",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "flins",
   "target": "faction-9",
   "type": "faction_ally"
  },
  {
   "source": "flins",
   "target": "region-4",
   "type": "region"
  },
  {
   "source": "freminet",
   "target": "faction-10",
   "type": "faction_ally"
  },
  {
   "source": "freminet",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "furina",
   "target": "faction-5",
   "type": "faction_ally"
  },
  {
   "source": "furina",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "jean",
   "target": "faction-8",
   "type": "faction_ally"
  },
  {
   "source": "jean",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "kaeya",
   "target": "faction-8",
   "type": "faction_ally"
  },
  {
   "source": "kaeya",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "lynette",
   "target": "faction-10",
   "type": "faction_ally"
  },
  {
   "source": "lynette",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "lyney",
   "target": "faction-10",
   "type": "faction_ally"
  },
  {
   "source": "lyney",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "mika",
   "target": "faction-8",
   "type": "faction_ally"
  },
  {
   "source": "mika",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "mitya",
   "target": "faction-11",
   "type": "faction_ally"
  },
  {
   "source": "mitya",
   "target": "region-0",
   "type": "region"
  },
  {
   "source": "navia",
   "target": "faction-12",
   "type": "faction_ally"
  },
  {
   "source": "navia",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "neuvillette",
   "target": "faction-5",
   "type": "faction_ally"
  },
  {
   "source": "neuvillette",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "noelle",
   "target": "faction-8",
   "type": "faction_ally"
  },
  {
   "source": "noelle",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "razor",
   "target": "faction-13",
   "type": "faction_ally"
  },
  {
   "source": "razor",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "rosaria",
   "target": "faction-1",
   "type": "faction_ally"
  },
  {
   "source": "rosaria",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "sigewinne",
   "target": "faction-14",
   "type": "faction_ally"
  },
  {
   "source": "sigewinne",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "tartaglia",
   "target": "faction-0",
   "type": "faction_ally"
  },
  {
   "source": "tartaglia",
   "target": "region-0",
   "type": "region"
  },
  {
   "source": "varka",
   "target": "faction-8",
   "type": "faction_ally"
  },
  {
   "source": "varka",
   "target": "region-1",
   "type": "region"
  },
  {
   "source": "wriothesley",
   "target": "faction-14",
   "type": "faction_ally"
  },
  {
   "source": "wriothesley",
   "target": "region-2",
   "type": "region"
  },
  {
   "source": "arlecchino",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "Monsieur Neuvillette intentionally maintains a certain \"distance\" in professional and private settings. Many say this makes him cold and unfeeling, but I believe the truth is just the opposite. In order for all beings to be treated equally under the law, a certain level of emotional distance is expected. Maintaining that kind of indifference is, in itself, a demonstration of kindness."
  },
  {
   "source": "barbara",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "My father left on the expedition with Grand Master Varka... I hope they are okay. Oh, what am I worried about? The Grand Master is none other than the Knight of Boreas, of course they will be fine! Still, I will be sure to pray for their safe return."
  },
  {
   "source": "bennett",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "He's my role model! Talk about team leaders — he's the Grand Master! Leads the whole darn Knights of Favonius! How incredible do you have to be to do that!? Recently, though, I've been thinking that having a smaller Adventure Team isn't such a bad thing after all. I mean, if things got too busy in the team, I'd have no time to look after all my dads in the guild, would I? Yeah... Yeah, things are fine the way they are."
  },
  {
   "source": "charlotte",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "So... Did you get to meet the Duke in person? Yeah? Any nuggets of information that I should know about? Never mind the Credit Coupons, the Coupon Cafeteria, \"If a man will not work, he shall not eat\"... That's all just generic filler. I'm talking about personal anecdotes about the man of Meropide himself... What do you mean, \"confidentiality\"? Aw, not you, too! We had a deal! That does it — remember that gigantic feast I treated you to? I want my money back! Get your butts back to prison and do your time, you swindlers, you!"
  },
  {
   "source": "charlotte",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "If you want to interview the Iudex, you have to provide all the interview questions in advance and get them reviewed by the relevant department at the Palais Mermonia, who decide which questions to approve and which ones you're not allowed to ask... It's their way of making sure the interview goes off without a hitch. It's such a rigmarole. I'm losing the will to live just talking about it."
  },
  {
   "source": "chevreuse",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "The work Wriothesley does is highly effective. At least all criminals know that the Fortress of Meropide isn't the type of place you want to stay at long enough to grow old. That fact comes in handy during our interrogation work."
  },
  {
   "source": "chevreuse",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "Everyone knows that the Iudex abstains himself of all personal emotion when presiding over a trial. Some even say he lacks the warmth of human emotion. But the way I see it, justice should remain uncorrupted by personal feelings. Those who break the law bear guilt. It's as simple as that."
  },
  {
   "source": "chiori",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "Yes. Some of my friends and partners have mentioned him to me before. I admire his skills at management and diplomacy, but I certainly have no intention of changing my way of doing things."
  },
  {
   "source": "clorinde",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "No one is in any doubt as to the Iudex's authority. He always delivers a fair verdict — and when necessary, I will reiterate the fairness of this verdict with my sword."
  },
  {
   "source": "clorinde",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "Managing the Fortress of Meropide is no mean feat. Wriothesley is undoubtedly a highly capable person if he can maintain relative stability in a place like that. I highly suspect that he keeps quiet about some of the methods he uses, but there's no way we can know."
  },
  {
   "source": "diluc",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "Grand Master Varka... While I understand his disposition, I can make no sense of his actions. ...I—I've said too much already. I've long since left the Knights of Favonius. Forget I said anything."
  },
  {
   "source": "emilie",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "As a perfumer, if your sense of smell starts to become dull, there's actually quite an easy solution — drinking fresh water. I'm not usually strict about the water I drink, but, out of curiosity, I once attended a water-tasting event organized by Monsieur Neuvillette. He had such an abstract yet distinctive understanding of the distinguishing features of different types of water. It almost reminded me of the way magazine articles talk about perfume. He took the time to understand my needs, and recommended a few water sources to me with utmost sincerity. He was so considerate, sometimes, I choose to buy the varieties he recommended, even if just out of respect for him."
  },
  {
   "source": "emilie",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "You know Wriothesley? Haha, well aren't you full of surprises. From what I know, the Duke tries to keep a very low profile — most people don't even know he exists. Monsieur Neuvillette once tried to recommend my services to him, but apparently he thought that the Fortress of Meropide would have no occasion for them. I can't know what his reasons were for turning me down, as I've never met him in person. But if I was to speculate... I would say perhaps there are certain things he doesn't want washed away. Perhaps he prefers to leave them there... as a warning."
  },
  {
   "source": "eula",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "Hmph, the Grand Master... He doesn't like to beat around the bush and has no care for rumors or trivial matters. A good guy, I guess. I sparred with him once, which ended in a tie, but his relaxed expression and leisurely attitude clearly indicated that he had been holding back the whole time... Such indignity! I will not let it go!"
  },
  {
   "source": "freminet",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "One day when I surfaced after a dive, the Chief Justice was just standing there alone on the beach. I don't know whether he had something on his mind, or was just enjoying the view... Obviously, I didn't ask. I only locked eyes with him for a split-second before disappearing back underwater. Thinking back, I must have looked so guilty... *sigh*"
  },
  {
   "source": "furina",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "I'm very grateful to Neuvillette for all the hard work he's done for Fontaine in the past few centuries. It seems he doesn't intend to investigate my crimes of deceiving the people. Anyway, we're no longer working in tandem, and it's been a long time since I've been to the Palais Mermonia. I imagine that this is good for both of us, right?"
  },
  {
   "source": "furina",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "I haven't communicated with him much, but Neuvillette claims he's trustworthy, so I suppose he must be a good person. Oh, come to think of it, I've received some tea from Wriothesley before and it was exquisite!"
  },
  {
   "source": "jean",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "Grand Master Varka is the legend of his generation. On the day of his triumphant return, I shall be sure to personally introduce you to him. I'm sure you too will be in awe of his greatness."
  },
  {
   "source": "kaeya",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "Now that you mention him, it is a shame there is no one in the Knights of Favonius to inherit the Grand Master's approach to his work. *sigh* I must say I really do appreciate people like him."
  },
  {
   "source": "lynette",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "The Chief Justice always feels strangely aloof, though his words are always humble... or perhaps he just doesn't like dealing with humans? After all, when he speaks with Melusines, he's actually quite friendly."
  },
  {
   "source": "lyney",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "Monsieur Neuvillette rarely appears in public, almost as if he's intentionally trying to put some distance between himself and the people. At first, I thought it might be just me, but my ever-observant sister noticed it too, so I suppose that must really be the case."
  },
  {
   "source": "mika",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka: Instruction",
   "text": "Grand Master Varka is not only a strong leader who commands respect, but also my personal combat instructor. He taught me to think on my feet and avoid engaging enemies at close combat to make up for my small stature and relative lack of stamina. Following his advice, I learned how to fight with a polearm and crossbow, and I must say, this fighting style is far more suitable to me."
  },
  {
   "source": "mika",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka: The Captain",
   "text": "The Grand Master said that I need to set higher goals for myself, and strive to achieve them. I've always had that kind of attitude, but it wasn't until I was on the expedition that I realized how serious things can become... One day, I met the Fatui Harbinger known as The Captain. I can't even begin to imagine how I can deal with an opponent like him. I just... Such powerful people are really on a level of their own, I'm not even remotely close..."
  },
  {
   "source": "navia",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "Ah, how to describe Monsieur Neuvillette... He's... complex, in some ways — but very straightforward in others. I guess a good analogy would be rocky reefs in the sea: Trying to navigate through obstacles you can't see makes for a bumpy ride, but if you can figure out how they work, you start to spot the signs."
  },
  {
   "source": "navia",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "Trying to discuss anything with that guy is an exhausting process. Clorinde says I needn't have any reservations about collaborating with him in the scope of our preexisting agreement, but I still shouldn't trust everything that comes out of his mouth. No wonder my father never tried to get involved with the affairs of the Fortress... I think I'll play it safe and keep things that way."
  },
  {
   "source": "neuvillette",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "Wriothesley is a trustworthy man. I fought hard for the title and reputation he now has. I expect you to think that I've simply been duped by his flattery and appearance of loyalty... But to that, I would quote the Inazuman proverb: \"The words unspoken are the flower.\" Which means, some things are best left unsaid."
  },
  {
   "source": "neuvillette",
   "target": "clorinde",
   "type": "mentioned_by",
   "label": "About Clorinde",
   "text": "Clorinde's peerless skills have made her the most powerful Champion Duelist in our nation. As a successor to the Marechaussee Hunters of old, she plays a vital role in ensuring the fairness and impartiality of the courtroom. Also, she's actually not as stoic as she might appear."
  },
  {
   "source": "neuvillette",
   "target": "sigewinne",
   "type": "mentioned_by",
   "label": "About Sigewinne",
   "text": "I don't know how Sigewinne is faring these days. But if I hear so much as the whiff of a rumor that she's being bullied, I shall summon Wriothesley here and demand an explanation. She's so kind and vulnerable... She brought me some Kamera film the last time she visited, and asked to listen to more of my commentary on the water of Natlan... How long is it until her next vacation?"
  },
  {
   "source": "neuvillette",
   "target": "furina",
   "type": "mentioned_by",
   "label": "About Furina",
   "text": "Now, the curtain has finally fallen on her \"performance\"... The character she portrayed was an imaginary one, yet in playing that role she fulfilled her duties... Though she is meek and full of doubt by nature, she was able to use madness to stiffen her resolve and see her duty through to its conclusion. The work that she has done over the centuries is truly immense. If she were to ever make a return to the stage, I should personally attend the performance and give her my heartfelt applause... Yes, I must do so when the opportunity arises."
  },
  {
   "source": "neuvillette",
   "target": "navia",
   "type": "mentioned_by",
   "label": "About Navia",
   "text": "I regret to say that after my various interactions with her — such as when I inadvertently angered her, and when I accepted her apology — and even now, in spite of the guilt I continue to feel over what happened to her father, I feel... very distant from her, as if I'm observing the starry sky from the bottom of a deep lake. It is by no means intentional, and I also know it is not something that I can easily make up for. Unlike water, emotion does not settle quickly once agitated, nor is it naturally inclined towards equilibrium."
  },
  {
   "source": "noelle",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "At first I wanted to join his expedition party and do my part as a maid. But the Grand Master said no — it would give him more peace of mind if I stayed behind to take care of things in Mondstadt. It made me so happy to hear how much he values me! ...Okay, so apparently he said the same thing to a lot of people. But that doesn't change the fact he prizes me too!"
  },
  {
   "source": "razor",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka: Stranger",
   "text": "Varka? Razor doesn't know..."
  },
  {
   "source": "razor",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka: Memory",
   "text": "Oh, Varka is... a name. That man big. Big steelclaw, Razor's name — Varka gave him. Oh... want to see him."
  },
  {
   "source": "rosaria",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "I'm sure Varka means well, but his long-winded conversations get real old real quick. Although, he does really care for those around him, doesn't he?"
  },
  {
   "source": "sigewinne",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette: Respect",
   "text": "Monsieur Neuvillette was the one who brought the Melusines to the Court of Fontaine and found jobs for us to do. Together, we integrated into Fontaine society and learned about the wonders of humanity. I have huge respect for him, and I really like humans too. Hmm? Who would I save first if Monsieur Neuvillette and a human fell into the water? Well, that's easy. He'd definitely help me bring the human safely to shore."
  },
  {
   "source": "sigewinne",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette: Familiars",
   "text": "We Melusines are Monsieur Neuvillette's familiars, but that doesn't mean he shows us any favor beyond what is fair and legal. I willingly accepted when he put me on trial, and I fully agreed with his verdict. I remember the day I left for the Fortress of Meropide, it was raining really hard. But I didn't feel like the raindrops were cold at all. They were warm and gentle, just like the way Monsieur Neuvillette looks at me..."
  },
  {
   "source": "sigewinne",
   "target": "wriothesley",
   "type": "mentioned_by",
   "label": "About Wriothesley",
   "text": "The Duke has the highest pain tolerance of anyone I've ever met. He wasn't always big and strong like he is now, but even in the beginning, he'd always refuse an anesthetic injection when he came to the infirmary to get stitches. He'd say something about wanting to keep a sharp mind, or something. I thought to myself, wow, what an impressive little grown-up he is. He's gone on to become an equally impressive big grown-up, too."
  },
  {
   "source": "tartaglia",
   "target": "varka",
   "type": "mentioned_by",
   "label": "About Varka",
   "text": "Varka? Just the thought of one day going head-to-head with him in combat, the fabled Knight of Boreas himself, titan of the Knights of Favonius... It makes me buzz with excitement. It's a beautiful life we live in this world."
  },
  {
   "source": "wriothesley",
   "target": "neuvillette",
   "type": "mentioned_by",
   "label": "About Neuvillette",
   "text": "I was once summoned by Neuvillette to discuss some matters with him in his office. When I approached the Palais Mermonia, I saw him standing by the road, completely drenched in the rain. I held out an umbrella for him, and while he thanked me politely, his expression was a little... distressed, I guess. I can only assume that I had disturbed him in the middle of something."
  },
  {
   "source": "wriothesley",
   "target": "furina",
   "type": "mentioned_by",
   "label": "About Furina",
   "text": "Miss Furina displayed a severe lack of interest in my trial and excused herself early, probably because I pleaded guilty to all charges as soon as they were announced. Disappointing the Hydro Archon is a big deal, so... suppose I've got no choice but to keep gifting her copious amounts of the highest quality tea."
  },
  {
   "source": "wriothesley",
   "target": "sigewinne",
   "type": "mentioned_by",
   "label": "About Sigewinne",
   "text": "Sigewinne the head nurse possesses all the virtues associated with the medical profession and genuinely cares for the well-being of everyone around her. She seems to have picked up some bad habits from me, though, like frequently betting with her Melusine friends over who'd be able to put more stickers on my belongings. Hm? No, I'm not actually bothered by it."
  },
  {
   "source": "wriothesley",
   "target": "clorinde",
   "type": "mentioned_by",
   "label": "About Clorinde",
   "text": "Clorinde is the best Champion Duelist you can find. Her combat prowess is already the stuff of legend. I've never fought her myself, but that's because there's never been a need for it."
  },
  {
   "source": "wriothesley",
   "target": "lyney",
   "type": "mentioned_by",
   "label": "About Lyney",
   "text": "I'll admit that when I removed the House of the Hearth's spies in the underworld, that was kind of an intentional provocation to the Fatui. But their only response was to send down a bunch of children... Was it because they truly saw those kids as disposable? Or because they knew I wouldn't have it in me to let them come to serious harm? *sigh*"
  },
  {
   "source": "wriothesley",
   "target": "navia",
   "type": "mentioned_by",
   "label": "About Navia",
   "text": "The Fortress of Meropide works with Spina di Rosula on some matters regarding supplies and logistics, but we don't have any other dealings. This isn't because I don't trust Navia or her abilities, in fact, I hold her in quite high regard. The only reason we continue to stay out of each other's way is because I wanna honor the agreement I made with the late Mr. Callas."
  },
  {
   "source": "wriothesley",
   "target": "emilie",
   "type": "mentioned_by",
   "label": "About Emilie",
   "text": "The Fortress of Meropide doesn't need her services. Yet some things are best preserved the way they are, warts and all, so people don't make the same mistakes twice... I say warts, but yeah. I mean the smell."
  },
  {
   "source": "wriothesley",
   "target": "chevreuse",
   "type": "mentioned_by",
   "label": "About Chevreuse",
   "text": "Most inmates seem to gain a new level of respect for the rules after receiving attention from the Special Security and Surveillance Patrol. As the captain, Chevreuse is an instrumental part of that team."
  }
 ]
};

export default loreGraph;
