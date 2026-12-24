// Generated from genshin-db v7.3. Do not edit by hand: rerun tools/gen_data.py.
export const PATCH = {
  "patch": "7.3",
  "patchName": "The World She Loves",
  "patchLive": "2026-12-16",
  "snapshot": "2026-12-24",
  "source": "genshin-db v7.3 (package 5.2.18), game-data derived",
  "verifiedAgainst": "https://genshin.hoyoverse.com/en/news/detail/168359"
};

// the five characters the site opens on, kept for the switch pills
export const featuredIds = ["flins", "mitya", "varka", "wriothesley", "neuvillette"];

export const characters = [
 {
  "id": "chasca",
  "name": "Chasca",
  "title": "Skyborne Arbiter",
  "element": "Anemo",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Natlan",
  "affiliation": "Tlalocan",
  "birthday": "December 10",
  "constellation": "Vultur Gryphus",
  "released": "2024-11-19",
  "talents": {
   "normal": "Phantom Feather Flurry",
   "skill": "Spirit Reins, Shadow Hunt",
   "burst": "Soul Reaper's Fatal Round"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Withering Purpurbloom",
   "localSpecialtySource": "Found in Ochkanatlan",
   "worldBoss": "Ensnaring Gaze",
   "worldBossSource": "Dropped by Lv. 30+ Tenebrous Papilla",
   "common": [
    "Juvenile Fang",
    "Seasoned Fang",
    "Tyrant's Fang"
   ],
   "commonSource": "Dropped by Natlan Saurians"
  },
  "talentBooks": {
   "set": "Conflict",
   "domain": "Domain of Mastery: Return",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Silken Feather",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Lv. 90 > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Obsidian Codex",
     "sets": [
      "Obsidian Codex"
     ],
     "note": "Chasca's best set, providing 15% Universal DMG Bonus and 40% CRIT Rate during her Skill."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Slightly worse than 4pc Codex in teams with Furina."
    },
    {
     "label": "4pc Shimenawa's Reminiscence",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": "Gives up using Chasca's Burst for a 50% DMG Bonus buff after using her Skill. One of Chasca's options, but still far behind 4pc Codex."
    },
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "Chasca's Anemo damage can Swirl and cause RES Shred with this set, buffing both her and her team's damage. However, Chasca finds it hard to Swirl all Elements of her team."
    },
    {
     "label": "4pc Wanderer's Troupe, 4pc Desert Pavilion Chronicle, 2pc Mixed Sets (ATK% / ATK% / MH / Codex)",
     "sets": [
      "Wanderer's Troupe",
      "Desert Pavilion Chronicle"
     ],
     "note": "Viable alternatives before obtaining a stronger 4pc set, although usually worse than any of the above options."
    }
   ],
   "weapons": [
    {
     "label": "4★ Chain Breaker, Hamayumi, Song of Stillness",
     "weapons": [
      "Chain Breaker",
      "Hamayumi",
      "Song of Stillness"
     ],
     "note": "These craftable weapons are strong options for Chasca when their passives are fulfilled."
    },
    {
     "label": "Chain Breaker",
     "weapons": [
      "Chain Breaker"
     ],
     "note": "and Hamayumi have the least-conditional passives and are Chasca's best craft"
    },
    {
     "label": "Song of Stillness",
     "weapons": [
      "Song of Stillness"
     ],
     "note": "'s passive can trigger on overheals. The passive may be tricky to activat"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.8"
   }
  }
 },
 {
  "id": "faruzan",
  "name": "Faruzan",
  "title": "Enigmatic Machinist",
  "element": "Anemo",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Sumeru",
  "affiliation": "Haravatat",
  "birthday": "August 20",
  "constellation": "Flosculi Implexi",
  "released": "2022-12-06",
  "talents": {
   "normal": "Parthian Shot",
   "skill": "Wind Realm of Nasamjnin",
   "burst": "The Wind's Secret Ways"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Henna Berry",
   "localSpecialtySource": "Found in the deserts of Sumeru",
   "worldBoss": "Light Guiding Tetrahedron",
   "worldBossSource": "Dropped by Lv. 30+ Semi-Intransient Matrices",
   "common": [
    "Faded Red Satin",
    "Trimmed Red Silk",
    "Rich Red Brocade"
   ],
   "commonSource": "Dropped by The Eremites"
  },
  "talentBooks": {
   "set": "Admonition",
   "domain": "Domain of Mastery: Full Moon",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Puppet Strings",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst ≥ Skill > Normal Attack",
   "talentOrder": [
    [
     "burst",
     "skill"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "(TotM)At C6, 4TotM is Faruzan's best support set. C6 Faruzan's Burst consistently procs Pressurized Collapses and thus the 20% ATK buff."
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "(GT)At C6, 4GT is a viable option for personal damage if another teammate already holds 4NO or 4TotM. Otherwise, it is rarely the best choice for team damage."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "(NO)Bestows the whole team with a 20% ATK buff for 12s every Burst cast. Pre-C2, Faruzan often uses her Burst immediately before the on-field Anemo DPS, which synergizes well with 4NO."
    },
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "(VV)A staple choice for an Anemo character. Shredding Pyro, Hydro, Electro and Cryo RES-the set effectively buffs any of Faruzan's teammates with said Elements as long as they share a good chunk of the team's DPS. 4VV does not hold any value for the on-field Anemo DPS character but serves as a way to increase team DPS regardless. Note that this set does not trigger from off-field so players should"
    },
    {
     "label": "4pc The Exile",
     "sets": [
      "The Exile"
     ],
     "note": "While inherently bottlenecked with 4-star stats, 4pc The Exile can help alleviate Faruzan's and her teammates' Energy problems. As 4pc The Exile is hampered with 4-star stat volumes, it is highly recommended to maximize this set with a 5-star off-piece ER Sands."
    },
    {
     "label": "2pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "/2pc The ExileMixing these 2pc sets gives Faruzan a whopping 40% ER and can be a quick fix when building her while offering more 5-star substats vs the 4pc The Exile. Still, its worth is not comparable to 4pc The Exile as it only helps with her own Energy."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "Undoubtedly Faruzan's BiS 4* choice. Favonius lowers her own and her teamm"
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "Strong 5-star choice for Faruzan. Provides a substantial ER secondary st"
    },
    {
     "label": "End of the Line",
     "weapons": [
      "End of the Line"
     ],
     "note": "/ Fading TwilightBoth weapons have smaller but highly-appreciated ER seco"
    },
    {
     "label": "Sacrificial Bow",
     "weapons": [
      "Sacrificial Bow"
     ],
     "note": "Good for the same reasons as the above options. It should be noted that th"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.6"
   }
  }
 },
 {
  "id": "ifa",
  "name": "Ifa",
  "title": "In the Wake of Wandering Winds",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Natlan",
  "affiliation": "Tlalocan",
  "birthday": "March 23",
  "constellation": "Catena Opele",
  "released": "2025-05-06",
  "talents": {
   "normal": "Rite of Dispelling Winds",
   "skill": "Airborne Disease Prevention",
   "burst": "Compound Sedation Field"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Saurian Claw Succulent",
   "localSpecialtySource": "Found in the Sulfurous Veins",
   "worldBoss": "Sparkless Statue Core",
   "worldBossSource": "Dropped by Lv. 30+ Lava Dragon Statues",
   "common": [
    "Juvenile Fang",
    "Seasoned Fang",
    "Tyrant's Fang"
   ],
   "commonSource": "Dropped by Natlan Saurians"
  },
  "talentBooks": {
   "set": "Conflict",
   "domain": "Domain of Mastery: Return",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Rook",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Skill > Burst >> Normal Attack",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer (VV)",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "The go-to option for his Swirl DPS playstyle, providing RES Shred to increase both his Swirl damage and teammates' output. Ifa has an easy time shredding Pyro / Hydro / Electro / Cryo RES as an on-field unit."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "Ifa can use 4pc Scroll to further buff teammates with its DMG Bonus in cases where there is already a VV holder in the team. However, he should ideally carry 4pc VV for Shred uptime instead, especially in multi-wave fights."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "With a different VV user in the team, Ifa can use 4pc GD to increase both his healing and Swirl damage thanks to the EM buff."
    }
   ],
   "weapons": [
    {
     "label": "5★ Sunny Morning Sleep-In",
     "weapons": [
      "Sunny Morning Sleep-In"
     ],
     "note": "Easily Ifa's best weapon for Swirl damage. He can reliably maintain part of its passive, obtaining a massive total of up to 417 EM (Ifa cannot trigger the Skill hit condition for the 96 EM buff)."
    },
    {
     "label": "5★ Starcaller's Watch",
     "weapons": [
      "Starcaller's Watch"
     ],
     "note": "This weapon is just a stat stick at 365 EM and nothing else."
    },
    {
     "label": "5★ A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "Thousand Floating Dreams offers less EM (265, Solo Anemo) for Ifa in exchange for a small 40 EM buff for his teammates."
    },
    {
     "label": "4★ Wandering Evenstar",
     "weapons": [
      "Wandering Evenstar"
     ],
     "note": "A good gacha-exclusive 4-star Catalyst that gives a Flat ATK buff to the entire team based on Ifa's EM."
    },
    {
     "label": "4★ Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "has the highest EM stat among 4-star options, but its passive is useless on Ifa since his Skill cooldown does not start until his hovering state is over."
    },
    {
     "label": "4★ Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "is a good support weapon for Ifa in teams with Electro characters, such as Aggravate or Electro-Charged."
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "mitigates any need to build ER on Ifa and alleviates his teammates' ER requirements by a decent amount."
    },
    {
     "label": "3★ Magic Guide",
     "weapons": [
      "Magic Guide"
     ],
     "note": "An accessible weapon with decent EM stat. Its passive's impact is minor."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna I\""
   }
  }
 },
 {
  "id": "jahoda",
  "name": "Jahoda",
  "title": "Windthreading Shadow",
  "element": "Anemo",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Nod-Krai",
  "affiliation": "Curatorium of Secrets",
  "birthday": "January 5",
  "constellation": "Fragum",
  "released": "2025-12-02",
  "talents": {
   "normal": "Strike While the Arrow's Hot",
   "skill": "Savvy Strategy: Splitting the Spoils",
   "burst": "Hidden Aces: Seven Tools of the Hunter"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Portable Bearing",
   "localSpecialtySource": "Found near Blue Amber Lake",
   "worldBoss": "Lightbearing Scale-Feather",
   "worldBossSource": "Dropped by Lv. 30+ Radiant Moonflies",
   "common": [
    "Broken Drive Shaft",
    "Reinforced Drive Shaft",
    "Precision Drive Shaft"
   ],
   "commonSource": "Dropped by Landcruisers"
  },
  "talentBooks": {
   "set": "Vagrancy",
   "domain": "Domain of Mastery: Overturned Roost",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Knight",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer (VV)",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "As an Anemo support, Jahoda's most natural artifact option is 4pc VV. However, it must be noted that Jahoda's Skill and Burst both have long cooldowns and only deal one instance of Anemo damage each. This makes VV uptime with Jahoda somewhat unreliable, especially in multi-wave fights."
    },
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "Jahoda can activate the 4pc effect of SMS to give a teamwide 60/120 EM buff depending on the team's Moonsign Level. This set is beneficial for many reaction-focused teams, especially the ones with Lunar reactions; however, other teammates can hold it in Jahoda's stead to allow her to run other buffing sets."
    },
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Jahoda's Skill hits once every 2s in Ascendant Gleam teams, which makes her a perfect holder of the set for ATK-scaling teammates."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "gives the entire team a big 120 EM buff, making it a potential option for Jahoda when 4pc VV is not as valuable (e.g. in Nefer teams)."
    },
    {
     "label": "4pc Deepwood Memories (Deepwood)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Jahoda can use 4pc Deepwood in Nefer teams, as 4pc VV and 4pc TotM are useless."
    }
   ],
   "weapons": [
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "Premium option to give Jahoda's team an EM and ATK% buff. She can quickly activate Elegy's passive thanks to her multiple Skill and Burst hits, and the weapon's ER secondary stat helps Jahoda meet her ER requirements."
    },
    {
     "label": "Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "Default option due to its advantageous Energy generation passive, which helps many teammates."
    },
    {
     "label": "Snare Hook, Rainbow Serpent's Rain Bow, End of the Line",
     "weapons": [
      "Snare Hook",
      "Rainbow Serpent's Rain Bow",
      "End of the Line"
     ],
     "note": "Weapons with ER secondary stats. Among them, Rainbow Serpent's Rain Bow improves Jahoda's healing the most with its ATK passive. However, using a more supportive weapon, such as Favonius Warbow, is preferred."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna III\""
   }
  }
 },
 {
  "id": "jean",
  "name": "Jean",
  "title": "Dandelion Knight",
  "element": "Anemo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "March 14",
  "constellation": "Leo Minor",
  "released": "2020-09-15",
  "talents": {
   "normal": "Favonius Bladework",
   "skill": "Gale Blade",
   "burst": "Dandelion Breeze"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Dandelion Seed",
   "localSpecialtySource": "Found at Mondstadt gates",
   "worldBoss": "Hurricane Seed",
   "worldBossSource": "Dropped by Lv. 30+ Anemo Hypostases",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Plume",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst ≥ Skill",
   "talentOrder": [
    [
     "burst",
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "(4VV)Indisputable BiS for Sunfire Jean and a universally solid option for support Jean. Improves Jean's personal damage while shredding enemy RES for the rest of the team."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "(4NO)If no one else in the team has 4NO and 4VV is redundant or unnecessary, Jean is a viable holder of 4NO."
    },
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "(4OHC)If a 4NO holder is already in the team and 4VV is redundant or unnecessary, Jean can hold 4OHC - notably in Xiao teams. Her Burst's initial teamwide heal easily caps Foam damage."
    }
   ],
   "weapons": [
    {
     "label": "Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "Provides plentiful CRIT Rate, and the conversion of HP to ATK is nic"
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "A strong choice for its team buffs."
    },
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Favonius practically meets all of Jean's ER requirements while lowering the"
    },
    {
     "label": "Amenoma Kageuchi",
     "weapons": [
      "Amenoma Kageuchi"
     ],
     "note": "Jean's primary craftable option for its ATK% secondary stat and Flat Energ"
    },
    {
     "label": "Skyward Blade",
     "weapons": [
      "Skyward Blade"
     ],
     "note": "A fine 5-star option that provides ER% and a little bit of CRIT Rate."
    },
    {
     "label": "Mistsplitter Reforged",
     "weapons": [
      "Mistsplitter Reforged"
     ],
     "note": "/ Haran Geppaku FutsuStat sticks for their Base ATK, CRIT secondary"
    },
    {
     "label": "Festering Desire",
     "weapons": [
      "Festering Desire"
     ],
     "note": "/ Fleuve Cendre FerrymanTwo free and good options that benefit Jean's Ski"
    },
    {
     "label": "Sapwood Blade",
     "weapons": [
      "Sapwood Blade"
     ],
     "note": "A craftable option for its high Base ATK and ER% secondary stat. Jean does no"
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "Sunfire Jean's best option. Freedom-Sworn provides the most EM out of any Swo"
    },
    {
     "label": "Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "One of Sunfire Jean's best 4-star options, providing the two stats she ne"
    },
    {
     "label": "Iron Sting",
     "weapons": [
      "Iron Sting"
     ],
     "note": "/ Toukabou ShigureF2P options with an EM secondary stat. Their passives increas"
    },
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Lower personal damage compared to the other options but helps the team's ER"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "kaedeharakazuha",
  "name": "Kaedehara Kazuha",
  "title": "Scarlet Leaves Pursue Wild Waves",
  "element": "Anemo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "The Crux",
  "birthday": "October 29",
  "constellation": "Acer Palmatum",
  "released": "2021-06-29",
  "talents": {
   "normal": "Garyuu Bladework",
   "skill": "Chihayaburu",
   "burst": "Kazuha Slash"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Sea Ganoderma",
   "localSpecialtySource": "Found in Inazuman seawater",
   "worldBoss": "Marionette Core",
   "worldBossSource": "Dropped by Lv. 30+ Maguu Kenki",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Gilded Scale",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Burst > Normal Attack = Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "normal",
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer (4VV)",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "is the artifact set that Kazuha uses in almost all of his teams. Not only does it allow him to shred enemy Elemental RES to buff his team members, but it also boosts his personal damage by buffing Swirl and Anemo damage."
    }
   ],
   "weapons": [
    {
     "label": "5★ Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "almost always outperforms other options, although Xiphos' Moonlight can perform better when Kazuha's teammates don't benefit from Freedom-Sworn's buffs."
    },
    {
     "label": "4★ Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "is one of Kazuha's top 4-star choices and arguably Kazuha's best weapon at high refinements. This weapon performs well even at R1. An ER Sands is usually unnecessary due to its passive, so Kazuha should use an EM Sands."
    },
    {
     "label": "4★ Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "is the recommended weapon for teams where Kazuha or other party members have high ER requirements. Favonius Sword benefits the entire team while still allowing you to build a lot of EM. You only need about 20% CRIT Rate to consistently trigger its passive."
    },
    {
     "label": "4★ Emberwell, Iron Sting, Toukabou Shigure",
     "weapons": [
      "Emberwell",
      "Iron Sting",
      "Toukabou Shigure"
     ],
     "note": "Kazuha's most recommended free-to-play weapons at low ER requirements. Emberwell and Iron Sting are not worth refining. Despite the small difference in performance in single-target and AoE scenarios, they perform practically the same."
    },
    {
     "label": "4★ Fleuve Cendre Ferryman",
     "weapons": [
      "Fleuve Cendre Ferryman"
     ],
     "note": "is Kazuha's best easily accessible Sword when you cannot reach ER requirements from substats alone. If you already possess a high refinement Favonius Sword, then you should still use that since its teamwide Energy generation is better."
    },
    {
     "label": "4★ Serenity's Call",
     "weapons": [
      "Serenity's Call"
     ],
     "note": "is another craftable option that performs just slightly worse than Fleuve Cendre Ferryman. If you'd rather forge instead of fish, then this is a fine option."
    },
    {
     "label": "4★ Sacrificial Sword",
     "weapons": [
      "Sacrificial Sword"
     ],
     "note": "allows Kazuha to cast another Skill, which increases his personal DPS, lowers his ER requirements, and provides him another opportunity to group enemies."
    },
    {
     "label": "3★ Dark Iron Sword",
     "weapons": [
      "Dark Iron Sword"
     ],
     "note": "is a solid free-to-play option if you cannot craft either Emberwell or Iron Sting or if you didn't get Toukabou Shigure."
    },
    {
     "label": "Dark Iron Sword",
     "weapons": [
      "Dark Iron Sword"
     ],
     "note": "is available from Chen the Sharp in Liyue Harbor near the Waypoint in the"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "lanyan",
  "name": "Lan Yan",
  "title": "Spring Woven From Jade",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Chenyu Vale",
  "birthday": "January 6",
  "constellation": "Hirundo Lazuli",
  "released": "2025-01-21",
  "talents": {
   "normal": "Black Pheasant Strides on Water",
   "skill": "Swallow-Wisp Pinion Dance",
   "burst": "Lustrous Moonrise"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Clearwater Jade",
   "localSpecialtySource": "Found in the wild",
   "worldBoss": "Gold-Inscribed Secret Source Core",
   "worldBossSource": "Dropped by Lv. 30+ Secret Source Automaton: Configuration Device",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Sunfire",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Shield Support: Skill > Burst > Character Level",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": "Shield Support",
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "Lan Yan's best set for almost all teams. Its RES Shred increases the damage of Pyro, Hydro, Electro, and Cryo teammates and its Swirl damage increase is useful when Lan Yan is on-field."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "A strong option for Wanderer / Xiao teams for its 12% Anemo DMG Bonus buff, simply provided by Lan Yan triggering Swirl."
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "Lan Yan's best set for damage due to her high proportion of Skill damage, though not typically worth using over a buffing set."
    }
   ],
   "weapons": [
    {
     "label": "Starcaller's Watch",
     "weapons": [
      "Starcaller's Watch"
     ],
     "note": "Lan Yan's best weapon. Its EM increases her personal damage and she can easily trigger its passive. When doing two Skill rotations with C6, this weapon's passive may have 50% uptime due to its 14s cooldown between triggers."
    },
    {
     "label": "Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "(TTDS)Her best general option, providing a strong 48%"
    },
    {
     "label": "Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "Provides a strong team-wide buff when with Electro teammates. Preferred in A"
    },
    {
     "label": "Wandering Evenstar",
     "weapons": [
      "Wandering Evenstar"
     ],
     "note": "Provides a team-wide Flat ATK buff if Lan Yan is on an EM build."
    },
    {
     "label": "Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "Helps Lan Yan meet her ER requirements and lowers team ER requirements. However, a buffing weapon will usually support the team more."
    },
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "A comfy option, providing healing and Energy."
    },
    {
     "label": "Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "Provides EM and refreshes Lan Yan's Skill. Lan Yan easily triggers the passive even at low refinements due to her high amount of Skill hits. In longer rotations (i.e. Neuvillette teams) before Lan Yan is C6, this weapon can allow Lan Yan to use two Skills per rotation."
    },
    {
     "label": "A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "While this weapon provides abundant EM for Lan Yan and a small EM buff for teammates, it is typically not recommended over other buffing weapons."
    },
    {
     "label": "Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "Lan Yan is able to make full use of Sacrificial Fragments' Skill reset without an on-fielder preventing her from getting field time. Not only does this provide much better shield uptime, but the damage and Swirls from an additional Skill is appreciated."
    },
    {
     "label": "A Thousand Floating Dreams/Starcaller's Watch",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "These 5-star weapons shine when on-field as their higher base stats matter more, and Lan Yan especially appreciates EM."
    },
    {
     "label": "Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "While on-field, Lan Yan can trigger its passive many times, reducing team ER requirements."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.3"
   }
  }
 },
 {
  "id": "lynette",
  "name": "Lynette",
  "title": "Elegance in the Shadows",
  "element": "Anemo",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Fontaine",
  "affiliation": "Hotel Bouffes d'ete",
  "birthday": "February 2",
  "constellation": "Felis Alba",
  "released": "2023-08-15",
  "talents": {
   "normal": "Rapid Ritesword",
   "skill": "Enigmatic Feint",
   "burst": "Magic Trick: Astonishing Shift"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Lumidouce Bell",
   "localSpecialtySource": "Found in the north of the Court of Fontaine",
   "worldBoss": "Artificed Spare Clockwork Component — Coppelia",
   "worldBossSource": "Dropped by Lv. 30+ \"Icewind Suite\"",
   "common": [
    "Meshing Gear",
    "Mechanical Spur Gear",
    "Artificed Dynamic Gear"
   ],
   "commonSource": "Dropped by Clockwork Meka"
  },
  "talentBooks": {
   "set": "Order",
   "domain": "Domain of Mastery: Chiming Recitation",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Everamber",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill ≥ Normal Attack",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill",
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "Recommended option for general usage."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "Lynette's Best-in-Slot for personal damage, especially at lower Constellations. Her Burst makes up a significant portion of her damage and she tends to build ER anyway due to her Burst's high Energy Cost."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Lynette can hold 4pc Noblesse Oblige to buff both herself and her teammates, while also benefiting from the set's Burst DMG Bonus."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Lynette's HP drain mechanic and corresponding healing lets her activate the 4pc set effect."
    },
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "VV remains a recommended set. While not as impactful for Hyperbloom as other sets, it increases her Swirl damage considerably, which is still useful in Hyperbloom-focused playstyles."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "As the go-to set for maximizing Bloom-related reaction damage, Gilded Dreams is a solid option for Lynette in Hyperbloom teams."
    },
    {
     "label": "4pc Flower of Paradise Lost",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "The best option for Hyperbloom damage, at the cost of less Swirl damage and a somewhat Resin-inefficient Domain."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Lynette's general Best-in-Slot, covering her ER requirements while also providing valuable Energy to the team."
    },
    {
     "label": "Sacrificial Sword",
     "weapons": [
      "Sacrificial Sword"
     ],
     "note": "An alternative to Favonius Sword that emulates the effect of her C4. Refinements allow her to use its passive more consistently in shorter rotations."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "Can be a good option for teams that appreciate its teamwide ATK% and buffs to Normal/Charged/Plunging Attacks. It is also the best choice for Transformative Reaction damage."
    },
    {
     "label": "Fleuve Cendre Ferryman",
     "weapons": [
      "Fleuve Cendre Ferryman"
     ],
     "note": "Free option that provides a large amount of ER% and a modest Skill CRIT Rate buff."
    },
    {
     "label": "Amenoma Kageuchi",
     "weapons": [
      "Amenoma Kageuchi"
     ],
     "note": "Craftable option that lowers her ER requirements and provides some ATK%."
    },
    {
     "label": "Skyward Blade, Skyrider Sword",
     "weapons": [
      "Skyward Blade",
      "Skyrider Sword"
     ],
     "note": "Energy Recharge stat sticks with negligible passives."
    },
    {
     "label": "5-Star CRIT Swords",
     "weapons": [
      "Mistsplitter Reforged",
      "Haran Geppaku Futsu",
      "Light of Foliar Incision",
      "Uraku Misugiri",
      "Absolution"
     ],
     "note": "Primordial Jade Cutter, Mistsplitter Reforged, Haran Geppaku Futsu, Light of Foliar Incision, Uraku Misugiri, Absolution"
    },
    {
     "label": "Wolf-Fang",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "A decent choice for Battle Pass buyers, having performance that trails just behind 5-star CRIT weapons."
    },
    {
     "label": "Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "A free-to-play damage-focused option for when Lynette has low ER requirements. Since this weapon grants 25% Bond of Life on using Skill, and Lynette heals herself for 25% of her Max HP when using Skill, she'll always heal the Bond and get the buff immediately."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "The best choice for raw Swirl and Hyperbloom damage. Its passive can increase the damage of ATK-scaling teammates like Xingqiu."
    },
    {
     "label": "Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "A potent option that gives both EM and ER%, while also helping her teammates fulfill their ER requirements."
    },
    {
     "label": "Iron Sting, Toukabou Shigure",
     "weapons": [
      "Iron Sting",
      "Toukabou Shigure"
     ],
     "note": "EM stat sticks that can be used for this reason, assuming Lynette's ER requirements have already been met."
    },
    {
     "label": "Sapwood Blade",
     "weapons": [
      "Sapwood Blade"
     ],
     "note": "Gives a mix of both ER% and EM, although picking up the passive's Leaf may be impractical or even impossible to do in combat."
    },
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Covers her ER requirements while also providing valuable Energy to the team with its passive. However, it can be difficult to trigger its passive without substantial CRIT Rate investment."
    },
    {
     "label": "Fleuve Cendre Ferryman",
     "weapons": [
      "Fleuve Cendre Ferryman"
     ],
     "note": "Free option that provides a large amount of ER% and a modest Skill CRIT Rate Buff."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.7"
   }
  }
 },
 {
  "id": "prune",
  "name": "Prune",
  "title": "Childlike Dreams Cherished",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Mondstadt",
  "birthday": "November 20",
  "constellation": "Turris Venefica",
  "released": "2026-05-19",
  "talents": {
   "normal": "Badaboom! Hexbuster Hammer",
   "skill": "Ring-A-Ding-Ding! Hexhunter Chime",
   "burst": "The Bell Tolls! The Hunt Is On!"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Winter Icelea",
   "localSpecialtySource": "Found at the Pillar of Embla",
   "worldBoss": "Radiant Antler",
   "worldBossSource": "Dropped by Lv. 30+ Frostnight Herras",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mask of the Virtuous Doctor",
   "source": "Lv. 70+ The Doctor"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level >> Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": ""
    },
    {
     "label": "4pc Celestial Gift",
     "sets": [
      "Celestial Gift"
     ],
     "note": ""
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": ""
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "In Anemo teams, if another character already holds 4pc Celestial, Prune can consider these sets instead to provide further buffs."
    }
   ],
   "weapons": [
    {
     "label": "5★ ATK Catalysts",
     "weapons": [
      "Crane's Echoing Call",
      "Skyward Atlas",
      "Memory of Dust",
      "Vivid Notions",
      "Cashflow Supervision"
     ],
     "note": "Angelos' Heptades, Crane's Echoing Call, Skyward Atlas, Memory of Dust, Vivid Notions, Cashflow Supervision"
    },
    {
     "label": "4★ Oathsworn Eye",
     "weapons": [
      "Oathsworn Eye"
     ],
     "note": ""
    },
    {
     "label": "Oathsworn Eye",
     "weapons": [
      "Oathsworn Eye"
     ],
     "note": "is Prune's general best 4-star option. It has a high Base ATK for a 4-star w"
    },
    {
     "label": "4★ Flowing Purity",
     "weapons": [
      "Flowing Purity"
     ],
     "note": "As a craftable Catalyst, Flowing Purity is a more accessible version of Oathsworn Eye without the ER passive. It is one of Prune's best 4-star options to meet the 4000 ATK threshold, especially in low ER requirement scenarios."
    },
    {
     "label": "4★ Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "performs a bit better than Flowing Purity in high ER requirement scenarios. In terms of team DPS, it can also pull ahead in Electro teams, even if its passive uptime is not great."
    },
    {
     "label": "4★ Wine and Song",
     "weapons": [
      "Wine and Song"
     ],
     "note": "R5 Wine and Song fares a bit lower than Hakushin Ring and a bit higher than Flowing Purity when Prune has high ER requirements. However, it requires you to dash after her Burst to activate its passive that gives her an ATK% buff for 5s."
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "can be considered if it is hard to meet Prune's ER requirements from artifacts alone, or if her teammates appreciate the additional particles. However, these scenarios are rare in her common teams."
    },
    {
     "label": "3★ Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": ""
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VII\""
   }
  }
 },
 {
  "id": "sayu",
  "name": "Sayu",
  "title": "Mujina Ninja",
  "element": "Anemo",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Inazuma",
  "affiliation": "Shuumatsuban",
  "birthday": "October 19",
  "constellation": "Nyctereutes Minor",
  "released": "2021-08-10",
  "talents": {
   "normal": "Shuumatsuban Ninja Blade",
   "skill": "Yoohoo Art: Fuuin Dash",
   "burst": "Yoohoo Art: Mujina Flurry"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Crystal Marrow",
   "localSpecialtySource": "Found on Yashiori Island",
   "worldBoss": "Marionette Core",
   "worldBossSource": "Dropped by Lv. 30+ Maguu Kenki",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Light",
   "domain": "Domain of Mastery: Vine-Infested Ruins",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Gilded Scale",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer (4VV)",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "For both on-field and off-field builds, 4VV is indisputably Sayu's best set, and by quite a large margin. Not only does this set increase team damage through Elemental RES Shred, but it also increases Sayu's own Swirl damage."
    },
    {
     "label": "4pc Deepwood Memories (4DM)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Viable if Sayu is used in a Bloom team (including Hyperbloom and Burgeon) or for an on-field Dendro DPS. Note that the 4DM set bonus can be activated while Sayu is off-field."
    },
    {
     "label": "4pc Noblesse Oblige (4NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Not a bad set for the teamwide ATK% buff, although Sayu may be an inconsistent holder due to her expensive Burst. Additionally, Sayu's Burst will inconsistently snapshot her own 4NO ATK% buff (see the KQM Library for more)."
    },
    {
     "label": "4pc Ocean-Hued Clam (4OHC)",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "An odd choice, but can allow off-field Burst support Sayu to deal a surprisingly large amount of damage."
    }
   ],
   "weapons": [
    {
     "label": "Skyward Pride",
     "weapons": [
      "Skyward Pride"
     ],
     "note": "While the vacuum blades from the passive are irrelevant, its high Base ATK and the little bit of ER% it gives make it a good weapon for Sayu."
    },
    {
     "label": "Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "Although Favonius requires Sayu to build some CRIT Rate, it makes Bursting every rotation significantly more achievable and is one of her best choices for off-field Burst support. Note that the passive will not trigger off-field."
    },
    {
     "label": "Katsuragikiri Nagamasa",
     "weapons": [
      "Katsuragikiri Nagamasa"
     ],
     "note": "An overall solid choice due to its F2P accessibility as a craftable, its ER% secondary stat, and its passive that refunds Flat Energy and gives Skill DMG Bonus. On-field Sayu is able to trigger the passive twice if she rolls for her entire 10s duration (since the passive has a 10s cooldown)."
    },
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "For players looking to maximize on-field Sayu's personal damage, the infamous Serpent Spine provides a strong CRIT Rate and DMG% boost."
    },
    {
     "label": "Luxurious Sea-Lord / Akuoumaru",
     "weapons": [
      "Luxurious Sea-Lord"
     ],
     "note": "While lacking ER, these weapons give a healthy amount of ATK and Burst DMG Bonus. Akuoumaru's DMG Bonus is based on the team's total Energy Cost, which complements Sayu's already high Energy Cost. Sea-Lord is an event-limited but F2P option. If ER requirements are met, both are viable for off-field Burst support and on-field driver Sayu."
    },
    {
     "label": "Sacrificial Greatsword",
     "weapons": [
      "Sacrificial Greatsword"
     ],
     "note": "Being able to use Sayu's Skill a second time will help with Sayu's ER needs, but this comes at the cost of more field time. Additionally, the passive of this weapon only triggers on Sayu's Kick, not the rolling."
    },
    {
     "label": "Makhaira Aquamarine",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "If Energy is not an issue, Aquamarine allows Sayu to focus on building EM while providing both herself and the team with a valuable ATK buff."
    },
    {
     "label": "Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "F2P but event-limited, Mailed Flower provides both EM and ATK for Sayu. A solid option provided that ER is not an issue."
    },
    {
     "label": "Rainslasher / Bloodtainted Greatsword",
     "weapons": [
      "Rainslasher"
     ],
     "note": "Simple, straightforward, and usable EM stat sticks."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "shikanoinheizou",
  "name": "Shikanoin Heizou",
  "title": "Analytical Harmony",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Inazuma",
  "affiliation": "Tenryou Commission",
  "birthday": "July 24",
  "constellation": "Cervus Minor",
  "released": "2022-07-13",
  "talents": {
   "normal": "Fudou Style Martial Arts",
   "skill": "Heartstopper Strike",
   "burst": "Windmuster Kick"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Onikabuto",
   "localSpecialtySource": "Found on Narukami Island",
   "worldBoss": "Runic Fang",
   "worldBossSource": "Dropped by Lv. 30+ Ruin Serpents",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Transience",
   "domain": "Domain of Mastery: Reign of Violet",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "The Meaning of Aeons",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Quickswap Support: Skill > Burst > NA",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": "Quickswap Support",
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer (VV)",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "4pc Viridescent Venerer is by far Heizou's most recommended set since it boosts his teammates' damage. It is Heizou's second-best set in terms of personal damage."
    },
    {
     "label": "Thundersoother",
     "sets": [
      "Thundersoother"
     ],
     "note": "These are Heizou's best sets for personal damage as long as a Pyro or Elect"
    }
   ],
   "weapons": [
    {
     "label": "Skyward Atlas",
     "weapons": [
      "Skyward Atlas"
     ],
     "note": "is Heizou's BiS weapon for an ADC build."
    },
    {
     "label": "Kagura's Verity",
     "weapons": [
      "Kagura's Verity"
     ],
     "note": "is a good option, but obtaining 3 stacks on its passive requires a minimum of 30s of combat time."
    },
    {
     "label": "The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "is Heizou's best 4-star weapon. Its randomized passive with poor uptime can result in quite a lot of variance, but on average it performs quite well."
    },
    {
     "label": "Lost Prayer to the Sacred Winds",
     "weapons": [
      "Lost Prayer to the Sacred Winds"
     ],
     "note": "A good 5-star stat stick. Heizou cannot make full use of its passive in a quickswap playstyle."
    },
    {
     "label": "Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "At R3+, Sacrificial Fragments lets Heizou use his Skill an additional time per rotation. It slightly extends rotations, but the additional Skill use still results in higher damage."
    },
    {
     "label": "Solar Pearl",
     "weapons": [
      "Solar Pearl"
     ],
     "note": "Heizou can proc both of Solar Pearl's passive effects, but he generally ends up only having buffed Skills and Bursts in quickswap playstyles. Refinements are not worth buying."
    },
    {
     "label": "Mappa Mare",
     "weapons": [
      "Mappa Mare"
     ],
     "note": "is Heizou's best F2P option on an ADC build. It is also a noteworthy weapon for an EM build in a driver playstyle, making it an attractive option if you play Heizou in a variety of playstyles."
    },
    {
     "label": "Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "is Heizou's best option for an EM build. At R3+, its passive lets Heizou use his Skill an additional time per rotation."
    },
    {
     "label": "Magic Guide",
     "weapons": [
      "Magic Guide"
     ],
     "note": "is a decent F2P option in Electro-Charged teams because of its EM stat and passive effect. It is a 3-star weapon that is easily obtained through wishes."
    },
    {
     "label": "Mappa Mare",
     "weapons": [
      "Mappa Mare"
     ],
     "note": "provides less EM than Magic Guide, but its solid performance in an ADC build can make it an efficient weapon to use if you want to play Heizou in both an ADC and EM build."
    },
    {
     "label": "Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "TTDS is a great option for buffing ATK-scaling DPS units in teams with fixed rotations."
    },
    {
     "label": "Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "is a fantastic craftable weapon for Electro-Charged teams since it buffs both Electro and Hydro party members."
    },
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "can be an option in teams without a healer, while also lowering Heizou's ER requirements. In longer rotations, Prototype Amber can allow two Bursts per rotation."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "3.8"
   }
  }
 },
 {
  "id": "sucrose",
  "name": "Sucrose",
  "title": "Harmless Sweetie",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "November 26",
  "constellation": "Ampulla",
  "released": "2020-09-15",
  "talents": {
   "normal": "Wind Spirit Creation",
   "skill": "Astable Anemohypostasis Creation - 6308",
   "burst": "Forbidden Creation - Isomer 75 / Type II"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Windwheel Aster",
   "localSpecialtySource": "Found near the Statue of The Seven at Windrise",
   "worldBoss": "Hurricane Seed",
   "worldBossSource": "Dropped by Lv. 30+ Anemo Hypostases",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Spirit Locket of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Level 90 >> (Skill > Burst > Normal Attack)",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer (VV)",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "Sucrose should generally hold 4pc VV to bolster her own damage and shred enemy Elemental RES. No other artifact set comes close to its damage and utility."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "Sucrose can provide a 12% Anemo DMG Bonus if you use her to battery Anemo carries, provided you can trigger a reaction on her. However, 4pc VV is usually preferred if there is another teammate like Furina who has high personal damage."
    },
    {
     "label": "4pc Deepwood Memories / 4pc Instructor / 4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Sucrose can hold any of these sets in Dendro teams, depending on what sets other teammates already hold, since Dendro cannot be Swirled."
    }
   ],
   "weapons": [
    {
     "label": "5★ Sunny Morning Sleep-In",
     "weapons": [
      "Sunny Morning Sleep-In"
     ],
     "note": "Best for on-field driver Sucrose."
    },
    {
     "label": "Sunny Morning Sleep-In",
     "weapons": [
      "Sunny Morning Sleep-In"
     ],
     "note": "provides Sucrose with a large amount of personal EM with its passiv"
    },
    {
     "label": "4★ Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "provides high EM and another Skill charge. This results in more Anemo application, grouping, and particle generation, which lowers Sucrose's ER requirements."
    },
    {
     "label": "5★ A Thousand Floating Dreams / Starcaller's Watch / Nightweaver's Looking Glass",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "These 5-star EM catalysts perform similarly to each other and Sacrificial Fragments, but lack the utility offered by the additional Skill use from Sacrificial Fragments."
    },
    {
     "label": "4★ Wandering Evenstar",
     "weapons": [
      "Wandering Evenstar"
     ],
     "note": "provides an ATK% buff to the entire team and doesn't require strict rotations (as opposed to TTDS). Its EM secondary stat is also appreciated."
    },
    {
     "label": "4★ Etherlight Spindlelute / Blackmarrow Lantern",
     "weapons": [
      "Etherlight Spindlelute"
     ],
     "note": "These F2P 4-star weapons both provide Sucrose with a large amount of EM. However, they are less viable than the options mentioned above."
    },
    {
     "label": "Blackmarrow Lantern",
     "weapons": [
      "Blackmarrow Lantern"
     ],
     "note": "'s Bloom DMG Bonus does not apply to any of Sucrose's Hyperbloom damage"
    },
    {
     "label": "3★ Magic Guide",
     "weapons": [
      "Magic Guide"
     ],
     "note": "possesses an EM secondary stat; while it performs worse than the other options, it is still perfectly viable in either playstyle."
    },
    {
     "label": "3★ Thrilling Tales of Dragon Slayers (TTDS)",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "R5 TTDS is one of Sucrose's best options for buffing an ATK-scaling DPS."
    },
    {
     "label": "4★ Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "R5 Hakushin Ring is a competitive option in teams with Electro characters, especially Aggravate."
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "is viable, but often falls behind due to other weapons being more useful and other teammates being more suited to hold Favonius weapons. In any case, it can help alleviate ER requirements for Sucrose's teammates. Some CRIT Rate substats are necessary to trigger the passive reliably, but you should still use an EM Circlet."
    },
    {
     "label": "4★ Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "R5 Prototype Amber can be used if you struggle to survive in a team without a healer, or to stack Fanfare quicker for Furina. It grants a small amount of teamwide healing, but it overall hinders her ability to buff the team."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VI\""
   }
  }
 },
 {
  "id": "varka",
  "name": "Varka",
  "title": "Knight of Boreas",
  "element": "Anemo",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "February 17",
  "constellation": "Lupus Majoris",
  "released": "2026-02-24",
  "talents": {
   "normal": "Favonius Bladework: Dancing Radiance",
   "skill": "Windbound Execution",
   "burst": "Northwind Avatar"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Wolfhook",
   "localSpecialtySource": "Found in Wolvendom",
   "worldBoss": "Prismatic Severed Tail",
   "worldBossSource": "Dropped by Lv. 30+ Radiant Moongeckos",
   "common": [
    "Broken Drive Shaft",
    "Reinforced Drive Shaft",
    "Precision Drive Shaft"
   ],
   "commonSource": "Dropped by Landcruisers"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Rook",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Character Level",
   "talentOrder": [
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal",
    "burst"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc A Day Carved From Rising Winds (Rising Winds)",
     "sets": [
      "A Day Carved From Rising Winds"
     ],
     "note": "Varka's best-in-slot set. It provides a massive unconditional ATK% buff and an additional 20% CRIT Rate when he completes his Witch's Homework, due to Varka being a Hexerei character."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Varka's second-best option when paired with Furina. It provides a massive CRIT Rate buff along with Normal and Charged Attack DMG Bonus. However, it is exclusive to team compositions featuring Furina to drain HP and trigger the 4pc effect, which further restricts Varka's already limited team-building options."
    },
    {
     "label": "4pc Scarlet Proof (SP)",
     "sets": [
      "Scarlet Proof"
     ],
     "note": "Varka's second-best set in SSW teams. While its 2pc ATK% and 4pc CRIT Rate buffs are similar to the Rising Winds set, the 40% Stellar Swirl DMG Bonus from Scarlet Proof's 4pc effect falls short of the 25% ATK provided by Rising Winds. This is because Varka still mainly deals Talent damage even in SSW teams."
    },
    {
     "label": "4pc Shimenawa's Reminiscence",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": "Varka's general second-best option. It offers a significant DMG Bonus to his Normal and Charged Attacks, and the associated Energy drain does not negatively affect his standard gameplay. It is recommended to use Varka's special Charged Attack with this set since it buffs his CA DMG."
    },
    {
     "label": "4pc Desert Pavilion Chronicle (DPC)",
     "sets": [
      "Desert Pavilion Chronicle"
     ],
     "note": "A good transitional set which buffs Varka's Normal Attack and Charged Attack damage. It can only be used if you already have it and is not recommended to farm. In order to fully utilise this set's passive, it is recommended to perform an N1C at the beginning of Varka's combos and to use his special Charged Attack."
    },
    {
     "label": "4pc Blizzard Strayer / Heart of Depth / Nymph's Dream / Lavawalker / Thundersoother",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "Niche sets for his double Element teams. These are significantly less flexible and worse than 4pc Rising Winds or Shimenawa."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "An easy option to obtain that buffs Varka's Normal Attacks. Since the majority of Varka's damage comes from his Skill state's Normal Attacks, this set is a good alternative for those who are still farming 4pc Rising Winds."
    }
   ],
   "weapons": [
    {
     "label": "5★ Gest of the Mighty Wolf",
     "weapons": [
      "Gest of the Mighty Wolf"
     ],
     "note": "Varka's signature weapon, and his best-in-slot. It offers a significant boost to Attack SPD, CRIT Rate, a stacking DMG Bonus, and extra CRIT DMG when he is partnered with Hexerei teammates."
    },
    {
     "label": "5★ A Thousand Blazing Suns, Beacon of the Reed Sea, Redhorn Stonethresher",
     "weapons": [
      "A Thousand Blazing Suns",
      "Beacon of the Reed Sea",
      "Redhorn Stonethresher",
      "A Teaspoon of Transcendence",
      "Verdict"
     ],
     "note": "These weapons serve as Varka's second best options. They provide desirable stats like CRIT and ATK%, along with passives that he can utilize to some extent as well."
    },
    {
     "label": "4★ Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "Varka's best 4-star option. In teams with many ATK buffs, at high refinements, it can even compete with Thousand Blazing Suns for the second-best ranking, offering high CRIT Rate and a massive DMG Bonus. However, it may be difficult to maintain its passive without a shielder."
    },
    {
     "label": "5★ The Unforged, Wolf's Gravestone, Fang of the Mountain King",
     "weapons": [
      "The Unforged",
      "Wolf's Gravestone",
      "Fang of the Mountain King"
     ],
     "note": "These are other good 5-star Claymores that offer a lot of ATK% but little to no CRIT, and thus fall behind 5-star CRIT Claymores in teams with Bennett or Nicole. In teams with fewer ATK buffs, these weapons perform better."
    },
    {
     "label": "4★ Talking Stick",
     "weapons": [
      "Talking Stick"
     ],
     "note": "It offers CRIT Rate and can provide either an ATK% or an Elemental DMG% buff when Varka is affected by an Element. The ATK% buff is reliably activated in teams that include Bennett, while the Elemental DMG% buff depends on the specific enemy encounter, making it unreliable in many cases."
    },
    {
     "label": "4★ Blackcliff Slasher",
     "weapons": [
      "Blackcliff Slasher"
     ],
     "note": "A reliable CRIT stat stick that Varka can use if you don't have any of the BP weapons. It has a high CRIT DMG secondary stat and an ATK% passive that is only useful in multi-target scenarios. Blackcliff can be considered as Varka's general best free option."
    },
    {
     "label": "4★ Tidal Shadow",
     "weapons": [
      "Tidal Shadow"
     ],
     "note": "has decent performance and can compete with a low refinement Serpent Spine in teams with healing and few ATK buffs. However, without either of those conditions, its performance plummets. Note that triggering this Claymore's passive with Bennett alone is unreliable since he doesn't heal Varka if he is already above 70% HP."
    },
    {
     "label": "4★ Blade of Atonement",
     "weapons": [
      "Blade of Atonement"
     ],
     "note": "In SSW teams, this craftable weapon performs better than Tidal Shadow without a healer. Outside of this, it should not be used."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "venti",
  "name": "Venti",
  "title": "Windborne Bard",
  "element": "Anemo",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Mondstadt",
  "birthday": "June 16",
  "constellation": "Carmen Dei",
  "released": "2020-09-15",
  "talents": {
   "normal": "Divine Marksmanship",
   "skill": "Skyward Sonnet",
   "burst": "Wind's Grand Ode"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Cecilia",
   "localSpecialtySource": "Found on Starsnatch Cliff",
   "worldBoss": "Hurricane Seed",
   "worldBossSource": "Dropped by Lv. 30+ Anemo Hypostases",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tail of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Off-Field Support (EM build): Level 90 >>> Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": "Off-Field Support (EM build)",
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer (VV)",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "Uncontested BiS in the vast majority of scenarios. The whopping 60% Swirl DMG Bonus maximizes Venti's reaction damage, while the 40% RES Shred for the Swirled Element buffs his teammates."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "In Anemo Hypercarry teams where Venti runs alongside an on-field Anemo DPS like Wanderer, he can use this set to provide 12% Anemo DMG Bonus by Swirling any Element, whether on or off-field."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "A niche option for teams with a second Anemo who is a better holder of 4pc VV than Venti (e.g. Mizuki)."
    }
   ],
   "weapons": [
    {
     "label": "5★ Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "All builds."
    },
    {
     "label": "5★ The Daybreak Chronicles",
     "weapons": [
      "The Daybreak Chronicles"
     ],
     "note": "All builds."
    },
    {
     "label": "5★ Astral Vulture's Crimson Plumage, Polar Star, Aqua Simulacra, Hunter's Path",
     "weapons": [
      "Astral Vulture's Crimson Plumage",
      "Polar Star",
      "Aqua Simulacra",
      "Hunter's Path"
     ],
     "note": "All builds."
    },
    {
     "label": "5★ Thundering Pulse, The First Great Magic, Skyward Harp",
     "weapons": [
      "Thundering Pulse",
      "The First Great Magic",
      "Skyward Harp"
     ],
     "note": "CRIT and Lunar-Charged builds."
    },
    {
     "label": "4★ The Stringless",
     "weapons": [
      "The Stringless"
     ],
     "note": "All builds."
    },
    {
     "label": "4★ Mouun's Moon, Alley Hunter",
     "weapons": [
      "Mouun's Moon",
      "Alley Hunter"
     ],
     "note": "CRIT build."
    },
    {
     "label": "Mouun's Moon",
     "weapons": [
      "Mouun's Moon"
     ],
     "note": "is a powerful gacha weapon that scales very well with refinements, and can ov"
    },
    {
     "label": "4★ Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "All builds."
    },
    {
     "label": "4★ Cloudforged, Windblume Ode",
     "weapons": [
      "Cloudforged",
      "Windblume Ode"
     ],
     "note": "EM and Lunar-Charged builds."
    },
    {
     "label": "4★ Song of Stillness, Chain Breaker",
     "weapons": [
      "Song of Stillness",
      "Chain Breaker"
     ],
     "note": "CRIT build."
    },
    {
     "label": "3★ Raven Bow",
     "weapons": [
      "Raven Bow"
     ],
     "note": "EM build."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna V\""
   }
  }
 },
 {
  "id": "vesna",
  "name": "Vesna",
  "title": "Snowy Banquet's Sharp Blade",
  "element": "Anemo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Druzhna",
  "birthday": "February 4",
  "constellation": "Amentum Vernum",
  "released": "2026-09-22",
  "talents": {
   "normal": "Vila Blade Dance",
   "skill": "The Art of Victory",
   "burst": "For the Tsaritsa!"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Golden Fern",
   "localSpecialtySource": "Found in Flamefeather Valley",
   "worldBoss": "Vagabond's Cracked Armor",
   "worldBossSource": "Dropped by Lv. 30+ Guardian Blade of Drifting Snow",
   "common": [
    "Ethereal Glimmershard",
    "Ethereal Crystal",
    "Ethereal Crystalscale Stone"
   ],
   "commonSource": "Dropped by Fae of Crystalline Flesh"
  },
  "talentBooks": {
   "set": "Glory",
   "domain": "Domain of Mastery: Shared Vision",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Profaned Sprout",
   "source": "Lv. 70+ Il Dottore"
  },
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "wanderer",
  "name": "Wanderer",
  "title": "Eons Adrift",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Sumeru",
  "affiliation": "None",
  "birthday": "January 3",
  "constellation": "Peregrinus",
  "released": "2022-12-06",
  "talents": {
   "normal": "Yuuban Meigen",
   "skill": "Hanega: Song of the Wind",
   "burst": "Kyougen: Five Ceremonial Plays"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Rukkhashava Mushrooms",
   "localSpecialtySource": "Found in the Ashavan Realm",
   "worldBoss": "Perpetual Caliber",
   "worldBossSource": "Dropped by Lv. 30+ Aeonblight Drakes",
   "common": [
    "Old Handguard",
    "Kageuchi Handguard",
    "Famed Handguard"
   ],
   "commonSource": "Dropped by Nobushi"
  },
  "talentBooks": {
   "set": "Praxis",
   "domain": "Domain of Mastery: Basket of Discipline",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Daka's Bell",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "C0-C1: Normal Attack ≥ Skill > Burst",
   "talentOrder": [
    [
     "normal",
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": "C0-C1",
   "artifacts": [
    {
     "label": "4pc Desert Pavilion Chronicle",
     "sets": [
      "Desert Pavilion Chronicle"
     ],
     "note": "(DPC) is Wanderer's general Best-in-Slot artifact. It gives Normal Attack SPD and a 40% DMG Bonus to all of his Normal and Charged Attacks, which make up the majority of his damage."
    },
    {
     "label": "4pc Shimenawa's Reminiscence",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": "(SR) is Wanderer's most Resin-efficient option if you're willing to play around its Energy consumption effect. It is only a minor DPS loss compared to 4pc DPC."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "is the recommended set to farm for Wanderer in teams with Furina. It provides a nice Normal and Charged Attack DMG Bonus with its 2pc effect and a great CRIT Rate boost with its 4pc effect. However, Wanderer's CRIT Rate Ascension paired with a CRIT Rate Catalyst may cause him to overcap CRIT Rate."
    },
    {
     "label": "4pc Echoes of an Offering",
     "sets": [
      "Echoes of an Offering"
     ],
     "note": "is not recommended at high ping (>100ms). It performs worse than 4pc DPC and 4pc SR even at low ping, so you should avoid using it. However, this set becomes one of Wanderer's best options at C6 due to his added Normal Attack instances on each input."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "2pc Bonuses: ATK%, Anemo DMG%, Marechaussee Hunter"
    }
   ],
   "weapons": [
    {
     "label": "Tulaytullah's Remembrance",
     "weapons": [
      "Tulaytullah's Remembrance"
     ],
     "note": "is Wanderer's Best-in-Slot weapon. You should use N3 combos with this weapon; it performs worse for combos with more Charged Attacks."
    },
    {
     "label": "Cashflow Supervision",
     "weapons": [
      "Cashflow Supervision"
     ],
     "note": "provides the same Base ATK and CRIT value as Tulaytullah's, but its passive's Normal and Charged Attack DMG% buff requires Wanderer's HP to increase or decrease. As such, it is best used in teams with Furina and is otherwise a solid stat stick."
    },
    {
     "label": "The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "is a solid option for Wanderer; however, he sadly doesn't benefit from the EM buff as much as other Catalyst users do. If you love resetting Abyss, you can shoot for the other two buffs for higher performance."
    },
    {
     "label": "Flowing Purity",
     "weapons": [
      "Flowing Purity"
     ],
     "note": "is Wanderer's best free option. It provides a great Elemental DMG% buff after using his Skill, so do not use Wanderer's Burst before Skill."
    },
    {
     "label": "Tome of the Eternal Flow",
     "weapons": [
      "Tome of the Eternal Flow"
     ],
     "note": "is a good stat stick. When Wanderer can activate its passive (in Furina teams), he should spam Charged Attacks to make the most of the passive's buff."
    },
    {
     "label": "Kagura's Verity",
     "weapons": [
      "Kagura's Verity"
     ],
     "note": "is a solid stat stick. However, Wanderer does not make good use of its passive's Skill DMG Bonus."
    },
    {
     "label": "Skyward Atlas",
     "weapons": [
      "Skyward Atlas"
     ],
     "note": "is a solid 5-star weapon available on the Standard Banner. It provides a lot of ATK% stats, which benefit Wanderer even in teams with Bennett."
    },
    {
     "label": "Solar Pearl",
     "weapons": [
      "Solar Pearl"
     ],
     "note": "Obtainable through the Battle Pass."
    },
    {
     "label": "Solar Pearl",
     "weapons": [
      "Solar Pearl"
     ],
     "note": "is often compared to Widsith in terms of damage, as they perform similarly on"
    },
    {
     "label": "Memory of Dust",
     "weapons": [
      "Memory of Dust"
     ],
     "note": "provides a huge amount of ATK%, which makes it great in teams without many ATK buffs. In teams with external ATK buffs (notably, Bennett), this weapon ranks significantly lower."
    },
    {
     "label": "Dodoco Tales",
     "weapons": [
      "Dodoco Tales"
     ],
     "note": "The event-exclusive Dodoco Tales is surprisingly strong on Wanderer. Use 2 Normal Attacks evenly distributed throughout Wanderer's airtime to retain the buff from the passive."
    },
    {
     "label": "Blackcliff Agate",
     "weapons": [
      "Blackcliff Agate"
     ],
     "note": "Obtainable in Paimon's Bargains."
    },
    {
     "label": "Blackcliff Agate",
     "weapons": [
      "Blackcliff Agate"
     ],
     "note": "is a good weapon for Wanderer that performs best in multi-target scenario"
    },
    {
     "label": "Ballad of the Boundless Blue",
     "weapons": [
      "Ballad of the Boundless Blue"
     ],
     "note": "is an event-exclusive weapon obtained from Version 4.1."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.6"
   }
  }
 },
 {
  "id": "xianyun",
  "name": "Xianyun",
  "title": "Passerine Herald",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Mt. Aocang",
  "birthday": "April 11",
  "constellation": "Grus Serena",
  "released": "2024-01-30",
  "talents": {
   "normal": "Word of Wind and Flower",
   "skill": "White Clouds at Dawn",
   "burst": "Stars Gather at Dusk"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Clearwater Jade",
   "localSpecialtySource": "Found in the wild",
   "worldBoss": "Cloudseam Scale",
   "worldBossSource": "Dropped by Lv. 30+ Solitary Suanni",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Eye of the Maelstrom",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "is one of Xianyun's best artifact sets. If the team lacks a Cryo, Electro, Hydro, or Pyro DPS unit (on-field or off-field), then opt for another set."
    },
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "is one of Xianyun's best options since she deals good damage with the bubble. However, its value decreases a bit as you invest more into the on-field Plunging Attack DPS unit."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "is a great option if no one else on the team can hold it. This set performs better with higher investment into the Plunging Attack DPS unit. In Xiao teams, you should prioritize 4pc Noblesse Oblige over 4pc Viridescent Venerer."
    },
    {
     "label": "4pc Song of Days Past",
     "sets": [
      "Song of Days Past"
     ],
     "note": "is a good option should you have it. However, 4pc Ocean-Hued Clam almost always performs better since its bubble damage is greater than this artifact set's buff."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "helps reach Xianyun's ER requirements while buffing her Burst damage. However, Xianyun's personal damage contribution is very low relative to her team, so any of the options above are often better."
    },
    {
     "label": "4pc Maiden Beloved",
     "sets": [
      "Maiden Beloved"
     ],
     "note": "maximizes Xianyun's healing, but it is not worth using since Xianyun already heals enough. Any other option results in higher team damage."
    }
   ],
   "weapons": [
    {
     "label": "Crane's Echoing Call",
     "weapons": [
      "Crane's Echoing Call"
     ],
     "note": "is Xianyun's Best-in-Slot option. It possesses the highest Base ATK of any Catalyst (741 at Level 90), buffs the team's Plunging Attacks for 20s, and significantly reduces Xianyun's ER requirements."
    },
    {
     "label": "Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "is a fantastic option for Xianyun as it lowers her ER requirements as well as her team's ER requirements."
    },
    {
     "label": "Oathsworn Eye",
     "weapons": [
      "Oathsworn Eye"
     ],
     "note": "is a 4-star event-exclusive Catalyst released in Version 2.5."
    },
    {
     "label": "5-Star ATK Catalysts",
     "weapons": [
      "Skyward Atlas",
      "Cashflow Supervision"
     ],
     "note": "Memory of Dust, Skyward Atlas, Cashflow Supervision"
    },
    {
     "label": "Flowing Purity",
     "weapons": [
      "Flowing Purity"
     ],
     "note": "is a craftable 4-star Catalyst from Fontaine which possesses the exact same stats as Oathsworn Eye, except its passive is mostly useless. A good free option if you weren't able to obtain Oathsworn Eye."
    },
    {
     "label": "Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "(TTDS) performs on par with Oathsworn Eye or Flowing Purity. Its low Base ATK makes Xianyun's Plunging Attack buff considerably worse, but its passive's massive ATK% buff to Xiao makes up for the loss. However, if Xiao has 4pc Vermillion Hereafter equipped, TTDS performs worse."
    },
    {
     "label": "Other 5-Star Catalysts",
     "weapons": [
      "Flowing Purity",
      "Oathsworn Eye"
     ],
     "note": "possess a high enough Base ATK stat that they perform on par with Oathsworn Eye, Flowing Purity, and TTDS despite not having ATK% secondary stats. Nonetheless, Oathsworn Eye helps lower Xianyun's ER requirements, which is better than any of these weapons' passives."
    },
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "at R5 helps reduce Xianyun's ER requirements thanks to its passive. It provides additional teamwide healing, but this is often unnecessary since Xianyun already heals so much (even in teams with Furina)."
    },
    {
     "label": "Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "is a niche pick for Xianyun's teams with Electro units. It possesses a decent Base ATK stat and a much-appreciated ER% secondary stat."
    },
    {
     "label": "Ballad of the Boundless Blue, Wine and Song",
     "weapons": [
      "Ballad of the Boundless Blue",
      "Wine and Song"
     ],
     "note": "These Catalysts have the same Base ATK and ER% secondary stat as Hakushin Ring, except their passives are always useless for Xianyun. These are not recommended to use over other options unless you're in a pinch."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.7"
   }
  }
 },
 {
  "id": "xiao",
  "name": "Xiao",
  "title": "Vigilant Yaksha",
  "element": "Anemo",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Liyue Adeptus",
  "birthday": "April 17",
  "constellation": "Alatus Nemeseos",
  "released": "2021-02-02",
  "talents": {
   "normal": "Whirlwind Thrust",
   "skill": "Lemniscatic Wind Cycling",
   "burst": "Bane of All Evil"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Qingxin",
   "localSpecialtySource": "Found in Jueyun Karst",
   "worldBoss": "Juvenile Jade",
   "worldBossSource": "Dropped by Lv. 30+ Primo Geovishaps",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Prosperity",
   "domain": "Domain of Mastery: Altar of Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Shadow of the Warrior",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Burst > Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Vermillion Hereafter",
     "sets": [
      "Vermillion Hereafter"
     ],
     "note": "One of Xiao's best artifact sets. His Burst's HP drain stacks a buff of up to 48% ATK."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc Marechaussee generally performs on par with 4pc Vermillion. It grants a whopping 36% CRIT Rate and is easily activated by Xiao's HP drain."
    }
   ],
   "weapons": [
    {
     "label": "Staff of Homa",
     "weapons": [
      "Staff of Homa"
     ],
     "note": "Performs comparably to Jade Spear. It has a CRIT DMG secondary stat and lower Base ATK, but its passive increases Xiao's ATK based on his HP - doubling when under 50% HP."
    },
    {
     "label": "ATK% 5-Star Polearms",
     "weapons": [
      "Vortex Vanquisher"
     ],
     "note": "Calamity Queller, Vortex Vanquisher"
    },
    {
     "label": "Other 5-Star Polearms",
     "weapons": [
      "Skyward Spine",
      "Engulfing Lightning"
     ],
     "note": "Staff of Scarlet Sands, Skyward Spine, Engulfing Lightning"
    },
    {
     "label": "Skyward Spine",
     "weapons": [
      "Skyward Spine"
     ],
     "note": "and Engulfing Lightning are less valuable when Xiao's ER needs can be satisf"
    },
    {
     "label": "Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "A Battle Pass weapon and Xiao's best 4-star option. It has a low Base ATK and a high CRIT Rate secondary stat. Its passive grants an ATK% buff that increases in single-target combat."
    },
    {
     "label": "Lithic Spear",
     "weapons": [
      "Lithic Spear"
     ],
     "note": "A limited 4-star weapon whose passive grants ATK% and CRIT Rate according to the number of Liyue characters in the team. Xiao's best teams only obtain at most 2 stacks of this effect, which makes this weapon perform middlingly unless highly refined."
    },
    {
     "label": "Prospector's Drill",
     "weapons": [
      "Prospector's Drill"
     ],
     "note": "A limited 4-star weapon whose passive gives an ATK% buff and a DMG Bonus when Xiao uses his Skill or Burst after being healed. However, Xiao's rotations use his Skill right after he takes the field, leaving little time for healing in the first rotation. This means that this weapon will only be fully stacked after the second rotation."
    },
    {
     "label": "Blackcliff Pole",
     "weapons": [
      "Blackcliff Pole"
     ],
     "note": "Obtainable from Paimon's Bargains, it is Xiao's best \"free\" option, mainly for its CRIT DMG secondary stat. Its passive grants an unreliable but appreciated ATK% buff when enemies are defeated. In an ideal scenario (high multi-target combat), this weapon would rank considerably higher."
    },
    {
     "label": "Missive Windspear",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "An Event weapon obtainable during Version 3.1. It provides plenty of ATK through its secondary stat and passive and performs on par with Blackcliff, potentially surpassing it in scenarios with a lack of ATK and Base DMG Bonus buffs."
    },
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "Favonius is a very comfortable choice. This weapon nullifies Xiao's ER requirements, allowing his build to be focused on offensive stats, though this generally performs worse than getting ER% substats."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.4"
   }
  }
 },
 {
  "id": "yumemizukimizuki",
  "name": "Yumemizuki Mizuki",
  "title": "Embrace of Enchanting Dreams",
  "element": "Anemo",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Inazuma",
  "birthday": "March 16",
  "constellation": "Tapirus Somniator",
  "released": "2025-02-11",
  "talents": {
   "normal": "Pure Heart, Pure Dreams",
   "skill": "Aisa Utamakura Pilgrimage",
   "burst": "Anraku Secret Spring Therapy"
  },
  "ascension": {
   "gem": "Vayuda Turquoise",
   "localSpecialty": "Sea Ganoderma",
   "localSpecialtySource": "Found in Inazuman seawater",
   "worldBoss": "Talisman of the Enigmatic Land",
   "worldBossSource": "Dropped by Lv. 30+ Wayward Hermetic Spiritspeakers",
   "common": [
    "Old Handguard",
    "Kageuchi Handguard",
    "Famed Handguard"
   ],
   "commonSource": "Dropped by Nobushi"
  },
  "talentBooks": {
   "set": "Transience",
   "domain": "Domain of Mastery: Reign of Violet",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Fading Candle",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Character Level >> Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Mizuki's BiS artifact set for personal damage in SSW teams. She can get 100 EM from the 4pc's effect in a team with one Anemo teammate, or 150 EM in Solo Anemo teams. However, as her current best teams are usually Double Anemo, this set is not much better than 2pc EM + 2pc EM or 4pc Scarlet Proof."
    },
    {
     "label": "4pc Scarlet Proof (SP)",
     "sets": [
      "Scarlet Proof"
     ],
     "note": "Despite being an Anemo character who can directly deal SSW damage from her kit, 4pc SP is not Mizuki's best set for personal damage as the 2pc's ATK% Bonus is useless on her. However, 4pc SP still has decent performance on Mizuki, so it can be useful for players who are also farming for 4pc Heart of the Furnace and do not have a good 4pc GD or 2pc mixed sets for Mizuki yet."
    },
    {
     "label": "4pc Viridescent Venerer",
     "sets": [
      "Viridescent Venerer"
     ],
     "note": "In SSW teams, 4pc VV is bad for Mizuki's personal damage as the majority of her damage is Anemo, which does not benefit from the set's Cryo RES Shred. However, it can be a good set when pairing with Odette and Cryo Traveler, whose Cryo damage contributes a sizable portion of team DPS. However, this set can also be used on another Anemo teammate, allowing Mizuki to run the other sets listed above."
    }
   ],
   "weapons": [
    {
     "label": "5★ Reliquary of Truth",
     "weapons": [
      "Reliquary of Truth"
     ],
     "note": "Providing CRIT DMG, CRIT Rate and EM, Reliquary performs excellently as the second-best Catalyst for Mizuki."
    },
    {
     "label": "5★ Starcaller's Watch, A Thousand Floating Dreams",
     "weapons": [
      "Starcaller's Watch",
      "A Thousand Floating Dreams"
     ],
     "note": "These two are good 5-star EM weapons that Mizuki can use. Starcaller's Watch gives her more EM, while Thousand Floating Dreams slightly buff her teammates."
    },
    {
     "label": "4★ Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "In Faruzan teams where there is downtime before her Burst resets, using R5 Sacrificial Fragments on Mizuki to extend her field time by 1 or 2 seconds can result in a higher performance than playing normally with Widsith. The extra Skill uptime allows Mizuki to proc one additional instance of both her Witch's Revelation Passive and C1."
    },
    {
     "label": "Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "combo: E (activation) > Wait around 1-2s > E (deactivation) > E (rea"
    },
    {
     "label": "Widsith Sidegrades",
     "weapons": [
      "Clash of Kings",
      "Dawning Frost",
      "Sacrificial Jade"
     ],
     "note": "Nightweaver's Looking Glass, 5-star 88.2% CRIT DMG Catalysts, Clash of Kings, Dawning Frost, Sacrificial Jade"
    },
    {
     "label": "Widsith Downgrades",
     "weapons": [
      "Magic Guide",
      "Wandering Evenstar",
      "Echoes of the Heart"
     ],
     "note": "Blackmarrow Lantern, Etherlight, Magic Guide, Wandering Evenstar, Echoes of the Heart"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.0"
   }
  }
 },
 {
  "id": "albedo",
  "name": "Albedo",
  "title": "Kreideprinz",
  "element": "Geo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "September 13",
  "constellation": "Princeps Cretaceus",
  "released": "2020-12-22",
  "talents": {
   "normal": "Favonius Bladework - Weiss",
   "skill": "Abiogenesis: Solar Isotoma",
   "burst": "Rite of Progeniture: Tectonic Tide"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Cecilia",
   "localSpecialtySource": "Found on Starsnatch Cliff",
   "worldBoss": "Basalt Pillar",
   "worldBossSource": "Dropped by Lv.30+ Geo Hypostases",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tusk of Monoceros Caeli",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Character Level >> Burst > Normal Attack",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Husk of Opulent Dreams (Husk)",
     "sets": [
      "Husk of Opulent Dreams"
     ],
     "note": "4pc Husk gives Albedo a lot of stats, which he can snapshot when he casts his Skill. You can pre-stack its set bonus before combat by not having Albedo in your first slot and waiting for 12s."
    },
    {
     "label": "4pc Golden Troupe (GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "4pc GT can be better than 4pc Husk with Flute of Ezpitzal or DEF buffs, but the difference is small. Which set you farm is ultimately up to your preferences and what other characters you are building."
    }
   ],
   "weapons": [
    {
     "label": "Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "Albedo's Best-in-Slot when prioritizing his personal damage."
    },
    {
     "label": "Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "is very strong thanks to its high CRIT DMG secondary stat, Elemental Skill"
    },
    {
     "label": "Peak Patrol Song",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "Albedo's Best-in Slot when prioritizing his team's damage. Peak Patrol Song is very strong thanks to its high DEF% secondary stat, DEF% buffs, personal Elemental DMG Bonus, and teamwide Elemental DMG Bonus. Albedo can trigger the passive with two Normal Attacks, so it should have good uptime in most teams."
    },
    {
     "label": "Cinnabar Spindle",
     "weapons": [
      "Cinnabar Spindle"
     ],
     "note": "Albedo's best 4-star option. If you have it, use it."
    },
    {
     "label": "Cinnabar Spindle",
     "weapons": [
      "Cinnabar Spindle"
     ],
     "note": "was only obtainable as part of an Event during Version 2.3."
    },
    {
     "label": "Flute of Ezpitzal",
     "weapons": [
      "Flute of Ezpitzal"
     ],
     "note": "is a good F2P option for Albedo if Cinnabar Spindle is not available. If Albedo is not C1+ or does not receive any DEF buffs, Flute is recommended over Harbinger of Dawn to meet his Hexerei Passive's DEF requirements more easily. It is also more reliable than Harbinger of Dawn if Albedo cannot consistently maintain his HP over 90%, especially with Furina teams."
    },
    {
     "label": "Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "Recommended if you do not have Cinnabar Spindle. Harbinger of Dawn still performs admirably, especially considering its 3-star status. Just be careful with HP-draining effects, since the CRIT Rate buff from its passive will disappear if Albedo is below 90% HP."
    },
    {
     "label": "Wolf-Fang",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "Can perform marginally better than Harbinger of Dawn at R5, but it is definitely not worth buying the Battle Pass five times."
    },
    {
     "label": "5★ CRIT Swords",
     "weapons": [
      "Light of Foliar Incision",
      "Haran Geppaku Futsu",
      "Mistsplitter Reforged"
     ],
     "note": "Primordial Jade Cutter, Light of Foliar Incision, Haran Geppaku Futsu, Mistsplitter Reforged"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna V\""
   }
  }
 },
 {
  "id": "aratakiitto",
  "name": "Arataki Itto",
  "title": "Hanamizaka Heroics",
  "element": "Geo",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Arataki Gang",
  "birthday": "June 1",
  "constellation": "Taurus Iracundus",
  "released": "2021-12-14",
  "talents": {
   "normal": "Fight Club Legend",
   "skill": "Masatsu Zetsugi: Akaushi Burst!",
   "burst": "Royal Descent: Behold, Itto the Evil!"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Onikabuto",
   "localSpecialtySource": "Found on Narukami Island",
   "worldBoss": "Riftborn Regalia",
   "worldBossSource": "Dropped by Lv. 30+ Golden Wolflords",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Elegance",
   "domain": "Domain of Mastery: Thundering Valley",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ashen Heart",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Burst > Skill = Lv. 90",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Husk of Opulent Dreams",
     "sets": [
      "Husk of Opulent Dreams"
     ],
     "note": "is Itto's Best-in-Slot artifact set. It works across all of his team archetypes."
    },
    {
     "label": "4pc Long Night's Oath",
     "sets": [
      "Long Night's Oath"
     ],
     "note": "A niche option for Plunge compositions with Xianyun. Its strength is comparable to 4pc Husk."
    }
   ],
   "weapons": [
    {
     "label": "5★ Redhorn Stonethresher",
     "weapons": [
      "Redhorn Stonethresher"
     ],
     "note": "Itto's signature weapon and Best-in-Slot option. It provides CRIT DMG, additional DEF%, and Additive Base DMG Bonus based on Itto's DEF."
    },
    {
     "label": "4★ Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "is a strong option for its CRIT Rate secondary stat and DMG% passive, though it requires a Battle Pass purchase. R5 Serpent Spine performs close to R1 Redhorn Stonethresher."
    },
    {
     "label": "4★ Whiteblind",
     "weapons": [
      "Whiteblind"
     ],
     "note": "is Itto's recommended free option."
    },
    {
     "label": "5★ Skyward Pride",
     "weapons": [
      "Skyward Pride"
     ],
     "note": "is a solid option, with its ER secondary stat helping meet Itto's ER requirements, allowing you to focus exclusively on offensive artifact stats. Its value increases if Itto has high ER requirements."
    },
    {
     "label": "4★ Blackcliff Slasher",
     "weapons": [
      "Blackcliff Slasher"
     ],
     "note": "While spending Starglitter on weapons isn't generally recommended, Blackcliff Slasher is a decent option for players who do not wish to craft Whiteblind."
    },
    {
     "label": "Blackcliff Slasher",
     "weapons": [
      "Blackcliff Slasher"
     ],
     "note": "is a good stat stick, comparable in strength to Whiteblind at base, and"
    },
    {
     "label": "5★ Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "Not recommended and outperformed by the free Whiteblind. Itto does not benefit as much from ATK% compared to other valuable stats such as DEF% or CRIT."
    },
    {
     "label": "4★ Fruitful Hook",
     "weapons": [
      "Fruitful Hook"
     ],
     "note": "A strong option for Itto - Xianyun - Furina Plunge compositions, comparable to R1 Serpent Spine. Not recommended otherwise."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.6"
   }
  }
 },
 {
  "id": "chiori",
  "name": "Chiori",
  "title": "The Thundering Seamstress",
  "element": "Geo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Court of Fontaine",
  "birthday": "August 17",
  "constellation": "Cisoria",
  "released": "2024-03-12",
  "talents": {
   "normal": "Weaving Blade",
   "skill": "Fluttering Hasode",
   "burst": "Hiyoku: Twin Blades"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Dendrobium",
   "localSpecialtySource": "Found on Nazuchi Beach",
   "worldBoss": "Artificed Spare Clockwork Component — Coppelia",
   "worldBossSource": "Dropped by Lv. 30+ \"Icewind Suite\"",
   "common": [
    "Spectral Husk",
    "Spectral Heart",
    "Spectral Nucleus"
   ],
   "commonSource": "Dropped by Specters"
  },
  "talentBooks": {
   "set": "Light",
   "domain": "Domain of Mastery: Vine-Infested Ruins",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Silk String",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Level 90 = Skill >> Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Golden Troupe (GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "4pc GT is Chiori's default set for off-field playstyle. Its sizable Elemental Skill DMG% buffs her Skill, A1 Passive, and the Kinu dolls from her C2 and C4. It is not recommended for her on-field playstyles, as the 4pc buff disappears after 2s of being on-field."
    },
    {
     "label": "4pc Husk of Opulent Dreams (Husk)",
     "sets": [
      "Husk of Opulent Dreams"
     ],
     "note": "4pc Husk is only slightly worse than 4pc GT for off-field Chiori. It performs on par with 4pc NotSU for on-field Chiori in Lunar teams and is the go-to set for C6 on-field Chiori."
    },
    {
     "label": "4pc Night of the Sky's Unveiling (NotSU)",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "4pc NotSU is roughly on par with 4pc Husk for on-field Chiori in Lunar Crystallize. Its 30% CRIT Rate 4pc effect in Ascendant Gleam is very potent, but it causes issues with overcapping on CRIT Rate with weapons such as Harbinger of Dawn or Primordial Jade Cutter."
    }
   ],
   "weapons": [
    {
     "label": "5★ Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "is Chiori's best-in-slot for personal damage. Its DMG% passive is trivial to activate and has full uptime. The CRIT DMG secondary state makes the weapon easy to build around, without issues with overcapping on CRIT Rate."
    },
    {
     "label": "5★ Peak Patrol Song",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "While slightly worse for Chiori's personal damage than Uraku Misugiri, Peak Patrol Song often ends up being better for team damage, yielding better performance overall. If Chiori does not on-field in Lunar-Crystallize teams, this weapon requires that Chiori perform 2 Normal Attacks before casting her Skill."
    },
    {
     "label": "5★ Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "is a great option for Chiori's personal damage if she's off-field. If she's on-fielding in Lunar-Crystallize teams while holding 4pc NotSU, its 44% CRIT Rate secondary stat makes it worse than most other options."
    },
    {
     "label": "5★ Lightbearing Moonshard",
     "weapons": [
      "Lightbearing Moonshard"
     ],
     "note": "is a pretty good 5-star CRIT stick with a bit of DEF% from its passive. It's a solid pick for both on-field and off-field Chiori. Its value is slightly higher in Lunar-Crystallize teams for its passive buff."
    },
    {
     "label": "5★ Light of Foliar Incision",
     "weapons": [
      "Light of Foliar Incision"
     ],
     "note": "is a 5-star CRIT stat stick that only performs slightly better than 4-star options or Harbinger of Dawn."
    },
    {
     "label": "3★ Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "is a good 3-star weapon for off-field Chiori. Its passive is easy to maintain, since she spends the majority of her time off-field. It is pretty underwhelming for an on-field playstyle, due to the CRIT Rate passive making it easy to overcap with certain artifacts (4pc NoTSU) or teammates (C6 Illuga's CRIT Rate buff)."
    },
    {
     "label": "4★ Cinnabar Spindle, Flute of Ezpitzal",
     "weapons": [
      "Cinnabar Spindle",
      "Flute of Ezpitzal"
     ],
     "note": "and Flute of Ezpitzal perform very similarly. Their off-field performance is often comparable, with the differences coming down to artifact quality or teamwide buffs."
    },
    {
     "label": "Cinnabar Spindle",
     "weapons": [
      "Cinnabar Spindle"
     ],
     "note": "performance is only a tiny bit worse at C1 Chiori or in teams with Geo Co"
    },
    {
     "label": "4★ Wolf-Fang",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "At R1, Wolf-Fang is either close to or slightly worse than other 4-star options for off-field Chiori."
    },
    {
     "label": "5★ Exaiphanes Blade",
     "weapons": [
      "Exaiphanes Blade"
     ],
     "note": "Not recommended. Worse than the aforementioned options."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "gorou",
  "name": "Gorou",
  "title": "Canine Warrior",
  "element": "Geo",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Inazuma",
  "affiliation": "Watatsumi Island",
  "birthday": "May 18",
  "constellation": "Canis Bellatoris",
  "released": "2021-12-14",
  "talents": {
   "normal": "Ripping Fang Fletching",
   "skill": "Inuzaka All-Round Defense",
   "burst": "Juuga: Forward Unto Victory"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Sango Pearl",
   "localSpecialtySource": "Found on Watatsumi Island",
   "worldBoss": "Perpetual Heart",
   "worldBossSource": "Dropped by Lv. 30+ Perpetual Mechanical Arrays",
   "common": [
    "Spectral Husk",
    "Spectral Heart",
    "Spectral Nucleus"
   ],
   "commonSource": "Dropped by Specters"
  },
  "talentBooks": {
   "set": "Light",
   "domain": "Domain of Mastery: Vine-Infested Ruins",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Molten Moment",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill >> Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is a versatile set that can buff Geo damage dealers as well as PHEC units, by triggering the corresponding Crystallize reactions with Gorou. This can be considered Gorou's most general set as long as he can trigger Crystallize."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "can be used with Itto and Noelle as they still scale with ATK buffs. However, the buff is somewhat diluted since these characters already receive a lot of ATK from converting their DEF stat."
    },
    {
     "label": "4pc The Exile",
     "sets": [
      "The Exile"
     ],
     "note": "With its Energy restoration passive, 4pc Exile can be competitive on Gorou when the Geo DPS has high ER requirements (e.g. Itto, Noelle). However, its status as a 4-star artifact means that Gorou will be harder pressed to meet his stat requirements with this set. Thus, it is generally best to use a 5-star off-set ER Sands or CRIT Rate Circlet as needed."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "This is a niche set for Gorou to increase Lunar-Crystallize damage in Zibai or Columbina teams. Similarly to 4pc Exile, Gorou should use a 5-star off-set ER Sands or CRIT Rate Circlet to meet his stat requirements as needed."
    },
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "4pc SMS is also another niche artifact option for Gorou in Lunar-Crystallize teams. However, unless there is no one else to hold 4pc SMS, Gorou should use 4pc Instructor instead, since he generally is the least stat-demanding among all teammates."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "Gorou's undisputed best-in-slot. Players obtain a free Favonius Warbow upon completing the first Archon Quest, and it serves as his best weapon option. The weapon provides a hefty chunk of ER, and its passive turns Gorou into an acceptable battery for his teammates."
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "Elegy's buff is inconsistent to proc with Gorou, and there are only a few teams that can take advantage of its 20% ATK and 100 EM buff. As such, it is rarely recommended over Favonius Warbow for most Gorou teams."
    },
    {
     "label": "Sacrificial Bow",
     "weapons": [
      "Sacrificial Bow"
     ],
     "note": "'s Skill reset allows for additional Geo particle generation, which benefits Geo teammates more than Favonius's Clear particles. However, it comes with the caveats of extending Gorou's field time and needing high refinements for consistency."
    },
    {
     "label": "Snare Hook, Rainbow Serpent's Rain Bow, End of the Line",
     "weapons": [
      "Snare Hook",
      "Rainbow Serpent's Rain Bow",
      "End of the Line"
     ],
     "note": "Weapons with ER secondary stats that Gorou can use as stat stick when the above options are not available."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna IV\""
   }
  }
 },
 {
  "id": "illuga",
  "name": "Illuga",
  "title": "Nightmare's Burning Heart",
  "element": "Geo",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Nod-Krai",
  "affiliation": "Lightkeepers",
  "birthday": "December 23",
  "constellation": "Oriolus",
  "released": "2026-02-03",
  "talents": {
   "normal": "Oathkeeper's Spear",
   "skill": "Dawnbearing Songbird",
   "burst": "Shadowless Reflection"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Pine Amber",
   "localSpecialtySource": "Found in Dreadshade Mire",
   "worldBoss": "Cyclic Military Kuuvahki Core",
   "worldBossSource": "Dropped by Lv. 30+ Super-Heavy Landrover: Mechanized Fortresses",
   "common": [
    "Broken Drive Shaft",
    "Reinforced Drive Shaft",
    "Precision Drive Shaft"
   ],
   "commonSource": "Dropped by Landcruisers"
  },
  "talentBooks": {
   "set": "Elysium",
   "domain": "Domain of Mastery: Shadowed Legacy",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Horn",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Character Level",
   "talentOrder": [
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal",
    "skill"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "4pc SMS is one of Illuga's most notable sets with Zibai."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "is an alternative to 4pc SMS, but it shares the same buff uptime limitations as 4pc SMS with C0-C1 Illuga since its set effect can only be triggered while Illuga is on-field. Moreover, its 4-star stat line limits Illuga's EM-scaling buffs and makes it more difficult to reach his ER requirements."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll can be used if the team already has good 4pc SMS or 4pc Instructor holders. Illuga can consistently trigger Lunar-Crystallize in most rotations, which buffs Geo and Hydro DMG by 12% for 15s."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc NO buffs ATK-scaling Geo DPS units. This is Illuga's default set for Geo DPS units if another teammate cannot hold it."
    },
    {
     "label": "4pc The Exile",
     "sets": [
      "The Exile"
     ],
     "note": "4pc Exile helps the team meet their ER requirements. It can be used if other teammates hold 4pc NO and 4pc Scroll."
    },
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "4pc TotM is an extremely niche option since Illuga's Skill only deals 1 instance of damage. It can only be used if both 4pc NO and 4pc Scroll are already held by teammates, no one else can hold it, and the Geo DPS can snapshot its buff."
    }
   ],
   "weapons": [
    {
     "label": "4★ Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "provides the most EM of any Polearm, so it helps maximize Illuga's EM-scaling buffs."
    },
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is a great option thanks to its particle generation and ER secondary stat. However, if Illuga and his team can meet their ER requirements otherwise, Dragon's Bane becomes the better choice."
    },
    {
     "label": "4★ Frostbreath",
     "weapons": [
      "Frostbreath"
     ],
     "note": "is Battle Pass-exclusive Polearm. It provides a nice ER secondary stat and regenerates Energy for Illuga's teammates when he triggers Lunar-Crystallize or Hydro Crystallize."
    },
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "performs better for Illuga's personal ER requirements and other options are"
    },
    {
     "label": "4★ Song of the Vigil",
     "weapons": [
      "Song of the Vigil"
     ],
     "note": "is generally not recommended for Illuga over Kitain Cross Spear. It requires C2 and good Hydro aura uptime (usually in teams with 2 Hydro appliers). This weapon should not be used in Triple Geo teams since Illuga cannot proc the passive again while off-field."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "kachina",
  "name": "Kachina",
  "title": "Mottled Gold Yet Unsmelted",
  "element": "Geo",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Natlan",
  "affiliation": "Nanatzcayan",
  "birthday": "April 22",
  "constellation": "Ochotona Princeps",
  "released": "2024-08-27",
  "talents": {
   "normal": "Cragbiter",
   "skill": "Go, Go Turbo Twirly!",
   "burst": "Time to Get Serious!"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Quenepa Berry",
   "localSpecialtySource": "Found on Coatepec Mountain",
   "worldBoss": "Overripe Flamegranate",
   "worldBossSource": "Dropped by Lv. 30+ Gluttonous Yumkasaur Mountain King",
   "common": [
    "Sentry's Wooden Whistle",
    "Warrior's Metal Whistle",
    "Saurian-Crowned Warrior's Golden Whistle"
   ],
   "commonSource": "Dropped by Sauroform Tribal Warriors"
  },
  "talentBooks": {
   "set": "Conflict",
   "domain": "Domain of Mastery: Return",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Fading Candle",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Level 90 > Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "This set offers an unmatched 40% teamwide DMG Bonus when triggering a reaction for all Elements involved if the holder is in the Nightsoul Blessing's state."
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "This set provides a worse buff than 4pc Scroll with a harder trigger condition. However, another character in Kachina's team can utilize this set by picking up Kachina's Crystallize Shards."
    },
    {
     "label": "4pc Noblesse Oblige/4pc Tenacity of the Millelith",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Both sets provide 20% ATK, a much lower buff than 4pc Archaic Petra or 4pc Scroll. Kachina is able to maintain better uptime on 4pc ToTM than 4pc Noblesse."
    },
    {
     "label": "4pc Obsidian Codex",
     "sets": [
      "Obsidian Codex"
     ],
     "note": "This set is best for Kachina's personal damage, but supportive sets result in more team damage overall due to Kachina's lackluster damage."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "Due to Kachina's low personal damage, the particles provided by Favonius Lance yield the most utility for her team."
    },
    {
     "label": "Footprint of the Rainbow",
     "weapons": [
      "Footprint of the Rainbow"
     ],
     "note": "This craftable weapon provides a large amount of DEF% from its secondary stat and passive, making it the weapon of choice to maximize Kachina's damage."
    },
    {
     "label": "Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "Both the CRIT Rate secondary stat and DEF% from the passive are useful for Kachina."
    },
    {
     "label": "Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "This weapon provides a lot of CRIT Rate, but its passive is useless."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.0"
   }
  }
 },
 {
  "id": "linnea",
  "name": "Linnea",
  "title": "Augur of Wonders",
  "element": "Geo",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Nod-Krai",
  "affiliation": "Adventurers' Guild",
  "birthday": "May 23",
  "constellation": "Alcyon",
  "released": "2026-04-07",
  "talents": {
   "normal": "Capture Protocol",
   "skill": "Countermeasure: Lumi's Battle Cry!",
   "burst": "Memo: Survival Guide in Extreme Conditions"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Etherwing Moth",
   "localSpecialtySource": "Found on Windrest Peak and Temple of Space",
   "worldBoss": "Plume of the Fallen Watcher",
   "worldBossSource": "Dropped by Lv. 30+ Watchers: Fallen Vigil",
   "common": [
    "Tattered Warrant",
    "Immaculate Warrant",
    "Frost-Etched Warrant"
   ],
   "commonSource": "Dropped by Fatui Oprichniki"
  },
  "talentBooks": {
   "set": "Vagrancy",
   "domain": "Domain of Mastery: Overturned Roost",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Elixir of the Heretic",
   "source": "Lv. 70+ The Doctor"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Character Level > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Husk of Opulent Dreams",
     "sets": [
      "Husk of Opulent Dreams"
     ],
     "note": "Husk is Linnea's general best-in-slot option, providing her with copious amounts of DEF%, boosting her A4 EM buff. At C1+, Husk's DEF% scaling makes it the top choice for personal damage and team utility."
    },
    {
     "label": "4pc Aubade of Morningstar and Moon (Aubade)",
     "sets": [
      "Aubade of Morningstar and Moon"
     ],
     "note": "Aubade is a good option to buff Linnea's Lunar-Crystallize damage. Since she is usually played in teams with another Nod-Krai character, she can effortlessly maintain the full 60% Lunar Reaction DMG Bonus while remaining off-field."
    },
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "Linnea's premier team-buffing set. If no other teammate can equip this, she can hold it to provide the party with up to 120 Elemental Mastery and a Lunar Reaction DMG Bonus, sacrificing some personal damage to significantly boost teammates' (Lunar) reaction output."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "A 4-star option that provides a valuable 120 EM team buff upon reaction, enhancing Lunar-Crystallize damage. However, its 4-star stat cap limits Linnea's DEF and CRIT, which hinders her Lunar-Crystallize Base DMG buff, A4 EM Passive, and personal damage. While usable, it is generally recommended to use a set listed above."
    },
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "A very situational support option. Lumi's continuous off-field attacks can easily maintain the set's 20% ATK buff. However, this set is only useful when supporting ATK-scaling carries (such as Navia and Ningguang) are heavily invested in and do the majority of the team's damage."
    }
   ],
   "weapons": [
    {
     "label": "Golden Frostbound Oath",
     "weapons": [
      "Golden Frostbound Oath"
     ],
     "note": "Linnea's signature weapon is her undisputed best-in-slot, providing a massive CRIT DMG and valuable DEF increase. Its passive perfectly complements her kit, granting a large Geo and Lunar-Crystallize DMG Bonus to herself while buffing the entire team whenever Moondrifts are nearby. It is the best choice for maximizing both her personal damage and team utility."
    },
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "is her second-best option for personal damage. An exceptional stat stick, it provides a huge amount of CRIT DMG and a Universal DMG Bonus that remains active while she is off-field. Note that it is not recommended to pull Aqua Simulacra, or any other 5-star weapon that isn't her signature, as the 3-star Slingshot is on par with all of them."
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "This premium support choice addresses her ER requirements, permitting a greater focus on DEF and CRIT substats. While the ATK buff benefits only a limited number of characters (e.g. Ningguang, Navia), the teamwide EM bonus is highly effective at boosting the team's Lunar-Crystallize reaction damage."
    },
    {
     "label": "Other 5★ CRIT Bows",
     "weapons": [
      "Polar Star"
     ],
     "note": "Weapons like Hunter's Path, Polar Star, and Skyward Harp are decent stat sticks due to their CRIT values. However, because their passives are wasted on Linnea, they do not significantly outperform the 3-star Slingshot and are generally not recommended to pull specifically for her."
    },
    {
     "label": "Slingshot",
     "weapons": [
      "Slingshot"
     ],
     "note": "Best F2P option for personal damage. Its CRIT Rate secondary stat is highly valuable, and because Linnea scales with DEF, the 3-star weapon's low Base ATK is irrelevant."
    },
    {
     "label": "Snare Hook",
     "weapons": [
      "Snare Hook"
     ],
     "note": "This Nod-Krai craftable weapon provides Energy Recharge and a passive that increases EM after triggering an Elemental Reaction, making it a competitive baseline when Energy Recharge is needed."
    },
    {
     "label": "Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "is a good choice if other teammates need Energy, or if Linnea is being used in teams where she needs to Burst consistently."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VI\""
   }
  }
 },
 {
  "id": "navia",
  "name": "Navia",
  "title": "Helm of the Radiant Rose",
  "element": "Geo",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Spina di Rosula",
  "birthday": "August 16",
  "constellation": "Rosa Multiflora",
  "released": "2023-12-19",
  "talents": {
   "normal": "Blunt Refusal",
   "skill": "Ceremonial Crystalshot",
   "burst": "As the Sunlit Sky's Singing Salute"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Spring of the First Dewdrop",
   "localSpecialtySource": "Found underwater in Morte Region",
   "worldBoss": "Artificed Spare Clockwork Component — Coppelius",
   "worldBossSource": "Dropped by Lv. 30+ \"Icewind Suite\"",
   "common": [
    "Transoceanic Pearl",
    "Transoceanic Chunk",
    "Xenochromatic Crystal"
   ],
   "commonSource": "Dropped by Fontemer Aberrants"
  },
  "talentBooks": {
   "set": "Equity",
   "domain": "Domain of Mastery: Rhyming Rhythm",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Silk String",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Normal Attack ≥ Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "normal",
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Nighttime Whispers in the Echoing Woods",
     "sets": [
      "Nighttime Whispers in the Echoing Woods"
     ],
     "note": "Navia's best-in-slot artifact set provides ATK% and good Geo DMG Bonus."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "A strong option if Navia can reliably take advantage of the 4-piece effect, which is currently only possible with Furina. Note that Navia usually has only 0-1 stack(s) on her first Skill use."
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "provides a strong buff to Navia's Elemental Skill. However, her Burst and Normal Attacks still make up a sizable portion of her total damage, thus, 4pc Golden Troupe is only slightly better than her 2pc + 2pc options. Even when Navia is used as a quickswap DPS, this set is out-damaged by 4pc Whispers."
    }
   ],
   "weapons": [
    {
     "label": "5★ A Thousand Blazing Suns",
     "weapons": [
      "A Thousand Blazing Suns"
     ],
     "note": "A very strong option that performs on par with Navia's signature if she can keep full uptime on its passive. It has a high Base ATK at the expense of lower CRIT Rate and provides CRIT DMG and ATK% buffs through its passive."
    },
    {
     "label": "5★ Redhorn Stonethresher",
     "weapons": [
      "Redhorn Stonethresher"
     ],
     "note": "Redhorn provides 88% CRIT DMG, which makes it a solid choice for Navia. The DEF to Normal Attack DMG Bonus from its passive is only slightly useful for Navia since she scales on ATK, but it helps nonetheless."
    },
    {
     "label": "5★",
     "weapons": [
      "Fang of the Mountain King"
     ],
     "note": "This weapon provides a very high Base ATK at the expense of lower CRIT Rate. Navia usually gets 0 stacks of its DMG% passive on her 1st Skill and 2 stacks on her 2nd Skill (the 2nd stack coming from the Surging Blade hit)."
    },
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "provides a consistent ATK% buff for Navia, with an additional teamwide b"
    },
    {
     "label": "4★ Talking Stick",
     "weapons": [
      "Talking Stick"
     ],
     "note": "A decent weapon for Navia when paired with Bennett. This weapon is not recommended to get from the Battle Pass over Serpent Spine."
    },
    {
     "label": "4★ Earth Shaker",
     "weapons": [
      "Earth Shaker"
     ],
     "note": "A solid craftable option if a Pyro character is in the team. Even in a team where the passive is triggered once per rotation, this weapon outperforms Prototype Archaic."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "ningguang",
  "name": "Ningguang",
  "title": "Eclipsing Star",
  "element": "Geo",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Liyue Qixing",
  "birthday": "August 26",
  "constellation": "Opus Aequilibrium",
  "released": "2020-09-15",
  "talents": {
   "normal": "Sparkling Scatter",
   "skill": "Jade Screen",
   "burst": "Starshatter"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Glaze Lily",
   "localSpecialtySource": "Found in Yujing Terrace, Liyue Harbor",
   "worldBoss": "Basalt Pillar",
   "worldBossSource": "Dropped by Lv.30+ Geo Hypostases",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Prosperity",
   "domain": "Domain of Mastery: Altar of Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Spirit Locket of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Normal Attack ≥ Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "normal",
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Nighttime Whispers in the Echoing Woods",
     "sets": [
      "Nighttime Whispers in the Echoing Woods"
     ],
     "note": "(Whispers) is Ningguang's strongest option while shielded. She can easily maintain its passive through Crystallize shards, and even with reduced uptime, it's still her best set."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "is a strong option when paired with Furina. Its 4pc effect does not stack while off-field, meaning Ningguang's Elemental Skill cast would often have 0-1 stacks."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "/ 4pc Thundersoother / 4pc Lavawalker4pc Unfinished Reverie is stronger than 4pc Thundersoother and 4pc Lavawalker. These artifact sets are good if you can consistently maintain a respective Burning, Electro, or Pyro aura on enemies."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "is good in quickswap teams if Ningguang needs the Energy to meet her ER requirements."
    },
    {
     "label": "Other 2pc Mixed Sets",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Set Bonuses: Geo DMG Bonus, ATK%, Burst DMG Bonus, Energy Recharge, Scroll of the Hero of Cinder City"
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "can be Ningguang's best artifact set in some teams, as she can usually pick up Crystallize shards effortlessly while on-field."
    }
   ],
   "weapons": [
    {
     "label": "5★ Cashflow Supervision, Lost Prayer to the Sacred Winds, Kagura's Verity",
     "weapons": [
      "Cashflow Supervision",
      "Lost Prayer to the Sacred Winds",
      "Kagura's Verity"
     ],
     "note": "Ningguang's most consistent 5-star options. These weapons offer a high Base ATK to make up for Ningguang's low Base ATK, as well as solid CRIT stats."
    },
    {
     "label": "5★ Tome of the Eternal Flow",
     "weapons": [
      "Tome of the Eternal Flow"
     ],
     "note": "A good 5-star option when Ningguang is paired with Furina but outclassed by Cashflow Supervision. Due to its low Base ATK, it can perform worse than other options when you don't have access to enough ATK stats."
    },
    {
     "label": "5★ Memory of Dust, Skyward Atlas",
     "weapons": [
      "Memory of Dust",
      "Skyward Atlas"
     ],
     "note": "Solid 5-star options that can outperform other weapons in teams that lack ATK buffs. Memory of Dust's relative strength is conditional on high shield uptime."
    },
    {
     "label": "5★ Surf's Up, Tulaytullah's Remembrance",
     "weapons": [
      "Surf's Up",
      "Tulaytullah's Remembrance"
     ],
     "note": "Decent 5-star options purely because of their stats. Their passives have relatively little impact on Ningguang's total damage output due to her poor Normal Attack scalings."
    },
    {
     "label": "4★ Solar Pearl",
     "weapons": [
      "Solar Pearl"
     ],
     "note": "The most consistent 4-star option. To utilize its passive, Normal Attack once before casting Ningguang's other skills."
    },
    {
     "label": "4★ The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "A strong 4-star option, but its randomized buffs can lead to inconsistent damage."
    },
    {
     "label": "4★ Flowing Purity",
     "weapons": [
      "Flowing Purity"
     ],
     "note": "A good 4-star option if the Bond of Life can be cleared. Bennett will not heal the active character to clear the Bond of Life if their HP is above 70%. Pairing Bennett with Furina or using Xilonen would help trigger the passive consistently."
    },
    {
     "label": "4★ Eye of Perception",
     "weapons": [
      "Eye of Perception"
     ],
     "note": "A good 4-star option in multi-target scenarios."
    },
    {
     "label": "4★ Oathsworn Eye",
     "weapons": [
      "Oathsworn Eye"
     ],
     "note": "A good free-to-play option, but its passive makes it less desirable in teams where Ningguang has a lower ER requirement."
    },
    {
     "label": "4★ Dodoco Tales",
     "weapons": [
      "Dodoco Tales"
     ],
     "note": "A fine 4-star option in teams where Ningguang receives more field time. To utilize its passive, execute one Charged Attack combo (e.g., N2C) before casting her other skills."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "noelle",
  "name": "Noelle",
  "title": "Chivalric Blossom",
  "element": "Geo",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "March 21",
  "constellation": "Parma Cordis",
  "released": "2020-09-15",
  "talents": {
   "normal": "Favonius Bladework - Maid",
   "skill": "Breastplate",
   "burst": "Sweeping Time"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Valberry",
   "localSpecialtySource": "Found on Stormbearer Mountains",
   "worldBoss": "Basalt Pillar",
   "worldBossSource": "Dropped by Lv.30+ Geo Hypostases",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Claw",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Burst > Lvl 90 >> Skill*",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Husk of Opulent Dreams",
     "sets": [
      "Husk of Opulent Dreams"
     ],
     "note": "is the recommended set to farm for dedicated Noelle players. It's only slightly worse than the sets listed below in their best teams, but it works in every Noelle team."
    },
    {
     "label": "4pc Night of the Sky's Unveiling",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "is the best set in teams consisting of 2 Nod-Krai characters, including a Lunar Reaction enabler, slightly beating 4pc Husk. If the team also includes Furina, this set is pretty much on par with 4pc Marechausse Hunter."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "is only viable in Furina teams. The sheer amount of stats it provides makes it one of the best options."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "is a significantly worse option than the sets above. However, it's good as a temporary set while farming for one of the better sets."
    },
    {
     "label": "4pc Retracing Bolide",
     "sets": [
      "Retracing Bolide"
     ],
     "note": "performs just slightly worse than 4pc Gladiator's Finale. It is not worth farming."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Archaic Petra",
      "Marechaussee Hunter"
     ],
     "note": "2pc Bonuses: Husk of Opulent Dreams , Archaic Petra, Marechaussee Hunter, ATK%"
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "is only used when Noelle is an on-field driver and healer, not a damage dealer. This set sacrifices Noelle's personal damage for teamwide buffing capability. Outside of Lunar-Crystallize teams, Noelle must pick up the Elemental Shard from Crystallize to grant the corresponding Elemental DMG% buff."
    }
   ],
   "weapons": [
    {
     "label": "Redhorn Stonethresher",
     "weapons": [
      "Redhorn Stonethresher"
     ],
     "note": "is Noelle's Best-in-Slot weapon. Due to the high CRIT value and additional DEF scaling provided by this weapon, in rare circumstances DEF% Circlets can be comparable to CRIT Circlets."
    },
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "is Noelle's best 4-star weapon. It performs well at R1 and benefits from refinements."
    },
    {
     "label": "Gest of the Mighty Wolf",
     "weapons": [
      "Gest of the Mighty Wolf"
     ],
     "note": "is a strong option for Noelle. In Hexerei teams, this weapons performance is greatly enhanced."
    },
    {
     "label": "Verdict",
     "weapons": [
      "Verdict"
     ],
     "note": "is a good option for Noelle; however, it is better used on Navia if you only have one copy. Verdict is not worth pulling just for Noelle."
    },
    {
     "label": "Beacon of the Reed Sea",
     "weapons": [
      "Beacon of the Reed Sea"
     ],
     "note": "performs on par with Verdict. You need to hit the enemy with Noelle's Skill cast to trigger the passive."
    },
    {
     "label": "Whiteblind",
     "weapons": [
      "Whiteblind"
     ],
     "note": "is Noelle's best free option. It's not optimal to perform a Normal Attack before casting Burst for the passive stack."
    },
    {
     "label": "Skyward Pride",
     "weapons": [
      "Skyward Pride"
     ],
     "note": "is an okay option if Noelle has high ER requirements. If Noelle's team has high ER requirements instead, Favonius Greatsword is recommended."
    },
    {
     "label": "Flame-Forged Insight",
     "weapons": [
      "Flame-Forged Insight"
     ],
     "note": "A potent option in Lunar-Crystallize teams if Noelle has high ER requirements."
    },
    {
     "label": "Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "may be necessary in teams without good particle generation, solo Geo teams or in Stygian Onslaught."
    },
    {
     "label": "Wolf's Gravestone, The Unforged, A Thousand Blazing Suns, A Teaspoon of Transcendance",
     "weapons": [
      "Wolf's Gravestone",
      "The Unforged",
      "A Thousand Blazing Suns"
     ],
     "note": "These 5-star Claymores all perform worse than R5 Whiteblind. Only worth considering if very strapped for Billets and/or Dream Solvents."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VIII\""
   }
  }
 },
 {
  "id": "xilonen",
  "name": "Xilonen",
  "title": "Ardent Flames Forge the Soul",
  "element": "Geo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Natlan",
  "affiliation": "Nanatzcayan",
  "birthday": "March 13",
  "constellation": "Panthera Ocelota",
  "released": "2024-10-08",
  "talents": {
   "normal": "Ehecatl's Roar",
   "skill": "Yohual's Scratch",
   "burst": "Ocelotlicue Point!"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Brilliant Chrysanthemum",
   "localSpecialtySource": "Found on Huitztli Hill",
   "worldBoss": "Gold-Inscribed Secret Source Core",
   "worldBossSource": "Dropped by Lv. 30+ Secret Source Automaton: Configuration Device",
   "common": [
    "Sentry's Wooden Whistle",
    "Warrior's Metal Whistle",
    "Saurian-Crowned Warrior's Golden Whistle"
   ],
   "commonSource": "Dropped by Sauroform Tribal Warriors"
  },
  "talentBooks": {
   "set": "Kindling",
   "domain": "Domain of Mastery: Myriad Illusions",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mirror of Mushin",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst >> Character Level",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "Xilonen's best artifact set by far. It provides a significant 40% DMG Bonus team buff that is far beyond any alternatives, as well as reducing her ER requirements with its 2pc effect which is amplified by her A4 Passive's \"fake\" Nightsoul Burst."
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "offers a similar amount of DMG Bonus to 4pc Scroll. However, it has a worse trigger condition and half the buff duration."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "'s 120 EM buff is valuable for DPS units that use Amplifying or Additive Reactions. However, it has a short 8s uptime."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Noblesse is an alternative for teams with ATK-scaling DPS units. This set forces Xilonen to use her Burst to activate its 4pc effect, which may not be ideal in some teams."
    }
   ],
   "weapons": [
    {
     "label": "Peak Patrol Song (5★)",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "Xilonen's signature weapon and general Best-in-Slot. It provides a valuable and easy-to-stack DMG Bonus to further increase her supportive capabilities. Its passive cap is also very easy to max out, with a DEF% main stat and a few DEF% substats being enough for a Lv. 80/90 Xilonen."
    },
    {
     "label": "Favonius Sword (4★)",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Xilonen's second-best option overall. She has an easy time activating its passive as she can build CRIT Rate without sacrificing much, plus she deals multiple hits during her field time. Favonius Sword also conveniently takes care of Xilonen's ER requirements in most teams. Favonius is still valuable even if Xilonen doesn't need the ER as it helps with the whole team's ER requirements."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "(5★)Freedom-Sworn is an option for teams that benefit from the Normal, Charged, and Plunging Attack buff. However, the buff requires either forcing Xilonen's Burst or slightly delaying her Normal Attacks to trigger 2 Crystallizes for its passive."
    },
    {
     "label": "Xiphos' Moonlight (4★)",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "While Xilonen does not usually build EM, her low build requirements mean she can opt for an EM build with this weapon to support the team. While not spectacular, this weapon is better than nothing."
    },
    {
     "label": "Any ER / DEF% Sword That is Already Leveled and Not in Use",
     "weapons": [
      "Sacrificial Sword",
      "Sapwood Blade",
      "Cinnabar Spindle",
      "Festering Desire",
      "Fleuve Cendre Ferryman"
     ],
     "note": "Skyward Blade (5★), Sacrificial Sword (4★), Sapwood Blade (4★), Cinnabar Spindle (4★), Festering Desire (4★), Fleuve Cendre Ferryman (4★)"
    },
    {
     "label": "Skyrider Sword",
     "weapons": [
      "Skyrider Sword"
     ],
     "note": "(3★)A cheap alternative, accessible to both older and newer players. The E"
    },
    {
     "label": "Skyrider Sword",
     "weapons": [
      "Skyrider Sword"
     ],
     "note": "takes less resources to level than a 4-star or 5-star Sword, but it still h"
    },
    {
     "label": "Flute of Ezpitzal",
     "weapons": [
      "Flute of Ezpitzal"
     ],
     "note": "(4★)Another cheap alternative, and a good option if Xilonen's ER requir"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "yunjin",
  "name": "Yun Jin",
  "title": "Stage Lucida",
  "element": "Geo",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Yun-Han Opera Troupe",
  "birthday": "May 21",
  "constellation": "Opera Grandis",
  "released": "2022-01-05",
  "talents": {
   "normal": "Cloud-Grazing Strike",
   "skill": "Opening Flourish",
   "burst": "Cliffbreaker's Banner"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Glaze Lily",
   "localSpecialtySource": "Found in Yujing Terrace, Liyue Harbor",
   "worldBoss": "Riftborn Regalia",
   "worldBossSource": "Dropped by Lv. 30+ Golden Wolflords",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ashen Heart",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Burst",
   "talentOrder": [
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal",
    "skill"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Husk of Opulent Dreams",
     "sets": [
      "Husk of Opulent Dreams"
     ],
     "note": "(Husk) provides a solid DEF% buff. To pre-stack this buff, wait 6s before starting a challenge, with Yun Jin off-field. This set is very easy to use, universal, and reliable."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Set Bonuses: DEF%, Energy Recharge, Scroll of the Hero of Cinder City"
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "(NO) is an alternative option to 4pc Husk that generally has similar or better performance in ATK-scaling teams. Yun Jin should not prioritize this set as other teammates would often be holding it."
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "(AP) provides a big DMG% buff to the Pyro / Hydro / Electro / Cryo (PHEC) Element that Yun Jin reacts with. However, picking up the Crystallize shard to get the buff can be tough against some enemies. Teams with only 1 PHEC Element can use this set more reliably."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "(Scroll) is an alternative to 4pc Husk and 4pc NO, providing a small DMG% buff to the PHEC Element Yun Jin reacts with. Similarly to 4pc AP, triggering Crystallize on the correct Element can be a challenge in some teams. In teams with Natlan characters, this set also decreases Yun Jin's ER requirements."
    }
   ],
   "weapons": [
    {
     "label": "4★ Footprint of the Rainbow",
     "weapons": [
      "Footprint of the Rainbow"
     ],
     "note": "is a craftable weapon and the only DEF% Polearm. It provides a very large amount of stats, and if Yun Jin can meet her ER requirements through her Artifacts, this weapon can be her strongest option."
    },
    {
     "label": "5★ Engulfing Lightning",
     "weapons": [
      "Engulfing Lightning"
     ],
     "note": "is the highest-ER stat stick Yun Jin can hold. It is a comfortable option to meet her high ER requirements."
    },
    {
     "label": "4★ Favonius Lance (R5)",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is generally only recommended at R5 for teams that benefit from its extra Energy generation or when Yun Jin is the only Geo unit."
    },
    {
     "label": "4★ Rightful Reward",
     "weapons": [
      "Rightful Reward"
     ],
     "note": "is a craftable weapon with a passive that restores 16 Energy to Yun Jin, provided she receives healing. This effect can trigger even if she is healed off-field, making it a solid option for Yun Jin in such teams."
    },
    {
     "label": "4★ The Catch, Prototype Starglitter",
     "weapons": [
      "Prototype Starglitter"
     ],
     "note": "These ER stat sticks are some of Yun Jin's better 4-star options for general use as they aren't limited by conditional passives, unlike Favonius Lance and Rightful Reward."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "zhongli",
  "name": "Zhongli",
  "title": "Vago Mundo",
  "element": "Geo",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Liyue Harbor",
  "birthday": "December 31",
  "constellation": "Lapis Dei",
  "released": "2020-12-02",
  "talents": {
   "normal": "Rain of Stone",
   "skill": "Dominus Lapidis",
   "burst": "Planet Befall"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Cor Lapis",
   "localSpecialtySource": "Found under cliffs in Liyue",
   "worldBoss": "Basalt Pillar",
   "worldBossSource": "Dropped by Lv.30+ Geo Hypostases",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tusk of Monoceros Caeli",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "While Zhongli may seem like an ideal user of this set, his Stele's limited range prevents him from using this set effectively in a lot of circumstances. However, if your team's DPS unit can snapshot the 4pc ATK% buff, then it can be viable since Zhongli still procs the effect by using his Hold Skill."
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "Zhongli has to personally pick up the desired Elemental Shard to trigger 4pc Archaic Petra's set bonus for that Element. This can be difficult to accommodate in practice without increasing rotation time. Despite this, the buff does apply to every teammate when you can activate it."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Zhongli can use this set in Dendro teams since his Hold Skill and Stele can trigger the 4pc set effect. The 8s uptime on the buff is more forgiving; however, maintaining 100% uptime can be difficult given the Stele's limited range."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "This is a niche set that only benefits specific teams. Outside of Lunar-Crystallize teams, it often requires altered rotations that make it not worth the hassle in most cases."
    },
    {
     "label": "4pc Silken Moon's Serenade",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "This is a niche 4pc set that is a minor upgrade over 4pc Instructor in teams with at least 2 Nod-Krai characters."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll can be a solid support set if no one else on the team can hold it. Usually, 4pc Archaic Petra or 4pc TotM are still better options."
    }
   ],
   "weapons": [
    {
     "label": "4★",
     "weapons": [
      "Favonius Lance"
     ],
     "note": ""
    },
    {
     "label": "3★ Black Tassel",
     "weapons": [
      "Black Tassel"
     ],
     "note": "This 3-star Polearm provides the highest HP% secondary stat among Polearms and is easy to obtain. It is Zhongli's best option for maximum shield health."
    },
    {
     "label": "4★ Frostbreath",
     "weapons": [
      "Frostbreath"
     ],
     "note": "is a Battle-Pass-exclusive Polearm that Zhongli can use to restore teammate Energy if he can trigger Hydro/Cryo Crystallize or Lunar-Crystallize while on-field every rotation. You should not pull this weapon exclusively for Zhongli as Favonius Lance is still a strong baseline option for reducing teammate ER requirements."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "zibai",
  "name": "Zibai",
  "title": "White Horse's Fleeting Spring",
  "element": "Geo",
  "weapon": "Sword",
  "rarity": 5,
  "region": null,
  "affiliation": "Liyue Harbor",
  "birthday": "May 15",
  "constellation": "Equa Alba",
  "released": "2026-02-03",
  "talents": {
   "normal": "Golden Blade's Petaled Touch",
   "skill": "Heaven and Earth Made Manifest",
   "burst": "Tri-Sphere Eminence"
  },
  "ascension": {
   "gem": "Prithiva Topaz",
   "localSpecialty": "Glaze Lily",
   "localSpecialtySource": "Found in Yujing Terrace, Liyue Harbor",
   "worldBoss": "Remnant of the Dreadwing",
   "worldBossSource": "Dropped by Lv. 30+ Lords of the Hidden Depths: Whisperer of Nightmares",
   "common": [
    "Tattered Warrant",
    "Immaculate Warrant",
    "Frost-Etched Warrant"
   ],
   "commonSource": "Dropped by Fatui Oprichniki"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Queen",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Character Level = Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Night of the Sky's Unveiling",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "(\"NSU\")By far Zibai's best artifact set, providing her with 80 EM and 30% CRIT Rate, as all her functional teams will be in Ascendant Gleam. This set also provides a teamwide 10% increase to Lunar Reaction DMG."
    },
    {
     "label": "4pc Husk of Opulent Dreams (\"Husk\") / 2pc Husk + 2 EM",
     "sets": [
      "Husk of Opulent Dreams"
     ],
     "note": "4pc Husk, or any combination of 2pc Husk and 2pc EM, is significantly worse than 4pc NSU. It is only recommended to use as a placeholder until you acquire a 4pc NSU set with proper main stats."
    }
   ],
   "weapons": [
    {
     "label": "Lightbearing Moonshard",
     "weapons": [
      "Lightbearing Moonshard"
     ],
     "note": "Zibai's signature weapon, and a significant damage increase compared to her 4-star weapon options. It provides CRIT DMG, DEF%, and Lunar-Crystallize DMG Bonus."
    },
    {
     "label": "Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "Her second-best weapon, providing CRIT DMG and DEF%. Zibai also gets some value out of the DMG% increase to Normal Attack and Skill damage."
    },
    {
     "label": "Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "Her best non-5-star weapon, provided its passive CRIT Rate buff remains active. Its low Base ATK does not matter since Zibai scales with DEF. Not recommended to wield without a shielder, unless you are confident that Zibai's HP will not drop below 90%."
    },
    {
     "label": "Peak Patrol Song",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "A strong stat stick due to the large amount of DEF% it offers. The teamwide buff to Elemental DMG Bonus is a minor benefit."
    },
    {
     "label": "Light of Foliar Incision",
     "weapons": [
      "Light of Foliar Incision"
     ],
     "note": "A strong stat stick due to the CRIT DMG and CRIT Rate it offers. Zibai can also make use of the passive through her regular Geo hits."
    },
    {
     "label": "Splendor of Tranquil Waters",
     "weapons": [
      "Splendor of Tranquil Waters"
     ],
     "note": "A decent stat stick due to the CRIT DMG it offers, but it provides nothing else beneficial for Zibai, as she cannot trigger its passive on her own, and even if she could, her Lunar-Crystallize Skill damage does not scale with DMG% buffs."
    },
    {
     "label": "Flute of Ezpitzal",
     "weapons": [
      "Flute of Ezpitzal"
     ],
     "note": "Zibai's best 4-star weapon, and easily accessible as a craftable weapon."
    },
    {
     "label": "Cinnabar Spindle",
     "weapons": [
      "Cinnabar Spindle"
     ],
     "note": "As only a small portion of Zibai's Skill damage is affected by the Elemental Skill Additive Base DMG Bonus, Cinnabar Spindle provides less value than Flute of Ezpitzal."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VI\""
   }
  }
 },
 {
  "id": "alyosha",
  "name": "Alyosha",
  "title": "Swift-Striding Hound",
  "element": "Electro",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Snezhnaya",
  "affiliation": "Snezhnaya",
  "birthday": "February 9",
  "constellation": "Canis Borzoides",
  "released": "2026-08-11",
  "talents": {
   "normal": "Skirmishing Spear",
   "skill": "Thunderbolt Strike",
   "burst": "Hunter's Advance"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Flockingweed",
   "localSpecialtySource": "Found in Fellfrost Peak",
   "worldBoss": "Severed Tail of the Sky-Roamer",
   "worldBossSource": "Dropped by Lv. 30+ Chimeric Winged Lions",
   "common": [
    "Chimeric Core",
    "Symbiotic Chimeric Nucleus",
    "Prime Chimeric Nexus"
   ],
   "commonSource": "Dropped by Aberrant Chimeric Monsters"
  },
  "talentBooks": {
   "set": "Fortitude",
   "domain": "Domain of Mastery: Hermitage",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Elixir of the Heretic",
   "source": "Lv. 70+ The Doctor"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Heart of the Furnace",
     "sets": [
      "Heart of the Furnace"
     ],
     "note": "is the default set for Alyosha in Stellar-Conduct teams if no one else can hold it and he can trigger Stellar-Conduct (i.e. there is a Cryo aura on the enemy)."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Alyosha uses 4pc NO when another teammate holds 4pc Heart of the Furnace. This set can also be used in non-Stellar-Conduct teams."
    }
   ],
   "weapons": [
    {
     "label": "Symphonist of Scents",
     "weapons": [
      "Symphonist of Scents"
     ],
     "note": "Alyosha can activate Symphonist of Scents' passive with his healing. This provides a nice ATK% buff to his on-fielder (and potentially an off-fielder with his C4)."
    },
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is Alyosha's default Polearm option. It provides high Base ATK relative to other 4-star options and helps lower the entire team's ER requirements."
    },
    {
     "label": "Frostbreath",
     "weapons": [
      "Frostbreath"
     ],
     "note": "provides similar benefits to Favonius Lance, but grants Alyosha's teammates with Flat Energy instead of particles."
    },
    {
     "label": "ER Polearms",
     "weapons": [
      "Skyward Spine",
      "\"The Catch\"",
      "Mountain-Bracing Bolt",
      "Prototype Starglitter",
      "Tamayuratei no Ohanashi"
     ],
     "note": "Engulfing Lightning, Skyward Spine, \"The Catch\", Mountain-Bracing Bolt, Prototype Starglitter, Tamayuratei no Ohanashi"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.0"
   }
  }
 },
 {
  "id": "beidou",
  "name": "Beidou",
  "title": "Uncrowned Lord of the Ocean",
  "element": "Electro",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "The Crux",
  "birthday": "February 14",
  "constellation": "Victor Mare",
  "released": "2020-09-15",
  "talents": {
   "normal": "Oceanborne",
   "skill": "Tidecaller",
   "burst": "Stormbreaker"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Noctilucous Jade",
   "localSpecialtySource": "Found in caves in Liyue",
   "worldBoss": "Lightning Prism",
   "worldBossSource": "Dropped by Lv. 30+ Electro Hypostases",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Sigh",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Lv. 90 (Quicken) ≥ Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "As Beidou has relatively high ER requirements and deals most of her damage through her Burst, 4pc Emblem of Severed Fate is her general Best-in-Slot set. It is recommended to farm or strongbox this set."
    },
    {
     "label": "4pc Thundersoother",
     "sets": [
      "Thundersoother"
     ],
     "note": "While 4pc Thundersoother is a strong option for Beidou, it is situational due to its conditional 4pc effect and can only be utilized effectively in Electro-Charged or Aggravate teams (with low Dendro application). Nonetheless, it can be a good alternative to 4pc Emblem or 2pc combinations in those scenarios."
    }
   ],
   "weapons": [
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "A fully stacked Serpent Spine can be Beidou's best weapon, especially at high refinements, with Bennett, or in Aggravate. In the Spiral Abyss, it is best to put Beidou in the first slot to pre-stack its passive before starting combat. However, in game modes where it cannot be pre-stacked, it falls behind 5* alternatives."
    },
    {
     "label": "A Thousand Blazing Suns, Beacon of the Reed Sea, Verdict, Redhorn Stonethresher",
     "weapons": [
      "A Thousand Blazing Suns",
      "Beacon of the Reed Sea",
      "Verdict",
      "Redhorn Stonethresher"
     ],
     "note": "Solid options for Beidou due to the CRIT and Base ATK they provide. A Thousand Blazing Suns, Beacon of the Reed Sea, and Verdict are preferable since Beidou can reliably gain some benefit from their passives."
    },
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "A consistently good option that is best when paired with DMG% buffs (e.g., Kazuha). However, its passive is often inconsistent, making it difficult to snapshot onto Beidou's Burst."
    },
    {
     "label": "Akuoumaru",
     "weapons": [
      "Akuoumaru"
     ],
     "note": "The Burst DMG% this weapon provides makes it a solid choice, considering a majority of Beidou's damage comes from her Burst. It can outperform most other weapons at high refinements."
    },
    {
     "label": "\"Ultimate Overlord's Mega Magic Sword\"",
     "weapons": [
      "\"Ultimate Overlord's Mega Magic Sword\""
     ],
     "note": "Options with high Base ATK and ER% secondary stats"
    },
    {
     "label": "Luxurious Sea-Lord",
     "weapons": [
      "Luxurious Sea-Lord"
     ],
     "note": "This weapon was obtainable from the Version 2.1 Event. The fish provides valuable Burst DMG% and ATK%. It's also a funny weapon to use on a sailor."
    },
    {
     "label": "Tidal Shadow, The Unforged, Lithic Blade",
     "weapons": [
      "Tidal Shadow",
      "The Unforged",
      "Lithic Blade"
     ],
     "note": "Options that provide a lot of ATK%."
    },
    {
     "label": "Tidal Shadow",
     "weapons": [
      "Tidal Shadow"
     ],
     "note": "requires a healer to trigger its passive; this is inconsistent with Bennett"
    },
    {
     "label": "Rainslasher, Mailed Flower",
     "weapons": [
      "Rainslasher",
      "Mailed Flower"
     ],
     "note": "These weapons' EM stats limit their use to Quicken teams."
    },
    {
     "label": "Rainslasher",
     "weapons": [
      "Rainslasher"
     ],
     "note": "'s extra DMG% against enemies affected by Electro pairs well with Beidou being"
    },
    {
     "label": "Other ER% Claymores",
     "weapons": [
      "Favonius Greatsword",
      "Sacrificial Greatsword",
      "Katsuragikiri Nagamasa"
     ],
     "note": ""
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.8"
   }
  }
 },
 {
  "id": "clorinde",
  "name": "Clorinde",
  "title": "Candlebearer, Shadowhunter",
  "element": "Electro",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Trial Court",
  "birthday": "September 20",
  "constellation": "Rapperia",
  "released": "2024-06-04",
  "talents": {
   "normal": "Oath of Hunting Shadows",
   "skill": "Hunter's Vigil",
   "burst": "Last Lightfall"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Lumitoile",
   "localSpecialtySource": "Found in Liffey Region",
   "worldBoss": "Fontemer Unihorn",
   "worldBossSource": "Dropped by Lv. 30+ Millennial Pearl Seahorses",
   "common": [
    "Transoceanic Pearl",
    "Transoceanic Chunk",
    "Xenochromatic Crystal"
   ],
   "commonSource": "Dropped by Fontemer Aberrants"
  },
  "talentBooks": {
   "set": "Justice",
   "domain": "Domain of Mastery: Admonishing Engraving",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Everamber",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level ≥ Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Fragment of Harmonic Whimsy",
     "sets": [
      "Fragment of Harmonic Whimsy"
     ],
     "note": "The most versatile and consistent set for Clorinde. It provides her with the highest personal damage in all her teams, as she easily stacks the 4pc effect."
    },
    {
     "label": "4pc Thundering Fury",
     "sets": [
      "Thundering Fury"
     ],
     "note": "This set allows Clorinde to be used in ~25s rotations in Quicken-based teams, which is especially useful for maximizing Oz uptime (nearly 100%), as opposed to ~16s rotations where Oz uptime is only around 75%."
    },
    {
     "label": "4pc Echoes of an Offering",
     "sets": [
      "Echoes of an Offering"
     ],
     "note": "This set is a surprisingly strong option. Clorinde can make strong use of the 4pc effect and it can come out equal to or ahead of 4pc Whimsy in Overload teams."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "As the majority of Clorinde's damage is coded as Normal Attack damage, the 4pc effect provides a sizable damage gain over other 4pc sets or 2pc mixed sets, but it pales in comparison to the sets mentioned above."
    }
   ],
   "weapons": [
    {
     "label": "5★ Absolution",
     "weapons": [
      "Absolution"
     ],
     "note": "Clorinde's signature weapon and Best-in-Slot, buffing all of her damage."
    },
    {
     "label": "5★ Haran Geppaku Futsu",
     "weapons": [
      "Haran Geppaku Futsu"
     ],
     "note": "Most of Clorinde's damage share (or all it, if she uses 4pc Thundering Fury) is Normal Attack damage, making this a great option, provided that you do not overcap her CRIT Rate."
    },
    {
     "label": "5-Star CRIT DMG Swords",
     "weapons": [
      "Mistsplitter Reforged"
     ],
     "note": "Uraku Misugiri, Mistsplitter Reforged"
    },
    {
     "label": "4★ The Black Sword",
     "weapons": [
      "The Black Sword"
     ],
     "note": "A strong 4-star option, especially in teams where ATK buffs are plentiful, such as when Clorinde is paired with Sara, Iansan, or Bennett."
    },
    {
     "label": "4★ Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "As a craftable weapon, Finale of the Deep is generally Clorinde's strongest free-to-play weapon, as it perfectly synergizes with her kit and field time."
    },
    {
     "label": "4★ Calamity of Eshu (Shielded)",
     "weapons": [
      "Calamity of Eshu"
     ],
     "note": "This weapon has a very strong passive effect, but only when Clorinde is protected by a shield, such as from Thoma, Kirara, Lan Yan, or Crystallize."
    },
    {
     "label": "3★ Harbinger of Dawn (Passive Active)",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "A strong 3-star option if you are able to maintain its passive in teams where ATK buffs are plentiful, such as when Clorinde is paired with Sara, Iansan, or Bennett."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.7"
   }
  }
 },
 {
  "id": "cyno",
  "name": "Cyno",
  "title": "Judicator of Secrets",
  "element": "Electro",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Sumeru",
  "affiliation": "Temple of Silence",
  "birthday": "June 23",
  "constellation": "Lupus Aureus",
  "released": "2022-09-27",
  "talents": {
   "normal": "Invoker's Spear",
   "skill": "Secret Rite: Chasmic Soulfarer",
   "burst": "Sacred Rite: Wolf's Swiftness"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Scarab",
   "localSpecialtySource": "Found in the desert ruins of Sumeru",
   "worldBoss": "Thunderclap Fruitcore",
   "worldBossSource": "Dropped by Lv. 30+ Electro Regisvines",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Admonition",
   "domain": "Domain of Mastery: Full Moon",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mudra of the Malefic General",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Level 90 = Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Thundering Fury",
     "sets": [
      "Thundering Fury"
     ],
     "note": "(TF)4pc Thundering Fury is Cyno's Best-in-Slot artifact set. It increases his damage and significantly lowers his ER requirements through additional Skill casts."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "4pc Gilded Dreams is an alternative to 4pc Thundering Fury; however, you should still aim for a 4pc TF set."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "(GF)4pc Gladiator's Finale is an alternative to 4pc Thundering Fury in Aggravate teams; however, it is not good in Quickbloom teams (since 2pc + 2pc combinations perform better)."
    },
    {
     "label": "4pc Flower of Paradise Lost",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "is competitive with 4pc Gilded Dreams only in a Quickbloom team with Xingqiu and 2 Dendro characters."
    }
   ],
   "weapons": [
    {
     "label": "Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "is Cyno's Best-in-Slot in Quickbloom"
    },
    {
     "label": "Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "is Cyno's second-best option in Quickbloom teams, even at R1. At R5, it performs just slightly worse than Staff of the Scarlet Sands."
    },
    {
     "label": "Primordial Jade Winged-Spear",
     "weapons": [
      "Primordial Jade Winged-Spear"
     ],
     "note": "is a viable option in Quickbloom; however, it is not worth pulling for Cyno in Quickbloom since his 4-star options perform similarly."
    },
    {
     "label": "Kitain Cross Spear R5",
     "weapons": [
      "Kitain Cross Spear"
     ],
     "note": "is extremely valuable in Quickbloom teams where Cyno is the sole Electro character, since he has high ER requirements (even with 4pc Thundering Fury)."
    },
    {
     "label": "White Tassel R5",
     "weapons": [
      "White Tassel"
     ],
     "note": "is a strong option with Cyno. It performs on par with Deathmatch."
    },
    {
     "label": "White Tassel",
     "weapons": [
      "White Tassel"
     ],
     "note": "is freely obtained from chests in Liyue."
    },
    {
     "label": "Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "is a viable option in Quickbloom if you have it. Nonetheless, Ballad of the Fjords is a stronger option at all refinements."
    },
    {
     "label": "Missive Windspear R5",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "is an event-exclusive option from Version 3.1. It performs on par with White Tassel."
    },
    {
     "label": "Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "is Cyno's Best-in-Slot in Aggravate"
    },
    {
     "label": "Primordial Jade Winged-Spear",
     "weapons": [
      "Primordial Jade Winged-Spear"
     ],
     "note": "is Cyno's second-best weapon in Aggravate. Cyno's high field time lets him make full use of its passive."
    },
    {
     "label": "Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "is Cyno's best 4-star option in Aggravate, performing just slightly better than Deathmatch."
    },
    {
     "label": "Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "performs on par with Ballad of the Fjords in Aggravate teams."
    },
    {
     "label": "Staff of Homa",
     "weapons": [
      "Staff of Homa"
     ],
     "note": "is a viable option in Aggravate teams, performing just slightl"
    },
    {
     "label": "White Tassel R5",
     "weapons": [
      "White Tassel"
     ],
     "note": "is a strong option with Cyno. It performs better than R1 Ballad of the Fjords and Deathmatch."
    },
    {
     "label": "White Tassel",
     "weapons": [
      "White Tassel"
     ],
     "note": "is freely obtained from chests in Liyue."
    },
    {
     "label": "Missive Windspear R5",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "is an event-exclusive option from Version 3.1. It performs on par with White Tassel."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.2"
   }
  }
 },
 {
  "id": "danica",
  "name": "Danica",
  "title": "Winter Palace's Attendant Shadow",
  "element": "Electro",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Zapolyarny Palace",
  "birthday": "April 9",
  "constellation": "Orcinus Orca",
  "released": "2026-12-15",
  "talents": {
   "normal": "Canon of Cleanliness",
   "skill": "Scouring Anchor",
   "burst": "Rite to Cleanse the World"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Flockingweed",
   "localSpecialtySource": "Found in Fellfrost Peak",
   "worldBoss": "Damaged Flint",
   "worldBossSource": "Dropped by Lv. 30+ Chimeric Shellspinners",
   "common": [
    "Ethereal Glimmershard",
    "Ethereal Crystal",
    "Ethereal Crystalscale Stone"
   ],
   "commonSource": "Dropped by Fae of Crystalline Flesh"
  },
  "talentBooks": {
   "set": "Glory",
   "domain": "Domain of Mastery: Shared Vision",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Twisted Withered Branch",
   "source": "Lv. 70+ Il Dottore"
  },
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "dori",
  "name": "Dori",
  "title": "Treasure of Dream Garden",
  "element": "Electro",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Sumeru",
  "affiliation": "The Palace of Alcazarzaray",
  "birthday": "December 21",
  "constellation": "Magicae Lucerna",
  "released": "2022-09-09",
  "talents": {
   "normal": "Marvelous Sword-Dance (Modified)",
   "skill": "Spirit-Warding Lamp: Troubleshooter Cannon",
   "burst": "Alcazarzaray's Exactitude"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Kalpalata Lotus",
   "localSpecialtySource": "Found in the mountains of Sumeru",
   "worldBoss": "Thunderclap Fruitcore",
   "worldBossSource": "Dropped by Lv. 30+ Electro Regisvines",
   "common": [
    "Faded Red Satin",
    "Trimmed Red Silk",
    "Rich Red Brocade"
   ],
   "commonSource": "Dropped by The Eremites"
  },
  "talentBooks": {
   "set": "Ingenuity",
   "domain": "Domain of Mastery: Witticism",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Bloodjade Branch",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": "C6 Driver: Burst > Normal Attack > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "normal"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": "C6 Driver",
   "artifacts": [],
   "weapons": [
    {
     "label": "Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "[Flexible]"
    },
    {
     "label": "Sacrificial Greatsword",
     "weapons": [
      "Sacrificial Greatsword"
     ],
     "note": "[Flexible]"
    },
    {
     "label": "Katsuragikiri Nagamasa",
     "weapons": [
      "Katsuragikiri Nagamasa"
     ],
     "note": "[Flexible]"
    },
    {
     "label": "Forest Regalia",
     "weapons": [
      "Forest Regalia"
     ],
     "note": "[Flexible]"
    },
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "/Talking Stick[Aggravate]"
    },
    {
     "label": "Rainslasher",
     "weapons": [
      "Rainslasher"
     ],
     "note": "/Bloodtainted Greatsword[Aggravate] and [Hyperbloom]"
    },
    {
     "label": "Makhaira Aquamarine",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "[Hyperbloom]"
    },
    {
     "label": "Blackcliff Slasher",
     "weapons": [
      "Blackcliff Slasher"
     ],
     "note": "[Aggravate]"
    },
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "[Flexible]"
    },
    {
     "label": "The Bell",
     "weapons": [
      "The Bell"
     ],
     "note": "[Flexible]"
    },
    {
     "label": "The Bell",
     "weapons": [
      "The Bell"
     ],
     "note": "is an option to enhance Dori's defensive utilities through its high HP% and the s"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "fischl",
  "name": "Fischl",
  "title": "Prinzessin der Verurteilung!",
  "element": "Electro",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Adventurers' Guild",
  "birthday": "May 27",
  "constellation": "Corvus",
  "released": "2020-09-15",
  "talents": {
   "normal": "Bolts of Downfall",
   "skill": "Nightrider",
   "burst": "Midnight Phantasmagoria"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Small Lamp Grass",
   "localSpecialtySource": "Found in Wolvendom",
   "worldBoss": "Lightning Prism",
   "worldBossSource": "Dropped by Lv. 30+ Electro Hypostases",
   "common": [
    "Firm Arrowhead",
    "Sharp Arrowhead",
    "Weathered Arrowhead"
   ],
   "commonSource": "Dropped by Hilichurl Shooters"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Spirit Locket of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Off-Field DPS: Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": "Off-Field DPS",
   "artifacts": [
    {
     "label": "4pc Golden Troupe (4GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "Uncontested best artifact set for off-field DPS Fischl due to the massive amount of Skill DMG% it provides. It is a less powerful but still viable option for on-field DPS builds focused on Electro damage, particularly with Fischl's C6."
    },
    {
     "label": "4pc Thundersoother (4TS)",
     "sets": [
      "Thundersoother"
     ],
     "note": "Theoretically high damage ceiling for Electro-Charged and Aggravate teams, but not recommended because of its heavily conditional and niche passive."
    },
    {
     "label": "4pc Gilded Dreams (4GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Comparable to Thundersoother in Electro-Charged and Aggravate teams, but drastically drops in value otherwise. Not worth farming specifically for Fischl, but can be resin efficient considering many other units who would like to use 4GD. Oz should be (re)summoned after triggering the 4pc set effect to snapshot the buffs."
    },
    {
     "label": "4pc Tenacity of the Millelith (4ToM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Generally not recommended to farm for, but Fischl can provide high uptime on the 4pc passive. Sacrifices Fischl's personal damage for team buffs, but can provide a marginal overall upgrade to team DPS in ATK-scaling teams. Oz should be (re)summoned after triggering the 4pc set effect to snapshot the buffs."
    },
    {
     "label": "4pc Pale Flame (4PF)",
     "sets": [
      "Pale Flame"
     ],
     "note": "Solid set for on-field DPS builds only. After the first rotation, Oz will benefit greatly from the 4pc ATK% buff."
    }
   ],
   "weapons": [
    {
     "label": "Polar Star",
     "weapons": [
      "Polar Star"
     ],
     "note": "Fischl's BiS for all builds. Strong CRIT Rate main stat, strong passive that gives a hefty amount of ATK and Skill/Burst DMG."
    },
    {
     "label": "Alley Hunter",
     "weapons": [
      "Alley Hunter"
     ],
     "note": "A strong 4-star option for off-field DPS builds due to its easily obtainable stacks."
    },
    {
     "label": "The Stringless",
     "weapons": [
      "The Stringless"
     ],
     "note": "Very good off-field DPS option for Quicken teams - particularly Aggravate - due to the EM and Skill DMG it provides. Falls off in non-Quicken teams due to EM not being as useful. Refinements increase the strength of this weapon."
    },
    {
     "label": "Prototype Crescent, Song of Stillness",
     "weapons": [
      "Prototype Crescent",
      "Song of Stillness"
     ],
     "note": "F2P options for all builds. Oz should be summoned after triggering the weapons' passives to snapshot the buffs. Fischl's C4 Burst healing can also trigger Song of Stillness, but Oz must be resummoned afterwards to properly snapshot the buff."
    },
    {
     "label": "Fading Twilight",
     "weapons": [
      "Fading Twilight"
     ],
     "note": "Another strong F2P but event-exclusive option. Off-field DPS Fischl can make good use of the ER and extra damage it gives."
    },
    {
     "label": "Rust",
     "weapons": [
      "Rust"
     ],
     "note": "Since Aimed Shots are not an integral part of Fischl's kit, this weapon performs decently for on-field DPS builds only."
    },
    {
     "label": "Mitternachts Waltz",
     "weapons": [
      "Mitternachts Waltz"
     ],
     "note": "Aesthetically pleasing, but relevant only for on-field DPS playstyles that also maximize Oz uptime. Not recommended otherwise."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "flins",
  "name": "Flins",
  "title": "Shadowy Lights, Stranger Wights",
  "element": "Electro",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Nod-Krai",
  "affiliation": "Lightkeepers",
  "birthday": "October 31",
  "constellation": "Laterna Vigilis",
  "released": "2025-09-30",
  "talents": {
   "normal": "Pocztowy Demonspear",
   "skill": "Ancient Rite: Arcane Light",
   "burst": "Ancient Ritual: Cometh the Night"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Frostlamp Flower",
   "localSpecialtySource": "Found in the Final Night Cemetery",
   "worldBoss": "Precision Kuuvahki Stamping Die",
   "worldBossSource": "Dropped by Lv. 30+ Knuckle Duckles",
   "common": [
    "Broken Drive Shaft",
    "Reinforced Drive Shaft",
    "Precision Drive Shaft"
   ],
   "commonSource": "Dropped by Landcruisers"
  },
  "talentBooks": {
   "set": "Vagrancy",
   "domain": "Domain of Mastery: Overturned Roost",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Queen",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Level 90 > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Night of the Sky's Unveiling (NotSU)",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "Flins's best artifact set. Flins is ideally played in a team where the Moonsign is Ascendant Gleam (Level 2), where the 4pc set effect gives him 30% CRIT Rate and gives all party members 10% Lunar Reaction DMG Bonus (including Lunar-Charged)."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "A considerable temporary option in teams with Furina. While performing not so far behind 4pc NotSU, 4pc MH and Furina limit his team options by requiring a healer to maintain the buffs. He also loses out on the teamwide Lunar Reaction DMG Bonus of 4pc NotSU."
    },
    {
     "label": "4pc Thundering Fury (TF)",
     "sets": [
      "Thundering Fury"
     ],
     "note": "A very niche set to consider for Flins in teams with Fischl; 4pc TF reduces the cooldown of Flins's normal Skill, which allows him to cut down the rotation length, thus increasing Fischl's Oz uptime. This results in a slight team DPS increase, but it is not recommended when Flins is at C1+ due to Flins's mandatory field time requirement with 3 instances of special Bursts."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "A transitory set to use while farming for 4pc NotSU if you already have pieces at hand."
    }
   ],
   "weapons": [
    {
     "label": "5★ Bloodsoaked Ruins",
     "weapons": [
      "Bloodsoaked Ruins"
     ],
     "note": "Flins's signature and best weapon option. It provides high Base ATK, CRIT Rate, CRIT DMG, and Lunar-Charged DMG Bonus. Its Energy refund greatly reduces his ER requirements (by approximately 25-30%)."
    },
    {
     "label": "5★ Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "is Flins's second best weapon option, which gives him plenty of CRIT Rate and an extra ATK buff based on his EM."
    },
    {
     "label": "5★ CRIT Polearms",
     "weapons": [
      "Staff of Homa",
      "Symphonist of Scents",
      "Lumidouce Elegy",
      "Primordial Jade Winged-Spear"
     ],
     "note": "Fractured Halo, Staff of Homa, Symphonist of Scents, Lumidouce Elegy, Primordial Jade Winged-Spear (PJWS)"
    },
    {
     "label": "5★ Vortex Vanquisher",
     "weapons": [
      "Vortex Vanquisher"
     ],
     "note": ""
    },
    {
     "label": "5★ Skyward Spine, Engulfing Lightning",
     "weapons": [
      "Skyward Spine",
      "Engulfing Lightning"
     ],
     "note": "allows Flins to use his normal Burst more frequently, but it is nothing to write home about. Both weapons get weaker with lower ER requirements."
    },
    {
     "label": "4★ Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "Flins's general best 4-star option, especially at high refinement where it can even compete with his other 5-star choices. However, its performance drops against 2 or more enemies."
    },
    {
     "label": "4★ Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "performs slightly worse than Deathmatch (against one enemy) at equal refinements, as Flins can get an abundance of EM buffs from his teammates (Ineffa's A4, 4pc SMS, Sucrose's EM share, etc.) and himself (his A4, 2pc NotSU)."
    },
    {
     "label": "4★ Sacrificer's Staff",
     "weapons": [
      "Sacrificer's Staff"
     ],
     "note": "At C0, an R1 Sacrificer's Staff only slightly outperforms an R5 Tamayuratei in single-target fights, as Flins's cooldowns limit him to a single passive stack. However, at C1+, he can consistently gain and refresh stacks with each special Skill cast. This allows the Staff to rival or even surpass R1 Deathmatch, particularly at higher refinements or in scenarios where Flins has high ER requirements."
    },
    {
     "label": "4★ Tamayuratei no Ohanashi",
     "weapons": [
      "Tamayuratei no Ohanashi"
     ],
     "note": "This event-limited weapon performs similarly to R1 Ballad of the Fjords, making it one of his best 4-star weapon options if you have it. Tamayuratei is good for its ER secondary stat; its value diminishes when Flins has lower ER requirements (below 130%)."
    },
    {
     "label": "4★ Prospector's Shovel",
     "weapons": [
      "Prospector's Shovel"
     ],
     "note": "This Nod-Krai craftable Polearm is the best free and fully obtainable option for Flins, providing him up to 48% Lunar-Charged DMG Bonus at Ascendant Gleam."
    },
    {
     "label": "4★ Missive Windspear",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "'s performance is not too far off from Prospector's Shovel. A choice if you do not want to spend billets on Prospector's Shovel and lack other options."
    },
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "gets an honorable mention for its particle generation and ability to enable Flins's normal Burst once every 2 or 3 rotations (on top of the usual 2 short Bursts every rotation). However, it is still not recommended over the aforementioned options unless you just really want to see his aura-farming normal Burst animation."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VI\""
   }
  }
 },
 {
  "id": "iansan",
  "name": "Iansan",
  "title": "Tempered in Molten Stone",
  "element": "Electro",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Natlan",
  "affiliation": "Teteocan",
  "birthday": "August 8",
  "constellation": "Carnotaurus",
  "released": "2025-03-25",
  "talents": {
   "normal": "Weighted Spike",
   "skill": "Thunderbolt Rush",
   "burst": "The Three Principles of Power"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Dracolite",
   "localSpecialtySource": "Found in Atocpan",
   "worldBoss": "Ensnaring Gaze",
   "worldBossSource": "Dropped by Lv. 30+ Tenebrous Papilla",
   "common": [
    "Sentry's Wooden Whistle",
    "Warrior's Metal Whistle",
    "Saurian-Crowned Warrior's Golden Whistle"
   ],
   "commonSource": "Dropped by Sauroform Tribal Warriors"
  },
  "talentBooks": {
   "set": "Contention",
   "domain": "Domain of Mastery: Sublime Turning",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Denial and Judgment",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Character Level",
   "talentOrder": [
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal",
    "skill"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": ""
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Set Bonuses: ATK%, Energy Recharge, Scroll of the Hero of Cinder City"
    }
   ],
   "weapons": [
    {
     "label": "5★ Symphonist of Scents",
     "weapons": [
      "Symphonist of Scents"
     ],
     "note": ""
    },
    {
     "label": "Symphonist of Scents",
     "weapons": [
      "Symphonist of Scents"
     ],
     "note": "' unique healing requirement and 3s buff duration make it an excellent"
    },
    {
     "label": "5★ Calamity Queller",
     "weapons": [
      "Calamity Queller"
     ],
     "note": "'s high Base ATK and the copious amount of ATK% from its passive make it Iansan's second-best weapon when her ER Requirements are low."
    },
    {
     "label": "4★",
     "weapons": [
      "Favonius Lance"
     ],
     "note": ""
    },
    {
     "label": "5★ Skyward Spine",
     "weapons": [
      "Skyward Spine"
     ],
     "note": "As a standard banner 5-star weapon, Skyward Spine is a solid stat stick due to its high Base ATK and ER secondary stat."
    },
    {
     "label": "5★ Lumidouce Elegy, Staff of Homa",
     "weapons": [
      "Lumidouce Elegy",
      "Staff of Homa"
     ],
     "note": "Other 5-star weapons that help Iansan meet her ATK buff cap with their high base ATK and ATK-boosting passives. They are decent options on Iansan when her ER requirements are low."
    },
    {
     "label": "4★ Missive Windspear",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "An event weapon from Version 3.1, Missive Windspear offers plenty of ATK% through its secondary stat and passive, and it is a great choice when Iansan's ER requirements are low. Note that its 10s ATK% passive doesn't have full uptime."
    },
    {
     "label": "4★ Prospector's Drill, Wavebreaker's Fin, Lithic Spear",
     "weapons": [
      "Prospector's Drill",
      "Wavebreaker's Fin",
      "Lithic Spear"
     ],
     "note": "Sacrificer's StaffOther 4-star options that help Iansan meet her ATK buff cap. These limited 4-star weapons provide ATK% via their secondary stats or passives, making them strong in situations where Iansan's ER requirements are low. Although Sacrificer's Staff provides some ER and ATK%, Iansan cannot refresh or maintain its passive, so she should not build around the extra ATK%."
    },
    {
     "label": "4★ The Catch, Prototype Starglitter",
     "weapons": [
      "Prototype Starglitter"
     ],
     "note": "Options if none of the above weapons are available. The Catch and Prototype Starglitter offer ER secondary stats to help Iansan meet her ER requirements, and are permanently obtainable for all players."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": null
   }
  }
 },
 {
  "id": "ineffa",
  "name": "Ineffa",
  "title": "Boom Boom Thunderwave",
  "element": "Electro",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Nod-Krai",
  "affiliation": "Clink-Clank Krumkake Craftshop",
  "birthday": "April 2",
  "constellation": "Vanilla Planifolia",
  "released": "2025-07-29",
  "talents": {
   "normal": "Cyclonic Duster",
   "skill": "Cleaning Mode: Carrier Frequency",
   "burst": "Supreme Instruction: Cyclonic Exterminator"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Glowing Hornshroom",
   "localSpecialtySource": "Found on Tezcatepetonco Range",
   "worldBoss": "Secret Source Airflow Accumulator",
   "worldBossSource": "Dropped by Lv. 30+ Secret Source Automaton: Overseer Device",
   "common": [
    "Sentry's Wooden Whistle",
    "Warrior's Metal Whistle",
    "Saurian-Crowned Warrior's Golden Whistle"
   ],
   "commonSource": "Dropped by Sauroform Tribal Warriors"
  },
  "talentBooks": {
   "set": "Conflict",
   "domain": "Domain of Mastery: Return",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Sunfire",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Skill > Burst >> Normal Attack",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Aubade of Morningstar and Moon (Aubade)",
     "sets": [
      "Aubade of Morningstar and Moon"
     ],
     "note": "Ineffa's best set for personal damage output in teams with other Moonsign characters thanks to its large Lunar Reaction DMG% self-buff. Even in teams where Ineffa is the only Moonsign character, 4pc Aubade is still a decent set with 80 EM and 20% Lunar-Charged DMG%, making it her most recommended set for general use. Nevertheless, this set incentivizes the use of a second Moonsign character for In"
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "4pc GD can be used as the placeholder while farming for 4pc Aubade, or in teams without any Moonsign teammate for 4pc Aubade's Ascendant Gleam effect. She can use both the EM and ATK% buffs of 4pc GD without any issue."
    },
    {
     "label": "4pc Night of the Sky's Unveiling (NotSU)",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "4pc NotSU is more suited to an on-field DPS playstyle since its 4pc effect lasts for only 4s. However, Ineffa can use it if she maintains plenty of field time or swaps in frequently. 4pc NotSU performs better than any other set in these scenarios."
    },
    {
     "label": "4pc Thundering Fury (TF)",
     "sets": [
      "Thundering Fury"
     ],
     "note": "4pc Thundering Fury is similar to mixed sets in DPS performance since it gives Lunar-Charged DMG Bonus in its 4pc effect as of Version 5.8. Its Elemental Skill cooldown-reducing passive is rarely useful on Ineffa as she can easily maintain full Birgitta uptime and shield duration."
    },
    {
     "label": "Support Sets",
     "sets": [
      "Noblesse Oblige",
      "Deepwood Memories",
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Tenacity of the Millelith (TotM), Noblesse Oblige (NO), Deepwood Memories (DW), Scroll of the Hero of Cinder City (Scroll)"
    },
    {
     "label": "4pc Golden Troupe (GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "As Ineffa's Lunar-Charged damage does not benefit from DMG Bonus buffs, Golden Troupe (both 2pc and 4pc) is a bad artifact choice."
    },
    {
     "label": "4pc Flower of Paradise Lost (FoPL)",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "Good option for a Hyperbloom team, but 4pc GD tends to be better as it also buffs her occasional Lunar-Charged damage."
    }
   ],
   "weapons": [
    {
     "label": "5★ Fractured Halo",
     "weapons": [
      "Fractured Halo"
     ],
     "note": "Ineffa's signature and BiS weapon for both team and personal damage thanks to the 40% Lunar-Charged DMG Bonus and 24% ATK. Note that this buff lasts the whole 20s after Ineffa generates a shield, regardless of whether the shield remains unbroken for such duration or not."
    },
    {
     "label": "Fractured Halo",
     "weapons": [
      "Fractured Halo"
     ],
     "note": "deals ~30-35% more damage than Missive Windspear."
    },
    {
     "label": "5★ Bloodsoaked Ruins",
     "weapons": [
      "Bloodsoaked Ruins"
     ],
     "note": "is one of Ineffa's higher-end 5-star options thanks to its good statline and useful passive. It restores 12 Energy to Ineffa (practically) every rotation, thus greatly decreasing her ER requirements. The other parts of its passive are short-lived: the Lunar-Charged DMG Bonus only lasts 3.5s after Ineffa uses her Burst, and the CRIT DMG buff only lasts 6s after Lunar-Charged is triggered (while Ine"
    },
    {
     "label": "Lumidouce Elegy",
     "weapons": [
      "Lumidouce Elegy"
     ],
     "note": ""
    },
    {
     "label": "Symphonist of Scents",
     "weapons": [
      "Symphonist of Scents"
     ],
     "note": ""
    },
    {
     "label": "Calamity Queller",
     "weapons": [
      "Calamity Queller"
     ],
     "note": "Competitive 5-star options for Ineffa with a good balance between Base AT"
    },
    {
     "label": "5★ Crimson Moon's Semblance",
     "weapons": [
      "Crimson Moon's Semblance"
     ],
     "note": ""
    },
    {
     "label": "Primordial Jade Winged-Spear",
     "weapons": [
      "Primordial Jade Winged-Spear"
     ],
     "note": "Decent 5-star Polearms, albeit weaker than the above options"
    },
    {
     "label": "5★ Skyward Spine",
     "weapons": [
      "Skyward Spine"
     ],
     "note": "Surprisingly decent 5-star Standard weapon with an ER secondary stat that can be useful for Ineffa in higher-ER requirement scenarios. Its performance plummets in Energy-rich environments or with Ineffa's C4."
    },
    {
     "label": "5★ Vortex Vanquisher",
     "weapons": [
      "Vortex Vanquisher"
     ],
     "note": "Good option for on-field playstyles, where Ineffa can quickly stack and maintain the weapon passive. Decent option for off-field playstyles."
    },
    {
     "label": "4★ Prospector's Shovel",
     "weapons": [
      "Prospector's Shovel"
     ],
     "note": "In a team of Moonsign: Ascendant Gleam, Prospector's Shovel is Ineffa's general best 4-star weapon after Deathmatch and Ballad of the Fjords. Its ATK% secondary stat and 48% Lunar-Charged DMG buff at R5 are simple yet effective."
    },
    {
     "label": "4★ Sacrificer's Staff",
     "weapons": [
      "Sacrificer's Staff"
     ],
     "note": "As Ineffa can easily maintain this Polearm's passive, it is a strong 4-star weapon for her, especially if she can make use of its ER passive to use her Burst more frequently. At R1, Sacrificer's Staff performs similarly to R5 Prospector's Shovel."
    },
    {
     "label": "4★ Lithic Spear",
     "weapons": [
      "Lithic Spear"
     ],
     "note": "Good pick at high refinement and in teams with 2-3 Liyue characters. Otherwise, Lithic Spear performs worse than Missive Windspear."
    },
    {
     "label": "4★ Missive Windspear",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "A limited-event 4-star Polearm that provides ATK% and EM, which Ineffa appreciates. In rotations that only switch to her once, she can only keep the weapon passive at around half uptime (10s per rotation)."
    },
    {
     "label": "4★ Tamayuratei no Ohanashi",
     "weapons": [
      "Tamayuratei no Ohanashi"
     ],
     "note": "Another limited-event option. Tamayuratei's ATK% passive, also similar to Missive Windspear, cannot be maintained at full uptime on Ineffa. Its performance is lower than that of Missive if Ineffa has low ER requirements."
    },
    {
     "label": "4★ Kitain Cross Spear",
     "weapons": [
      "Kitain Cross Spear"
     ],
     "note": "A F2P option if Ineffa has high ER requirement; in 20s+ rotations, Kitain can trigger its passive twice. This can let Ineffa Burst every rotation while building minimal ER%, making it one of her best F2P options in high ER requirement scenarios."
    },
    {
     "label": "4★ Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "is a rather weak option for Lunar-Charged Ineffa since the DMG Bonus passive does not benefit Lunar-Charged, which is the majority of her damage. However, this weapon gains value tremendously in Hyperbloom and Overloaded teams where Ineffa's damage mostly cares about EM only."
    },
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is also a bad pick for Ineffa's damage. Nevertheless, it is only marginally behind Dragon's Bane and can pull ahead when Ineffa or her teammates' ER requirements are high."
    },
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "can also be Ineffa's most notable option for her general support role, as h"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna V\""
   }
  }
 },
 {
  "id": "keqing",
  "name": "Keqing",
  "title": "Driving Thunder",
  "element": "Electro",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Liyue Qixing",
  "birthday": "November 20",
  "constellation": "Trulla Cementarii",
  "released": "2020-09-15",
  "talents": {
   "normal": "Yunlai Swordsmanship",
   "skill": "Stellar Restoration",
   "burst": "Starward Sword"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Cor Lapis",
   "localSpecialtySource": "Found under cliffs in Liyue",
   "worldBoss": "Lightning Prism",
   "worldBossSource": "Dropped by Lv. 30+ Electro Hypostases",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Prosperity",
   "domain": "Domain of Mastery: Altar of Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ring of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null,
   "artifacts": [],
   "weapons": [],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.1"
   }
  }
 },
 {
  "id": "kujousara",
  "name": "Kujou Sara",
  "title": "Crowfeather Kaburaya",
  "element": "Electro",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Inazuma",
  "affiliation": "Tenryou Commission",
  "birthday": "July 14",
  "constellation": "Flabellum",
  "released": "2021-09-01",
  "talents": {
   "normal": "Tengu Bowmanship",
   "skill": "Tengu Stormcall",
   "burst": "Subjugation: Koukou Sendou"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Dendrobium",
   "localSpecialtySource": "Found on Nazuchi Beach",
   "worldBoss": "Storm Beads",
   "worldBossSource": "Dropped by Lv. 30+ Thunder Manifestations",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Elegance",
   "domain": "Domain of Mastery: Thundering Valley",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ashen Heart",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": "Skill ≥ Burst > Normal Attack",
   "talentOrder": [
    [
     "skill",
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [],
   "weapons": [
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "is Sara's best buffing weapon if she is able to trigg"
    },
    {
     "label": "Skyward Harp",
     "weapons": [
      "Skyward Harp"
     ],
     "note": "is Sara's best generalist option, with a passive that increases"
    },
    {
     "label": "Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "can be an exception as it provides a lot of ER% and has t"
    },
    {
     "label": "Fading Twilight",
     "weapons": [
      "Fading Twilight"
     ],
     "note": "is highly recommended as it is F2P and has everything Sar"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "3.2"
   }
  }
 },
 {
  "id": "kukishinobu",
  "name": "Kuki Shinobu",
  "title": "Mender of Tribulations",
  "element": "Electro",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Inazuma",
  "affiliation": "Arataki Gang",
  "birthday": "July 27",
  "constellation": "Tribulatio Demptio",
  "released": "2022-06-21",
  "talents": {
   "normal": "Shinobu's Shadowsword",
   "skill": "Sanctifying Ring",
   "burst": "Gyoei Narukami Kariyama Rite"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Naku Weed",
   "localSpecialtySource": "Found in Tatarasuna",
   "worldBoss": "Runic Fang",
   "worldBossSource": "Dropped by Lv. 30+ Ruin Serpents",
   "common": [
    "Spectral Husk",
    "Spectral Heart",
    "Spectral Nucleus"
   ],
   "commonSource": "Dropped by Specters"
  },
  "talentBooks": {
   "set": "Elegance",
   "domain": "Domain of Mastery: Thundering Valley",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tears of the Calamitous God",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level >> Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Flower of Paradise Lost",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "(FoPL)Shinobu's best set for Hyperbloom damage. It is recommendable for players to obtain this set from Strongbox instead of getting it directly in the Domain with Desert Pavilion Chronicle, unless they also benefit from the other set."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "(GD)The 2-piece effect increases EM by 80 and the 4-piece increases it by 100-150 depending on the flex slot."
    },
    {
     "label": "4pc Thundering Fury",
     "sets": [
      "Thundering Fury"
     ],
     "note": "Thundering Fury's 2-piece effect does not help Shinobu, and the cooldown reduction effect cannot be triggered from off-field. However, it still provides an unconditional Hyperbloom damage buff."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "This set is often used by another team member instead of Shinobu to buff her Hyperbloom damage. Nevertheless, if the situation arises, Shinobu should hold this set for her own damage."
    }
   ],
   "weapons": [
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "(5★)Highest EM secondary stat on a Sword with a passive that will benefit t"
    },
    {
     "label": "Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "(4★)Identical EM to Iron Sting but with an ER passive that benefits the"
    },
    {
     "label": "Iron Sting",
     "weapons": [
      "Iron Sting"
     ],
     "note": "(4★)Craftable Sword with an EM secondary stat. Refinements aren't impactful as"
    },
    {
     "label": "Toukabou Shigure",
     "weapons": [
      "Toukabou Shigure"
     ],
     "note": "(4★)Functionally the same as Iron Sting, it grants the same amount of EM"
    },
    {
     "label": "Key of Khaj-Nisut",
     "weapons": [
      "Key of Khaj-Nisut"
     ],
     "note": "(5★)HP% Passive increases Shinobu's healing. The weapon only gains stac"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "lisa",
  "name": "Lisa",
  "title": "Witch of Purple Rose",
  "element": "Electro",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "June 9",
  "constellation": "Tempus Fugit",
  "released": "2020-09-15",
  "talents": {
   "normal": "Lightning Touch",
   "skill": "Violet Arc",
   "burst": "Lightning Rose"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Valberry",
   "localSpecialtySource": "Found on Stormbearer Mountains",
   "worldBoss": "Lightning Prism",
   "worldBossSource": "Dropped by Lv. 30+ Electro Hypostases",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Claw",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "##### Burst ≥ Skill > Normal Attack",
   "talentOrder": [
    [
     "burst",
     "skill"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Thundering Fury (4TF)",
     "sets": [
      "Thundering Fury"
     ],
     "note": "4TF is unequivocally her ideal set as an on-field DPS in her common Dendro-inclusive teams."
    },
    {
     "label": "4pc Gilded Dreams (4GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "4GD is a selective set but can do well for Lisa in her Dendro-inclusive teams."
    },
    {
     "label": "4pc Marechaussee Hunter (4MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4MH is a highly restrictive set, intended only for use when Lisa is alongside Furina in any of Lisa's Electro-Charged or Lunar-Charged teams. However, it fares strongly in such scenarios."
    },
    {
     "label": "4pc Thundersoother (4TS)",
     "sets": [
      "Thundersoother"
     ],
     "note": "Since Lisa does have the potential to manage her Electro aura with proper rotations/ability usage, it is common for 4TS' precondition to be easily met. If micro-management is not an issue, then 4TS can compare against other sets."
    }
   ],
   "weapons": [
    {
     "label": "Starsealed Edict",
     "weapons": [
      "Starsealed Edict"
     ],
     "note": "Best-in-slot option for nearly all variants of on-field Electro Lisa. Starsealed Edict unconditionally offers an immense CRIT value and a permanently active EM buff for Lisa."
    },
    {
     "label": "Reliquary of Truth",
     "weapons": [
      "Reliquary of Truth"
     ],
     "note": "A near best-in-slot option for nearly all variants of on-field Electro Lisa, barely behind Starsealed Edict. Reliquary of Truth similarly offers unconditional CRIT value and a slightly minor EM buff for Lisa. Starsealed Edict and Reliquary of Truth are close enough such that Reliquary of Truth's CRIT Rate may make it the better option."
    },
    {
     "label": "Kagura's Verity",
     "weapons": [
      "Kagura's Verity"
     ],
     "note": "A strong competitive option. Kagura's Verity mandates periodic Elemental Skill usages, which Lisa can easily comply with both variants of her Elemental Skill."
    },
    {
     "label": "Vivid Notions",
     "weapons": [
      "Vivid Notions"
     ],
     "note": "In any of Lisa's Plunging teams, Vivid Notions instantly becomes her best weapon."
    },
    {
     "label": "Clash of Kings",
     "weapons": [
      "Clash of Kings"
     ],
     "note": "is Lisa's strongest 4-star option in the vast majority of her teams, providing CRIT Rate, ATK%, and EM for practically permanent uptime when 4TF is equipped. Without 4TF, its passive loses about half of its uptime."
    },
    {
     "label": "A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "Within Lisa's Dendro-related teams, A Thousand Floating Dreams does genuinely see notable worth as a weapon, often being juxtaposed to or under the other 5-star weapons. It becomes considerably weaker without Dendro reactions, though."
    },
    {
     "label": "Tome of the Eternal Flow / Surf's Up",
     "weapons": [
      "Tome of the Eternal Flow"
     ],
     "note": "/ Nocturne's Curtain CallAlthough these weapons passives are mostly ignored, their high CRIT value makes it a decent option in Lisa's Quicken teams."
    },
    {
     "label": "The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "Widsith is a formidable 4-star Catalyst for Lisa, though Clash of Kings generally offers better and more consistent performance."
    },
    {
     "label": "Skyward Atlas",
     "weapons": [
      "Skyward Atlas"
     ],
     "note": "A solid weapon for Lisa's non-Quicken archetypes. However, in Quicken teams, the ATK% does not garner as much value as it would otherwise and becomes undervalued."
    },
    {
     "label": "Flowing Purity",
     "weapons": [
      "Flowing Purity"
     ],
     "note": "A solid weapon that provides valuable DMG% buffs. Provided healing is accessible, it is Lisa's best craftable 4-star weapon as an on-field DPS."
    },
    {
     "label": "Mappa Mare",
     "weapons": [
      "Mappa Mare"
     ],
     "note": "A decent weapon considering it can compete against Flowing Purity if there is no healing to properly activate Flowing Purity's passive."
    },
    {
     "label": "Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "A great weapon considering it is Lisa's best craftable 4-star weapon as an off-field DPS with ER% and DMG%. Hakushin Ring's party DMG% buff can be of noticeable value in her various roles too."
    },
    {
     "label": "Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "A great choice for this archetype; specifically if only the other Elemental DMG% buff proves to be useful. Hakushin Ring often outperforms TTDS in Quicken teams."
    },
    {
     "label": "Thrilling Tales of Dragon Slayers (TTDS)",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "At R5, TTDS provides a hefty ATK% boost to whomever Lisa is buffing by swapping onto them."
    },
    {
     "label": "Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "In the cases that Lisa is necessary for her Burst uptime for her DEF Shred or for supplying the team with additional Energy, Favonius Codex is a safe and usable option."
    },
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "'s Energy regeneration functions exclusively for its wielder. However, its passive allows Lisa to heal allies, which gives her a niche in other Furina teams as a support."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.2"
   }
  }
 },
 {
  "id": "mitya",
  "name": "Mitya",
  "title": "Rules Set at Naught",
  "element": "Electro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Royal Energy Commission of Snezhnaya",
  "birthday": "February 8",
  "constellation": "Nodus Gordianus",
  "released": "2026-11-03",
  "talents": {
   "normal": "Chain Reaction",
   "skill": "Principle: Variable Detection",
   "burst": "Analysis: Gradient Theory"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Kristallfold",
   "localSpecialtySource": "Found in Downtown Novokitezhgrad",
   "worldBoss": "Shattered Stability Anchor",
   "worldBossSource": "Dropped by Lv. 30+ Wavebinders",
   "common": [
    "Chimeric Core",
    "Symbiotic Chimeric Nucleus",
    "Prime Chimeric Nexus"
   ],
   "commonSource": "Dropped by Aberrant Chimeric Monsters"
  },
  "talentBooks": {
   "set": "Charity",
   "domain": "Domain of Mastery: Contemplation",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mask of the Virtuous Doctor",
   "source": "Lv. 70+ The Doctor"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Burst (on-field) · Skill (off-field)",
   "artifacts": [
    {
     "label": "2pc2pc EM / 4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Often his strongest option: Mitya scales with Elemental Mastery and gets relatively little from the Stellar-Conduct 4pc. Easy to build with strong substats."
    },
    {
     "label": "4pc Disenchantment in Deep Shadow",
     "sets": [
      "Disenchantment in Deep Shadow"
     ],
     "note": "Fine on a strong set, but the ATK% 2pc is wasted on him and it can make CRIT Rate hard to manage. Not far behind on equal substats."
    }
   ],
   "weapons": [
    {
     "label": "Starsealed Edict",
     "weapons": [
      "Starsealed Edict"
     ],
     "note": "Signature weapon and clearly his best on-field pick, up to 25% more team DPS than 4-star options. Also the best weapon for Yae Miko and Wriothesley."
    },
    {
     "label": "A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "His best 5-star for team damage when playing off-field: the team buff beats his personal gain from the signature."
    },
    {
     "label": "Winter's Heavy Heart",
     "weapons": [
      "Winter's Heavy Heart"
     ],
     "note": "Best 4-star for on-field Mitya."
    },
    {
     "label": "Wandering Evenstar",
     "weapons": [
      "Wandering Evenstar"
     ],
     "note": "Best 4-star for off-field Mitya."
    },
    {
     "label": "Etherlight Spindlelute",
     "weapons": [
      "Etherlight Spindlelute"
     ],
     "note": "Great when his Energy Recharge needs are high, which they can be: he wants his Burst every rotation."
    },
    {
     "label": "Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "Often his best pick in Sandrone teams, where the extra particles ease her Energy needs."
    },
    {
     "label": "Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "Competitive single-target buff, though the 21s cooldown means it will not line up every rotation."
    },
    {
     "label": "Dawning Frost",
     "weapons": [
      "Dawning Frost"
     ],
     "note": "A solid free option; he wants CRIT or EM and little else."
    }
   ],
   "source": {
    "name": "Mobalytics build guide",
    "updatedFor": "2026-12-21",
    "url": "https://mobalytics.gg/genshin-impact/characters/mitya-build-guide"
   },
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst",
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null
  }
 },
 {
  "id": "ororon",
  "name": "Ororon",
  "title": "Shadow of the Night-Wind",
  "element": "Electro",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Natlan",
  "affiliation": "Mictlan",
  "birthday": "October 14",
  "constellation": "Vampyrum Spectrum",
  "released": "2024-11-19",
  "talents": {
   "normal": "Spiritvessel Snapshot",
   "skill": "Night's Sling",
   "burst": "Dark Voices Echo"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Glowing Hornshroom",
   "localSpecialtySource": "Found on Tezcatepetonco Range",
   "worldBoss": "Mark of the Binding Blessing",
   "worldBossSource": "Dropped by Lv. 30+ Goldflame Qucusaur Tyrant",
   "common": [
    "Juvenile Fang",
    "Seasoned Fang",
    "Tyrant's Fang"
   ],
   "commonSource": "Dropped by Natlan Saurians"
  },
  "talentBooks": {
   "set": "Kindling",
   "domain": "Domain of Mastery: Myriad Illusions",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Silk String",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level >= Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "As a Natlan character, 4pc Scroll is a naturally great option for Ororon; it offers a 40% DMG Bonus to the Elements he reacts with."
    },
    {
     "label": "Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "An alternative option for when there is already another 4pc Scroll user in the team."
    },
    {
     "label": "Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Similar to 4pc Noblesse Oblige, Ororon can use 4pc Instructor if there is another viable 4pc Scroll holder in the team. Due to Instructor's 4-star artifact stats, Ororon's damage will be lower than if he's holding 4pc Noblesse."
    }
   ],
   "weapons": [
    {
     "label": "5★ Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "Generally Best-in-Slot (BiS) for overall team damage and can be BiS for Ororon's personal damage if its ER secondary stat lets him meet ER requirements."
    },
    {
     "label": "5★ Stat Sticks",
     "weapons": [
      "The First Great Magic",
      "Thundering Pulse",
      "Aqua Simulacra",
      "Skyward Harp",
      "Hunter's Path",
      "Astral Vulture's Crimson Plumage"
     ],
     "note": "Polar Star, The First Great Magic, Thundering Pulse, Aqua Simulacra, Skyward Harp, Hunter's Path, Astral Vulture's Crimson Plumage"
    },
    {
     "label": "4★ Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "reduces Ororon's and his teammates' ER requirements. Typically worse for personal damage than the below options, but can be optimal for overall team damage if Ororon is not a large share of the team's damage (e.g., in single-target)."
    },
    {
     "label": "4★ Chain Breaker",
     "weapons": [
      "Chain Breaker"
     ],
     "note": "Natlan's craftable Bow is a great option for Ororon even in Double Electro teams. The EM it offers at max stacks is appreciated in teams where Ororon triggers more reactions."
    },
    {
     "label": "5★ Amos' Bow",
     "weapons": [
      "Amos' Bow"
     ],
     "note": "A 5-star ATK stat stick that performs similarly to Chain Breaker. Its passive is mostly useless."
    },
    {
     "label": "4★ Song of Stillness",
     "weapons": [
      "Song of Stillness"
     ],
     "note": "is another good craftable option. However, it requires Ororon to be healed, so triggering and maintaining the passive may be difficult in some teams and rotations."
    },
    {
     "label": "4★ Fading Twilight",
     "weapons": [
      "Fading Twilight"
     ],
     "note": "'s stat combination of ER and DMG Bonus makes it a balanced choice for Ororon's damage and Energy needs."
    },
    {
     "label": "4★ Alley Hunter",
     "weapons": [
      "Alley Hunter"
     ],
     "note": "provides a good amount of ATK% and DMG Bonus, making it a strong generalist 4-star weapon if players do not have billets to craft Chain Breaker. At R5, Alley Hunter performs similarly to Chain Breaker and can outperform it in some teams."
    },
    {
     "label": "4★ The Stringless",
     "weapons": [
      "The Stringless"
     ],
     "note": "Stringless increases the damage of Ororon's Burst and Skill but not his A1 Passive. Its EM secondary stat is more relevant the more Electro-Charged/Lunar-Charged or Overloaded ownership Ororon has."
    },
    {
     "label": "4★ Windblume Ode",
     "weapons": [
      "Windblume Ode"
     ],
     "note": "An event weapon from Version 1.4. Similar to Stringless, Windblume Ode's value increases the more Electro-Charged/Lunar-Charged or Overloaded ownership Ororon has, as this makes its EM secondary stat more useful."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.8"
   }
  }
 },
 {
  "id": "raidenshogun",
  "name": "Raiden Shogun",
  "title": "Plane of Euthymia",
  "element": "Electro",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Inazuma City",
  "birthday": "June 26",
  "constellation": "Imperatrix Umbrosa",
  "released": "2021-09-01",
  "talents": {
   "normal": "Origin",
   "skill": "Transcendence: Baleful Omen",
   "burst": "Secret Art: Musou Shinsetsu"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Amakumo Fruit",
   "localSpecialtySource": "Found on Seirai Island",
   "worldBoss": "Storm Beads",
   "worldBossSource": "Dropped by Lv. 30+ Thunder Manifestations",
   "common": [
    "Old Handguard",
    "Kageuchi Handguard",
    "Famed Handguard"
   ],
   "commonSource": "Dropped by Nobushi"
  },
  "talentBooks": {
   "set": "Light",
   "domain": "Domain of Mastery: Vine-Infested Ruins",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Molten Moment",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "(EoSF)Undisputed best-in-slot set. Gives everything Raiden wants - ER and an ER-to-Burst-DMG% conversion."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "(MH)A situational set that can be used when Raiden is paired with Furina and a healer. It performs roughly equal to 4pc EoSF in those teams."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "(GD)A worthwhile option in Aggravate teams when her ER requirement is low. Generally slightly worse than 4pc EoSF but improves substantially when used with Staff of the Scarlet Sands."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "(TotM)"
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "(Scroll)Raiden has great uptime on these artifacts' 4pc set bonuses. However, sacrificing Raiden's personal damage for the teamwide buffs is often not worth it."
    }
   ],
   "weapons": [],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.7"
   }
  }
 },
 {
  "id": "razor",
  "name": "Razor",
  "title": "Wolf Boy",
  "element": "Electro",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Wolvendom",
  "birthday": "September 9",
  "constellation": "Lupus Minor",
  "released": "2020-09-15",
  "talents": {
   "normal": "Steel Fang",
   "skill": "Claw and Thunder",
   "burst": "Lightning Fang"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Wolfhook",
   "localSpecialtySource": "Found in Wolvendom",
   "worldBoss": "Lightning Prism",
   "worldBossSource": "Dropped by Lv. 30+ Electro Hypostases",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Claw",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Burst > Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Pale Flame",
     "sets": [
      "Pale Flame"
     ],
     "note": "The best choice for maximizing Razor's Physical damage, as he can easily maintain the passive effect with his Tap Skill. This set is still a viable option in Aggravate teams as his Normal Attacks can still contribute good damage."
    },
    {
     "label": "4pc Thundering Fury (TF)",
     "sets": [
      "Thundering Fury"
     ],
     "note": "Razor's preferred artifact set in Aggravate or Quickbloom teams due to its mix of relevant buffs and unique passive. Its cooldown reduction passive allows Razor to use his Tap Skill after every N4 combo, triggering more Aggravates."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Provides a mix of ATK% and EM, two stats that are greatly appreciated in Aggravate builds. Its EM bonus is also significant in Quickbloom teams for increasing Razor's Hyperbloom damage."
    },
    {
     "label": "4pc Thundersoother",
     "sets": [
      "Thundersoother"
     ],
     "note": "Can be a potent set for Razor in Physical or Aggravate teams, as its 4pc effect buffs both his Physical and Electro damage."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "A safe choice that provides an unconditional increase to Razor's Normal Attacks; however, this artifact set does nothing for Razor's Electro damage or his Plunging Attacks in Dragonstrike playstyles."
    },
    {
     "label": "Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Mixed artifact sets can still be viable options while farming for 4pc"
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "This set provides a very large amount of EM with both its 2pc and 4pc set effect, allowing it to buff Razor's reaction damage by a substantial amount."
    },
    {
     "label": "4pc Thundering Fury",
     "sets": [
      "Thundering Fury"
     ],
     "note": "Provides a decent DMG bonus for Transformative Reactions, but its passive is not as impactful in Hyperbloom or Burgeon teams. Not recommended to farm specifically for Razor."
    },
    {
     "label": "4pc Flower of Paradise Lost",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "Grants the largest damage increase for Hyperbloom and Burgeon, beating out 4pc Gilded Dreams by a small margin. However, it does not benefit other reactions such as Electro-Charged or Overloaded."
    }
   ],
   "weapons": [
    {
     "label": "Beacon of the Reed Sea",
     "weapons": [
      "Beacon of the Reed Sea"
     ],
     "note": "Boasting a high Base ATK, CRIT Rate stat, and ATK% passive, this weapon ranks highly among all of Razor's weapons. While Razor can easily proc the first part of the passive, it can be problematic trying to purposefully trigger the second."
    },
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "This thematic weapon works incredibly well with Razor's Physical or Aggravate builds due to its massive ATK stat. While the passive effect is teamwide, it can be difficult to proc at all, let alone utilize it on teammates whose abilities snapshot buffs."
    },
    {
     "label": "Redhorn Stonethresher",
     "weapons": [
      "Redhorn Stonethresher"
     ],
     "note": "While it is held back by its low Base ATK and fairly useless passive, its massive CRIT DMG stat still makes it a potent option, especially in conjunction with external ATK buffs."
    },
    {
     "label": "Song of Broken Pines",
     "weapons": [
      "Song of Broken Pines"
     ],
     "note": "When used as a Physical DPS, Razor makes great use of Eula's signature weapon. Its passive is also a teamwide ATK% buff similar to Wolf's Gravestone, but with a more reliable proc condition. This weapon can still perform admirably in Aggravate builds especially if its team buffs can be used to good effect."
    },
    {
     "label": "The Unforged",
     "weapons": [
      "The Unforged"
     ],
     "note": "An excellent choice when running shield supports, potentially outscaling Wolf's Gravestone at full stacks."
    },
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "Razor's best 4-star option, especially with high refinements. Its passive may encourage using shielders to prevent the loss of stacks."
    },
    {
     "label": "Skyward Pride",
     "weapons": [
      "Skyward Pride"
     ],
     "note": "Its Energy Recharge stat often covers Razor's Energy needs, allowing for greater investment into offensive substats. The passive effect's vacuum blades also scale well with CRIT and Physical DMG Bonus, stats that should be abundant in Razor's Physical builds."
    },
    {
     "label": "Tidal Shadow",
     "weapons": [
      "Tidal Shadow"
     ],
     "note": "This weapon provides even more ATK if Razor is healed, benefitting all of his damage sources. It can outperform Prototype Archaic if its passive is active; however, it requires a consistent healer like Diona or Baizhu to function."
    },
    {
     "label": "Prototype Archaic",
     "weapons": [
      "Prototype Archaic"
     ],
     "note": "A good free-to-play weapon option, whose passive also scales with Physical DMG Bonus. Unlike Snow-tombed Starsilver, this weapon can also be used well by other ATK-scaling Claymore users should Razor be given a different weapon in the future."
    },
    {
     "label": "Lithic Blade",
     "weapons": [
      "Lithic Blade"
     ],
     "note": "It can reach similar performance to Serpent Spine, but is highly reliant on refinements and stacking Liyue teammates. Since Razor is not a Liyue character himself, he can never gain full stacks on its passive."
    },
    {
     "label": "Rainslasher",
     "weapons": [
      "Rainslasher"
     ],
     "note": "A decent option in Aggravate or even Quickbloom teams, as long as either Electro or Hydro aura can be maintained. Its performance drops considerably without Dendro reactions, and it should not be used in Physical builds."
    },
    {
     "label": "Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "A free-to-play option for players who acquired it during its event. It provides the highest amount of EM of all Claymores, as Razor can easily maintain its passive. Its ATK% passive is also appreciated for Razor's Talent damage."
    },
    {
     "label": "Makhaira Aquamarine",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "Trades Rainslasher's personal DMG% buff for a teamwide Flat ATK buff. Can be a good option in Dendro teams with ATK-scaling off-field DPS units like Fischl."
    },
    {
     "label": "Talking Stick",
     "weapons": [
      "Talking Stick"
     ],
     "note": "Razor can easily activate the second part of its passive with his Burst. Bennett can trigger the first part of the passive, but his Burst's ATK buff makes the added ATK% less valuable."
    },
    {
     "label": "Akuoumaru",
     "weapons": [
      "Akuoumaru"
     ],
     "note": "A surprisingly decent option in Aggravate teams, as its Burst DMG% buff gives a nice boost to his largest source of Electro DMG."
    },
    {
     "label": "Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "A free-to-play option for players who acquired it during its event. It provides the highest amount of EM of all Claymores, as Razor can easily maintain its passive."
    },
    {
     "label": "Bloodtainted Greatsword",
     "weapons": [
      "Bloodtainted Greatsword"
     ],
     "note": "A cheap 3-star option that actually has more EM than Rainslasher."
    },
    {
     "label": "Makhaira Aquamarine",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "Provides the same EM as Rainslasher while also providing a permanent ATK buff for the whole team. A powerful option when teamed up with ATK-scaling off-field units such as Xingqiu, especially with refinements. However, it can be difficult to acquire refinements as it can only be obtained from limited Event weapon banners."
    },
    {
     "label": "Rainslasher",
     "weapons": [
      "Rainslasher"
     ],
     "note": "Has slightly less EM than Bloodtainted Greatsword, but can be used if it has already been leveled. However, its passive is of far less importance for Transformative Reactions."
    },
    {
     "label": "Forest Regalia",
     "weapons": [
      "Forest Regalia"
     ],
     "note": "Craftable option that provides a mix of ER and EM. However, the passive's Leaf may be difficult or even impossible to pick up in actual combat, and its EM buff is dependent on refinements."
    },
    {
     "label": "Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "Its high Energy Recharge stat and passive allow Razor to commit heavily towards EM stats on his artifacts. Passive procs also help reduce team ER requirements, but require refinements or CRIT Rate investment for better consistency."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.1"
   }
  }
 },
 {
  "id": "sethos",
  "name": "Sethos",
  "title": "Wisdom's Measure",
  "element": "Electro",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Sumeru",
  "affiliation": "Temple of Silence",
  "birthday": "May 31",
  "constellation": "Basileos Delta",
  "released": "2024-06-04",
  "talents": {
   "normal": "Royal Reed Archery",
   "skill": "Ancient Rite: The Thundering Sands",
   "burst": "Secret Rite: Twilight Shadowpiercer"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Trishiraite",
   "localSpecialtySource": "Found in the deserts of Sumeru",
   "worldBoss": "Cloudseam Scale",
   "worldBossSource": "Dropped by Lv. 30+ Solitary Suanni",
   "common": [
    "Faded Red Satin",
    "Trimmed Red Silk",
    "Rich Red Brocade"
   ],
   "commonSource": "Dropped by The Eremites"
  },
  "talentBooks": {
   "set": "Praxis",
   "domain": "Domain of Mastery: Basket of Discipline",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Daka's Bell",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Burst > Normal Attack > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "normal"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Wanderer's Troupe",
     "sets": [
      "Wanderer's Troupe"
     ],
     "note": "Sethos's best artifact set, as it provides EM and unconditional Charged Attack DMG%. Sethos notably likes having high amounts of DMG% as he does not have much of it in his base kit."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "4pc Gilded provides a high amount of EM and ATK%, but it falls slightly behind 4pc Wanderer's Troupe due to its lack of DMG Bonus."
    },
    {
     "label": "4pc Desert Pavilion Chronicle",
     "sets": [
      "Desert Pavilion Chronicle"
     ],
     "note": "While not better than the above options for Sethos's Charged Shot playstyle, this set's Attack SPD allows a Normal Attack playstyle to perform extra Normal Attacks during Burst uptime. This makes 4pc Chronicle roughly equal to 4pc Wanderer's Troupe."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Thundering Fury",
      "Marechaussee Hunter"
     ],
     "note": "2pc Options: EM, Thundering Fury, Marechaussee Hunter"
    }
   ],
   "weapons": [
    {
     "label": "Hunter's Path",
     "weapons": [
      "Hunter's Path"
     ],
     "note": "Sethos's best weapon, albeit barely an upgrade from Slingshot. It provides high CRIT Rate and an Additive Base DMG Bonus to Charged Attacks, which Sethos appreciates since his damage centers around Charged Attacks."
    },
    {
     "label": "Slingshot",
     "weapons": [
      "Slingshot"
     ],
     "note": "is a powerhouse on Sethos, as it provides CRIT Rate and a huge amount of Charged Attack DMG%. It beats every other option except Hunter's Path and is competitive with Hunter's Path as Sethos's Best-in-Slot. The only mild caveat is its passive's range requirement, but that generally does not pose issues."
    },
    {
     "label": "Aqua Simulacra, The First Great Magic",
     "weapons": [
      "Aqua Simulacra",
      "The First Great Magic"
     ],
     "note": "Alternatives to Slingshot that deal similar damage. Not worth pulling solely for Sethos, as Slingshot is an easily obtainable 3-star weapon."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.7"
   }
  }
 },
 {
  "id": "valeriy",
  "name": "Valeriy",
  "title": "Fort Fulguration",
  "element": "Electro",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Snezhnaya",
  "affiliation": "Fatui Grenadier Guards First Regiment",
  "birthday": "March 24",
  "constellation": "Ursus Magnus",
  "released": "2026-11-03",
  "talents": {
   "normal": "Guard Tactics: Sword and Shield",
   "skill": "Active Defense: Bastion Charge",
   "burst": "Focused Fire: Lightning Salvo"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Fairy Wormwood",
   "localSpecialtySource": "Found in Teplo Oasis",
   "worldBoss": "Severed Tail of the Sky-Roamer",
   "worldBossSource": "Dropped by Lv. 30+ Chimeric Winged Lions",
   "common": [
    "Ethereal Glimmershard",
    "Ethereal Crystal",
    "Ethereal Crystalscale Stone"
   ],
   "commonSource": "Dropped by Fae of Crystalline Flesh"
  },
  "talentBooks": {
   "set": "Glory",
   "domain": "Domain of Mastery: Shared Vision",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Counterfeit Resin",
   "source": "Lv. 70+ Il Dottore"
  },
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "varesa",
  "name": "Varesa",
  "title": "Strength in Serenity",
  "element": "Electro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Natlan",
  "affiliation": "Teteocan",
  "birthday": "November 15",
  "constellation": "Mascara Luctatori",
  "released": "2025-03-25",
  "talents": {
   "normal": "By the Horns",
   "skill": "Riding the Night-Rainbow",
   "burst": "Guardian Vent!"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Skysplit Gembloom",
   "localSpecialtySource": "Found in Atocpan",
   "worldBoss": "Sparkless Statue Core",
   "worldBossSource": "Dropped by Lv. 30+ Lava Dragon Statues",
   "common": [
    "Juvenile Fang",
    "Seasoned Fang",
    "Tyrant's Fang"
   ],
   "commonSource": "Dropped by Natlan Saurians"
  },
  "talentBooks": {
   "set": "Conflict",
   "domain": "Domain of Mastery: Return",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Scale-Feather",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "NA > Burst > Character Level > Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Long Night's Oath",
     "sets": [
      "Long Night's Oath"
     ],
     "note": "A new set released in 5.5. Varesa is able to easily stack its 4pc effect for a substantial 100% Plunge DMG Bonus. This set performs either better to around equal to 4pc Obsidian Codex, depending on buffs, weapons, and teams. It will outperform 4pc Obsidian Codex with CRIT Rate weapons, in teams lacking DMG% buffs, or with Plunge-specific buffing."
    },
    {
     "label": "4pc Obsidian Codex",
     "sets": [
      "Obsidian Codex"
     ],
     "note": "Unlike other Natlan damage dealers, Varesa does not remain in Nightsoul's Blessing for the entirety of her field time. The 4pc effect will apply continuously after the first time Varesa consumes Nightsoul Points. With her normal combo, this will happen after Varesa's Fiery Passion Plunge, but if Varesa uses a held Skill instead of a tap Skill at first, she will consume a few Nightsoul Points, thus"
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "This set only works reliably with Furina. Unlike Obsidian Codex, it doesn't have a useful 2pc effect, takes a similar amount to stack and provides less CRIT Rate. There is little reason to use it over 4pc Obsidian Codex, provided you have farmed both of them."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Long Night's Oath",
      "Thundering Fury",
      "Scroll of the Hero of Cinder City",
      "Emblem of Severed Fate"
     ],
     "note": "2pc Set Bonuses: Obsidian Codex, Long Night's Oath, Thundering Fury, Scroll of the Hero of Cinder City, Emblem of Severed Fate, ATK% sets"
    }
   ],
   "weapons": [
    {
     "label": "5★ Vivid Notions",
     "weapons": [
      "Vivid Notions"
     ],
     "note": "is Varesa's signature and best-in-slot Catalyst. It provides amazing stats overall and a high CRIT DMG buff to Varesa's Plunge damage."
    },
    {
     "label": "5★ Reliquary of Truth",
     "weapons": [
      "Reliquary of Truth"
     ],
     "note": "is a fantastic stat stick for Varesa, even without the second part of its passive."
    },
    {
     "label": "5★ Kagura's Verity",
     "weapons": [
      "Kagura's Verity"
     ],
     "note": "Varesa is able to stack this weapon's full passive by the middle of her first rotation for 36% Skill DMG Bonus and 12% Elemental DMG Bonus."
    },
    {
     "label": "5★ Crane's Echoing Call",
     "weapons": [
      "Crane's Echoing Call"
     ],
     "note": "Another strong 5-star weapon for Varesa, performing similarly with R5 Widsith; however, it is better to use it on Xianyun if you have her."
    },
    {
     "label": "4★ The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "At high refinements, this weapon performs similarly to Kagura's Verity. Due to its random passive, though, that performance can be inconsistent. It performs better with faster clears, as its passive is front-loaded with a 30s cooldown."
    },
    {
     "label": "4★ Clash of Kings",
     "weapons": [
      "Clash of Kings"
     ],
     "note": "is a solid 4-star Battle Pass option if Widsith is unavailable. At R5, it should be Varesa's top 4-star option."
    },
    {
     "label": "5★ Lost Prayer to the Sacred Winds",
     "weapons": [
      "Lost Prayer to the Sacred Winds"
     ],
     "note": "A 5-star CRIT weapon with a ramping DMG% passive. A more consistent option than Widsith, with similar performance. Its CRIT Rate secondary stat can be difficult to build around if Varesa is on 4pc Obsidian Codex."
    },
    {
     "label": "4★ Winter's Heavy Heart",
     "weapons": [
      "Winter's Heavy Heart"
     ],
     "note": "is a solid 4-star stat stick. Varesa makes little use of its passive aside from the ATK% buff from Electro teammates."
    },
    {
     "label": "5★ CRIT Weapons",
     "weapons": [
      "Surf's Up",
      "Tome of the Eternal Flow"
     ],
     "note": "Cashflow Supervision, Tullaytulah's Remembrance, Surf's Up, Tome of the Eternal Flow"
    },
    {
     "label": "4★ Flowing Purity",
     "weapons": [
      "Flowing Purity"
     ],
     "note": "Varesa's best F2P option and second-best 4-star option after The Widsith, provided she runs with a healer."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "yaemiko",
  "name": "Yae Miko",
  "title": "Astute Amusement",
  "element": "Electro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Grand Narukami Shrine",
  "birthday": "June 27",
  "constellation": "Divina Vulpes",
  "released": "2022-02-16",
  "talents": {
   "normal": "Spiritfox Sin-Eater",
   "skill": "Yakan Evocation: Sesshou Sakura",
   "burst": "Great Secret Art: Tenko Kenshin"
  },
  "ascension": {
   "gem": "Vajrada Amethyst",
   "localSpecialty": "Sea Ganoderma",
   "localSpecialtySource": "Found in Inazuman seawater",
   "worldBoss": "Dragonheir's False Fin",
   "worldBossSource": "Dropped by Lv. 30+ Bathysmal Vishap Herds",
   "common": [
    "Old Handguard",
    "Kageuchi Handguard",
    "Famed Handguard"
   ],
   "commonSource": "Dropped by Nobushi"
  },
  "talentBooks": {
   "set": "Light",
   "domain": "Domain of Mastery: Vine-Infested Ruins",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "The Meaning of Aeons",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst >> Normal Attack",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Disenchantment in Deep Shadow (DiDS)",
     "sets": [
      "Disenchantment in Deep Shadow"
     ],
     "note": "This set is Yae's best set for personal damage in Stellar-Conduct teams. It boosts her Stellar-Conduct DMG Bonus and increases her CRIT Rate when hitting enemies affected by the reaction."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "(GD)4pc GD is Yae's second best set as a Stellar-Conduct DPS, so players can use it as a placeholder while farming for a 4pc DiDS set."
    },
    {
     "label": "4pc Heart of the Furnace (HotF)",
     "sets": [
      "Heart of the Furnace"
     ],
     "note": "4pc HotF should be used on Yae for team DPS when she is the only off-field unit who can trigger its effect, or other off-field teammates have better sets to run."
    },
    {
     "label": "4pc Golden Troupe (GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "4pc GT should be avoided in Stellar-Conduct teams, as Stellar-Conduct damage does not benefit from the set's DMG Bonus."
    }
   ],
   "weapons": [
    {
     "label": "5★ Kagura's Verity",
     "weapons": [
      "Kagura's Verity"
     ],
     "note": "Yae's best weapon in all her playstyles, including Stellar-Conduct. However, the increase in team DPS over using other options is not significant."
    },
    {
     "label": "5★ Reliquary of Truth",
     "weapons": [
      "Reliquary of Truth"
     ],
     "note": "This is a powerful weapon for Yae with a high CRIT secondary stat and a useful passive (even though Yae cannot trigger the entirety of it). Reliquary can be considered Yae's second best Catalyst."
    },
    {
     "label": "5★ Vivid Notions",
     "weapons": [
      "Vivid Notions"
     ],
     "note": "Yae's general third-best weapon in all her playstyles thanks to its good amount of unconditional stats."
    },
    {
     "label": "4★ Echoes of the Heart",
     "weapons": [
      "Echoes of the Heart"
     ],
     "note": "Providing ATK, EM, and Stellar-Conduct DMG Bonus, this craftable Catalyst is her best 4-star option in Stellar-Conduct teams and beats all weapons listed below for personal damage. However, it only works when Yae can trigger Stellar-Conduct (dealing direct damage does not count), so it is not viable in teams where Cryo aura has poor uptime (e.g. Cyno Beidou Odette)."
    },
    {
     "label": "Other 5★ Catalysts",
     "weapons": [
      "Tulaytullah's Remembrance",
      "Tome of the Eternal Flow",
      "Surf's Up",
      "Nocturne's Curtain Call",
      "Angelos' Heptades",
      "Skyward Atlas"
     ],
     "note": "Cashflow Supervision, Tulaytullah's Remembrance, Tome of the Eternal Flow, Surf's Up, Nocturne's Curtain Call, Angelos' Heptades, Skyward Atlas"
    },
    {
     "label": "5★ A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "provides a huge amount of EM to buff Yae's reactions, contributes to her A4 Skill's DMG% buff, and buffs the entire team, which increases its value tremendously. Thousand Floating Dreams ranks the same as the \"other 5-star Catalysts.\""
    },
    {
     "label": "4★ The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "Widsith performs decently in Stellar-Conduct teams and can be used as placeholder while players get a highly refined Echoes of the Heart or when Echoes' passive is not reliable to trigger."
    },
    {
     "label": "4★ Wandering Evenstar",
     "weapons": [
      "Wandering Evenstar"
     ],
     "note": "Yae can use this weapon to buff her teammates if her damage contribution is on the lower side. It often performs a bit below other 4-star Catalysts at baseline, but becomes better when Yae's teammates are heavily invested."
    },
    {
     "label": "4★ Clash of Kings",
     "weapons": [
      "Clash of Kings"
     ],
     "note": "This weapon is extremely niche on Yae. It is only worth using if she is played as an on-field/quickswap DPS; even then, it requires high refinements to compete with her other options. For the majority of Yae's Stellar-Conduct teams, just stick with Echoes of the Heart."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.0"
   }
  }
 },
 {
  "id": "alhaitham",
  "name": "Alhaitham",
  "title": "Admonishing Instruction",
  "element": "Dendro",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Sumeru",
  "affiliation": "Sumeru Akademiya",
  "birthday": "February 11",
  "constellation": "Vultur Volans",
  "released": "2023-01-17",
  "talents": {
   "normal": "Abductive Reasoning",
   "skill": "Universality: An Elaboration on Form",
   "burst": "Particular Field: Fetters of Phenomena"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Sand Grease Pupa",
   "localSpecialtySource": "Found in the deserts of Sumeru",
   "worldBoss": "Pseudo-Stamens",
   "worldBossSource": "Dropped by Lv. 30+ Setekh Wenut",
   "common": [
    "Faded Red Satin",
    "Trimmed Red Silk",
    "Rich Red Brocade"
   ],
   "commonSource": "Dropped by The Eremites"
  },
  "talentBooks": {
   "set": "Ingenuity",
   "domain": "Domain of Mastery: Witticism",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mirror of Mushin",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Level 90 > Skill > Normal Attack ≥ Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "normal",
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "4pc Gilded Dreams is Alhaitham's general Best-in-Slot artifact set, provided a teammate can hold 4pc Deepwood Memories. Despite this, 2pc set combinations with a 2pc EM set can outperform with better substats."
    },
    {
     "label": "2pc EM + 2pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": ""
    },
    {
     "label": "2pc EM + 2pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": ""
    },
    {
     "label": "2pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "+ 2pc Golden Troupe"
    },
    {
     "label": "2pc ESF + 2pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": ""
    },
    {
     "label": "2pc ESF + 2pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": ""
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "is another competitive option that performs on par with 2pc + 2pc set combinations. A majority of Alhaitham's personal damage scales with Elemental Skill DMG, which makes 2pc and 4pc Golden Troupe viable options depending on substats."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "is practically his Best-in-Slot option (for personal damage) in Furina teams or Nilou Bloom teams without Kirara. Be careful not to overcap on CRIT Rate!"
    },
    {
     "label": "4pc Deepwood Memories (DM)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "4pc Deepwood Memories is Alhaitham's Best-in-Slot artifact set in teams without another viable holder. This is generally the case for Alhaitham as a solo Dendro enabler, but you should try to find a suitable 4pc DM support for Spread DPS Alhaitham."
    }
   ],
   "weapons": [
    {
     "label": "Light of Foliar Incision",
     "weapons": [
      "Light of Foliar Incision"
     ],
     "note": "(LoFI) is Alhaitham's Best-in-Slot weapon in single-target scenarios. It provides hefty CRIT stats and an EM-scaling Additive Base DMG Bonus to 28 instances of damage from his Normal Attacks and Projection Attacks."
    },
    {
     "label": "Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "(PJC) is Alhaitham's second-best option in single-target and his best option in multi-target. It provides excellent CRIT Rate and an unconditional ATK bonus."
    },
    {
     "label": "Mistsplitter Reforged",
     "weapons": [
      "Mistsplitter Reforged"
     ],
     "note": "is another top pick for Alhaitham since he can reliably maintain 3 stacks if you use his Burst every rotation."
    },
    {
     "label": "Haran Geppaku Futsu",
     "weapons": [
      "Haran Geppaku Futsu"
     ],
     "note": "performs on par with Mistsplitter. Alhaitham prefers combos with more Normal Attacks with this weapon equipped."
    },
    {
     "label": "Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "In teams without a Geo teammate, Uraku Misugiri is a good 5-star option thanks to its stats and passive."
    },
    {
     "label": "Wolf-Fang",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "is Alhaitham's best 4-star option, performing similarly to Mistsplitter Reforged and Haran Geppaku Futsu at R5. Alhaitham's Projection Attacks (coordinated Dendro attacks) scale with Elemental Skill DMG, so Wolf-Fang's passive is perfect for him."
    },
    {
     "label": "Toukabou Shigure",
     "weapons": [
      "Toukabou Shigure"
     ],
     "note": "Iron Sting and Toukabou Shigure are usually Alhaitham's best free-to-play"
    },
    {
     "label": "Iron Sting",
     "weapons": [
      "Iron Sting"
     ],
     "note": "performs well in any scenario, while Toukabou Shigure prefers single-target sce"
    },
    {
     "label": "Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "can compete with Mistsplitter and Haran if you can keep Alhaitham's HP above 90%. A strong shielder is mandatory to realistically maintain this."
    },
    {
     "label": "Splendor of Tranquil Waters",
     "weapons": [
      "Splendor of Tranquil Waters"
     ],
     "note": "performs on par with Mistsplitter in teams with guaranteed HP fluctuations, which includes Nilou Bloom, Furina Quickbloom, and Burgeon teams without a shielder. Without HP fluctuations, it still performs better than free options."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "performs slightly better than Alhaitham's 4-star options. Its teamwide ATK% buff can be useful for non-snapshotting ATK-scaling teammates like Yae Miko and Xingqiu."
    },
    {
     "label": "The Black Sword",
     "weapons": [
      "The Black Sword"
     ],
     "note": "is a fine 4-star option if you already have it, but Wolf-Fang is a much stronger option that more Sword characters also prefer. If you want a Battle Pass Sword, go with Wolf-Fang."
    },
    {
     "label": "Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "provides an EM secondary stat and helps fulfill Alhaitham's ER requirements. It also helps lower his teammates' ER requirements."
    },
    {
     "label": "Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "is a particularly strong option in Nilou Bloom teams."
    },
    {
     "label": "Fleuve Cendre Ferryman",
     "weapons": [
      "Fleuve Cendre Ferryman"
     ],
     "note": "Festering Desire and Fleuve Cendre Ferryman help meet Alhaitham's E"
    },
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "is a strong option for a Solo Dendro enabler playstyle where he uses his Burst every rotation. Alhaitham's extended field time can guarantee 2 procs per rotation and help lower the team's ER requirements."
    },
    {
     "label": "Sacrificial Sword",
     "weapons": [
      "Sacrificial Sword"
     ],
     "note": "(R4+) is a decent quality-of-life Sword in overworld and co-op gameplay. It can help make rotations smoother if you defeat overworld mobs early. It is a significant DPS loss in Spiral Abyss content."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.7"
   }
  }
 },
 {
  "id": "baizhu",
  "name": "Baizhu",
  "title": "Beyond Mortality",
  "element": "Dendro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Bubu Pharmacy",
  "birthday": "April 25",
  "constellation": "Lagenaria",
  "released": "2023-05-02",
  "talents": {
   "normal": "The Classics of Acupuncture",
   "skill": "Universal Diagnosis",
   "burst": "Holistic Revivification"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Violetgrass",
   "localSpecialtySource": "Found near cliffs in Liyue",
   "worldBoss": "Evergloom Ring",
   "worldBossSource": "Dropped by Lv. 30+ Iniquitous Baptists",
   "common": [
    "Fungal Spores",
    "Luminescent Pollen",
    "Crystalline Cyst Dust"
   ],
   "commonSource": "Dropped by Fungi"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Worldspan Fern",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill ≥ Character Level",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Deepwood Memories (DM)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "4pc DM is Baizhu's best option in Spread, Bloom, Lunar-Bloom, Hyperbloom, and Burgeon teams if no other teammate can hold it. It provides a valuable 30% Dendro RES Shred that increases Spread and Bloom-related damage."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is another solid option in Aggravate and Spread teams thanks to its Electro DMG% and Dendro DMG% buff. Depending on other buffs present in the team, an on-field ATK-scaling DPS unit may prefer 4pc NO over Scroll."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc NO provides a teamwide 20% ATK buff for 12s after Baizhu uses his Burst. This is primarily used for ATK-scaling DPS units in Aggravate teams since Spread and Bloom-related teams generally scale better with EM."
    },
    {
     "label": "4pc Ocean-Hued Clam (OHC)",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "4pc OHC is a generalist set for Baizhu since he can consistently deal maximum \"Clamage\" with his Skill and Burst healing. If another 4pc Deepwood holder is already on the team or 4pc DM isn't necessary, then 4pc Instructor or 4pc NO may result in higher team damage than 4pc OHC, especially with higher investment into the team's primary DPS units."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "provides a teamwide 120 EM buff for 8s if Baizhu triggers a reaction while on-field. This EM buff can snapshot, but it does not snapshot for Transformative and Additive Reaction damage. As a result, it is primarily used in quickswap teams or for on-field DPS units with short field time."
    },
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "4pc SMS is an alternative to 4pc Instructor in teams with 2 Lunar characters. Its 2pc set helps Baizhu reach his ER requirements, and its 4pc set is identical to 4pc Instructor in such teams. Often, another character can hold this set, but it is still an option nonetheless."
    },
    {
     "label": "4pc Song of Days Past (SoDP)",
     "sets": [
      "Song of Days Past"
     ],
     "note": "4pc SoDP is a fairly niche artifact set that performs best in single-target scenarios. Its buff only lasts for 5 instances of damage, so it is not worth using in AoE scenarios."
    }
   ],
   "weapons": [
    {
     "label": "4★ Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "R5 Prototype Amber is one of Baizhu's best 4-star options since it is essentially a free version of Jadefall's Splendor. Its HP% secondary stat and Energy regeneration via its passive are greatly appreciated, and its teamwide healing is mostly unnecessary but a nice bonus."
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "helps reduce Baizhu's and his team's ER requirements. However, it does not provide any benefit to his healing, shields, or A4 Passive buff. Additionally, it takes some investment to build enough CRIT Rate to reliably proc its passive with only Baizhu's Skill. While Normal Attacks can help trigger its passive, this extends rotations and can bite into buff uptime."
    },
    {
     "label": "Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "may perform better than other options with high-investment DPS teammates si"
    },
    {
     "label": "4★ Waveriding Whirl",
     "weapons": [
      "Waveriding Whirl"
     ],
     "note": "offers an excellent ER secondary stat and Max HP passive, especially in teams with Hydro teammates."
    },
    {
     "label": "5★ Jadefall's Splendor",
     "weapons": [
      "Jadefall's Splendor"
     ],
     "note": "is a good option for Baizhu due to its HP% secondary stat and Energy regeneration via its passive. However, its DMG% buff is not that impactful, since Baizhu's personal damage is quite low. Furthermore, it lacks team utility or buffs in its passive, making it a selfish option for Baizhu."
    },
    {
     "label": "3★ Thrilling Tales of Dragon Slayers (TTDS)",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "(TTDS) is a 3-star Catalyst that provides a good HP% secondary stat and grants a strong ATK% buff to a single teammate. However, it can be difficult to reach Baizhu's ER requirements on TTDS without significant investment or teammate Favonius procs."
    },
    {
     "label": "4★ Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "R5 Hakushin Ring provides a useful ER% stat and an Elemental DMG% buff to Baizhu's Electro and Dendro teammates for 6s. This short buff duration prevents it from being a good option outside of teams where Baizhu drives on-field."
    },
    {
     "label": "4★ Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "R3+ Sacrificial Fragments is a good option in Nilou Bloom teams since Baizhu triggers a fair amount of Bountiful Blooms. It helps reduce his ER requirements and provides an extra instance of teamwide healing in most rotations."
    },
    {
     "label": "4★ Etherlight Spindlelute",
     "weapons": [
      "Etherlight Spindlelute"
     ],
     "note": "is a free option from Version \"Luna I\" that offers an ER secondary stat and EM passive that Baizhu consistently maintains. This can be a good option in Nilou Bloom teams if Prototype Amber, Favonius Codex, or Sacrificial Fragments are unavailable."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "collei",
  "name": "Collei",
  "title": "Sprout of Rebirth",
  "element": "Dendro",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Sumeru",
  "affiliation": "Gandharva Ville",
  "birthday": "May 8",
  "constellation": "Leptailurus Cervarius",
  "released": "2022-08-24",
  "talents": {
   "normal": "Supplicant's Bowmanship",
   "skill": "Floral Brush",
   "burst": "Trump-Card Kitty"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Rukkhashava Mushrooms",
   "localSpecialtySource": "Found in the Ashavan Realm",
   "worldBoss": "Majestic Hooked Beak",
   "worldBossSource": "Dropped by Lv. 30+ Jadeplume Terrorshroom",
   "common": [
    "Firm Arrowhead",
    "Sharp Arrowhead",
    "Weathered Arrowhead"
   ],
   "commonSource": "Dropped by Hilichurl Shooters"
  },
  "talentBooks": {
   "set": "Praxis",
   "domain": "Domain of Mastery: Basket of Discipline",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tears of the Calamitous God",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "The most important set for teams that deal mostly Dendro DMG, including all Bloom variants. If no one else on the team uses this set, give it to Collei."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is a useful set for buffing non-ATK scalers, even despite Collei not being able to fully activate its effect. Its 2pc bonus helps with Collei's ER requirements if there is at least one Natlan character on the team that can trigger its effect."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "can be useful in teams where the Dendro damage share of the team damage profile is negligible or if you already have a Deepwood / Scroll holder."
    },
    {
     "label": "4pc Tenacity of the Millelith / 4pc Noblesse Oblige",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Support sets valuable for ATK-scaling teammates. They can be used in Aggravate teams where the Dendro damage share of the team damage profile is negligible."
    },
    {
     "label": "Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "makes building ER even more important, and its 2pc bonus also improves Col"
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "The strongest set for Collei's personal damage. Good if the team cannot utilize other support sets well - or if you're actually trying to maximize Collei's share of team damage (in which case another Deepwood Memories holder is needed)."
    },
    {
     "label": "4pc Flower of Paradise Lost",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "The strongest set for Pure Bloom teams in terms of Collei's personal damage share. Although the FoPL domain is not very Resin-efficient, you can use this set if you have one from farming Desert Pavilion Chronicle. If not, Gilded Dreams should be enough."
    }
   ],
   "weapons": [
    {
     "label": "5★ Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "Best-in-Slot in nearly all cases."
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "may be the biggest leg-up Collei has over Dendro Traveler."
    },
    {
     "label": "4★ Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "One can be acquired for free by completing Mondstadt's story quest."
    },
    {
     "label": "4★ Sacrificial Bow",
     "weapons": [
      "Sacrificial Bow"
     ],
     "note": "requires extra time on the field, which eats into rotation time from teammates. However, it offers plenty of Energy Recharge in exchange, an extra Skill to generate more particles (reducing Energy requirements), and up to 5 extra Dendro applications at C6 if you properly time Skill uses."
    },
    {
     "label": "Other ER Bows",
     "weapons": [
      "End of the Line"
     ],
     "note": "4★ Fading Twilight, End of the Line"
    },
    {
     "label": "End of the Line",
     "weapons": [
      "End of the Line"
     ],
     "note": "gives more ER than Sacrificial Bow (but no additional Skill usage)."
    },
    {
     "label": "CRIT Bows",
     "weapons": [
      "Polar Star",
      "Aqua Simulacra",
      "Thundering Pulse",
      "Hunter's Path",
      "The First Great Magic",
      "Astral Vulture's Crimson Plumage",
      "The Viridescent Hunt",
      "Scion of the Blazing Sun"
     ],
     "note": "5★ Skyward Harp, Polar Star, Aqua Simulacra, Thundering Pulse, Hunter's Path, The First Great Magic, Astral Vulture's Crimson Plumage; 4★ Blackcliff Warbow, The Viridescent Hunt, Scion of the Blazing Sun"
    },
    {
     "label": "3★ Raven Bow",
     "weapons": [
      "Raven Bow"
     ],
     "note": "Default 3-star EM stat stick. Can come in clutch if you have literally nothing else."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.8"
   }
  }
 },
 {
  "id": "emilie",
  "name": "Emilie",
  "title": "A Thousand Scents Traced",
  "element": "Dendro",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Court of Fontaine",
  "birthday": "September 22",
  "constellation": "Pomum de Ambra",
  "released": "2024-08-06",
  "talents": {
   "normal": "Shadow-Hunting Spear (Custom)",
   "skill": "Fragrance Extraction",
   "burst": "Aromatic Explication"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Lakelight Lily",
   "localSpecialtySource": "Found in Erinnyes Forest",
   "worldBoss": "Fragment of a Golden Melody",
   "worldBossSource": "Dropped by Lv. 30+ Legatus Golems",
   "common": [
    "Meshing Gear",
    "Mechanical Spur Gear",
    "Artificed Dynamic Gear"
   ],
   "commonSource": "Dropped by Clockwork Meka"
  },
  "talentBooks": {
   "set": "Order",
   "domain": "Domain of Mastery: Chiming Recitation",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Silken Feather",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "Emilie's best set. 4pc Reverie grants her a permanent DMG Bonus in her preferred teams, and it can outperform 4pc Deepwood Memories even if it means losing the latter's RES Shred."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "A decent alternative if you don't have an Unfinished Reverie set available. Ideally, one of Emilie's teammates holds this set to shred enemy Dendro RES for her. This set gains additional value in teams with another Dendro DPS unit."
    },
    {
     "label": "2pc Mixed Sets, 4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "2pc Bonuses: Dendro DMG%, ATK%, Skill DMG%"
    }
   ],
   "weapons": [
    {
     "label": "5★",
     "weapons": [
      "Staff of Homa"
     ],
     "note": "Staff of Scarlet Sands, Staff of HomaGreat 5-star options due to their high base stats and slightly useful passives."
    },
    {
     "label": "4★ Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "Emilie's best 4-star option. At higher refinements, it is capable of outperforming other 5-star Polearms."
    },
    {
     "label": "Other 5-star Polearms",
     "weapons": [
      "Crimson Moon's Semblance",
      "Vortex Vanquisher",
      "Skyward Spine"
     ],
     "note": "Primordial Jade Winged-Spear, Crimson Moon's Semblance, Vortex Vanquisher, Skyward Spine"
    },
    {
     "label": "4★",
     "weapons": [
      "Wavebreaker's Fin",
      "Prospector's Drill"
     ],
     "note": "Lithic Spear, Wavebreaker's Fin, Prospector's DrillThese ATK% stat sticks are serviceable options if you don't have any alternatives, but their passives are generally underutilized by Emilie."
    },
    {
     "label": "4★ Tamayuratei no Ohanashi",
     "weapons": [
      "Tamayuratei no Ohanashi"
     ],
     "note": "A viable event 4-star weapon for Emilie's on-field teams, Its 10s duration 40% ATK buff makes it useful when she's on-field and can freely recast her Skill, but otherwise, it's lackluster."
    },
    {
     "label": "4★ Mountain-Bracing Bolt",
     "weapons": [
      "Mountain-Bracing Bolt"
     ],
     "note": "A usable 4-star option if Emilie can utilize its ER stats. While an Elemental Skill DMG% buff is good for Emilie, her damage also comes from her A1 Passive and her Elemental Burst which this weapon does not buff. As a Limited Banner 4-star weapon, getting refinements for this weapon can be challenging."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "kaveh",
  "name": "Kaveh",
  "title": "Empyrean Reflection",
  "element": "Dendro",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Sumeru",
  "affiliation": "Independent Design Studio",
  "birthday": "July 9",
  "constellation": "Paradisaea",
  "released": "2023-05-02",
  "talents": {
   "normal": "Schematic Setup",
   "skill": "Artistic Ingenuity",
   "burst": "Painted Dome"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Mourning Flower",
   "localSpecialtySource": "Found in the deserts of Sumeru",
   "worldBoss": "Quelled Creeper",
   "worldBossSource": "Dropped by Lv.30+ Dendro Hypostases",
   "common": [
    "Fungal Spores",
    "Luminescent Pollen",
    "Crystalline Cyst Dust"
   ],
   "commonSource": "Dropped by Fungi"
  },
  "talentBooks": {
   "set": "Ingenuity",
   "domain": "Domain of Mastery: Witticism",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Primordial Greenbloom",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Normal Attack = Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "normal",
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Deepwood Memories (DM)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "A generalist support set for Dendro teams; Kaveh can have full uptime on the 4-piece effect by using his Skill every 6-8s."
    },
    {
     "label": "4pc Ocean-Hued Clam (OHC)",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "If there is another consistent 4pc DM holder in the team, Kaveh can hold this set to contribute more damage. However, Kaveh's healing only triggers when damaged by Dendro Cores, so it is recommended he only runs 4pc OHC in Bloom or Burgeon teams."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Provides a useful teamwide EM buff. As a 4-star set, 4pc Instructor lowers Kaveh's personal damage; however, his personal damage is rather low to begin with."
    },
    {
     "label": "4pc Flower of Paradise Lost (FoPL)",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "Functions well, but only when Kaveh has a moderate to high ownership of Blooms."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Also only useful when Kaveh has a moderate to high ownership of Blooms. Slightly worse than 4pc FoPL and has uptime issues, but may be more Resin-efficient to farm."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "shows considerable synergy with Kaveh's kit due to his high ER needs and his on-field playstyle. Its passive can be triggered 2-3 times per rotation."
    },
    {
     "label": "Makhaira Aquamarine / Mailed Flower / Rainslasher / Bloodtainted Greatsword",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "Due to their EM stat, these weapons function well when Kaveh is triggering Blooms. Makhaira Aquamarine additionally provides team members with some Flat ATK. Mailed Flower's passive is easy to maintain 100% uptime on and provides Kaveh with additional ATK% and EM. Bloodtainted Greatsword, despite being a 3-star, has a higher EM stat than both other weapons mentioned here. However, its passive prov"
    },
    {
     "label": "Sacrificial Greatsword",
     "weapons": [
      "Sacrificial Greatsword"
     ],
     "note": "The main draws of Sacrificial Greatsword are its ER% secondary stat and the ability to recast Kaveh's Skill for additional Dendro Particles. In non-Nilou Bloom teams particularly, this weapon allows Kaveh to apply more Dendro with the additional Skill use and helps front-load Bloom damage."
    },
    {
     "label": "Forest Regalia",
     "weapons": [
      "Forest Regalia"
     ],
     "note": "Provides Kaveh with much needed ER. The passive can be difficult to trigger with Kaveh, and picking up the Leaf of Consciousness may interrupt rotations."
    },
    {
     "label": "Katsuragikiri Nagamasa",
     "weapons": [
      "Katsuragikiri Nagamasa"
     ],
     "note": "Provides Kaveh with much needed ER, but lacks the team utility of Favonius Greatsword and Forest Regalia. Furthermore, this weapon generally requires refinements to function well."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.7"
   }
  }
 },
 {
  "id": "kinich",
  "name": "Kinich",
  "title": "Turnfire Hunt",
  "element": "Dendro",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Natlan",
  "affiliation": "Huitztlan",
  "birthday": "November 11",
  "constellation": "Chimaera Alebriius",
  "released": "2024-09-17",
  "talents": {
   "normal": "Nightsun Style",
   "skill": "Canopy Hunter: Riding High",
   "burst": "Hail to the Almighty Dragonlord"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Saurian Claw Succulent",
   "localSpecialtySource": "Found in the Sulfurous Veins",
   "worldBoss": "Overripe Flamegranate",
   "worldBossSource": "Dropped by Lv. 30+ Gluttonous Yumkasaur Mountain King",
   "common": [
    "Juvenile Fang",
    "Seasoned Fang",
    "Tyrant's Fang"
   ],
   "commonSource": "Dropped by Natlan Saurians"
  },
  "talentBooks": {
   "set": "Kindling",
   "domain": "Domain of Mastery: Myriad Illusions",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Denial and Judgment",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Obsidian Codex",
     "sets": [
      "Obsidian Codex"
     ],
     "note": "Kinich's best set, offering 40% CRIT Rate and 15% DMG. Kinich's first few Loop Shots will not be affected by Obsidian Codex; however, these do not make up a large portion of Kinich's damage to begin with. Although the set description's wording suggests otherwise, his first Scalespiker Cannon does actually benefit from the additional CRIT Rate."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "is not too far behind 4pc Obsidian Codex, but the difference is large enough that it's not worth farming exclusively for Kinich. Use this set if you're running a weapon with a high CRIT Rate secondary stat (e.g., Serpent Spine) or if you already have a set with good substats available."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Uptime on this set can be guaranteed with Burn / Burgeon self-damage or Furina. However, it is worse than the above sets even in those cases. As such, it is not recommended to farm this set specifically for Kinich."
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "Though most of Kinich's damage is Skill damage, he cannot get the full benefit of this set's 4pc bonus since none of his Skill casts occur within the first 2s of his field time. It is not recommended to farm this set specifically for Kinich."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Kinich does not want to be the holder of this set; it's much better for him and the team if another unit holds it instead."
    }
   ],
   "weapons": [
    {
     "label": "5★ A Thousand Blazing Suns",
     "weapons": [
      "A Thousand Blazing Suns"
     ],
     "note": "A very notable 5-star option for Kinich. He is unable to maintain its passive beyond the first 6s after using his Elemental Skill as he doesn't deal Elemental damage through his Normal or Charged Attacks."
    },
    {
     "label": "5★",
     "weapons": [
      "Beacon of the Reed Sea"
     ],
     "note": ""
    },
    {
     "label": "5★",
     "weapons": [
      "Redhorn Stonethresher",
      "Wolf's Gravestone"
     ],
     "note": "Verdict, Redhorn Stonethresher, Wolf's GravestoneAll competitive and viable options for Kinich due to their high base stats, albeit not much better than R5 Earth Shaker."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.6"
   }
  }
 },
 {
  "id": "kirara",
  "name": "Kirara",
  "title": "Cat Upon the Eaves",
  "element": "Dendro",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Inazuma",
  "affiliation": "Komaniya Express",
  "birthday": "January 22",
  "constellation": "Arcella",
  "released": "2023-05-23",
  "talents": {
   "normal": "Boxcutter",
   "skill": "Meow-teor Kick",
   "burst": "Secret Art: Surprise Dispatch"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Amakumo Fruit",
   "localSpecialtySource": "Found on Seirai Island",
   "worldBoss": "Evergloom Ring",
   "worldBossSource": "Dropped by Lv. 30+ Iniquitous Baptists",
   "common": [
    "Spectral Husk",
    "Spectral Heart",
    "Spectral Nucleus"
   ],
   "commonSource": "Dropped by Specters"
  },
  "talentBooks": {
   "set": "Transience",
   "domain": "Domain of Mastery: Reign of Violet",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Everamber",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Provides a teamwide EM buff that is much appreciated in Dendro teams. She can maintain this buff consistently in quickswap teams."
    },
    {
     "label": "4pc Tenacity of the Millelith (4TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Enables the strongest possible shield if using Kirara's full Hold Skill. 4TotM also grants a teamwide ATK% buff that can be snapshot by teammates. For dynamic abilities, off-field Kirara has lackluster uptime on the passive."
    },
    {
     "label": "4pc Deepwood Memories (4DM)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "A must-have for teams triggering Spread or any sort of Bloom-derivative reactions. Although off-field Kirara may not have the most consistent uptime with the 4pc set effect, she can still hold 4DW if no one else can."
    },
    {
     "label": "4pc Noblesse Oblige (4NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "If the team benefits from the ATK% buff and Kirara can Burst every rotation, 4NO is a viable option."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Kirara's most recommended option. Decreases both Kirara and her teammates' ER needs. However, Kirara should build CRIT Rate to reliably trigger its passive."
    },
    {
     "label": "Key of Khaj-Nisut",
     "weapons": [
      "Key of Khaj-Nisut"
     ],
     "note": "Currently the only HP% secondary stat Sword. It allows for maximum shield strength, and its team buff is useful as well. If using Kirara's Short Hold Skill tech, it is recommended to stay in the Urgent Neko Parcel state long enough to gain maximum Key stacks."
    },
    {
     "label": "Sacrificial Sword",
     "weapons": [
      "Sacrificial Sword"
     ],
     "note": "Increases Kirara's batterying capabilities by allowing her to generate more Energy particles. Also makes it easier for Kirara to gain maximum stacks from her A1 Passive."
    },
    {
     "label": "Sapwood Blade",
     "weapons": [
      "Sapwood Blade"
     ],
     "note": "Kirara's best craftable option, which provides ER to Kirara and an EM buff to the teammate who picks up the leaf."
    },
    {
     "label": "Festering Desire / Fleuve Cendre Ferryman",
     "weapons": [
      "Festering Desire"
     ],
     "note": "F2P options that provide ER and buffs to Kirara's Skill."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "Kirara can easily activate its buff with her Short Hold Skill and Burst, but its passive cooldown limits its effectiveness. Kirara also does not care for its EM mainstat."
    },
    {
     "label": "Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "One of Kirara's best choices for personal damage, along with a small HP% increase."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "lauma",
  "name": "Lauma",
  "title": "Evermoon's Sacrament Song",
  "element": "Dendro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Nod-Krai",
  "affiliation": "Frostmoon Scions",
  "birthday": "March 1",
  "constellation": "Cerva Nivea",
  "released": "2025-09-09",
  "talents": {
   "normal": "Peregrination of Linnunrata",
   "skill": "Runo: Dawnless Rest of Karsikko",
   "burst": "Runo: All Hearts Become the Beating Moon"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Moonfall Silver",
   "localSpecialtySource": "Found on Hiisi Island",
   "worldBoss": "Lightbearing Scale-Feather",
   "worldBossSource": "Dropped by Lv. 30+ Radiant Moonflies",
   "common": [
    "Tattered Warrant",
    "Immaculate Warrant",
    "Frost-Etched Warrant"
   ],
   "commonSource": "Dropped by Fatui Oprichniki"
  },
  "talentBooks": {
   "set": "Moonlight",
   "domain": "Domain of Mastery: Fallen City",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Scale-Feather",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill = Burst > Lv. 90",
   "talentOrder": [
    [
     "skill",
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "Overall a good supportive set for Lauma and her most common artifact set, as it increases all party members' EM and Lunar Reaction DMG. This set particularly shines when the party's Moonsign Level is 2, as it provides all party members with 120 EM as opposed to 60 EM. Its 2pc effect of +20% ER is also great for Lauma."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Since the vast majority of Lauma's teams will feature Dendro damage, Lauma or another teammate should hold this set for additional Dendro RES Shred. Lauma may use it when it isn't suitable on any other teammate, but note that its 2pc effect does not increase most of her personal damage, which is Direct Lunar-Bloom damage, or increase her Burst's buff. However, her long Skill uptime can oftentimes"
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Overall, a viable 4pc set for Lauma's personal damage and buffing through its high amount of EM, letting her easily meet the EM stat goals of her Utility Passive and increase the buffing from her Elemental Burst. Usually, Lauma's teams feature at most one additional Dendro character, so she gains either 100 or 150 from its 4pc effect."
    },
    {
     "label": "4pc Night of the Sky's Unveiling (NotSU)",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "A good set for Lauma in teams with Ascendant Gleam, where she deals a large part of the team's DPS. These teams aren't extremely common, so this set is only a strong option in its niche."
    }
   ],
   "weapons": [
    {
     "label": "5★ Nightweaver's Looking Glass",
     "weapons": [
      "Nightweaver's Looking Glass"
     ],
     "note": "Lauma's signature weapon and best-in-slot. She can easily maintain uptime on its passives, greatly increasing her EM and the team's Bloom, Hyperbloom, Burgeon, and Lunar-Bloom damage."
    },
    {
     "label": "4★ Etherlight Spindlelute",
     "weapons": [
      "Etherlight Spindlelute"
     ],
     "note": "An event weapon from Version 6.0 that provides a decent amount of ER and EM, making it an all-round great pick for Lauma. This weapon isn't much worse than her signature."
    },
    {
     "label": "5★ A Thousand Floating Dreams, Starcaller's Watch, Sunny Morning Sleep-In",
     "weapons": [
      "A Thousand Floating Dreams",
      "Starcaller's Watch",
      "Sunny Morning Sleep-In"
     ],
     "note": "Powerful EM stat sticks as long as Lauma can reach her ER requirements. A Thousand Floating Dreams' EM buff is small but nice."
    },
    {
     "label": "4★ Blackmarrow Lantern",
     "weapons": [
      "Blackmarrow Lantern"
     ],
     "note": "This weapon offers a high amount of EM as its secondary stat. It shines in teams where Lauma has high ownership of Bloom reactions, or in teams focused around Lauma's Lunar-Bloom damage. For players who were not able to obtain Etherlight Spindlelute, this is a viable free-to-play alternative."
    },
    {
     "label": "4★ Fruit of Fulfillment",
     "weapons": [
      "Fruit of Fulfillment"
     ],
     "note": "is a craftable weapon from Sumeru. It offers the same secondary stat as Etherlight Spindlelute, but it offers less EM and requires Lauma to trigger Bloom, which may prove difficult in teams with high Dendro application."
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "can be used to reduce teammates' ER requirements should this be needed. This makes it a viable weapon when Lauma's Bloom-related damage buffs and her personal damage share are not as important as helping her Energy-hungry teammates, although these situations are rare."
    },
    {
     "label": "4★ Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "does not offer any buffs to Lauma's personal damage, but it reduces her ER requirements and lets her act as a pseudo-healer for the party."
    },
    {
     "label": "4★ The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "Its secondary stat of CRIT DMG and the chance of getting an EM buff make this a viable option for Lauma on average. Its DMG% and ATK% buffs aren't as useful on Lauma, but they can be decent in Quickbloom teams. Still, this isn't a good weapon for Lauma in general."
    },
    {
     "label": "4★ Sacrificial Jade",
     "weapons": [
      "Sacrificial Jade"
     ],
     "note": "A solid Battle Pass weapon for Lauma, mainly for Quickbloom teams as the additional CRIT Rate and EM increase Lauma's Spread damage as well as her Lunar-Bloom damage."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna V\""
   }
  }
 },
 {
  "id": "nahida",
  "name": "Nahida",
  "title": "Physic of Purity",
  "element": "Dendro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Sumeru",
  "affiliation": "Sumeru City",
  "birthday": "October 27",
  "constellation": "Sapientia Oromasdis",
  "released": "2022-11-01",
  "talents": {
   "normal": "Akara",
   "skill": "All Schemes to Know",
   "burst": "Illusory Heart"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Kalpalata Lotus",
   "localSpecialtySource": "Found in the mountains of Sumeru",
   "worldBoss": "Quelled Creeper",
   "worldBossSource": "Dropped by Lv.30+ Dendro Hypostases",
   "common": [
    "Fungal Spores",
    "Luminescent Pollen",
    "Crystalline Cyst Dust"
   ],
   "commonSource": "Dropped by Fungi"
  },
  "talentBooks": {
   "set": "Ingenuity",
   "domain": "Domain of Mastery: Witticism",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Puppet Strings",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst > Normal Attack",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "A useful generalist set. It increases Nahida's personal damage and shreds enemy Dendro RES, increasing Spread, Bloom, Hyperbloom, and Burgeon damage teamwide."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "Natlan's supportive artifact set is a very potent one that provides Elemental DMG Bonus when the wearer triggers an Elemental Reaction related to their Element. In Nahida's case, she can provide 12% Dendro DMG Bonus when triggering any Dendro reaction, and 12% Pyro, Electro, or Hydro DMG Bonus when triggering Burning, Quicken, or Bloom, respectively."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "A great option if the team has ATK-scaling characters who deal disproportionately more damage than Nahida (e.g., Yae Miko, Fischl), as Nahida can easily maintain its buff with 100% uptime."
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "This set is generally the best for Nahida's personal damage, even in teams without a 4pc Deepwood holder. It is best used if another teammate is already holding 4pc Deepwood, or if she is the only party member dealing Dendro damage. This set does lose some effectiveness if she is played on-field."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "An alternative option to Golden Troupe for maximizing Nahida's personal damage. However, it loses value in teams where Nahida does not trigger many reactions or can only receive a portion of its EM buff."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Instructor can be useful if paired with teammates who deal the majority of team damage and benefit from EM, but do not deal Dendro damage. This set requires Nahida to be on-field frequently to maintain full uptime on its effect."
    }
   ],
   "weapons": [
    {
     "label": "5★ Starcaller's Watch, Sunny Morning Sleep-In",
     "weapons": [
      "Starcaller's Watch",
      "Sunny Morning Sleep-In"
     ],
     "note": "Both these weapons provide a high amount of EM, leading to good performance in any scenario."
    },
    {
     "label": "5★",
     "weapons": [
      "Memory of Dust"
     ],
     "note": "Skyward Atlas, Memory of DustPerform similarly to CRIT weapons if Nahida is on-field and not triggering many reactions."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.6"
   }
  }
 },
 {
  "id": "nefer",
  "name": "Nefer",
  "title": "Secret Beneath the Sands",
  "element": "Dendro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Nod-Krai",
  "affiliation": "Curatorium of Secrets",
  "birthday": "May 9",
  "constellation": "Ludus Latrunculorum",
  "released": "2025-10-21",
  "talents": {
   "normal": "Striking Serpent",
   "skill": "Senet Strategy: Dance of a Thousand Nights",
   "burst": "Sacred Vow: True Eye's Phantasm"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Moonfall Silver",
   "localSpecialtySource": "Found on Hiisi Island",
   "worldBoss": "Radiant Antler",
   "worldBossSource": "Dropped by Lv. 30+ Frostnight Herras",
   "common": [
    "Tattered Warrant",
    "Immaculate Warrant",
    "Frost-Etched Warrant"
   ],
   "commonSource": "Dropped by Fatui Oprichniki"
  },
  "talentBooks": {
   "set": "Elysium",
   "domain": "Domain of Mastery: Shadowed Legacy",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Rook",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Night of the Sky's Unveiling",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": ""
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "2pc EM + 2pc EMAlthough much worse, these EM stat sticks can be used as transitionary sets while farming for 4pc NotSU."
    }
   ],
   "weapons": [
    {
     "label": "5★ Reliquary of Truth",
     "weapons": [
      "Reliquary of Truth"
     ],
     "note": "Nefer's signature weapon and best-in-slot provides 124.2% CRIT DMG, 8% CRIT Rate, and 120 EM. Its high CRIT stats make an EM Circlet competitive."
    },
    {
     "label": "5★ Nightweaver's Looking Glass",
     "weapons": [
      "Nightweaver's Looking Glass"
     ],
     "note": "Lauma's signature weapon stands out as Nefer's second-best weapon, thanks to its EM stats and Lunar-Bloom DMG Bonus."
    },
    {
     "label": "5★ Surf's Up, Tome of the Eternal Flow",
     "weapons": [
      "Surf's Up",
      "Tome of the Eternal Flow"
     ],
     "note": "Although these weapons' passives do not benefit Nefer at all, their high CRIT DMG secondary stat makes them perform slightly better than the options below."
    },
    {
     "label": "4★ Dawning Frost",
     "weapons": [
      "Dawning Frost"
     ],
     "note": "is a banner-exclusive weapon. It performs slightly better than Blackmarrow Lantern at R1 but scales well with refinements, typically being Nefer's third-best weapon at R5. Though having R5 Dawning Frost without pulling at least R1 Reliquary of Truth is unlikely."
    },
    {
     "label": "4★ Blackmarrow Lantern",
     "weapons": [
      "Blackmarrow Lantern"
     ],
     "note": "is Nefer's baseline free-to-play option. It provides a decent amount of EM and Lunar-Bloom DMG Bonus."
    },
    {
     "label": "4★ The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "'s passive is random and has a long 30s cooldown, so it only activates every other rotation. Since only its EM buff benefits Nefer, its value is inconsistent. Nevertheless, even with average RNG, R5 Widsith performs similarly to R5 Blackmarrow Lantern across multiple rotations; with good RNG, it can match R5 Dawning Frost. Additionally, when its EM buff is active, it can perform better than R1 Rel"
    },
    {
     "label": "5★ A Thousand Floating Dreams, Starcaller's Watch, Sunny Morning Sleep-In",
     "weapons": [
      "A Thousand Floating Dreams",
      "Starcaller's Watch",
      "Sunny Morning Sleep-In"
     ],
     "note": "These EM stat sticks all perform similarly to Blackmarrow Lantern. Use them if you have them and don't want to spend billets on Blackmarrow Lantern."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna II\""
   }
  }
 },
 {
  "id": "tighnari",
  "name": "Tighnari",
  "title": "Verdant Strider",
  "element": "Dendro",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Sumeru",
  "affiliation": "Gandharva Ville",
  "birthday": "December 29",
  "constellation": "Vulpes Zerda",
  "released": "2022-08-24",
  "talents": {
   "normal": "Khanda Barrier-Buster",
   "skill": "Vijnana-Phala Mine",
   "burst": "Fashioner's Tanglevine Shaft"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Nilotpala Lotus",
   "localSpecialtySource": "Found at water bodies in Sumeru",
   "worldBoss": "Majestic Hooked Beak",
   "worldBossSource": "Dropped by Lv. 30+ Jadeplume Terrorshroom",
   "common": [
    "Fungal Spores",
    "Luminescent Pollen",
    "Crystalline Cyst Dust"
   ],
   "commonSource": "Dropped by Fungi"
  },
  "talentBooks": {
   "set": "Admonition",
   "domain": "Domain of Mastery: Full Moon",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "The Meaning of Aeons",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Burst >> Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4-piece Deepwood Memories (4DM)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Generally recommended to have a support unit hold 4DM while Tighnari uses one of the sets below. However, it's recommended that Tighnari hold 4DM if no other teammate does."
    },
    {
     "label": "4-piece Wanderer's Troupe (4WT)",
     "sets": [
      "Wanderer's Troupe"
     ],
     "note": "Provides an unconditional buff to his Charged Shots. Furthermore, WT can be passively farmed and is easier to access early-game."
    },
    {
     "label": "4-piece Gilded Dreams (4GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Comparable to 4WT; 4GD is slightly better than 4WT when Tighnari is equipped with Hunter's Path."
    }
   ],
   "weapons": [
    {
     "label": "Hunter's Path",
     "weapons": [
      "Hunter's Path"
     ],
     "note": "Tighnari's uncontested BiS."
    },
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "A good generalist bow; drops off slightly in long range scenarios."
    },
    {
     "label": "Polar Star",
     "weapons": [
      "Polar Star"
     ],
     "note": "Strong option but requires an NA to be fired when Tighnari enters the field."
    },
    {
     "label": "The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "Great pick with a CRIT DMG secondary stat and a useful buff to Charged Attacks. As Tighnari is usually played in either Solo or Double Dendro teams, he will gain two ATK% stacks at most."
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "Good for team damage; its value shoots up in scenarios where Tighnari has high ER needs."
    },
    {
     "label": "Thundering Pulse / Skyward Harp / The Viridescent Hunt",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "Stat sticks; their passives offer little. Viridescent Hunt is weaker than its 5* counterparts."
    },
    {
     "label": "Prototype Crescent",
     "weapons": [
      "Prototype Crescent"
     ],
     "note": "Strong when Tighnari can utilize its passive, but drops off significantly when Tighnari is unable to hit weak points."
    },
    {
     "label": "Windblume Ode",
     "weapons": [
      "Windblume Ode"
     ],
     "note": "A free EM-based event weapon from Version 1.4. A decent choice if available."
    },
    {
     "label": "Song of Stillness",
     "weapons": [
      "Song of Stillness"
     ],
     "note": "An ATK% Fontaine craftable weapon. Its DMG% passive has full uptime potential, but requires Tighnari's team to have an off-field healer."
    },
    {
     "label": "Slingshot",
     "weapons": [
      "Slingshot"
     ],
     "note": "A 3-star weapon that performs very well on Tighnari. A great F2P option."
    },
    {
     "label": "Scion of the Blazing Sun / Ibis Piercer",
     "weapons": [
      "Scion of the Blazing Sun"
     ],
     "note": "Despite these weapons having much appreciated secondary stats and passive buffs, Slingshot still outperforms them due to its much higher CRIT Rate secondary stat and great passive."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "yaoyao",
  "name": "Yaoyao",
  "title": "Burgeoning Grace",
  "element": "Dendro",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Streetward Rambler's Abode",
  "birthday": "March 6",
  "constellation": "Osmanthus",
  "released": "2023-01-17",
  "talents": {
   "normal": "Toss 'N' Turn Spear",
   "skill": "Raphanus Sky Cluster",
   "burst": "Moonjade Descent"
  },
  "ascension": {
   "gem": "Nagadus Emerald",
   "localSpecialty": "Jueyun Chili",
   "localSpecialtySource": "Found in Qingce Village",
   "worldBoss": "Quelled Creeper",
   "worldBossSource": "Dropped by Lv.30+ Dendro Hypostases",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Daka's Bell",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill ≥ Burst >> Normal Attack",
   "talentOrder": [
    [
     "skill",
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Essential for Dendro teams. Yaoyao's best set if another, more effective holder doesn't already have it equipped."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Great for boosting reaction damage, which most Dendro teams rely on. Healer builds will generally outperform offensive ones because the set is limited by 4-star stats. Note that this set only activates on-field, so players should make sure to proc a reaction before swapping to their next character."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "A great option if Yaoyao's teammates benefit from ATK%."
    },
    {
     "label": "4pc Maiden Beloved",
     "sets": [
      "Maiden Beloved"
     ],
     "note": "Boasts extremely high Healing Bonus and full uptime across the durations of Yaoyao's Talents."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "One of Yaoyao's most competitive sets for her personal damage. However, her personal damage is poor, which makes this generally worse than supportive sets."
    },
    {
     "label": "4pc The Exile",
     "sets": [
      "The Exile"
     ],
     "note": "A 4-star set that extends Yaoyao's supportive capabilities by providing Flat Energy for the whole team. Useful for Energy-hungry teams."
    }
   ],
   "weapons": [
    {
     "label": "Dialogues of the Desert Sages",
     "weapons": [
      "Dialogues of the Desert Sages"
     ],
     "note": "Yaoyao can reliably proc the Energy passive twice per rotation with her constant healing from her Radishes and A4 Passive's healing over time. The passive also works with overhealing."
    },
    {
     "label": "Black Tassel",
     "weapons": [
      "Black Tassel"
     ],
     "note": "directly boosts Yaoyao's healing potential because it has the highest HP% secondary stat of any Polearm. Its value shines the most when using Yaoyao's Skill as the only source of healing. A capable weapon when leveled, but can be substituted for HP% Sands and an ER% weapon instead."
    },
    {
     "label": "Kitain Cross Spear",
     "weapons": [
      "Kitain Cross Spear"
     ],
     "note": "Good in many situations, and especially great in Nilou Bloom teams. Yaoyao makes use of virtually everything this weapon offers, from the EM secondary stat, to the Skill DMG Bonus, to the Flat Energy regeneration. Most notably, the Energy regeneration passive lowers the ER requirements to Burst every rotation."
    },
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "A flexible support option that supplies the whole team with Energy and lowers Yaoyao's ER requirements. Note that the passive only triggers while the holder is on-field and requires the user to build CRIT Rate. Perform two Normal Attacks after Yaoyao's Skill in teams where she does not frequently use her Burst."
    },
    {
     "label": "Moonpiercer",
     "weapons": [
      "Moonpiercer"
     ],
     "note": "A unique spear which provides a hefty ATK% buff (16-32%) to another party member and grants Yaoyao some offensive stats. Moonpiercer is particularly valuable when Yaoyao is supporting ATK-scaling hypercarries, thanks to its great uptime (12s duration and 20s cooldown). Even though Leaf placement can be finicky, the passive's off-field trigger condition keeps rotations relatively simple as long as"
    },
    {
     "label": "Rightful Reward",
     "weapons": [
      "Rightful Reward"
     ],
     "note": "provides both HP% and Flat Energy, but it is generally outshined by the higher HP% stat from Black Tassel and the better Energy generation from Favonius Lance or Kitain Cross Spear. In non-quickswap teams or teams where Yaoyao does not use her Burst often, it may be inconsistent to gain the Flat Energy from the passive."
    },
    {
     "label": "Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "'s passive is useless because Quicken auras cannot coexist with Hydro or Pyro auras, and other Dendro reactions gain no value from DMG%. Regardless, its high EM secondary stat makes it a usable stat stick if there are no alternatives."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "aino",
  "name": "Aino",
  "title": "Clinky-Clank Gadgets-A-Gogo",
  "element": "Hydro",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Nod-Krai",
  "affiliation": "Clink-Clank Krumkake Craftshop",
  "birthday": "September 21",
  "constellation": "Cistellula Mira",
  "released": "2025-09-09",
  "talents": {
   "normal": "Bish-Bash-Bosh Repair",
   "skill": "Musecatcher",
   "burst": "Precision Hydronic Cooler"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Portable Bearing",
   "localSpecialtySource": "Found near Blue Amber Lake",
   "worldBoss": "Precision Kuuvahki Stamping Die",
   "worldBossSource": "Dropped by Lv. 30+ Knuckle Duckles",
   "common": [
    "Broken Drive Shaft",
    "Reinforced Drive Shaft",
    "Precision Drive Shaft"
   ],
   "commonSource": "Dropped by Landcruisers"
  },
  "talentBooks": {
   "set": "Elysium",
   "domain": "Domain of Mastery: Shadowed Legacy",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Silken Feather",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst >> Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "As a Nod-Krai character, Aino can use 4pc SMS for its teamwide EM buff with full uptime. When Aino is the only Nod-Krai character, 4pc SMS gives 60 EM, and this buff doubles with one extra Nod-Krai character. Additionally, 4pc SMS gives 10% Lunar Reaction DMG Bonus teamwide. This buff is regarded as \"Gleaming Moon: Devotion\" and does not change regardless of the team's Moonsign, despite the confus"
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "An alternative to 4pc SMS when another character is already holding it, although 4pc Instructor wants Aino to trigger a reaction while she is on-field right before swapping to the dedicated on-fielder for maximum buff uptime."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "A buffing set for teams that do not use EM buffs well."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll gives similar buff value to 4pc NO, although it is more useful with non-ATK-scaling characters who like DMG Bonus."
    },
    {
     "label": "4pc Deepwood Memories (Deepwood)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Aino's Burst constantly hits enemies, which makes her a decent 4pc Deepwood holder for Dendro teams. However, most often these teams have Aino on 4pc SMS instead."
    },
    {
     "label": "4pc Gilded Dreams (GD) / 4pc Flower of Paradise Lost (FoPL)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Two sets that focus on Aino's reaction damage instead of team buffs. This is not recommended as Aino usually represents a small portion of team damage. 4pc FoPL is only viable in Nilou Bloom teams."
    }
   ],
   "weapons": [
    {
     "label": "4★ Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "Best option for general use. The weapon covers most if not all of Aino's Energy needs, and the additional particles help her teammates considerably. Aino can use a few Normal Attacks during her field time to trigger the Favonius passive more reliably."
    },
    {
     "label": "4★ Makhaira Aquamarine",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "provides EM to Aino and a Flat ATK buff to the entire team based on her EM. This Claymore can be preferred over Favonius Greatsword if the team is not Energy-hungry and benefits from the Flat ATK buff (for example, some Flins Lunar-Charged and Arlecchino Overvape teams)."
    },
    {
     "label": "4★ Forest Regalia",
     "weapons": [
      "Forest Regalia"
     ],
     "note": "An ER-secondary weapon with a passive that creates a Leaf on the ground when Aino triggers Bloom. This Leaf can be picked up by any teammate, giving them up to 120 EM (at R5). However, picking up the Leaf may be more difficult than it sounds due to various reasons, such as enemies with a large hitbox blocking the character or dazzling visual effects hindering the player's navigation."
    },
    {
     "label": "4★ Sacrificial Greatsword",
     "weapons": [
      "Sacrificial Greatsword"
     ],
     "note": "is usually less flexible than Favonius Greatsword. Nevertheless, a highly refined Sacrificial can be used to battery a Hydro teammate with Aino's double Skill cast."
    },
    {
     "label": "4★ Flame-Forged Insight",
     "weapons": [
      "Flame-Forged Insight"
     ],
     "note": "This event-limited weapon is one of the best 4-star options for Aino's reaction damage: it provides huge amounts of EM and Flat Energy, two things Aino cares most about."
    },
    {
     "label": "4★ Master Key",
     "weapons": [
      "Master Key"
     ],
     "note": "Similarly to Flame-Forged Insight, Master Key offers EM and ER to Aino. However, the EM provided by this weapon is slightly smaller, and the ER secondary stat is not as impactful as the other Claymore's Flat Energy. Still, it is a craftable, so players who have missed the 5.8 event can get it."
    },
    {
     "label": "4★ Katsuragikiri Nagamasa",
     "weapons": [
      "Katsuragikiri Nagamasa"
     ],
     "note": "Katsuragikiri helps Aino meet her ER requirements comfortably with its ER secondary stat and Flat Energy refund passive. It is a viable option for those who have had this Claymore refined and do not wish to spend more billets on Master Key."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna I\""
   }
  }
 },
 {
  "id": "barbara",
  "name": "Barbara",
  "title": "Shining Idol",
  "element": "Hydro",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Church of Favonius",
  "birthday": "July 5",
  "constellation": "Crater",
  "released": "2020-09-15",
  "talents": {
   "normal": "Whisper of Water",
   "skill": "Let the Show Begin♪",
   "burst": "Shining Miracle♪"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Philanemo Mushroom",
   "localSpecialtySource": "Found under the eaves of houses",
   "worldBoss": "Cleansing Heart",
   "worldBossSource": "Dropped by Lv. 30+ Oceanids",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ring of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Pure Healer and 4OHC (Electro-Charged): Skill = Burst",
   "talentOrder": [
    [
     "skill",
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": "Pure Healer and 4OHC (Electro-Charged)",
   "artifacts": [
    {
     "label": "4pc Maiden Beloved",
     "sets": [
      "Maiden Beloved"
     ],
     "note": "(4MB)BiS for healing. Does not benefit from overhealing nor does any content have the need for overhealing."
    },
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "(4OHC)Though pure healer Barbara is unable to cap out on 4OHC, it is still the better set to farm as it contributes to team damage while giving comfortable healing."
    },
    {
     "label": "2pc combination of Maiden Beloved",
     "sets": [
      "Maiden Beloved"
     ],
     "note": "/ Ocean-Hued Clam / Tenacity of the Millelith (2MB/2OHC/2ToM)2OHC and 2 MB are more sought after than 2ToM as the artifact set bonus is Healing Bonus."
    },
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "(4OHC)Used in Electro-Charged teams with Barbara as a driver."
    },
    {
     "label": "4pc Wanderer's Troupe",
     "sets": [
      "Wanderer's Troupe"
     ],
     "note": "(4WT)Vaporize Barbara's BiS. Provides EM and heavily buffs her main source of damage."
    },
    {
     "label": "2pc Heart of Depth",
     "sets": [
      "Heart of Depth"
     ],
     "note": "+ 2pc ATK%Vaporize set. Pick between 2SR and 2Glad depending on substat quality."
    }
   ],
   "weapons": [
    {
     "label": "Everlasting Moonglow",
     "weapons": [
      "Everlasting Moonglow"
     ],
     "note": "Pure stat stick with an unusable passive."
    },
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "F2P weapon that mirrors the Everlasting Moonglow. It performs slightly wors"
    },
    {
     "label": "Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "Team buffing weapon. BiS for team damage."
    },
    {
     "label": "Everlasting Moonglow",
     "weapons": [
      "Everlasting Moonglow"
     ],
     "note": "BiS option for personal damage. Barbara can utilize its passive here."
    },
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "F2P weapon that mirrors the Everlasting Moonglow. It performs slightly wors"
    },
    {
     "label": "Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "Lower personal damage that is compensated by the team buf"
    },
    {
     "label": "Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "Generally unable to let Barbara cap out on 4OHC but it does provide buffs to"
    },
    {
     "label": "Skyward Atlas",
     "weapons": [
      "Skyward Atlas"
     ],
     "note": "BiS for personal damage. Very strong stat stick."
    },
    {
     "label": "Lost Prayer to the Sacred Winds",
     "weapons": [
      "Lost Prayer to the Sacred Winds"
     ],
     "note": "CRIT Rate stat stick. Can outperform Skyward Atlas after ha"
    },
    {
     "label": "A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "Strong option when paired with Xiangling. Excellent team buffing"
    },
    {
     "label": "Memory of Dust",
     "weapons": [
      "Memory of Dust"
     ],
     "note": "ATK% stat stick. Strong option when Barbara is shielded."
    },
    {
     "label": "The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "CRIT DMG stat stick. Barbara is one of the few Catalyst characters who can bene"
    },
    {
     "label": "Wandering Evenstar",
     "weapons": [
      "Wandering Evenstar"
     ],
     "note": "Mirrors A Thousand Floating Dreams and is only slightly worse."
    },
    {
     "label": "Mappa Mare",
     "weapons": [
      "Mappa Mare"
     ],
     "note": "BiS F2P option. Vaporize Barbara can have a relatively high uptime on the passiv"
    },
    {
     "label": "Dodoco Tales",
     "weapons": [
      "Dodoco Tales"
     ],
     "note": "F2P option where Barbara can fully utilize its passive. Players should opt to"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "3.2"
   }
  }
 },
 {
  "id": "candace",
  "name": "Candace",
  "title": "Golden Vow",
  "element": "Hydro",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Sumeru",
  "affiliation": "Aaru Village",
  "birthday": "May 3",
  "constellation": "Sagitta Scutum",
  "released": "2022-09-27",
  "talents": {
   "normal": "Gleaming Spear - Guardian Stance",
   "skill": "Sacred Rite: Heron's Sanctum",
   "burst": "Sacred Rite: Wagtail's Tide"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Henna Berry",
   "localSpecialtySource": "Found in the deserts of Sumeru",
   "worldBoss": "Light Guiding Tetrahedron",
   "worldBossSource": "Dropped by Lv. 30+ Semi-Intransient Matrices",
   "common": [
    "Faded Red Satin",
    "Trimmed Red Silk",
    "Rich Red Brocade"
   ],
   "commonSource": "Dropped by The Eremites"
  },
  "talentBooks": {
   "set": "Admonition",
   "domain": "Domain of Mastery: Full Moon",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tears of the Calamitous God",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Burst ≥ Skill",
   "talentOrder": [
    [
     "burst",
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "(Scroll) is a strong set, especially for characters that don't scale with ATK. Its 2-piece effect helps Candace's ER requirements tremendously in teams with a Natlan character."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "is an alternative to 4pc Scroll that has similar or better performance in ATK-scaling teams. Its 2-piece effect improves Candace's damage further."
    },
    {
     "label": "4pc Silken Moon's Serenade",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "is a good set in teams that benefit from the EM buff. Its 4-piece effect requires at least 1 Nod-Krai character to activate, but ideally 2 Nod-Krai characters should be on the team. Its 2-piece effect helps meet Candace's ER requirements."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "(Emblem) is the best set for Candace's own personal damage. The 2-piece effect helps meet her ER requirements."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "gives a good EM buff that is appreciated in reaction-based teams. To get the effect, Candace needs to trigger a reaction while on-field. Note that 4-star artifacts give less stats; this reduces Candace's personal damage and makes it harder to reach her ER requirements and build enough CRIT Rate for Favonius Lance."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Set Bonuses: HP%, Energy Recharge, Scroll of the Hero of Cinder City*, Hydro DMG Bonus, Burst DMG Bonus"
    }
   ],
   "weapons": [
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is the go-to option for Candace as it reduces ER requirements for the whole team. Candace does not mind building CRIT Rate over HP% stats."
    },
    {
     "label": "High CRIT substat Polearms",
     "weapons": [
      "Staff of the Scarlet Sands",
      "Lumidouce Elegy",
      "Fractured Halo",
      "Symphonist of Scents"
     ],
     "note": "5★ Staff of Homa, Staff of the Scarlet Sands, Lumidouce Elegy, Fractured Halo, Symphonist of Scents; 4★ Deathmatch"
    },
    {
     "label": "5★ Engulfing Lightning",
     "weapons": [
      "Engulfing Lightning"
     ],
     "note": "is the highest ER stat stick Candace can hold. It is a comfortable option to meet her high ER requirements."
    },
    {
     "label": "5★ Skyward Spine",
     "weapons": [
      "Skyward Spine"
     ],
     "note": "is a solid option for Candace's damage that also offers an ER substat to help her meet ER requirements."
    },
    {
     "label": "4★ Wave­break­er's Fin (R5)",
     "weapons": [
      "Wavebreaker's Fin"
     ],
     "note": "at R5, provides a strong DMG Bonus to Candace's Burst damage, provided high-cost Bursts are cast. This weapon does not provide ER, which can make it fall behind other options in teams with high ER needs."
    },
    {
     "label": "4★ Rightful Reward",
     "weapons": [
      "Rightful Reward"
     ],
     "note": "is a craftable weapon with a passive that restores 16 Energy to Candace, provided she receives healing (even from off-field). Its HP% substat, while lower than Black Tassel's, is still appreciated."
    },
    {
     "label": "4★ Prototype Starglitter",
     "weapons": [
      "Prototype Starglitter"
     ],
     "note": "is a craftable option that Candace can use to meet her ER requirements. Refinements to this weapon are useless when she's off-field."
    },
    {
     "label": "3★ Black Tassel (R5)",
     "weapons": [
      "Black Tassel"
     ],
     "note": "is a cheap option that improves her Normal Attack DMG buff from her A4 Passive. It doesn't help with Candace's ER requirements, which are often more important."
    },
    {
     "label": "4★ Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "Candace's go-to weapon in teams where she does damage through Blooms. A good EM stat stick."
    },
    {
     "label": "4★ Kitain Cross Spear",
     "weapons": [
      "Kitain Cross Spear"
     ],
     "note": "is a good craftable option that helps Candace meet her ER requirements while still providing a decent amount of EM."
    },
    {
     "label": "4★ Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "provides a higher amount of EM than Dragon's Bane at R5. Its passive is very restrictive and rarely active for Candace in teams where her EM matters."
    },
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "can be used to meet Candace and the team's ER requirements. As the weapon doesn't provide any EM, it generally performs worse when she deals a good portion of the team's damage."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna I\""
   }
  }
 },
 {
  "id": "columbina",
  "name": "Columbina",
  "title": "Welkin Moon's Homecoming",
  "element": "Hydro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Nod-Krai",
  "affiliation": "Silvermoon Hall",
  "birthday": "January 14",
  "constellation": "???",
  "released": "2026-01-13",
  "talents": {
   "normal": "Moondew Cascade",
   "skill": "Eternal Tides",
   "burst": "Moonlit Melancholy"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Winter Icelea",
   "localSpecialtySource": "Found at the Pillar of Embla",
   "worldBoss": "Radiant Antler",
   "worldBossSource": "Dropped by Lv. 30+ Frostnight Herras",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Moonlight",
   "domain": "Domain of Mastery: Fallen City",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mask of the Virtuous Doctor",
   "source": "Lv. 70+ The Doctor"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Off-Field: Skill, Burst > Character Level",
   "talentOrder": [
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal",
    "burst"
   ],
   "talentNote": "Off-Field",
   "artifacts": [
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "Columbina should hold this set if her teammates are better suited to other damage or buffing sets. The 2pc effect of SMS helps Columbina meet her ER requirements."
    },
    {
     "label": "4pc Aubade of Morningstar and Moon (Aubade)",
     "sets": [
      "Aubade of Morningstar and Moon"
     ],
     "note": "In Ascendant Gleam teams, 4pc Aubade is Columbina's best set for personal damage from off-field thanks to the large 60% Lunar Reaction DMG buff."
    },
    {
     "label": "4pc Night of the Sky's Unveiling (NotSU)",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "This is Columbina's best set for her on-field playstyle, or in teams where she can swap in frequently. However, its CRIT Rate buff can be hard to build around because of her innate CRIT Rate stats from Character Ascension and A1 Passive."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": ""
    },
    {
     "label": "4pc Flower of Paradise Lost (FoPL)",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "2pc Bonuses: ER, HP%, EM"
    },
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "A support option on Columbina when SMS is already taken and the personal damage gain from using 4pc Aubade is lower priority than buffing the main damage dealer(s) of the team."
    },
    {
     "label": "4pc Deepwood Memories (Deepwood)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "This set is situationally useful in Dendro teams; however, it is often better off being carried by more suitable teammates, i.e. Dendro characters or characters who deal less damage than Columbina."
    },
    {
     "label": "4pc Golden Troupe (GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "This set becomes Columbina's BiS in Nascent Gleam teams, where her Hydro damage yields greater value than in her standard Ascendant Gleam compositions. However, 4pc TotM is often better for team DPS for the ATK% buff."
    }
   ],
   "weapons": [
    {
     "label": "Other 5★ Catalysts",
     "weapons": [
      "Surf's Up",
      "Tome of the Eternal Flow",
      "Nightweaver's Looking Glass",
      "A Thousand Floating Dreams",
      "Kagura's Verity"
     ],
     "note": "Reliquary of Truth, Surf's Up, Tome of the Eternal Flow, Nightweaver's Looking Glass, A Thousand Floating Dreams, Kagura's Verity"
    },
    {
     "label": "4",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "★ Favonius CodexTogether with Prototype Amber, Favonius Codex is one of Columbina's top weapon choices for general use. Its particle passive greatly helps the Energy needs of not only Columbina, but also her teammates."
    },
    {
     "label": "5★ Surf's Up, Tome of Eternal Flow",
     "weapons": [
      "Surf's Up"
     ],
     "note": "These weapons are solid stat sticks for Columbina, especially when her ER requirements are low."
    },
    {
     "label": "A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "While these weapons deal much lower damage compared to their 5-"
    },
    {
     "label": "4",
     "weapons": [
      "Dawning Frost"
     ],
     "note": "★ Dawning FrostDawning Frost provides a similar damage profile to Widsith at equal refinements, even though refinements do not improve both weapons' performance much. However, Dawning Frost's damage output is more consistent and gets a bit ahead in Nilou Bloom teams against multi-target scenarios."
    },
    {
     "label": "4",
     "weapons": [
      "Blackmarrow Lantern"
     ],
     "note": "★ Blackmarrow LanternWith none of the aforementioned Catalysts being available, Blackmarrow Lantern becomes the default choice for Columbina's on-field LB playstyle. Surprisingly, it can even surpass Dawning Frost and Widsith when playing against multi targets in a Nilou Bloom team where the weapon's EM secondary stat becomes more effective. Note that the weapon requires Ascendant Gleam to fully u"
    },
    {
     "label": "4★ Sacrificial Jade",
     "weapons": [
      "Sacrificial Jade"
     ],
     "note": "Due to the CRIT Rate overcap problem with Columbina's innately high CRIT Rate stats and 4pc NotSU, Sacrificial Jade is a much weaker Catalyst for this playstyle. However, its passive at high refinements is so good that even an CRIT Rate overcapping build can still perform decently, competing with Dawning Frost and Widsith."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.0"
   }
  }
 },
 {
  "id": "dahlia",
  "name": "Dahlia",
  "title": "Ode and Oblation",
  "element": "Hydro",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Church of Favonius",
  "birthday": "May 25",
  "constellation": "Cantus Choralis",
  "released": "2025-06-17",
  "talents": {
   "normal": "Favonius Bladework - Ritual",
   "skill": "Immersive Ordinance",
   "burst": "Radiant Psalter"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Calla Lily",
   "localSpecialtySource": "Found near lakes",
   "worldBoss": "Secret Source Airflow Accumulator",
   "worldBossSource": "Dropped by Lv. 30+ Secret Source Automaton: Overseer Device",
   "common": [
    "Firm Arrowhead",
    "Sharp Arrowhead",
    "Weathered Arrowhead"
   ],
   "commonSource": "Dropped by Hilichurl Shooters"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Scale-Feather",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Lvl. 90 > Burst",
   "talentOrder": [
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal",
    "skill"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Dahlia Burst is used every rotation, so 4pc NO is a natural choice to buff ATK-scaling teammates."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is an alternative set to buff non-ATK scalers (e.g., Neuvillette, Mualani) or if another party member is already holding 4pc NO."
    },
    {
     "label": "4pc Archaic Petra (AP)",
     "sets": [
      "Archaic Petra"
     ],
     "note": "Dahlia can equip 4pc AP in teams with a Geo unit (e.g., Xilonen)."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Set Bonuses: HP%, Energy Recharge, Scroll of the Hero of Cinder City*"
    }
   ],
   "weapons": [
    {
     "label": "4★ Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "is the general best weapon for Dahlia due to his high ER requirements."
    },
    {
     "label": "5★ Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "Though this weapon lacks the ER that Favonius Sword offers, it provides a modest Normal, Charged, and Plunging Attack DMG Bonus and ATK% buff, provided that Dahlia triggers a reaction to activate its passive with both his Skill and Burst."
    },
    {
     "label": "5★ Peak Patrol Song (PPS)",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "PPS can be a good option even with minimal DEF stats. However, opting for DEF stats instead of HP - thereby lowering Dahlia's Attack SPD buff and his shield's HP - can still result in a damage gain in certain teams."
    },
    {
     "label": "ER Swords",
     "weapons": [
      "Fleuve Cendre Ferryman",
      "Sapwood Blade",
      "Festering Desire"
     ],
     "note": "5★ Skyward Blade; 4★ Sacrificial Sword, Fleuve Cendre Ferryman, Sapwood Blade, Festering Desire"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.7"
   }
  }
 },
 {
  "id": "furina",
  "name": "Furina",
  "title": "Endless Solo of Solitude",
  "element": "Hydro",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Court of Fontaine",
  "birthday": "October 13",
  "constellation": "Animula Choragi",
  "released": "2023-11-07",
  "talents": {
   "normal": "Soloist's Solicitation",
   "skill": "Salon Solitaire",
   "burst": "Let the People Rejoice"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Lakelight Lily",
   "localSpecialtySource": "Found in Erinnyes Forest",
   "worldBoss": "Water That Failed To Transcend",
   "worldBossSource": "Dropped by Lv. 30+ Hydro Tulpas",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Justice",
   "domain": "Domain of Mastery: Admonishing Engraving",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Mass",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst ≥ Skill = Lvl. 90",
   "talentOrder": [
    [
     "burst",
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Golden Troupe (GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "4pc Golden Troupe is by far Furina's best set for her personal damage since the vast majority of her damage comes from her Ousia-aligned Skill's Salon Members. An HP% Goblet is generally recommended when using this set."
    },
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "4pc Tenacity of the Millelith effectively provides a permanent 20% ATK buff; however, it does greatly decrease Furina's damage output."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City / 4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll or 4pc SMS may be used in teams where Furina's damage share is low and her teammates don't benefit from 4pc TotM's ATK% buff."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc Marechaussee Hunter is a decent option with Furina's C6 unlocked. Since 4pc MH's stacks do not stack nor refresh when off-field, C6 Furina may not always prefer this set if she swaps off-field after using her enhanced Normal Attacks."
    }
   ],
   "weapons": [
    {
     "label": "Splendor of Tranquil Waters",
     "weapons": [
      "Splendor of Tranquil Waters"
     ],
     "note": "Furina's signature weapon gives her many stats that maximize her personal damage (provided her ER requirements are met). However, her personal DPS increase may not be that impactful compared to the benefits provided by Favonius Sword or Key of Khaj-Nisut."
    },
    {
     "label": "Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "If Furina's ER requirements are already met, she can make good use of Chiori's signature weapon due to its high CRIT DMG stat and Skill DMG% passive."
    },
    {
     "label": "Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "is the next best option after her signature weapon and Uraku in terms of personal damage, granting a hefty amount of CRIT Rate and some HP%."
    },
    {
     "label": "Key of Khaj-Nisut",
     "weapons": [
      "Key of Khaj-Nisut"
     ],
     "note": "packs a huge amount of HP%, which is still highly beneficial for her personal damage. It also provides a large partywide EM buff thanks to Furina's high Max HP, which can make it a strong (if not the best) option for team damage in archetypes such as Vaporize and Lunar-Charged."
    },
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "is the ever-reliable solution to meet team ER requirements. However, it greatly decreases Furina's typically high personal damage output, which makes it undesirable in teams where Furina would otherwise deal a notable amount of damage."
    },
    {
     "label": "Serenity's Call",
     "weapons": [
      "Serenity's Call"
     ],
     "note": "is a very notable option for Furina's damage. It is exceptionally good when the team has Moonsign: Ascendant Gleam, Furina has high ER requirements, and her personal damage is important. It performs similarly to Festering Desire without its passive, but surpasses it with the full passive from Ascendant Gleam."
    },
    {
     "label": "Festering Desire",
     "weapons": [
      "Festering Desire"
     ],
     "note": "is a strong option for players who acquired it all the way back in Version 1.2. Its combination of Skill buffs and ER make it quite formidable on Furina."
    },
    {
     "label": "Fleuve Cendre Ferryman",
     "weapons": [
      "Fleuve Cendre Ferryman"
     ],
     "note": "is a solid option for Furina and is essentially a lesser version of Festering Desire. It can be acquired for free through Fontaine's Fishing Association."
    },
    {
     "label": "Light of Foliar Incision",
     "weapons": [
      "Light of Foliar Incision"
     ],
     "note": "/ Haran Geppaku Futsu / Mistsplitter Reforged / Azurelight / Abso"
    },
    {
     "label": "Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "A cheap CRIT stat stick if you do not have the above options and are not willing to fish."
    },
    {
     "label": "Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "'s passive can only be maintained with high, continuous teamwide healing"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna II\""
   }
  }
 },
 {
  "id": "kamisatoayato",
  "name": "Kamisato Ayato",
  "title": "Pillar of Fortitude",
  "element": "Hydro",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Yashiro Commission",
  "birthday": "March 26",
  "constellation": "Cypressus Custos",
  "released": "2022-03-30",
  "talents": {
   "normal": "Kamisato Art: Marobashi",
   "skill": "Kamisato Art: Kyouka",
   "burst": "Kamisato Art: Suiyuu"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Sakura Bloom",
   "localSpecialtySource": "Found on Narukami Island",
   "worldBoss": "Dew of Repudiation",
   "worldBossSource": "Dropped by Lv. 30+ Hydro Hypostases",
   "common": [
    "Old Handguard",
    "Kageuchi Handguard",
    "Famed Handguard"
   ],
   "commonSource": "Dropped by Nobushi"
  },
  "talentBooks": {
   "set": "Elegance",
   "domain": "Domain of Mastery: Thundering Valley",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mudra of the Malefic General",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Heart of Depth",
     "sets": [
      "Heart of Depth"
     ],
     "note": "is one of Ayato's best sets. It usually performs better without additional Hydro DMG Bonus from teammates or Ayato's weapon."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "is another top contender. It performs slightly better with weapons that provide less ATK but more DMG% stats."
    },
    {
     "label": "4pc Nymph's Dream",
     "sets": [
      "Nymph's Dream"
     ],
     "note": "is a great option, performing on par with 4pc Gladiator's Finale and 4pc Heart of Depth. Ayato can usually reach only 2 stacks, unless his clone deals damage to an enemy."
    },
    {
     "label": "4pc Echoes of an Offering",
     "sets": [
      "Echoes of an Offering"
     ],
     "note": "'s performance varies based on ping. Its performance is highest when ping is below 100ms; however, even at higher ping, this set is still on par with sets above."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Set Bonuses: Hydro DMG Bonus, Normal Attack DMG Bonus, ATK%, Energy Recharge, Scroll of the Hero of Cinder City*"
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "(MH) is his best option when paired with Furina. Note that since Ayato's Burst snapshots, it might not benefit from the 4pc effect if cast at the start of the rotation."
    },
    {
     "label": "4pc Blizzard Strayer",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "is a good option against freezable enemies; however, such scenarios are not always consistently available. Even against freezable content, some options like 4pc MH (with Furina) may provide better results."
    },
    {
     "label": "4pc Thundering Fury",
     "sets": [
      "Thundering Fury"
     ],
     "note": "is an option in Electro-Charged teams with 2 Electro characters (primarily Fischl and Beidou). In these teams specifically, its 4pc effect reduces Ayato's Skill cooldown enough to perform consecutive Skill uses without a 6s break."
    },
    {
     "label": "4pc Night of the Sky's Unveiling",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "is a great option when 2 Nod-Krai characters are on the team. Such a scenario is very rare."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "is a strong option in Burgeon and Burnvape teams. Its viability is diminished if the team cannot reliably trigger Burning often, which usually occurs with high Hydro application and low Dendro application."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "is recommended for Ayato if he is the only Hydro character and he serves as an off-field Burst DPS. Nonetheless, any of his recommended sets perform similarly if you can meet his ER requirements."
    }
   ],
   "weapons": [
    {
     "label": "5★ Haran Geppaku Futsu, Primordial Jade Cutter",
     "weapons": [
      "Haran Geppaku Futsu",
      "Primordial Jade Cutter"
     ],
     "note": "and Primordial Jade Cutter are Ayato's strongest weapons. They provide a CRIT Rate substat and solid, practically unconditional stats from their passives."
    },
    {
     "label": "5★ Mistsplitter Reforged",
     "weapons": [
      "Mistsplitter Reforged"
     ],
     "note": "is Ayato's third-best option. Ayato can struggle to maintain maximum stacks in his typical rotations, which makes it fall further behind his top two picks."
    },
    {
     "label": "5★ Uraku Misugiri, Light of Foliar Incision",
     "weapons": [
      "Uraku Misugiri",
      "Light of Foliar Incision"
     ],
     "note": "and Light of Foliar Incision are strong options for Ayato that can pull further ahead of weapons below them if their passives are active."
    },
    {
     "label": "Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "has good performance in Xilonen teams. Light of Foliar Incision is more com"
    },
    {
     "label": "5★ Absolution, Splendor of Tranquil Waters, Summit Shaper, Azurelight",
     "weapons": [
      "Absolution",
      "Splendor of Tranquil Waters",
      "Summit Shaper",
      "Azurelight"
     ],
     "note": "and Azurelight are solid stat sticks. Note that Summit Shaper's performance drops when unshielded or when paired with Bennett."
    },
    {
     "label": "4★ Calamity of Eshu",
     "weapons": [
      "Calamity of Eshu"
     ],
     "note": "is a strong option, beating out Black Sword in shielded teams. Unfortunately, such teams are scarce, but notably, Ayato can make use of this weapon when paired with Thoma in Burgeon; Kirara in Bloom; and Citlali, Lan Yan, or Dahlia in his carry teams."
    },
    {
     "label": "4★ The Black Sword",
     "weapons": [
      "The Black Sword"
     ],
     "note": "is Ayato's strongest 4-star weapon option. It provides a valuable CRIT Rate secondary stat and a Normal Attack DMG Bonus."
    },
    {
     "label": "5★ Skyward Blade",
     "weapons": [
      "Skyward Blade"
     ],
     "note": "helps meet Ayato's ER requirements and performs roughly on par with R1 Black Sword. Ayato can execute a couple more slashes per Skill thanks to the Attack SPD buff from its passive."
    },
    {
     "label": "4★ Sturdy Bone",
     "weapons": [
      "Sturdy Bone"
     ],
     "note": "has impressive performance rivaling some 5-stars even at R1 when paired with Bennett, DMG% buffs, and RES Shred. This weapon drops in performance significantly if Ayato doesn't receive buffs or is in multi-target scenarios, due to its cap of 18 instances of damage."
    },
    {
     "label": "4★ Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "is a good option for Ayato only if he can consistently clear the Bond of Life with a healer."
    },
    {
     "label": "4★ Kagotsurube Isshin",
     "weapons": [
      "Kagotsurube Isshin"
     ],
     "note": "is Ayato's best free option, available from Kazuha's second Story Quest. It provides ATK stats and not much else."
    },
    {
     "label": "3★ Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "R5 Harbinger of Dawn is a strong option only if you can keep Ayato above 90% Max HP. It performs on par with Black Sword R1 in these circumstances. However, it is unusual for Ayato to maintain the passive effect due to his on-field presence and typical teammate selection."
    },
    {
     "label": "4★ Lion's Roar",
     "weapons": [
      "Lion's Roar"
     ],
     "note": "In Electro-Charged teams only, Lion's Roar is a strong 4-star option for Ayato. In other cases, it performs very poorly."
    },
    {
     "label": "4★ Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "is a good option in Nilou Bloom teams, providing Ayato with EM and ER."
    },
    {
     "label": "4★ Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "is not a good option for Ayato's own personal damage; however, it's a solid option when he is used as an off-field Burst DPS, due to his high ER requirements."
    },
    {
     "label": "4★ Amenoma Kageuchi",
     "weapons": [
      "Amenoma Kageuchi"
     ],
     "note": "Not recommended."
    },
    {
     "label": "Amenoma Kageuchi",
     "weapons": [
      "Amenoma Kageuchi"
     ],
     "note": "has amazing drip; however, its Energy passive is often not utilized by Ay"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna I\""
   }
  }
 },
 {
  "id": "mona",
  "name": "Mona",
  "title": "Astral Reflection",
  "element": "Hydro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Mondstadt",
  "birthday": "August 31",
  "constellation": "Astrolabos",
  "released": "2020-09-15",
  "talents": {
   "normal": "Ripple of Fate",
   "skill": "Mirror Reflection of Doom",
   "burst": "Stellaris Phantasm"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Philanemo Mushroom",
   "localSpecialtySource": "Found under the eaves of houses",
   "worldBoss": "Cleansing Heart",
   "worldBossSource": "Dropped by Lv. 30+ Oceanids",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ring of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": "Burst >> (Normal Attack if C6) > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "normal"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [],
   "weapons": [],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "mualani",
  "name": "Mualani",
  "title": "Splish-Splash Wavechaser",
  "element": "Hydro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Natlan",
  "affiliation": "Meztli",
  "birthday": "August 3",
  "constellation": "Phoca Neomonachus",
  "released": "2024-08-27",
  "talents": {
   "normal": "Cooling Treatment",
   "skill": "Surfshark Wavebreaker",
   "burst": "Boomsharka-laka"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Sprayfeather Gill",
   "localSpecialtySource": "Found in Toyac Springs",
   "worldBoss": "Mark of the Binding Blessing",
   "worldBossSource": "Dropped by Lv. 30+ Goldflame Qucusaur Tyrant",
   "common": [
    "Sentry's Wooden Whistle",
    "Warrior's Metal Whistle",
    "Saurian-Crowned Warrior's Golden Whistle"
   ],
   "commonSource": "Dropped by Sauroform Tribal Warriors"
  },
  "talentBooks": {
   "set": "Contention",
   "domain": "Domain of Mastery: Sublime Turning",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Mass",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level = Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Obsidian Codex",
     "sets": [
      "Obsidian Codex"
     ],
     "note": "Easily Mualani's Best-in-Slot and highly recommended to farm for her. The set provides her with both an unconditional 15% Universal DMG Bonus and a hefty 40% CRIT Rate buff with full uptime."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "Worse than 4pc Obsidian and only viable in Mualani's Burnvape teams. Not worth deliberately farming for her, but an option if you already have a 4pc set."
    },
    {
     "label": "4pc Heart of Depth",
     "sets": [
      "Heart of Depth"
     ],
     "note": "Mualani can make use of both the Hydro and Normal Attack DMG Bonuses from 4pc Heart of Depth, but it still only performs slightly better than 2pc combinations."
    }
   ],
   "weapons": [
    {
     "label": "4★ Sacrificial Jade",
     "weapons": [
      "Sacrificial Jade"
     ],
     "note": "offers CRIT Rate, HP%, and EM, all stats Mualani appreciates, but it comes with the big caveat of being a headache to build around."
    },
    {
     "label": "5★ A Thousand Floating Dreams, Sunny Morning Sleep-In, Starcaller's Watch",
     "weapons": [
      "A Thousand Floating Dreams",
      "Sunny Morning Sleep-In",
      "Starcaller's Watch"
     ],
     "note": "Decent EM stat sticks for Mualani if you happen to have them available, but not worth pulling specifically for her."
    },
    {
     "label": "5★ Tome of the Eternal Flow",
     "weapons": [
      "Tome of the Eternal Flow"
     ],
     "note": "Tome offers plenty of CRIT DMG and some HP% from its passive, both of which Mualani appreciates."
    },
    {
     "label": "4★ The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "Mualani's best accessible 4-star option. It has some inconsistency, since only two out of its three passive buffs are useful for Mualani, but her nuke playstyle makes it less painful to reset for better RNG if you want to do so."
    },
    {
     "label": "4★ Ring of Yaxche",
     "weapons": [
      "Ring of Yaxche"
     ],
     "note": "is a craftable weapon with an HP% secondary stat and some Normal Attack DMG Bonus from its passive. It performs similarly to the Widsith, but without the risk-reward of the Widsith's RNG passive."
    },
    {
     "label": "4★ Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "also has an HP% secondary stat, but its passive's Energy is less valuable than Ring of Yaxche's Normal Attack DMG Bonus. Since Ring of Yaxche is craftable, there is no real reason to use Prototype Amber as more than a placeholder."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.8"
   }
  }
 },
 {
  "id": "neuvillette",
  "name": "Neuvillette",
  "title": "Ordainer of Inexorable Judgment",
  "element": "Hydro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Court of Fontaine",
  "birthday": "December 18",
  "constellation": "???",
  "released": "2023-09-26",
  "talents": {
   "normal": "As Water Seeks Equilibrium",
   "skill": "O Tears, I Shall Repay",
   "burst": "O Tides, I Have Returned"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Lumitoile",
   "localSpecialtySource": "Found in Liffey Region",
   "worldBoss": "Fontemer Unihorn",
   "worldBossSource": "Dropped by Lv. 30+ Millennial Pearl Seahorses",
   "common": [
    "Transoceanic Pearl",
    "Transoceanic Chunk",
    "Xenochromatic Crystal"
   ],
   "commonSource": "Dropped by Fontemer Aberrants"
  },
  "talentBooks": {
   "set": "Equity",
   "domain": "Domain of Mastery: Rhyming Rhythm",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Everamber",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack ≥ Character Level ≫ Burst = Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst",
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Marechaussee's Charged Attack DMG% and hefty CRIT Rate make it Neuvillette's BiS by a sizable margin. Furthermore, stacks on the 4-piece effect are obtained quickly due to the HP drain from Neuvillette's Charged Attack."
    },
    {
     "label": "4pc Heart of Depth, 4pc Night of the Sky's Unveiling",
     "sets": [
      "Heart of Depth",
      "Night of the Sky's Unveiling"
     ],
     "note": "4pc Heart of Depth provides Hydro DMG% and Charged Attack DMG%, but is worse than Marechaussee. 4pc Night provides 30% CRIT Rate but only in Double Nod-Krai teams, and is also significantly worse than Marechaussee."
    },
    {
     "label": "Other 4pc Sets",
     "sets": [
      "Wanderer's Troupe",
      "Nymph's Dream"
     ],
     "note": "Retracing Bolide, Wanderer's Troupe, Nymph's Dream"
    }
   ],
   "weapons": [
    {
     "label": "Tome of the Eternal Flow",
     "weapons": [
      "Tome of the Eternal Flow"
     ],
     "note": "Neuvillette's signature weapon and his BiS, Tome of the Eternal Flow offers a hefty amount of CRIT DMG as well as some HP% and CA DMG%. Additionally, it provides Energy regeneration that negates the need for ER in most scenarios."
    },
    {
     "label": "Sacrificial Jade",
     "weapons": [
      "Sacrificial Jade"
     ],
     "note": "Obtained from the Battle Pass, it is Neuvillette's second-best weapon. It offers CRIT Rate and HP%, but its passive restricts field time to a maximum of 10s at a time."
    },
    {
     "label": "Recommended 5-Star Options",
     "weapons": [
      "Reliquary of Truth",
      "Cashflow Supervision"
     ],
     "note": "Surf's Up, Nocturne's Curtain Call, Reliquary of Truth, Lost Prayer to the Sacred Winds, Cashflow Supervision"
    },
    {
     "label": "Ash-Graven Drinking Horn",
     "weapons": [
      "Ash-Graven Drinking Horn"
     ],
     "note": "An event weapon from Version 5.0. Ash-Graven is Neuvillette's best free weapon at low ER requirements (~120% or lower). It offers the same HP% secondary stat as Prototype Amber, but its passive offers damage rather than Energy regeneration. Every 15s, Neuvillette's attack will trigger one instance of AoE damage. The hit scales with his HP, making it surprisingly decent."
    },
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "provides plenty of HP% and heals, and is Neuvillette's best free weapon at moderate or high ER requirements (~125% or higher). It performs better the more Neuvillette can take advantage of the Energy provided by its passive, but is limited by his teams' tendency to run an abundance of Favonius weapons. Nonetheless, at higher ER requirements, it pulls ahead of several of the above weapons (e.g., As"
    },
    {
     "label": "Other 5-Star Options",
     "weapons": [
      "Everlasting Moonglow",
      "Kagura's Verity"
     ],
     "note": "Jadefall Splendor, Everlasting Moonglow, Kagura's Verity"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna IV\""
   }
  }
 },
 {
  "id": "nilou",
  "name": "Nilou",
  "title": "Dance of Lotuslight",
  "element": "Hydro",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Sumeru",
  "affiliation": "Zubayr Theater",
  "birthday": "December 3",
  "constellation": "Lotos Somno",
  "released": "2022-10-14",
  "talents": {
   "normal": "Dance of Samser",
   "skill": "Dance of Haftkarsvar",
   "burst": "Dance of Abzendegi: Distant Dreams, Listening Spring"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Padisarah",
   "localSpecialtySource": "Found near Sumeru City",
   "worldBoss": "Perpetual Caliber",
   "worldBossSource": "Dropped by Lv. 30+ Aeonblight Drakes",
   "common": [
    "Fungal Spores",
    "Luminescent Pollen",
    "Crystalline Cyst Dust"
   ],
   "commonSource": "Dropped by Fungi"
  },
  "talentBooks": {
   "set": "Praxis",
   "domain": "Domain of Mastery: Basket of Discipline",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tears of the Calamitous God",
   "source": "Lv. 70+ Guardian of Eternity"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level >> Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Flower of Paradise Lost (FoPL)",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "4pc FoPL can be considered in teams where Nilou triggers a high portion of Blooms, such as when the second Hydro unit deals primarily single-target damage or only has a moderate rate of Hydro application. While 4pc FoPL sacrifices a substantial amount of HP%, it increases Nilou's Bloom damage by 80%, helping offset the loss."
    },
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "4pc SMS is Nilou's default set in Lunar-Bloom teams if her teammates prefer other sets. She can easily trigger its passive with her Skill from off-field. The team appreciates the Lunar-Bloom DMG Bonus and EM buff."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Nilou can hold 4pc Instructor if another character is holding 4pc SMS. The team's Lunar-Bloom DPS and EM-scaling characters appreciate the buff."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Nilou can hold 4pc Deepwood Memories to shred enemy Dendro RES if her teammates prefer other support sets. Please note that only Nilou's initial on-field Skill casts shred enemy Dendro RES; the Skill's off-field Hydro application does not refresh 4pc Deepwood's passive."
    }
   ],
   "weapons": [
    {
     "label": "5★ EM and HP% Swords",
     "weapons": [
      "Primordial Jade Cutter",
      "Splendor of Tranquil Waters"
     ],
     "note": "Freedom-Sworn, Primordial Jade Cutter, Splendor of Tranquil Waters"
    },
    {
     "label": "4★",
     "weapons": [
      "Iron Sting",
      "Toukabou Shigure"
     ],
     "note": "Emberwell, Iron Sting, Toukabou ShigureThese free 4-star Swords are decent options thanks to their EM secondary stats, but Nilou still prefers Serenity's Call if you can forge it."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "sangonomiyakokomi",
  "name": "Sangonomiya Kokomi",
  "title": "Pearl of Wisdom",
  "element": "Hydro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Watatsumi Island",
  "birthday": "February 22",
  "constellation": "Dracaena Somnolenta",
  "released": "2021-09-21",
  "talents": {
   "normal": "The Shape of Water",
   "skill": "Kurage's Oath",
   "burst": "Nereid's Ascension"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Sango Pearl",
   "localSpecialtySource": "Found on Watatsumi Island",
   "worldBoss": "Dew of Repudiation",
   "worldBossSource": "Dropped by Lv. 30+ Hydro Hypostases",
   "common": [
    "Spectral Husk",
    "Spectral Heart",
    "Spectral Nucleus"
   ],
   "commonSource": "Dropped by Specters"
  },
  "talentBooks": {
   "set": "Transience",
   "domain": "Domain of Mastery: Reign of Violet",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Hellfire Butterfly",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Level 90 = Elemental Skill ≥ Elemental Burst > Normal Attack",
   "talentOrder": [
    [
     "skill",
     "burst"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Ocean-Hued Clam (OHC)",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "Recommended for on-field builds. Its 2pc effect grants Healing Bonus, and its 4pc effect easily caps out during Kokomi's Burst, making it often the best choice for both comfort and maximizing DPS. When in doubt, equip this set."
    },
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Depending on how much the team benefits from its ATK% buff, this set can sometimes lead to higher team DPS than 4pc OHC."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "Though she cannot activate this set's full passive, Kokomi can maintain its smaller 12% DMG buff in most teams, which is helpful for damage dealers who benefit more from DMG% than ATK%. She can also benefit from the 2pc Energy regen in teams with Nightsoul characters."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "If no one else holds it already, Kokomi should equip this set in Hyperbloom and Burgeon teams for the Dendro RES Shred it provides. Kokomi can equip this set with minimal opportunity cost to allow other units to run sets that are better for their personal damage."
    },
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "In teams with Nod-Krai units, Kokomi can equip this set to provide a team EM buff, freeing up her Nod-Krai teammates to equip more offensive sets like 4pc Aubade."
    }
   ],
   "weapons": [
    {
     "label": "5★ Everlasting Moonglow",
     "weapons": [
      "Everlasting Moonglow"
     ],
     "note": "Kokomi's signature weapon boosts her healing and personal damage while also reducing ER requirements as an on-field enabler. Her best weapon for personal damage, but only by a small margin."
    },
    {
     "label": "5★ Jadefall's Splendor",
     "weapons": [
      "Jadefall's Splendor"
     ],
     "note": "A very small damage gain over Prototype Amber when ER needs are low. Not recommended to pull specifically for Kokomi."
    },
    {
     "label": "4★ Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "Kokomi's go-to weapon in most scenarios, providing the best healing output along with competitive damage and powerful Energy regen."
    },
    {
     "label": "4★ Ash-Graven Drinking Horn",
     "weapons": [
      "Ash-Graven Drinking Horn"
     ],
     "note": "This event weapon provides more damage than Prototype Amber when ER needs are low. It is not worth using at higher ER needs, as it does nothing to help with Energy."
    },
    {
     "label": "4★ Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "A potent option when paired with Electro units, granting teamwide Hydro and Electro DMG% buffs. Its ER secondary stat helps meet Kokomi's ER requirements."
    },
    {
     "label": "3★ Thrilling Tales of Dragon Slayers (TTDS)",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": ""
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "Kokomi normally cannot trigger this weapon's passive. She can do so, however, in Lunar-Charged teams: Lunar-Charged CRITs will trigger the passive as long as Kokomi is a reaction contributor, regardless of whose stats caused the reaction to CRIT. Kokomi can thus take advantage of her teammates' CRIT stats to trigger Favonius while on-field, reducing team ER requirements."
    },
    {
     "label": "4★ Sacrificial Fragments",
     "weapons": [
      "Sacrificial Fragments"
     ],
     "note": "Basically an on-demand jellyfish repositioner. Doesn't do much else for Kokomi outside of Bloom teams."
    },
    {
     "label": "5★ A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "Offers a small EM buff in Hyperbloom and Burgeon teams."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna V\""
   }
  }
 },
 {
  "id": "sigewinne",
  "name": "Sigewinne",
  "title": "Wondrous Dragonheir",
  "element": "Hydro",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Fortress of Meropide",
  "birthday": "March 30",
  "constellation": "Nereides",
  "released": "2024-06-26",
  "talents": {
   "normal": "Targeted Treatment",
   "skill": "Rebound Hydrotherapy",
   "burst": "Super Saturated Syringing"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Romaritime Flower",
   "localSpecialtySource": "Found in Salacia Plain",
   "worldBoss": "Water That Failed To Transcend",
   "worldBossSource": "Dropped by Lv. 30+ Hydro Tulpas",
   "common": [
    "Transoceanic Pearl",
    "Transoceanic Chunk",
    "Xenochromatic Crystal"
   ],
   "commonSource": "Dropped by Fontemer Aberrants"
  },
  "talentBooks": {
   "set": "Equity",
   "domain": "Domain of Mastery: Rhyming Rhythm",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Eye of the Maelstrom",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level > Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "This set deals unconditional Physical damage, due to Sigewinne's strong healing. This makes it her generally best set for personal and team damage. Her intervals between healing characters reduce healing wasted compared to characters like Jean. It is also easy to acquire from the Artifact Strongbox."
    },
    {
     "label": "4pc Song of Days Past",
     "sets": [
      "Song of Days Past"
     ],
     "note": "This set is competitive with 4pc Clam in single-target and in teams with large amounts of DMG% and/or CRIT buffs. Though Sigewinne's teams often have these buffs, the set's buff is consumed inconsistently and its Domain may be inefficient to farm."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "4pc Emblem is the best for Sigewinne's personal damage, which mostly comes from her high-cost Burst. However, 4pc Ocean-Hued Clam outdamages this set at C0."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Sigewinne can keep 4pc Tenacity's passive active for 8-10s per use of her Skill at C0. At C1, this buff lasts for 16-19s. The Shield Strength is not particularly relevant, but the 2pc bonus is appreciated."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "This set provides the same buff as 4pc Tenacity, but Sigewinne prefers the latter's 20% HP over 20% Burst DMG Bonus."
    },
    {
     "label": "4pc Fragment of Harmonic Whimsy",
     "sets": [
      "Fragment of Harmonic Whimsy"
     ],
     "note": "Sigewinne's Bond of Life from Sourcewater Droplets allows her to utilize this set, but it still falls behind 4pc Emblem and 2pc combinations in terms of personal damage. If her Burst is not used, her personal damage is not a major consideration and a supportive set or 4pc Clam should be used. It is not worth farming this set just for Sigewinne."
    }
   ],
   "weapons": [
    {
     "label": "Silvershower Heartstrings",
     "weapons": [
      "Silvershower Heartstrings"
     ],
     "note": "Sigewinne's signature weapon and one of her best options. The full passive requires Sigewinne to acquire Bond of Life through her Sourcewater Droplets. Its high HP% secondary stat greatly helps Sigewinne's own damage and her A1 Passive's buff. However, pulling this weapon for Sigewinne is usually a smaller increase to team damage than other characters' Constellations and weapons."
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "One of Sigewinne's best options if the Sigewinne uses her Burst and the team can utilize the weapon's buffs. Sigewinne can quickly stack the passive during her Burst, but it takes much longer when using only her Skill. Consider moving her Skill earlier in the rotation."
    },
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "The CRIT DMG, DMG Bonus, and HP% from this Bow are all useful for Sigewinne, making this Bow her second best option for personal damage. It does lose a lot of value if Sigewinne does not use her Burst."
    },
    {
     "label": "Recurve Bow",
     "weapons": [
      "Recurve Bow"
     ],
     "note": "The HP% secondary stat is very useful for Sigewinne's damage and buff, even though the passive is useless."
    },
    {
     "label": "Sacrificial Bow",
     "weapons": [
      "Sacrificial Bow"
     ],
     "note": "'s Skill cooldown reset can come in handy for teams that want increased Hydro application or more procs of Sigewinne's A1 buff. However, it is typically not worth the increased field time."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.7"
   }
  }
 },
 {
  "id": "tartaglia",
  "name": "Tartaglia",
  "title": "Childe",
  "element": "Hydro",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Fatui",
  "birthday": "July 20",
  "constellation": "Monoceros Caeli",
  "released": "2020-11-11",
  "talents": {
   "normal": "Cutting Torrent",
   "skill": "Foul Legacy: Raging Tide",
   "burst": "Havoc: Obliteration"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Starconch",
   "localSpecialtySource": "Found on the beaches of Liyue",
   "worldBoss": "Cleansing Heart",
   "worldBossSource": "Dropped by Lv. 30+ Oceanids",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Shard of a Foul Legacy",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "AA > Q > EE > Q > AAQ > E > AA",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Nymph's Dream",
     "sets": [
      "Nymph's Dream"
     ],
     "note": "(ND)Childe's new BiS artifact set. 4pc Nymph's Dream is ~3% better than other options without prestacking, and 7-8% better with prestacking. Prestacking Nymph's Dream uses the same methods as pre-stacking Polar Star (see here for options)."
    },
    {
     "label": "4pc Heart of Depth",
     "sets": [
      "Heart of Depth"
     ],
     "note": "(HoD)Although seemingly designed for Childe, this 4pc set lacks synergy with all of Childe's kit, making it more comparable to other options than it first may seem. 4pc HoD focuses damage into Childe's Normal and Charged Attacks, which is only around half of his kit when he Vaporizes his Burst."
    },
    {
     "label": "2pc Mixed Sets »Any combination of 2pc HoD, ND, 18% ATK, Wanderer's Troupe",
     "sets": [
      "Wanderer's Troupe"
     ],
     "note": "(WT), Noblesse Oblige (NO)"
    }
   ],
   "weapons": [
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "- The current strongest option for Burst-focused builds"
    },
    {
     "label": "Hunter's Path",
     "weapons": [
      "Hunter's Path"
     ],
     "note": "- Low Base ATK makes this bow perform worse without ATK buffs"
    },
    {
     "label": "Polar Star",
     "weapons": [
      "Polar Star"
     ],
     "note": "- The strongest option for Childe if you can prestack the bow"
    },
    {
     "label": "Skyward Harp",
     "weapons": [
      "Skyward Harp"
     ],
     "note": "- Despite being around the longest, is still comparable to all other 5* CRIT"
    },
    {
     "label": "Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "- Strong for Burst-focused builds"
    },
    {
     "label": "The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "- Within 10% less DMG than Polar Star, Childe's BiS."
    },
    {
     "label": "Amos' Bow",
     "weapons": [
      "Amos' Bow"
     ],
     "note": "- Stronger than every 4* Bow except for Viridescent Hunt"
    },
    {
     "label": "Mouun's Moon",
     "weapons": [
      "Mouun's Moon"
     ],
     "note": "- Weapon banner exclusive"
    },
    {
     "label": "Rust",
     "weapons": [
      "Rust"
     ],
     "note": "- Looks good on Childe"
    },
    {
     "label": "The Stringless",
     "weapons": [
      "The Stringless"
     ],
     "note": "- Very strong for Childe's Burst"
    },
    {
     "label": "Hamayumi",
     "weapons": [
      "Hamayumi"
     ],
     "note": "- It is not possible to achieve the full passive, as using Childe's Elemental Bur"
    },
    {
     "label": "King's Squire",
     "weapons": [
      "King's Squire"
     ],
     "note": "- The strongest craftable weapon for Childe if you can vaporize his burst an"
    },
    {
     "label": "Prototype Crescent",
     "weapons": [
      "Prototype Crescent"
     ],
     "note": "- Strongest craftable when passive is utilized"
    },
    {
     "label": "Song of Stillness",
     "weapons": [
      "Song of Stillness"
     ],
     "note": "- Not recommended in teams with Bennett as the only healer. Bennett does"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "vodyanitsa",
  "name": "Vodyanitsa",
  "title": "Lingering Siren-Song",
  "element": "Hydro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Korolevskiy Troupe",
  "birthday": "March 29",
  "constellation": "Piscicula Aurea",
  "released": "2026-09-22",
  "talents": {
   "normal": "Psyshkhwe Arietta",
   "skill": "Rechitativ: Sonorous Dawn",
   "burst": "Koda: Sink With Thee"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Frostfairy Flower",
   "localSpecialtySource": "Found near Snezhnograd",
   "worldBoss": "Unscorched Blossom Branch",
   "worldBossSource": "Dropped by Lv. 30+ Immortal Constructs",
   "common": [
    "Chimeric Core",
    "Symbiotic Chimeric Nucleus",
    "Prime Chimeric Nexus"
   ],
   "commonSource": "Dropped by Aberrant Chimeric Monsters"
  },
  "talentBooks": {
   "set": "Fortitude",
   "domain": "Domain of Mastery: Hermitage",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Madman's Restraint",
   "source": "Lv. 70+ The Doctor"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Character Level > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "4pc TotM is Vodyanitsa's best support set in ATK-scaling teams. Its 2pc set bonus also increases her HP, which helps her A4 and C1 buffs. She can maintain high uptime for the set with her long-lasting off-field Skill."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is a good alternative for 4pc TotM if another teammate already holds it. Vodyanitsa can reliably trigger the relevant reaction for its passive (usually Frozen)."
    },
    {
     "label": "4pc Archaic Petra (AP)",
     "sets": [
      "Archaic Petra"
     ],
     "note": "In teams with at least one Geo unit, Vodyanitsa can equip 4pc AP and pick up a Crystallize shard to give a teamwide DMG Bonus buff to the shard's respective Element. If the rotation allows Vodyanitsa to pick up shards frequently, this can perform as her best set in such teams."
    },
    {
     "label": "4pc Ocean-Hued Clam (OHC)",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": ""
    },
    {
     "label": "4pc Song of Days Past (SoDP)",
     "sets": [
      "Song of Days Past"
     ],
     "note": ""
    }
   ],
   "weapons": [
    {
     "label": "5★ Hymn of the Maelstrom",
     "weapons": [
      "Hymn of the Maelstrom"
     ],
     "note": "is Vodyanitsa's signature and, by a small margin, best-in-slot weapon. It buffs her HP and the on-fielder's ATK. The buff caps out at 42% ATK (at R1) if Vodyanitsa reaches 60,000 HP, which is fairly easy to achieve."
    },
    {
     "label": "3★ Thrilling Tales of Dragon Slayers (TTDS)",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "TTDS is the default F2P option for teams with an ATK-scaling on-field unit. If the team rotation is at least 20s, Vodyanitsa can trigger this weapon's passive every rotation, allowing it to rival even Hymn of the Maelstrom."
    },
    {
     "label": "4★ Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "Vodyanitsa uses Prototype Amber when a higher A4 team buff outweighs using TTDS on a single low-impact ATK-scaling teammate. Prototype Amber's teamwide healing can also help stack Furina's Fanfare faster in teams where Vodyanitsa already uses her Burst. Additionally, it allows Vodyanitsa to Burst every rotation in teams where she is allowed to."
    },
    {
     "label": "4★ Sacrificial Jade",
     "weapons": [
      "Sacrificial Jade"
     ],
     "note": "In teams where TTDS is not applicable, Sacrificial Jade at high refinements (R3+) is worthwhile to run over other options. If Vodyanitsa uses her Burst frequently for damage and has low ER requirements, R1 Sacrificial Jade performs on par with Prototype Amber."
    },
    {
     "label": "4★ Ash-Graven Drinking Horn",
     "weapons": [
      "Ash-Graven Drinking Horn"
     ],
     "note": "is an event-limited weapon that has an HP% secondary stat and a passive that deals Physical damage scaling with Vodyanitsa's HP. It is worth using for free extra damage in teams where Prototype Amber's passive is not useful."
    },
    {
     "label": "5★ Everlasting Moonglow, Jadefall's Splendor",
     "weapons": [
      "Everlasting Moonglow",
      "Jadefall's Splendor"
     ],
     "note": "These 5-star stat sticks grant slightly more HP% than Prototype Amber but without other utility. However, they are not worth getting and not worth using over Prototype Amber unless Vodyanitsa skips her Burst entirely."
    },
    {
     "label": "4★ Waveriding Whirl",
     "weapons": [
      "Waveriding Whirl"
     ],
     "note": "At high refinements and in Hydro teams, Waveriding Whirl can be a marginal upgrade over Prototype Amber when Vodyanitsa uses her Burst every rotation. Otherwise, this weapon is not worth considering."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "xingqiu",
  "name": "Xingqiu",
  "title": "Juvenile Galant",
  "element": "Hydro",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Feiyun Commerce Guild",
  "birthday": "October 9",
  "constellation": "Fabulae Textile",
  "released": "2020-09-15",
  "talents": {
   "normal": "Guhua Style",
   "skill": "Guhua Sword: Fatal Rainscreen",
   "burst": "Guhua Sword: Raincutter"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Silk Flower",
   "localSpecialtySource": "Found near Yujing Terrace, Liyue Harbor",
   "worldBoss": "Cleansing Heart",
   "worldBossSource": "Dropped by Lv. 30+ Oceanids",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tail of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Off-Field DPS: Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": "Off-Field DPS",
   "artifacts": [
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "By far, Xingqiu's Best-in-Slot artifact set that provides everything he needs - ER% and increased Burst damage."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Xingqiu's preferred set when he is the on-fielder in teams with Furina."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "2pc Set Bonuses: EoSF, Scroll, Noblesse Oblige, Hydro DMG%, ATK%"
    }
   ],
   "weapons": [
    {
     "label": "5★ CRIT Swords",
     "weapons": [
      "Haran Geppaku Futsu",
      "Light of Foliar Incision",
      "Splendor of Tranquil Waters",
      "Uraku Misugiri",
      "Azurelight",
      "Absolution"
     ],
     "note": "Mistsplitter Reforged, Haran Geppaku Futsu, Light of Foliar Incision, Splendor of Tranquil Waters, Uraku Misugiri, Azurelight, Absolution"
    },
    {
     "label": "4★",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "With a CRIT Rate secondary stat and buffs to his Skill and Burst, this Battle Pass weapon is a great choice if Xingqiu's ER requirements are met."
    },
    {
     "label": "4★",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "One of Xingqiu's best 4-star weapon choices. Gives ER and, with consistent triggers of its passive, decreases ER requirements for both Xingqiu and the entire team."
    },
    {
     "label": "4★",
     "weapons": [
      "Sacrificial Sword"
     ],
     "note": "At R1 and R2, Sacrificial Sword is mainly an ER% stat stick. But starting at R3, its passive can be consistently triggered every rotation - significantly lowering Xingqiu's ER requirements and making it a good 4-star weapon choice."
    },
    {
     "label": "4★",
     "weapons": [
      "Fleuve Cendre Ferryman"
     ],
     "note": "A great F2P choice that provides plenty of ER% and some CRIT Rate to Xingqiu's Skill. It is especially strong since Xingqiu often uses his Skill into his Burst, allowing him to significantly benefit from the weapon passive's ER increase."
    },
    {
     "label": "4★",
     "weapons": [
      "Festering Desire"
     ],
     "note": "A good F2P option but from a time-limited event. If you have it, it gives both ER% and Skill DMG% - both of which are useful for Xingqiu."
    },
    {
     "label": "4★",
     "weapons": [
      "Amenoma Kageuchi"
     ],
     "note": "Craftable. A solid choice if you don't have the other options. It lowers Xingqiu's ER requirements with its passive while also supplying ATK% with its substat. R3+ is recommended due to Xingqiu rarely gaining more than one stack."
    },
    {
     "label": "4★",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "Provides an abundance of ATK and is a good F2P weapon at low ER requirements. It is especially strong if you can reliably clear the Bond of Life."
    },
    {
     "label": "4★ Kagotsurube Isshin",
     "weapons": [
      "Kagotsurube Isshin"
     ],
     "note": "A good F2P option for on-field or quickswap playstyles at low Energy needs. However, it is surpassed by Finale of the Deep when the latter weapon's Bond of Life can be reliably cleared."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.7"
   }
  }
 },
 {
  "id": "yelan",
  "name": "Yelan",
  "title": "Valley Orchid",
  "element": "Hydro",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Yanshang Teahouse",
  "birthday": "April 20",
  "constellation": "Umbrabilis Orchis",
  "released": "2022-05-31",
  "talents": {
   "normal": "Stealthy Bowshot",
   "skill": "Lingering Lifeline",
   "burst": "Depth-Clarion Dice"
  },
  "ascension": {
   "gem": "Varunada Lazurite",
   "localSpecialty": "Starconch",
   "localSpecialtySource": "Found on the beaches of Liyue",
   "worldBoss": "Runic Fang",
   "worldBossSource": "Dropped by Lv. 30+ Ruin Serpents",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Prosperity",
   "domain": "Domain of Mastery: Altar of Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Gilded Scale",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "(EoSF)Hands-down her best set, providing her with much-needed ER as well as allowing her to capitalize on the significant ER that she builds. While its value decreases at lower ER requirements, it is rarely ever low enough to knock its value down."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Yelan's preferred set when she is the on-fielder in teams with Furina."
    },
    {
     "label": "4pc Nymph's Dream",
     "sets": [
      "Nymph's Dream"
     ],
     "note": "While it is not particularly outstanding for Yelan, 4pc Nymph's Dream can still be used on her in low-ER requirement scenarios if players happen to have a good set around. Its 2pc effect can also be used in a mixed combination with other 2pc sets."
    },
    {
     "label": "2pc + 2pc Mixed Sets»«2pc Set Bonuses: EoSF, Scroll, Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Hydro DMG%, HP%"
    }
   ],
   "weapons": [
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "(5★)Yelan's strongest option for personal damage. However, it relies on"
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "(5★)This weapon trades Yelan's personal damage for an EM and ATK% buf"
    },
    {
     "label": "Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "(4★)Yelan's general strongest free option (players can get one copy of"
    },
    {
     "label": "5-Star CRIT Bows & Silvershower Heartstrings",
     "weapons": [
      "Astral Vulture's Crimson Plumage",
      "Polar Star",
      "Skyward Harp",
      "Thundering Pulse",
      "The First Great Magic"
     ],
     "note": "5-Star CRIT Bows: Hunter's Path (5★), Astral Vulture's Crimson Plumage (5★), Polar Star (5★), Skyward Harp (5★), Thundering Pulse (5★), The First Great Magic (5★)"
    },
    {
     "label": "Slingshot",
     "weapons": [
      "Slingshot"
     ],
     "note": "(3★)A strong free option for Yelan's personal damage that can compete with th"
    },
    {
     "label": "Mouun's Moon",
     "weapons": [
      "Mouun's Moon"
     ],
     "note": "(4★)This weapon competes with Slingshot at R3 and surpasses it at R5. Weapon level does nothing for Yelan, so you can keep it at Lv. 1."
    },
    {
     "label": "The Stringless",
     "weapons": [
      "The Stringless"
     ],
     "note": "(4★)At R5, Stringless is a sidegrade to Slingshot. The main advantage of using this weapon over the other is that you do not have to level Stringless as ATK does not increase Yelan's damage."
    },
    {
     "label": "Recurve Bow (3★)",
     "weapons": [
      "Recurve Bow"
     ],
     "note": "Another good free option at low ER requirements. It is usually comparable to Slingshot and can be better if Yelan has more CRIT than usual (when using 4pc Marechaussee Hunter)."
    },
    {
     "label": "Fading Twilight",
     "weapons": [
      "Fading Twilight"
     ],
     "note": "(4★)Performs slightly better than Slingshot in high ER requirements."
    },
    {
     "label": "Sacrificial Bow",
     "weapons": [
      "Sacrificial Bow"
     ],
     "note": "(4★)An alternative to Favonius Warbow in terms of Energy but worse than i"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "amber",
  "name": "Amber",
  "title": "Gliding Champion",
  "element": "Pyro",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "August 10",
  "constellation": "Lepus",
  "released": "2020-09-15",
  "talents": {
   "normal": "Sharpshooter",
   "skill": "Explosive Puppet",
   "burst": "Fiery Rain"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Small Lamp Grass",
   "localSpecialtySource": "Found in Wolvendom",
   "worldBoss": "Everflame Seed",
   "worldBossSource": "Dropped by Lv. 30+ Pyro Regisvines",
   "common": [
    "Firm Arrowhead",
    "Sharp Arrowhead",
    "Weathered Arrowhead"
   ],
   "commonSource": "Dropped by Hilichurl Shooters"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Sigh",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "C0 Melt Charged Shot: Normal Attack >> Burst > Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": "C0 Melt Charged Shot",
   "artifacts": [
    {
     "label": "4pc Crimson Witch of Flames (CW)",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "Buffs all of Amber's Pyro attacks and reactions. Best-in-Slot for Bunny Bomber."
    },
    {
     "label": "4pc Desert Pavilion Chronicle",
     "sets": [
      "Desert Pavilion Chronicle"
     ],
     "note": "Despite its unutilized 2pc effect, this set performs equal to 4pc CW for a Melt Charged Shot playstyle."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Provides stronger buffs than 2pc combinations for Bunny Bomber. It's a negligible increase for Melt Charged Shot. Comes from a Resin-efficient Domain."
    },
    {
     "label": "2pc combinations of Crimson Witch of Flames (CW), Marechaussee Hunter (MH), +80 EM, and +18% ATK sets",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Usable sets. Generally, the 2pc combination of CW and +80 EM is stronger for Bunny Bomber playstyles, while 2pc CW + 2pc MH is stronger for Melt Charged Shot."
    }
   ],
   "weapons": [
    {
     "label": "5★ Astral Vulture's Crimson Plumage",
     "weapons": [
      "Astral Vulture's Crimson Plumage"
     ],
     "note": "Amber's Best-in-Slot, provides a hefty Charged Attack DMG% buff."
    },
    {
     "label": "5★ The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "Very synergic passive and CRIT DMG secondary stat."
    },
    {
     "label": "5★ Aqua Simulacra, Amos' Bow",
     "weapons": [
      "Aqua Simulacra",
      "Amos' Bow"
     ],
     "note": "Good all-around options with similar power levels. Aqua requires close range. Note that at 0 stacks, Amos' Bow loses to every 5-star option in this list."
    },
    {
     "label": "5★ Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "CRIT DMG and ATK% stat stick. Heavily underutilized passive."
    },
    {
     "label": "4★ Hamayumi",
     "weapons": [
      "Hamayumi"
     ],
     "note": "Craftable option. Decent for Charged Shot playstyle, but falls off if Amber needs to Burst."
    },
    {
     "label": "3★ Sharpshooter's Oath",
     "weapons": [
      "Sharpshooter's Oath"
     ],
     "note": "Offers a potent DMG bonus to weak spot hits; a very accessible F2P option."
    },
    {
     "label": "4★ Prototype Crescent, Song of Stillness",
     "weapons": [
      "Prototype Crescent",
      "Song of Stillness"
     ],
     "note": "Craftable options. Prototype Crescent is a potent ATK% stat stick with its passive. If Amber is able to get consistent healing, Song of Stillness is comparable to Prototype Crescent."
    },
    {
     "label": "4★ Ibis Piercer",
     "weapons": [
      "Ibis Piercer"
     ],
     "note": "Free Event weapon that offers both ATK% and EM."
    },
    {
     "label": "4★ Blackcliff Warbow",
     "weapons": [
      "Blackcliff Warbow"
     ],
     "note": "Only worth using if options above are unavailable. Blackcliff's passive is unreliable but can surpass craftable options if the scenario allows for consistent stacks."
    },
    {
     "label": "5★ Astral Vulture's Crimson Plumage",
     "weapons": [
      "Astral Vulture's Crimson Plumage"
     ],
     "note": "Amber's Best-in-Slot, provides a hefty Charged Attack DMG% buff."
    },
    {
     "label": "5★ The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "Very synergic passive and CRIT DMG secondary stat."
    },
    {
     "label": "5★ Hunter's Path, Aqua Simulacra, Amos' Bow",
     "weapons": [
      "Hunter's Path",
      "Aqua Simulacra",
      "Amos' Bow"
     ],
     "note": "Good all-around options with similar power levels. Hunter's Path slightly overtakes Aqua while not having the close range requirement. It scales better the more EM Amber has. Note that at 0 stacks, Amos' Bow loses to every 5-star option in this list."
    },
    {
     "label": "5★ Thundering Pulse, Skyward Harp, Polar Star",
     "weapons": [
      "Thundering Pulse",
      "Skyward Harp",
      "Polar Star"
     ],
     "note": "CRIT and ATK% stat sticks. Thundering Pulse has a heavily underutilized passive. Polar Star encourages full use of Amber's kit for maximum performance."
    },
    {
     "label": "3★ Slingshot",
     "weapons": [
      "Slingshot"
     ],
     "note": "Surprisingly strong close-range 3-star option."
    },
    {
     "label": "4★ Hamayumi",
     "weapons": [
      "Hamayumi"
     ],
     "note": "Craftable option. Decent for Charged Shot playstyle, but falls off if Amber needs to Burst."
    },
    {
     "label": "4★ Prototype Crescent, Song of Stillness",
     "weapons": [
      "Prototype Crescent",
      "Song of Stillness"
     ],
     "note": "Craftable options. Prototype Crescent is a potent ATK% stat stick with its passive. If Amber is able to get consistent healing, Song of Stillness is comparable to Prototype Crescent."
    },
    {
     "label": "4★ Ibis Piercer",
     "weapons": [
      "Ibis Piercer"
     ],
     "note": "Free Event weapon that offers both ATK% and EM."
    },
    {
     "label": "4★ Blackcliff Warbow",
     "weapons": [
      "Blackcliff Warbow"
     ],
     "note": "Only worth using if options above are unavailable. Blackcliff's passive is unreliable but can surpass craftable options if the scenario allows for consistent stacks."
    },
    {
     "label": "5★ Polar Star, The First Great Magic",
     "weapons": [
      "Polar Star",
      "The First Great Magic"
     ],
     "note": "These weapons have similar performance with a very synergic passive and a CRIT secondary stat. Polar Star performs slightly better if you use Amber's Burst and a quick N1C before her Skill."
    },
    {
     "label": "5★ Aqua Simulacra, Hunter's Path",
     "weapons": [
      "Aqua Simulacra",
      "Hunter's Path"
     ],
     "note": "Good all-around options with similar power levels. Aqua requires close range."
    },
    {
     "label": "5★ Skyward Harp",
     "weapons": [
      "Skyward Harp"
     ],
     "note": "is high in both CRIT and Base ATK, making it a decent 5-star stat stick."
    },
    {
     "label": "5★ Astral Vulture's Crimson Plumage",
     "weapons": [
      "Astral Vulture's Crimson Plumage"
     ],
     "note": "CRIT DMG stat stick; its passive doesn't buff Bunny damage but offers a hefty Charged Attack and Burst DMG% buff."
    },
    {
     "label": "5★ Amos' Bow",
     "weapons": [
      "Amos' Bow"
     ],
     "note": "Note that at 0 stacks, Amos' Bow loses to every 5-star option in this list."
    },
    {
     "label": "5★ Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "CRIT DMG and ATK% stat stick. Heavily underutilized passive."
    },
    {
     "label": "4★ Prototype Crescent, Song of Stillness",
     "weapons": [
      "Prototype Crescent",
      "Song of Stillness"
     ],
     "note": "Craftable options. Prototype Crescent is a potent ATK% stat stick with its passive. If Amber is able to get consistent healing, Song of Stillness is comparable to Prototype Crescent."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "arlecchino",
  "name": "Arlecchino",
  "title": "Dire Balemoon",
  "element": "Pyro",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Fatui",
  "birthday": "August 22",
  "constellation": "Ignis Purgatorius",
  "released": "2024-04-23",
  "talents": {
   "normal": "Invitation to a Beheading",
   "skill": "All Is Ash",
   "burst": "Balemoon Rising"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Rainbow Rose",
   "localSpecialtySource": "Found in Beryl Region",
   "worldBoss": "Fragment of a Golden Melody",
   "worldBossSource": "Dropped by Lv. 30+ Legatus Golems",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Order",
   "domain": "Domain of Mastery: Chiming Recitation",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Fading Candle",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack ≫ Character Level > Burst > Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Fragment of Harmonic Whimsy",
     "sets": [
      "Fragment of Harmonic Whimsy"
     ],
     "note": "(FHW)Arlecchino's general Best-in-Slot set grants DMG Bonus according to Bond of Life. She can easily maintain full stacks with her normal playstyle."
    },
    {
     "label": "4pc Night of the Sky's Unveiling (NotSU)",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "4pc NotSU performs just slightly behind 4pc FHW for Arlecchino's personal output in Ascendant Gleam teams. However, if the team has Ineffa and Columbina, it can be considered over 4pc FHW for its teamwide 10% Lunar-Charged DMG buff."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "This set is strictly limited to use in Burning teams, wherein it performs similarly to 4pc Whimsy. It can also be farmed alongside 4pc Whimsy, which can help with Resin-efficiency."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "Arlecchino's second-best set after 4pc FHW in general, providing an unconditional buff to Normal Attacks, her main source of damage. A good option if you have pieces with great substats. You can also farm it passively through World Bosses."
    },
    {
     "label": "4pc Echoes of an Offering",
     "sets": [
      "Echoes of an Offering"
     ],
     "note": "This set provides a strong Base DMG Bonus to Normal Attacks, but it requires low ping (<100ms) to be consistent."
    },
    {
     "label": "4pc Desert Pavilion Chronicle",
     "sets": [
      "Desert Pavilion Chronicle"
     ],
     "note": "While this set's Anemo DMG% is useless on Arlecchino, its Normal Attack DMG% is still quite strong."
    },
    {
     "label": "4pc Retracing Bolide",
     "sets": [
      "Retracing Bolide"
     ],
     "note": "A good option that gives a Normal Attack DMG Bonus when shielded; it also increases survivability with a buff to Shield Strength. However, its condition locks you into always running a shielder and causes damage to plummet if your shield breaks."
    },
    {
     "label": "4pc Shimenawa's Reminiscence",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": "This set gives a large DMG Bonus to Arlecchino's Normal Attacks in exchange for some Energy. However, it requires C2 to be useful against less than 3 enemies, since its buff is wasted in Arlecchino's \"early Skill\" rotation. The Energy drain also greatly reduces the availability and effectiveness of her Burst's healing."
    },
    {
     "label": "4pc Crimson Witch of Flames",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "This Pyro damage-centered set is generally comparable to 2pc mixed sets, and it becomes a slight improvement over them in Vaporize teams."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "An alternative to 4pc Crimson Witch in Vaporize teams. This set can increase EM and ATK%."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc Marechaussee does not outperform 4pc Fragment even in Furina teams. Additionally, Arlecchino has questionable synergy with Furina, making this set rather underwhelming for her."
    }
   ],
   "weapons": [
    {
     "label": "5★ Fractured Halo",
     "weapons": [
      "Fractured Halo"
     ],
     "note": "Arlecchino's best stat stick weapon (assuming above 50% HP for Homa)."
    },
    {
     "label": "5★",
     "weapons": [
      "Vortex Vanquisher",
      "Bloodsoaked Ruins",
      "Disaster and Remorse"
     ],
     "note": "Calamity Queller, Vortex Vanquisher, Bloodsoaked Ruins, Disaster and RemorseThese 5-star stat sticks have similar performance to low-refinement Battle Pass Polearms."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VIII\""
   }
  }
 },
 {
  "id": "bennett",
  "name": "Bennett",
  "title": "Trial by Fire",
  "element": "Pyro",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Adventurers' Guild",
  "birthday": "February 29",
  "constellation": "Rota Calamitas",
  "released": "2020-09-15",
  "talents": {
   "normal": "Strike of Fortune",
   "skill": "Passion Overload",
   "burst": "Fantastic Voyage"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Windwheel Aster",
   "localSpecialtySource": "Found near the Statue of The Seven at Windrise",
   "worldBoss": "Everflame Seed",
   "worldBossSource": "Dropped by Lv. 30+ Pyro Regisvines",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Plume",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill >> Normal Attack",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc Noblesse Oblige is a great addition to Bennett's buffing capabilities since it provides a teamwide ATK% buff. This is typically Bennett's best set, unless his team does not benefit from the ATK% buff."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll has comparable buffing to 4pc NO on ATK-scaling damage dealers. It can also buff HP, DEF, or EM-scaling characters with the DMG Bonus buff, making it notable in teams where the DPS units do not benefit from 4pc NO. In teams with Natlan characters, the 2pc effect can be triggered and reduce Bennett's ER requirements by a decent amount."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "can be optimal in teams where Elemental Mastery is important for reaction-based DPS units. If another character on the team can hold 4pc NO, this option is better for overall team DPS, like in some Reverse Vape teams."
    },
    {
     "label": "4pc Thundering Fury (TF)",
     "sets": [
      "Thundering Fury"
     ],
     "note": "4pc Thundering Fury is used in Bennett's on-field DPS playstyle if he is played with off-field Electro units like Fischl or Lisa."
    },
    {
     "label": "4pc Crimson Witch of Flames (CW)",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "4pc Crimson Witch is a great set for an on-field DPS build in Vaporize and Melt teams. With his low Skill cooldown, Bennett can consistently maintain the full 3 stacks of the 4pc effect."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc Marechaussee Hunter is another good set for Bennett's on-field DPS build in teams with Furina."
    },
    {
     "label": "4pc Long Night's Oath (LNO)",
     "sets": [
      "Long Night's Oath"
     ],
     "note": "A niche set used for Bennett's special Plunging playstyles enabled by Xianyun. Bennett can easily maintain the full stacks of the set thanks to his low Skill cooldown."
    },
    {
     "label": "4pc Flower of Paradise Lost",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "(FoPL)These sets should only be used in Burgeon teams where Bennett is the on-field Burgeon trigger. Bennett's Burgeon damage will be higher due to the 2pc EM bonus and 4pc set effect."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "can be used in his other Vape / Melt teams thanks to its useful EM and ATK% buff."
    },
    {
     "label": "4pc The Exile",
     "sets": [
      "The Exile"
     ],
     "note": "4pc Exile is a useful support option for newer players. Other options like 4pc NO and 4pc Instructor are still preferred to maximize team DPS."
    },
    {
     "label": "4pc Maiden Beloved",
     "sets": [
      "Maiden Beloved"
     ],
     "note": "Bennett already heals enough without this set, so it is generally not recommended to run 4pc Maiden Beloved. However, Bennett can opt to use this set in Furina teams to overcap teammates' healing and activate Furina's A1 Passive."
    }
   ],
   "weapons": [
    {
     "label": "5★ Mistsplitter Reforged",
     "weapons": [
      "Mistsplitter Reforged"
     ],
     "note": "674This Sword shares the highest Base ATK among Swords in the game, which maximizes Bennett's potential ATK buff. Its secondary CRIT DMG stat and the passive's Elemental DMG Bonus make it the Best-in-Slot option for any build when Bennett's ER requirements can be met through artifacts alone."
    },
    {
     "label": "5★ Azurelight",
     "weapons": [
      "Azurelight"
     ],
     "note": "674Azurelight shares the same Base ATK with Mistsplitter but gives CRIT Rate as the secondary stat instead. Bennett cannot utilize the full passive of this Sword in his on-field DPS playstyle due to the Energy restriction, making its performance generally weaker than Mistsplitter. However, his Burst can take advantage of the full passive, allowing Azurelight to become the best option for a Vape /"
    },
    {
     "label": "5★ Absolution",
     "weapons": [
      "Absolution"
     ],
     "note": "674Absolution also has the same Base ATK and 44.1% CRIT DMG secondary stat as Mistsplitter Reforged, but its 20% CRIT DMG passive is generally worse than Mistsplitter's passive."
    },
    {
     "label": "5★ Aquila Favonia",
     "weapons": [
      "Aquila Favonia"
     ],
     "note": "674Aquila Favonia shares the same 674 Base ATK, but its passive and Physical DMG% secondary stat make it the least preferred option among the 674 Base ATK Swords."
    },
    {
     "label": "5★ Skyward Blade",
     "weapons": [
      "Skyward Blade"
     ],
     "note": "608Skyward Blade is a great option when Bennett's ER needs are high because of its high Base ATK and significant ER secondary stat."
    },
    {
     "label": "5★ Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "608Freedom-Sworn's buffs cannot be triggered in Bennett's teams where he does not trigger two reactions in a typical rotation, which include but are not limited to Mono Pyro, Anemo Hypercarry, Mono Geo, Childe Reverse Vape, and Melt Ganyu. Its high Base ATK still makes it better than his free options, nonetheless."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "is particularly good for Bennett when he triggers high amounts of reactions"
    },
    {
     "label": "5★ Peak Patrol Song",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "542Do 2 Normal Attacks on Bennett to trigger the weapon's passive."
    },
    {
     "label": "Peak Patrol Song",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "is a potent support weapon on Bennett with a teamwide DMG Bonus buff that"
    },
    {
     "label": "4★ The Alley Flash",
     "weapons": [
      "The Alley Flash"
     ],
     "note": "620The Alley Flash is the 4-star Sword with the highest Base ATK in the game. Its EM secondary stat also helps an on-field DPS Bennett that triggers Elemental Reactions."
    },
    {
     "label": "4★ Sapwood Blade",
     "weapons": [
      "Sapwood Blade"
     ],
     "note": "565Bennett's Best-in-Slot free option. With the second-highest Base ATK among 4-stars and a vital ER secondary stat, Sapwood Blade is ideal for Bennett's ATK buffing capabilities while helping meet his ER requirement. As a craftable weapon, every player has access to it after completing the prerequisite World Quests in Sumeru."
    },
    {
     "label": "4★ Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "454Favonius Sword can be Bennett's best option when his team has incredibly high ER requirements. The batterying capability of Favonius Sword can offset its lower Base ATK by allowing more investment into his teammates' damage."
    },
    {
     "label": "5★ Haran Geppaku Futsu",
     "weapons": [
      "Haran Geppaku Futsu"
     ],
     "note": "608Haran Geppaku Futsu can provide a substantial boost to Bennett's personal damage in an invested support or DPS build thanks to its high Base ATK, CRIT Rate substat, and decent passive"
    },
    {
     "label": "5★ Summit Shaper",
     "weapons": [
      "Summit Shaper"
     ],
     "note": "608A high Base ATK stat stick with a decent ATK% secondary stat that helps with Bennett's damage output. However, maximizing its passive's uptime requires a shielder, which is uncommon outside of Lyney and Ganyu teams."
    },
    {
     "label": "Other 5-star CRIT Swords with 542 Base ATK",
     "weapons": [
      "Light of Foliar Incision",
      "Splendor of Tranquil Waters"
     ],
     "note": "542Uraku Misugiri, Light of Foliar Incision, Splendor of Tranquil Waters"
    },
    {
     "label": "Splendor of Tranquil Waters",
     "weapons": [
      "Splendor of Tranquil Waters"
     ],
     "note": "requires Furina for reliable passive activation, and it perfor"
    },
    {
     "label": "5★ Key of Khaj-Nisut",
     "weapons": [
      "Key of Khaj-Nisut"
     ],
     "note": "542Although the Key of Khaj-Nisut's Base ATK is lower than other Swords, the HP% substat helps maximize Bennett's healing. Triggering its passive effect, which grants an EM buff to his team, is quite difficult on the first rotation, but easier starting from the second rotation. A decent choice for teams that value EM and healing over Bennett's ATK buff, like some Burgeon teams."
    },
    {
     "label": "4★ Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "565Finale of the Deep, a craftable Sword from Fontaine, has the same Base ATK as Sapwood Blade, but its ATK% secondary stat and passive buffs do not increase Bennett's Flat ATK buff."
    },
    {
     "label": "4★ Calamity of Eshu, Sturdy Bone",
     "weapons": [
      "Calamity of Eshu",
      "Sturdy Bone"
     ],
     "note": "565Calamity of Eshu and Sturdy Bone are also high Base ATK stat stick 4-star options. However, they do not have an ER secondary stat like Sapwood Blade, and their passives are not as good as Finale of the Deep's since a large portion of Bennett's damage comes from his Skill and Burst."
    },
    {
     "label": "4★ Prototype Rancour",
     "weapons": [
      "Prototype Rancour"
     ],
     "note": "565Every player is given a Prototype Rancour at AR10, which makes it a fine option for newer players who do not have access to Sapwood Blade yet. Having the same Base ATK as Sapwood Blade means Prototype Rancour can enable the same ATK buff, but it makes it more difficult to fulfill Bennett's ER requirements."
    },
    {
     "label": "4★ Wolf-Fang",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "510Wolf-Fang is a good option for Bennett's on-field DPS playstyle, especially with 4pc TF, where he can spam more Elemental Skills to utilize the big CRIT Rate buff that the weapon passive offers. At higher refinements, this Sword is competitive with other 5-star Swords"
    },
    {
     "label": "4★ Fleuve Cendre Ferryman",
     "weapons": [
      "Fleuve Cendre Ferryman"
     ],
     "note": "510A F2P choice that gives a lot of ER to fulfill Bennett's Energy needs; however, given its low Base ATK and lack of team utility, it is not worth using over Sapwood Blade or Favonius Sword - weapons that provide more to Bennett's teams."
    },
    {
     "label": "4★ Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "510Xiphos' Moonlight, despite having a mid-low Base ATK, is still a good weapon for Bennett with its valuable EM secondary stat and teamwide ER buff from its passive. It is one of Bennett's best Swords in Burgeon teams, where his Burst's ATK buff is not as important as his reaction damage."
    },
    {
     "label": "4★ Iron Sting, Toukabou Shigure",
     "weapons": [
      "Iron Sting",
      "Toukabou Shigure"
     ],
     "note": "510Other good options for an on-field reaction DPS build with EM and DMG Bonus stats. They perform similarly to each other."
    },
    {
     "label": "3★ Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "401A niche but great F2P option for the Plunging DPS playstyle with Xianyun, where Xianyun's Additive Base DMG Bonus buff makes Harbinger of Dawn's low Base ATK less of an issue. It performs on par with his top-performing 5-star Swords when its passive is kept at high uptime, which is relatively easy with Xianyun's great healing."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.7"
   }
  }
 },
 {
  "id": "chevreuse",
  "name": "Chevreuse",
  "title": "Executor of Justice",
  "element": "Pyro",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Fontaine",
  "affiliation": "Special Security and Surveillance Patrol",
  "birthday": "January 10",
  "constellation": "Sclopetum Ensiferum",
  "released": "2024-01-09",
  "talents": {
   "normal": "Line Bayonet Thrust EX",
   "skill": "Short-Range Rapid Interdiction Fire",
   "burst": "Ring of Bursting Grenades"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Lumidouce Bell",
   "localSpecialtySource": "Found in the north of the Court of Fontaine",
   "worldBoss": "Fontemer Unihorn",
   "worldBossSource": "Dropped by Lv. 30+ Millennial Pearl Seahorses",
   "common": [
    "Meshing Gear",
    "Mechanical Spur Gear",
    "Artificed Dynamic Gear"
   ],
   "commonSource": "Dropped by Clockwork Meka"
  },
  "talentBooks": {
   "set": "Order",
   "domain": "Domain of Mastery: Chiming Recitation",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Eye of the Maelstrom",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "lets Chevreuse further increase her teammates' damage with a partywide 20% ATK buff after using her Burst. She should equip this set if no one else is holding it."
    },
    {
     "label": "4pc Song of Days Past",
     "sets": [
      "Song of Days Past"
     ],
     "note": "records the total healing granted over 6s. Then, it provides 5 instances of Additive DMG Bonus for the on-field character based on the recorded healing. The damage applies similarly to Shenhe's Icy Quill effect."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "Chevreuse is able to provide a 12% DMG Bonus with 4pc Scroll. However, it requires her to trigger a reaction, which may not be possible in some teams or rotations. If there is a Natlan teammate who can activate the full 4pc effect, prioritize giving this set to them."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "The best option for Chevreuse's personal damage, especially in teams with high ER requirements. The 2pc set bonus helps her reach her ER requirements and the 4pc bonus buffs her Burst damage."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "'s 2pc effect increases Chevreuse's healing and helps her reach 40,000 Max HP. The 4pc effect provides an ATK% buff for 3s after Chevreuse hits an enemy with a Skill. This is a decent option if her teammates can snapshot the ATK% buff."
    },
    {
     "label": "4pc Golden Troupe (C4+)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "An option for C4+ Chevreuse in teams where she uses all 3 Skill charges. The set provides plenty of DMG Bonus for her Skill, which makes up a significant portion of her personal damage in these teams. Note that it still falls behind 4pc Emblem at higher ER requirements."
    },
    {
     "label": "4pc Crimson Witch of Flames (C4+)",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "Another alternative for C4+ Chevreuse, offering unconditional Pyro DMG Bonus after using her Skill. However, it still performs worse than 4pc Golden Troupe and 4pc Emblem."
    },
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "lets Chevreuse dish out some extra damage while prioritizing her healing. Note that Chevreuse does not heal enough to max out Sea-Dyed Foam damage, making it less recommended."
    },
    {
     "label": "2pc Mixed Sets (Support)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Bonuses: HP%, Healing Bonus, Energy Recharge, Scroll of the Hero of Cinder City*"
    },
    {
     "label": "2pc Mixed Sets (Personal DPS)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "2pc Bonuses: ATK%, Pyro DMG Bonus, Elemental Burst DMG Bonus, Elemental Skill DMG Bonus, Energy Recharge, Scroll of the Hero of Cinder City*"
    }
   ],
   "weapons": [
    {
     "label": "5★ Symphonist of Scents",
     "weapons": [
      "Symphonist of Scents"
     ],
     "note": "provides CRIT DMG and ATK% to Chevreuse while also offering an ATK% buff to teammates healed by her. Chevreuse's healing is single-target so only the active character will benefit from this buff unless snapshotted. At C6, Chevreuse also gets one instance of teamwide healing which can momentarily buff other non-snapshotting teammates' ATK."
    },
    {
     "label": "4★",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "Dialogues of the Desert SagesAn Event-exclusive weapon that provides both Energy and more HP% than Rightful Reward. Note that (at low ping) Chevreuse can only trigger the passive once, but even one proc lowers her ER requirements greatly. However, Favonius Lance can still be preferred to battery teammates."
    },
    {
     "label": "Other ER Polearms",
     "weapons": [
      "Skyward Spine",
      "Prototype Starglitter",
      "Tamayuratei no Ohanashi"
     ],
     "note": "5★ Engulfing Lightning, Skyward Spine; 4★ The Catch, Prototype Starglitter, Mountain Bracing Bolt, Tamayuratei no Ohanashi"
    },
    {
     "label": "CRIT Polearms",
     "weapons": [
      "Staff of the Scarlet Sands",
      "Crimson Moon's Semblance",
      "Lumidouce Elegy"
     ],
     "note": "5★ Staff of Homa, Staff of the Scarlet Sands, Crimson Moon's Semblance, Lumidouce Elegy; 4★ Deathmatch"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.6"
   }
  }
 },
 {
  "id": "dehya",
  "name": "Dehya",
  "title": "Flame-Mane",
  "element": "Pyro",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Sumeru",
  "affiliation": "The Eremites",
  "birthday": "April 7",
  "constellation": "Mantichora",
  "released": "2023-02-28",
  "talents": {
   "normal": "Sandstorm Assault",
   "skill": "Molten Inferno",
   "burst": "Leonine Bite"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Sand Grease Pupa",
   "localSpecialtySource": "Found in the deserts of Sumeru",
   "worldBoss": "Light Guiding Tetrahedron",
   "worldBossSource": "Dropped by Lv. 30+ Semi-Intransient Matrices",
   "common": [
    "Faded Red Satin",
    "Trimmed Red Silk",
    "Rich Red Brocade"
   ],
   "commonSource": "Dropped by The Eremites"
  },
  "talentBooks": {
   "set": "Praxis",
   "domain": "Domain of Mastery: Basket of Discipline",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Puppet Strings",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst* >> Character Level ≥ Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "(TotM) is a good support set for teams that benefit from the ATK% buff. Dehya can maintain full uptime during her Skill's duration via her coordinated attacks. The 20% HP aids Dehya's damage mitigation capabilities."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "(Scroll) is an alternative option to 4pc TotM in teams that would benefit more from its DMG% buff. Dehya can trigger this set from off-field to give a 12% DMG Bonus to Pyro and any other Element she reacts with."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "gives a 120 EM buff that is appreciated in reaction-based teams. To get the effect, Dehya needs to trigger a reaction while on-field, and the effect only lasts for 8s. Her damage mitigation is reduced with this set due to 4-star artifacts having lower stats."
    },
    {
     "label": "4pc Silken Moon's Serenade",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "provides an EM buff to teams with at least 1 Nod-Krai character. With 2 Nod-Krai characters, this set is better than 4pc Instructor, providing a similar buff with no downtime and no drawbacks of being a 4-star set."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "is an obligatory set for teams that deal significant Dendro damage. Dehya can maintain high uptime on the 4pc effect, allowing Dendro damage dealers to equip more offensive artifact sets."
    }
   ],
   "weapons": [
    {
     "label": "4★ Sacrificial Greatsword (R5)",
     "weapons": [
      "Sacrificial Greatsword"
     ],
     "note": "allows Dehya to bypass her Elemental Skill's 20s cooldown restriction, especially at R5 (down to 16s). However, her A1 Passive's increased interruption resistance can only trigger once every 18s, limiting her shorter rotations potential."
    },
    {
     "label": "4★ Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "allows Dehya to generate clear particles for her teammates, lowering their ER requirements."
    },
    {
     "label": "4★ Makhaira Aquamarine",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "gives Dehya some EM to improve her reaction damage while also providing a small teamwide Flat ATK buff."
    },
    {
     "label": "4★ Portable Power Saw, The Bell",
     "weapons": [
      "Portable Power Saw",
      "The Bell"
     ],
     "note": "and The Bell serve as HP% stat sticks for additional sturdiness, but don't provide any other utility."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna I\""
   }
  }
 },
 {
  "id": "diluc",
  "name": "Diluc",
  "title": "Dark Side of Dawn",
  "element": "Pyro",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Dawn Winery",
  "birthday": "April 30",
  "constellation": "Noctua",
  "released": "2020-09-15",
  "talents": {
   "normal": "Tempered Sword",
   "skill": "Searing Onslaught",
   "burst": "Dawn"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Small Lamp Grass",
   "localSpecialtySource": "Found in Wolvendom",
   "worldBoss": "Everflame Seed",
   "worldBossSource": "Dropped by Lv. 30+ Pyro Regisvines",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Plume",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack = Skill > Burst",
   "talentOrder": [
    [
     "normal",
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Crimson Witch of Flames",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "(4CW)This set is practically tailor-made for Diluc, and is ideal for Vaporize or Melt teams as it boosts Pyro-related reactions."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "(4GD)Less effective than CW, but can be usable with good substats and can be farmed from a more Resin-efficient domain. The power level of this artifact set compared to the others below varies depending on Diluc's team, weapon, and external buffs."
    },
    {
     "label": "4pc Gladiator's Finale",
     "sets": [
      "Gladiator's Finale"
     ],
     "note": "(4GF)The increased damage obtained through the 4pc effect only applies to Normal Attacks and not Skill or Burst damage. 4GF is usable with good substats, but 4CW should be the end goal."
    }
   ],
   "weapons": [
    {
     "label": "Beacon of the Reed Sea",
     "weapons": [
      "Beacon of the Reed Sea"
     ],
     "note": "/ Redhorn StonethresherThese Claymores serve as CRIT stat sticks. E"
    },
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "/ The UnforgedThese weapons provide an abundance of ATK%, though The Unf"
    },
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "If you can keep up the stacks on its passive, Serpent Spine is Diluc's best 4"
    },
    {
     "label": "Rainslasher",
     "weapons": [
      "Rainslasher"
     ],
     "note": "or Mailed FlowerEM Claymores with useful passives for Vape Diluc. Mailed Flowe"
    },
    {
     "label": "Blackcliff Slasher",
     "weapons": [
      "Blackcliff Slasher"
     ],
     "note": "A CRIT DMG option if you have the Starglitter to spare. It can be diffic"
    },
    {
     "label": "Luxurious Sea-Lord",
     "weapons": [
      "Luxurious Sea-Lord"
     ],
     "note": "/ Prototype ArchaicDiluc's F2P-accessible options if none of the above"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "3.6"
   }
  }
 },
 {
  "id": "durin",
  "name": "Durin",
  "title": "\"The Undying Fire\"",
  "element": "Pyro",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Hexenzirkel",
  "birthday": "March 14",
  "constellation": "Draco Rubedo",
  "released": "2025-12-02",
  "talents": {
   "normal": "Radiant Wingslash",
   "skill": "Binary Form: Convergence and Division",
   "burst": "Principle of Purity: As the Light Shifts"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Frostlamp Flower",
   "localSpecialtySource": "Found in the Final Night Cemetery",
   "worldBoss": "Cyclic Military Kuuvahki Core",
   "worldBossSource": "Dropped by Lv. 30+ Super-Heavy Landrover: Mechanized Fortresses",
   "common": [
    "Tattered Warrant",
    "Immaculate Warrant",
    "Frost-Etched Warrant"
   ],
   "commonSource": "Dropped by Fatui Oprichniki"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Sunfire",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill > (Normal Attack)",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Celestial Gift (CG)",
     "sets": [
      "Celestial Gift"
     ],
     "note": "4pc CG is typically Durin's best support-oriented artifact set for teammates who appreciate its Elemental DMG% buff. This set also buffs his own damage. It may be suboptimal in teams where Durin is the only Hexerei character, however."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc NO is Durin's default support set for ATK-scaling DPS teammates. Its 2pc and 4pc set bonuses also provide nice buffs to his Burst damage."
    },
    {
     "label": "4pc Deepwood Memories (DM)",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "4pc DM buffs team Dendro damage via its Dendro RES Shred, which primarily benefits Dendro DPS units like Kinich and Emilie. Durin can hold this set if there is no other suitable holder."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is another option for PHEC (Pyro, Hydro, Electro, or Cryo) teammates if another teammate can hold 4pc Celestial Gift. However, Durin almost always prefers 4pc CG."
    },
    {
     "label": "4pc Archaic Petra (AP)",
     "sets": [
      "Archaic Petra"
     ],
     "note": "4pc AP is a niche set in teams with a PHEC (Pyro, Hydro, Electro, or Cryo) DPS unit and a Geo teammate (like Albedo or Xilonen). Its 4pc set effect can be difficult to activate against large or mobile enemies."
    },
    {
     "label": "4pc Silken Moon's Serenade (SMS)",
     "sets": [
      "Silken Moon's Serenade"
     ],
     "note": "4pc SMS can be used in teams with one or two Nod-Krai characters. Another unit can usually hold 4pc SMS instead, so Durin still goes with another 4pc set in such cases."
    },
    {
     "label": "4pc A Day Carved From Rising Winds (Rising Winds)",
     "sets": [
      "A Day Carved From Rising Winds"
     ],
     "note": "4pc Rising Winds is Durin's best-in-slot artifact set to maximize his personal damage. Its ATK% and CRIT Rate stats are greatly appreciated."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc NO also doubles as a DPS option, though it is a fair bit behind 4pc Rising Winds. Its 2pc and 4pc set bonuses provide nice buffs to his Burst damage."
    },
    {
     "label": "4pc Crimson Witch of Flames (CW), 4pc Gilded Dreams (GD), 4pc Flower of Paradise Lost (FoPL)",
     "sets": [
      "Crimson Witch of Flames",
      "Gilded Dreams",
      "Flower of Paradise Lost"
     ],
     "note": "4pc CW is a solid set in Overvape teams, while 4pc GD is a solid set in teams where Durin can also trigger Burgeon. Despite this, 4pc FoPL is better in Burgeon teams."
    },
    {
     "label": "4pc Emblem of Severed Fate (ESF)",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "4pc ESF is a solid generalist option, especially at high ER requirements. However, 2pc CW + 2pc NO offers similar DMG% stats when Durin has a low ER requirements, so there is no need to farm specifically for 4pc ESF."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc MH is a solid choice in teams with Furina where Durin plays on-field. Be careful not to overcap on CRIT Rate."
    }
   ],
   "weapons": [
    {
     "label": "5★ Athame Artis",
     "weapons": [
      "Athame Artis"
     ],
     "note": "is Durin's best-in-slot support weapon. Its CRIT Rate secondary stat, Burst DMG%, and ATK% buffs cater to his personal damage. Its ATK% buff to the active character complements Durin's support playstyle."
    },
    {
     "label": "5★ Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "is a great option to buff ATK-scaling Normal, Charged, or Plunging Attack DPS characters."
    },
    {
     "label": "4★ Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "helps the team meet their ER requirements. However, if the team can meet their ER requirements otherwise, then a DPS-focused Sword results in higher team damage."
    },
    {
     "label": "4★ Xiphos' Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "is a gacha-exclusive Sword that leads to higher personal DPS than Favonius Sword. Durin requires some EM investment to make its passive worthwhile, which complements teams where he triggers Burgeon or Overloaded."
    },
    {
     "label": "5★ Athame Artis",
     "weapons": [
      "Athame Artis"
     ],
     "note": "is Durin's best-in-slot DPS weapon. Its CRIT Rate secondary stat, Burst DMG%, and ATK% buffs cater to his personal damage."
    },
    {
     "label": "4★ Wolf-Fang",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "is generally Durin's best 4-star Sword. At R5, it competes with many 5-star options."
    },
    {
     "label": "4★ New Bough",
     "weapons": [
      "New Bough"
     ],
     "note": "is a 4-star banner-exclusive Sword released in Version 7.1. Durin can easily maintain its passive for full stacks on its ATK% and EM buff. New Bough performs around the same as Wolf-Fang at equal refinements depending on the team and available buffs; it is better than other 4-star Swords. It is mostly relevant in teams where Durin triggers Melt or Vaporize for the EM buff."
    },
    {
     "label": "4★ Moonweaver's Dawn",
     "weapons": [
      "Moonweaver's Dawn"
     ],
     "note": "R1 Moonweaver's Dawn is Durin's best freely accessible Sword (from the quest Echoes of an Unfinished Past). Refinements can only be obtained through Weapon Event Banners."
    },
    {
     "label": "4★ Lion's Roar",
     "weapons": [
      "Lion's Roar"
     ],
     "note": "R5 Lion's Roar is a viable 4-star option, especially in Overloaded and Burning teams where the passive has maximal uptime."
    },
    {
     "label": "4★ Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "R5 Finale of the Deep is a competitive craftable Sword option in teams that enable its passive. With plentiful DMG% buffs, it outperforms R1 Wolf-Fang. However, in teams with Nicole, Wolf-Fang is almost always better than Finale of the Deep."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "gaming",
  "name": "Gaming",
  "title": "Leonine Vanguard",
  "element": "Pyro",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Sword and Strongbox Secure Transport Agency",
  "birthday": "December 22",
  "constellation": "Leo Expergiscens",
  "released": "2024-01-30",
  "talents": {
   "normal": "Stellar Rend",
   "skill": "Bestial Ascent",
   "burst": "Suanni's Gilded Dance"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Starconch",
   "localSpecialtySource": "Found on the beaches of Liyue",
   "worldBoss": "Emperor's Resolution",
   "worldBossSource": "Dropped by Lv. 30+ Emperor of Fire and Iron",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Prosperity",
   "domain": "Domain of Mastery: Altar of Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Mass",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst ≥ Normal Attack*",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst",
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Crimson Witch of Flames (CW)",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "4pc Crimson Witch of Flames is Gaming's best artifact set for Melt and Vaporize teams. He can easily reach max stacks on the 4pc effect, since he uses his Skill at least 5 times per rotation."
    },
    {
     "label": "4pc Long Night's Oath",
     "sets": [
      "Long Night's Oath"
     ],
     "note": "is a fine alternative to 4pc CW. Gaming does not perform Charged Attacks, and his Skill does not deal Elemental Skill damage, so this set will only stack whenever Gaming deals Plunge Damage - either through his Elemental Skill's enhanced Plunging Attack or through his regular Plunging Attacks with Xianyun, typically with an average amount of 3 stacks."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "is a viable alternative in Vape and Melt teams if you already have a good set. It performs roughly 5% worse than Crimson Witch of Flames and Long Night's Oath."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc Marechaussee Hunter is a strong set for weapons without CRIT Rate secondary stats, and can sometimes overtake 4pc CW in Vaporize teams with said weapons. Otherwise it performs worse than the 3 aforementioned artifact sets."
    },
    {
     "label": "4pc Vermillion Hereafter",
     "sets": [
      "Vermillion Hereafter"
     ],
     "note": "provides a large amount of ATK% that stacks over time. However, Gaming already receives a large amount of ATK buffs from teammates such as Bennett, Iansan, or Nicole."
    }
   ],
   "weapons": [
    {
     "label": "5★ Gest of the Mighty Wolf",
     "weapons": [
      "Gest of the Mighty Wolf"
     ],
     "note": "is Gaming's current Best-in-Slot weapon, even without Hexerei: Secret Rite being active in the party. This weapon gives Gaming DMG% that he greatly appreciates. It performs on par with R5 Fruitful Hook and R5 Serpent Spine (if pre-stacked before combat)."
    },
    {
     "label": "4★ Fruitful Hook",
     "weapons": [
      "Fruitful Hook"
     ],
     "note": "is an extremely powerful option for Gaming. It scales well with refinements and is on par with an equally refined Serpent Spine past R3+."
    },
    {
     "label": "4★ Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "is Gaming's 4★ Best-in-Slot weapon, even at R1. An ATK buffer (like Bennett) and a shielder are recommended to run with this weapon. Without a shielder, it loses consistency and falls behind other high-ranking weapons."
    },
    {
     "label": "5★ CRIT Claymores",
     "weapons": [
      "A Teaspoon of Transcendence",
      "Verdict",
      "Beacon of the Reed Sea",
      "A Thousand Blazing Suns"
     ],
     "note": "Redhorn Stonethresher, A Teaspoon of Transcendence, Verdict, Beacon of the Reed Sea, A Thousand Blazing Suns."
    },
    {
     "label": "4★ Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "This is an event-exclusive weapon released in Version 3.5."
    },
    {
     "label": "5★ ATK% Claymores",
     "weapons": [
      "The Unforged",
      "Fang of the Mountain King"
     ],
     "note": "Wolf's Gravestone, The Unforged, Fang of the Mountain King"
    },
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "can also buff the ATK% of Gaming's teammates."
    },
    {
     "label": "4★ Lithic Blade",
     "weapons": [
      "Lithic Blade"
     ],
     "note": "is a good option at high refinements. It requires at least one other Liyue character on the team to be viable."
    },
    {
     "label": "4★ Blackcliff Slasher",
     "weapons": [
      "Blackcliff Slasher"
     ],
     "note": "performs on par with R5 Blade of Atonement and does not need refinements. It is, however, not recommended to purchase due to costing Starglitter and not performing better than other \"free\" options."
    },
    {
     "label": "5★ Skyward Pride",
     "weapons": [
      "Skyward Pride"
     ],
     "note": "performs on par with R5 Blade of Atonement and gains a bit of value if Gaming has high ER requirements. The Vacuum Blades do negligible damage overall."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "hutao",
  "name": "Hu Tao",
  "title": "Fragrance in Thaw",
  "element": "Pyro",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Wangsheng Funeral Parlor",
  "birthday": "July 15",
  "constellation": "Papilio Charontis",
  "released": "2021-03-02",
  "talents": {
   "normal": "Secret Spear of Wangsheng",
   "skill": "Guide to Afterlife",
   "burst": "Spirit Soother"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Silk Flower",
   "localSpecialtySource": "Found near Yujing Terrace, Liyue Harbor",
   "worldBoss": "Juvenile Jade",
   "worldBossSource": "Dropped by Lv. 30+ Primo Geovishaps",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Shard of a Foul Legacy",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack ≥ Skill > Burst",
   "talentOrder": [
    [
     "normal",
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Crimson Witch of Flames",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "(4CW)Very strong on Hu Tao as she is able to benefit from everything it provides and it scales well with buffs, despite Hu Tao only being able to maintain one stack on its 4pc effect."
    },
    {
     "label": "4pc Shimenawa's Reminiscence",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": "(4SR)Shimenawa's Reminiscence is very strong on Hu Tao while also being extremely Resin-efficient. That said, it does make some notable sacrifices in playability, as the Energy drain prevents Hu Tao from easily frontloading her damage and restricts its use as a panic button; the latter is mostly mitigated if running her with a shielder."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "(4GD)Generally, Gilded Dreams performs slightly worse than 4CW. However, it is close enough that substats will usually be the deciding factor - especially if Hu Tao receives the full 150 EM granted by the 4pc effect when she is the only Pyro unit on the team. That said, it does scale worse with EM buffs than the above options."
    }
   ],
   "weapons": [
    {
     "label": "Staff of Homa",
     "weapons": [
      "Staff of Homa"
     ],
     "note": "Hu Tao's uncontested BiS. Hu Tao maximizes the value it provides, making it i"
    },
    {
     "label": "Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "While Hu Tao cannot fully stack Staff of the Scarlet Sands, the"
    },
    {
     "label": "Primordial Jade Winged-Spear",
     "weapons": [
      "Primordial Jade Winged-Spear"
     ],
     "note": "Though the ATK% from PJWS has a rather diminished value on Hu"
    },
    {
     "label": "Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "is a strong and reliable option due to the healthy amount of CRIT Rat"
    },
    {
     "label": "Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "has a strong passive and provides a substantial amount of EM, g"
    },
    {
     "label": "White Tassel",
     "weapons": [
      "White Tassel"
     ],
     "note": "is Hu Tao's de facto F2P weapon; it serves its purpose and is rel"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "3.3"
   }
  }
 },
 {
  "id": "klee",
  "name": "Klee",
  "title": "Fleeing Sunlight",
  "element": "Pyro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "July 27",
  "constellation": "Trifolium",
  "released": "2020-09-15",
  "talents": {
   "normal": "Kaboom!",
   "skill": "Jumpy Dumpty",
   "burst": "Sparks 'n' Splash"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Philanemo Mushroom",
   "localSpecialtySource": "Found under the eaves of houses",
   "worldBoss": "Everflame Seed",
   "worldBossSource": "Dropped by Lv. 30+ Pyro Regisvines",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ring of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Lvl 90 = Skill = Burst",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "skill",
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "A Day Carved From Rising Winds (Rising Winds)",
     "sets": [
      "A Day Carved From Rising Winds"
     ],
     "note": "Klee's best set in almost any team. The massive ATK% and CRIT Rate boost propel Rising Winds ahead of any other options."
    },
    {
     "label": "Crimson Witch of Flames (CW)",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "A good option for reaction teams because of the Reaction Bonus it provides. Thanks to the sEQ cancel, 2 stacks are guaranteed for every rotation."
    },
    {
     "label": "Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "An alternative to Rising Winds for Furina teams. The extra CRIT Rate, as well as the Normal and Charged Attack DMG Bonus, are especially useful for her."
    },
    {
     "label": "Night of the Sky's Unveiling (NotSU)",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "This set limits teams to include either Ineffa or Columbina (or both), but provides exactly what Klee needs in such teams, such as plenty of CRIT Rate and EM. It is important to note that even if the full buffs of the set are not activated, it remains a strong set."
    },
    {
     "label": "Unfinished Reverie (UR)",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "A good option, but limited to Burning teams. As always, DMG Bonus is good for any DPS, and Klee is not an exception. In addition, this synergizes well with Bennett (who will almost always be used in such teams), as his ATK% buff complements the DMG Bonus that UR provides."
    },
    {
     "label": "Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "These two sets generally perform worse than CW. However, they are good placeholders, especially since you might have these lying around while farming for other characters."
    },
    {
     "label": "Wanderer's Troupe",
     "sets": [
      "Wanderer's Troupe"
     ],
     "note": ""
    },
    {
     "label": "Fragment of Harmonic Whimsy (Whimsy)",
     "sets": [
      "Fragment of Harmonic Whimsy"
     ],
     "note": "This set can be one of the best when holding Flowing Purity and having a low-heal-tick healer like Chevreuse. Note that this is relatively niche."
    }
   ],
   "weapons": [
    {
     "label": "5★ Reliquary of Truth",
     "weapons": [
      "Reliquary of Truth"
     ],
     "note": "Klee's best generalist weapon. It has a high CRIT DMG secondary stat, as well as a nice CRIT Rate stat too. The extra EM that Reliquary offers is especially good for reaction teams."
    },
    {
     "label": "4★ The Widsith",
     "weapons": [
      "The Widsith"
     ],
     "note": "Klee's best generalist 4-star. It works in every team and performs close to other 5-star options. Both its high CRIT DMG secondary stat and passive make it extremely strong, even though it can only be triggered every two rotations, and only 2 of the 3 buffs are useful for Klee. However, the latter can be managed with either good RNG or enough resets."
    },
    {
     "label": "5★ Cashflow Supervision",
     "weapons": [
      "Cashflow Supervision"
     ],
     "note": "In Furina teams, this weapon is a massive upgrade for Klee, especially with Hexerei buffs, as she benefits more from Cashflow's Normal Attack buffs due to the increase in Normal Attacks that she performs."
    },
    {
     "label": "5★ Tome of the Eternal Flow",
     "weapons": [
      "Tome of the Eternal Flow"
     ],
     "note": "Limited to Furina teams, the old reliable."
    },
    {
     "label": "5★ Vivid Notions",
     "weapons": [
      "Vivid Notions"
     ],
     "note": "This weapon is generally good and competitive with Reliquary of Truth, but it is usually worse and not usable in every team. The high Base ATK and ATK% buff make this weapon a good substitute."
    },
    {
     "label": "4★ Dawning Frost",
     "weapons": [
      "Dawning Frost"
     ],
     "note": "is limited to reaction teams with Bennett, but it acts like Widsith with its passive always buffing EM, eliminating the RNG aspect of Widsith's passive. In such teams, it usually performs better than Widsith."
    },
    {
     "label": "4★ Flowing Purity",
     "weapons": [
      "Flowing Purity"
     ],
     "note": "Her best F2P alternative, but it requires healing for its passive. It gives a substantial amount of DMG Bonus and Bond of Life, which can be used along with Whimsy for a huge damage boost. However, its performance is subpar without Whimsy."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "Luna IV"
   }
  }
 },
 {
  "id": "lyney",
  "name": "Lyney",
  "title": "Spectacle of Phantasmagoria",
  "element": "Pyro",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Hotel Bouffes d'ete",
  "birthday": "February 2",
  "constellation": "Felis Fuscus",
  "released": "2023-08-15",
  "talents": {
   "normal": "Card Force Translocation",
   "skill": "Bewildering Lights",
   "burst": "Wondrous Trick: Miracle Parade"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Rainbow Rose",
   "localSpecialtySource": "Found in Beryl Region",
   "worldBoss": "Emperor's Resolution",
   "worldBossSource": "Dropped by Lv. 30+ Emperor of Fire and Iron",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Equity",
   "domain": "Domain of Mastery: Rhyming Rhythm",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Primordial Greenbloom",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Skill ≥ Burst",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "skill",
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "By far Lyney's best artifact set. Lyney pairs well with this set's condition, as he will achieve maximum stacks by the time his second Prop Arrow hits. At maximum stacks, it provides a whopping 36% CRIT Rate and 15% Charged Attack DMG Bonus."
    },
    {
     "label": "Lavawalker",
     "sets": [
      "Lavawalker"
     ],
     "note": "As this artifact set shares a condition with Lyney's A4 Passive, it can be considered an unconditional buff to his damage."
    },
    {
     "label": "Vermillion Hereafter",
     "sets": [
      "Vermillion Hereafter"
     ],
     "note": "4pc Vermillion Hereafter is best used when Lyney uses his Burst every rotation; otherwise, it is not recommended.The set provides a lot of ATK%, with the 4pc effect triggering both when firing Prop Arrows and when using Burst. It can be better than 4pc Lavawalker, although it remains notably weaker than 4pc Marechaussee Hunter."
    },
    {
     "label": "Shimenawa's Reminiscence",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": "4pc Shimenawa's Reminiscence is best used in teams where Lyney uses his Burst every other rotation; otherwise, it is not recommended. The set provides high Charged Attack DMG Bonus at the cost of 15 Energy. This makes it infeasible for Lyney to Burst every rotation."
    },
    {
     "label": "Wanderer's Troupe",
     "sets": [
      "Wanderer's Troupe"
     ],
     "note": "Provides the lowest Charged Attack DMG Bonus of the sets that increase Charged Attack damages, albeit unconditionally."
    },
    {
     "label": "Retracing Bolide",
     "sets": [
      "Retracing Bolide"
     ],
     "note": "Most Lyney teams will run a shielder, making this set's condition fairly easy to maintain. However, it only buffs Lyney's Charged Attacks, making it worse than other mentioned sets."
    },
    {
     "label": "Desert Pavilion Chronicle",
     "sets": [
      "Desert Pavilion Chronicle"
     ],
     "note": "The passive condition is easy to trigger with a Charged Shot. However, it only buffs Lyney's Charged Attacks, making it worse than other mentioned sets."
    }
   ],
   "weapons": [
    {
     "label": "The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "As Lyney's signature weapon, The First Great Magic complements his playstyle well. With CRIT DMG, Charged Attack DMG%, along with an ATK% buff that increases with each Pyro character in the team, it skyrockets above all other options. It is the best option for Lyney with 2+ stacks on its passive."
    },
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "is a great weapon for Lyney, as long as you fight somewhat close to enemies for the DMG% passive. Its high CRIT DMG substat pairs very well into 4pc MH, but is still very strong without 4pc MH."
    },
    {
     "label": "Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "is a strong, unconditional weapon providing both CRIT DMG and ATK%."
    },
    {
     "label": "Skyward Harp",
     "weapons": [
      "Skyward Harp"
     ],
     "note": "Although weapons with a CRIT Rate secondary stat tend to overcap with 4pc MH, Skyward Harp has a low amount of the stat, while also yielding high Base ATK and some CRIT DMG."
    },
    {
     "label": "Amos' Bow",
     "weapons": [
      "Amos' Bow"
     ],
     "note": "increases Charged Attack DMG% based on arrow flight time. Notably, Grin-Malkin Hats are capable of receiving this buff."
    },
    {
     "label": "Song of Stillness",
     "weapons": [
      "Song of Stillness"
     ],
     "note": "works well with Lyney, who needs healers in his team. It has a lower damage ceiling than Prototype Crescent, but does not require hitting enemy weak points."
    },
    {
     "label": "Prototype Crescent",
     "weapons": [
      "Prototype Crescent"
     ],
     "note": "can be potent if you trigger its passive, but tends to be inconsistent due to some enemies lacking weak points."
    },
    {
     "label": "Polar Star",
     "weapons": [
      "Polar Star"
     ],
     "note": "Though Polar Star is a strong option on Lyney, it becomes notably weaker due to his best set being 4pc MH. This causes Polar Star's CRIT Rate secondary stat to quickly overcap in conjunction with 4pc MH. Because Lyney does not capitalize on this weapon as much as other units, it is recommended to use Polar Star on them instead."
    },
    {
     "label": "Hunter's Path",
     "weapons": [
      "Hunter's Path"
     ],
     "note": "Because Lyney's teams do not trigger significant Pyro reactions, Lyney will not build EM, meaning this weapon's passive is close to useless. Though it provides a high CRIT Rate secondary stat, 4pc MH is highly recommended on Lyney, which will easily overcap Lyney's CRIT Rate. Because Lyney does not capitalize on this weapon as much as other units, it is recommended to use Hunter's Path on them ins"
    },
    {
     "label": "Blackcliff Warbow",
     "weapons": [
      "Blackcliff Warbow"
     ],
     "note": "is a decent CRIT DMG stat stick. That being said, gaining its stacks is rather inconsistent, as Lyney performs best in single-target. It is not recommended to buy this weapon, since it is worse than the craftable options. Nevertheless, it can be a decent option if you already have one."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.0"
   }
  }
 },
 {
  "id": "mavuika",
  "name": "Mavuika",
  "title": "Night-Igniting Flame",
  "element": "Pyro",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Natlan",
  "affiliation": "Huitztlan",
  "birthday": "August 28",
  "constellation": "Sol Invictus",
  "released": "2024-12-31",
  "talents": {
   "normal": "Flames Weave Life",
   "skill": "The Named Moment",
   "burst": "Hour of Burning Skies"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Withering Purpurbloom",
   "localSpecialtySource": "Found in Ochkanatlan",
   "worldBoss": "Gold-Inscribed Secret Source Core",
   "worldBossSource": "Dropped by Lv. 30+ Secret Source Automaton: Configuration Device",
   "common": [
    "Sentry's Wooden Whistle",
    "Warrior's Metal Whistle",
    "Saurian-Crowned Warrior's Golden Whistle"
   ],
   "commonSource": "Dropped by Sauroform Tribal Warriors"
  },
  "talentBooks": {
   "set": "Contention",
   "domain": "Domain of Mastery: Sublime Turning",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Horn",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Obsidian Codex",
     "sets": [
      "Obsidian Codex"
     ],
     "note": "is on-field Mavuika's Best-in-Slot and highly recommended to farm. It offers an unmatched amount of stats with both DMG Bonus from the 2pc and a hefty CRIT Rate buff from the 4pc."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "The second-best option in teams with Furina."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "An option for Vaporize / Melt teams, though strictly worse than 4pc Obsidian Codex. Best suited as a placeholder while farming 4pc Codex."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "An option for Burning teams where Mavuika deals the majority of the team's damage, although marginally worse than 4pc Obsidian Codex."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is off-field Mavuika's best set unless there is a better 4pc Scroll holder in the team, such as Xilonen; it lets her buff the team's on-field damage dealer without compromising too much of her own significant personal damage, since Mavuika also benefits from the buff herself."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Mavuika can equip 4pc Tenacity for its teamwide ATK% buff if there already is a 4pc Scroll holder. However, it significantly decreases her personal damage, so it is best used when her damage contribution is less than what the 4pc Tenacity can bring to the rest of the team."
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "Similar to 4pc Tenacity, Archaic Petra can be used on Mavuika if her personal damage is less important in the team. However, picking up Crystallize Shards can be somewhat difficult or inconsistent for her, so it is recommended for the Geo unit (i.e., Xilonen) to use it instead."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": ""
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "A support set for Mavuika in teams where the majority of the damage comes from the Dendro Element. Mavuika is often the best holder for it."
    },
    {
     "label": "4pc Obsidian Codex",
     "sets": [
      "Obsidian Codex"
     ],
     "note": "While 4pc Obsidian Codex does not buff the whole duration of her Skill damage as it does not refresh while Mavuika is off-field, it boosts her Burst damage significantly, which is still the main source of her damage as an off-field unit. This set gains more value when there are other Natlan supports who can hold Scroll in the team or when she can Melt / Vape her Burst for a strong nuke."
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "A placeholder option while farming for 4pc Scroll or 4pc Obsidian Codex."
    }
   ],
   "weapons": [
    {
     "label": "5★ A Thousand Blazing Suns",
     "weapons": [
      "A Thousand Blazing Suns"
     ],
     "note": "Mavuika's signature provides everything she could want: CRIT Rate, CRIT DMG, a high Base ATK, and ATK%. It performs significantly better than the alternatives."
    },
    {
     "label": "5★ Verdict, Beacon of the Reed Sea, Redhorn Stonethresher",
     "weapons": [
      "Verdict",
      "Beacon of the Reed Sea",
      "Redhorn Stonethresher"
     ],
     "note": "5-star CRIT stat sticks that all perform similarly; their passives are useful to varied degrees."
    },
    {
     "label": "4★ Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "If you are able to keep high stacks on it, such as when using a strong shielder, high-refinement Serpent Spine can compete against 5-star CRIT weapons. However, without a shielder, as Mavuika neither can nor wants to normally dodge, it performs similarly to F2P weapons such as Mailed Flower and Tidal Shadow."
    },
    {
     "label": "5★ The Unforged, Wolf's Gravestone, Fang of the Mountain King",
     "weapons": [
      "The Unforged",
      "Wolf's Gravestone",
      "Fang of the Mountain King"
     ],
     "note": "Other good 5-star Claymores that offer a lot of ATK but little to no CRIT and thus fall behind 5-star CRIT Claymores."
    },
    {
     "label": "4★ Talking Stick, Mailed Flower",
     "weapons": [
      "Talking Stick",
      "Mailed Flower"
     ],
     "note": "Recommended 4-star alternatives for players who have neither 5-star Claymores nor Serpent Spine."
    },
    {
     "label": "Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "offers ATK% and EM to increase Mavuika's Melt / Vaporize damage, while Talki"
    },
    {
     "label": "4★ Tidal Shadow",
     "weapons": [
      "Tidal Shadow"
     ],
     "note": "Mavuika's best F2P option (for those who don't have Mailed Flower) in teams that run a healer, though it might not work when Bennett is the only healer without Furina in the team."
    },
    {
     "label": "4★ Rainslasher",
     "weapons": [
      "Rainslasher"
     ],
     "note": "Similar to Tidal Shadow in Vaporize teams, but not recommended otherwise."
    },
    {
     "label": "4★ Earth Shaker, Blackcliff Slasher, Ultimate Overlord's Mega Magic Sword",
     "weapons": [
      "Earth Shaker",
      "Blackcliff Slasher"
     ],
     "note": "Viable options in teams where Mavuika cannot do Vape / Melt reactions, and she does not have access to any of the 5-star or Battle Pass weapons, and healing her for Tidal Shadow's passive is not reliable / feasible."
    },
    {
     "label": "4★ Makhaira Aquamarine",
     "weapons": [
      "Makhaira Aquamarine"
     ],
     "note": "A good weapon that has a teamwide ATK buff with full uptime. It performs decently in teams where she is built as an Overloaded trigger (i.e., Clorinde Overloaded teams)."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.7"
   }
  }
 },
 {
  "id": "nicole",
  "name": "Nicole",
  "title": "Clamor Within",
  "element": "Pyro",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": null,
  "affiliation": "Hexenzirkel",
  "birthday": "September 29",
  "constellation": "Reliquiarium",
  "released": "2026-05-19",
  "talents": {
   "normal": "Allegoria",
   "skill": "Revelation: Uncreated Light",
   "burst": "Revelation: Ladder of Divine Ascent"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Pine Amber",
   "localSpecialtySource": "Found in Dreadshade Mire",
   "worldBoss": "Remnant of the Dreadwing",
   "worldBossSource": "Dropped by Lv. 30+ Lords of the Hidden Depths: Whisperer of Nightmares",
   "common": [
    "Tattered Warrant",
    "Immaculate Warrant",
    "Frost-Etched Warrant"
   ],
   "commonSource": "Dropped by Fatui Oprichniki"
  },
  "talentBooks": {
   "set": "Elysium",
   "domain": "Domain of Mastery: Shadowed Legacy",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Counterfeit Resin",
   "source": "Lv. 70+ Il Dottore"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst ≥ Level 90",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Celestial Gift (Celestial)",
     "sets": [
      "Celestial Gift"
     ],
     "note": "4pc Celestial is Nicole's default set for essentially all her teams. If Nicole is the sole Hexerei member in the team, it gives a teamwide 20% Pyro DMG Bonus. With another Hexerei unit, this set provides the entire team 40% Pyro DMG Bonus and 40% DMG Bonus to the Element of the current on-fielder instead."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "/ 4pc Noblesse ObligeOther supportive sets Nicole can use in teams where she is the only Hexerei unit, and the on-fielder does not benefit from Pyro DMG Bonus"
    }
   ],
   "weapons": [
    {
     "label": "5★ Angelos' Heptades",
     "weapons": [
      "Angelos' Heptades"
     ],
     "note": "is Nicole's best weapon by providing tons of useful effects. First, it gives her the largest amount of ATK a Catalyst can give, allowing Nicole to meet her 4000 ATK requirement and go beyond easily. Secondly, it buffs the on-fielder and Hexerei off-fielder with DMG Bonus. Lastly, it refunds Flat Energy to decrease her ER requirements considerably."
    },
    {
     "label": "Other 5★ ATK Catalysts",
     "weapons": [
      "Skyward Atlas",
      "Memory of Dust",
      "Vivid Notions",
      "Cashflow Supervision",
      "Tulaytullah's Remembrance"
     ],
     "note": "Crane's Echoing Call, Skyward Atlas, Memory of Dust, Vivid Notions, Cashflow Supervision, Tulaytullah's Remembrance"
    },
    {
     "label": "5★ Starcaller's Watch",
     "weapons": [
      "Starcaller's Watch"
     ],
     "note": "trades Nicole's Flat ATK buff for a DMG% buff to the active teammate. This is often a net gain for the on-fielder; however, it decreases Nicole's buff to her off-field teammates, which can lead to lower team DPS compared to other 5-star ATK Catalysts."
    },
    {
     "label": "4★ Wine and Song",
     "weapons": [
      "Wine and Song"
     ],
     "note": "At high refinements, Wine and Song provides the most attack of any 4-star Catalyst, making it her best 4-star option overall. At lower refinements, it still performs well when Nicole has high ER requirements."
    },
    {
     "label": "4★ Oathsworn Eye",
     "weapons": [
      "Oathsworn Eye"
     ],
     "note": "Without a high-refined Wine and Song, Oathsworn Eye is Nicole's general best 4-star option with its high Base ATK, secondary ATK% stat and ER passive. Its only drawback is that it is only available for those who played the flagship event back in Version 2.5."
    },
    {
     "label": "4★ Flowing Purity, Royal Grimoire",
     "weapons": [
      "Flowing Purity",
      "Royal Grimoire"
     ],
     "note": "High Base ATK with secondary ATK% stat Catalysts that Nicole can use. Their passives and refinements do not matter for her."
    },
    {
     "label": "4★ Hakushin Ring",
     "weapons": [
      "Hakushin Ring"
     ],
     "note": "can perform competitively at high ER requirements, especially when Nicole can trigger Overloaded for the weapon's passive. However, its uptime is rather short."
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "should only be used if Nicole's teammates heavily struggle to meet their ER requirements. However, losing the higher teamwide Flat ATK buff provided by other Catalysts usually offsets the benefit of her teammates needing less ER. Stick to the 4-star options mentioned above instead."
    },
    {
     "label": "3★ Thrilling Tales of Dragon Slayers (TTDS)",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "TTDS trades Nicole's teamwide Elemental Skill Flat ATK buff in exchange for an ATK% buff that is higher in value to the on-fielder. However, it requires the on-field character to be a hypercarry in a team with a 20s+ rotation for TTDS to find a worthwhile use."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VIII\""
   }
  }
 },
 {
  "id": "thoma",
  "name": "Thoma",
  "title": "Protector From Afar",
  "element": "Pyro",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Inazuma",
  "affiliation": "Yashiro Commission",
  "birthday": "January 9",
  "constellation": "Rubeum Scutum",
  "released": "2021-11-02",
  "talents": {
   "normal": "Swiftshatter Spear",
   "skill": "Blazing Blessing",
   "burst": "Crimson Ooyoroi"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Fluorescent Fungus",
   "localSpecialtySource": "Found on Tsurumi Island",
   "worldBoss": "Smoldering Pearl",
   "worldBossSource": "Dropped by Lv.30+ Pyro Hypostases",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Transience",
   "domain": "Domain of Mastery: Reign of Violet",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Hellfire Butterfly",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Level 90 > Skill = Burst",
   "talentOrder": [
    [
     "skill",
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Flower of the Paradise Lost",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Best-in-slot by a slight margin compared to 4pc Gilded. However, Gilded Dreams has a more Resin-efficient Domain."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "One of Thoma's best sets in a Burgeon playstyle. The set typically provides 230 EM with its 2pc and 4pc effect combined, as it is not recommended to have Pyro teammates in Burgeon teams."
    }
   ],
   "weapons": [
    {
     "label": "Kitain Cross Spear",
     "weapons": [
      "Kitain Cross Spear"
     ],
     "note": "Kitain reduces Thoma's ER needs and provides him with EM. Refinements are recommended."
    },
    {
     "label": "Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "provides EM and slightly increases Talent damage; however, it does not assist with ER requirements."
    },
    {
     "label": "Rightful Reward",
     "weapons": [
      "Rightful Reward"
     ],
     "note": "strengthens Burgeon Thoma's shield through its HP secondary stat and can lower ER requirements through its passive's Flat Energy. However, its passive is only useful if the team has healing."
    },
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "Favonius helps fulfill Thoma's ER needs and reduces teamwide ER needs. However, it does not provide any EM."
    },
    {
     "label": "Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "Fjords provides EM only with its passive. At refinement 5, it provides more EM than Dragon's Bane, but at lower refinements, it gives less. It also doesn't provide any ER%."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.0"
   }
  }
 },
 {
  "id": "xiangling",
  "name": "Xiangling",
  "title": "Exquisite Delicacy",
  "element": "Pyro",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Wanmin Restaurant",
  "birthday": "November 2",
  "constellation": "Trulla",
  "released": "2020-09-15",
  "talents": {
   "normal": "Dough-Fu",
   "skill": "Guoba Attack",
   "burst": "Pyronado"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Jueyun Chili",
   "localSpecialtySource": "Found in Qingce Village",
   "worldBoss": "Everflame Seed",
   "worldBossSource": "Dropped by Lv. 30+ Pyro Regisvines",
   "common": [
    "Slime Condensate",
    "Slime Secretions",
    "Slime Concentrate"
   ],
   "commonSource": "Dropped by slimes"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Claw",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Emblem of Severed Fate (ESF)",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "is Xiangling's best set in almost every scenario, as it maximizes her Burst damage and helps fulfill her high ER requirements."
    },
    {
     "label": "4pc Crimson Witch of Flames (CW)",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "Crimson Witch is a good option in teams where Xiangling triggers Pyro-related reactions. 4pc CW can surpass 4pc Emblem in Overvape teams with Sucrose. However, it is not recommended to farm since it falls behind in every other scenario."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "is on par with Crimson Witch of Flames in teams where Xiangling triggers reactions. It performs exceptionally well in Burgeon teams."
    },
    {
     "label": "4pc Flower of Paradise Lost (FoPL)",
     "sets": [
      "Flower of Paradise Lost"
     ],
     "note": "FoPL is a good option for Xiangling in Burgeon teams only. Not worth farming since other options are more universal."
    },
    {
     "label": "2pc set combinations are good transitional sets while you farm 4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "."
    }
   ],
   "weapons": [
    {
     "label": "Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "is Xiangling's Best-in-Slot Polearm in almost all of her teams. Stacking its passive is unnecessary and a waste of time."
    },
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is a great option when Xiangling and her teammates have high ER requirements. The passive cannot be triggered off-field, but the three large AoE hits of her Burst are usually enough even at low refinements."
    },
    {
     "label": "Engulfing Lightning",
     "weapons": [
      "Engulfing Lightning"
     ],
     "note": "is Xiangling's best option in teams without Bennett and a generally good option overall. It lets her build a lot of ER% without significantly decreasing her damage."
    },
    {
     "label": "R5 Kitain Cross Spear",
     "weapons": [
      "Kitain Cross Spear"
     ],
     "note": "is a great option in teams where Xiangling has high ER requirements and triggers reactions. It is most effective in teams where she can cast her Skill twice per rotation."
    },
    {
     "label": "Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "is an excellent option in Vape teams with at least three different Elements (Pyro, Hydro, and typically Anemo or Electro). It is generally not worth purchasing solely for Xiangling due to its teammate requirement and The Catch's availability."
    },
    {
     "label": "Wavebreaker's Fin",
     "weapons": [
      "Wavebreaker's Fin"
     ],
     "note": "can be a good option if Xiangling's team has Bursts with high Energy Costs. It performs much better at R5, with DMG% buffs, and with artifacts that have many CRIT Rate and CRIT DMG substat rolls."
    },
    {
     "label": "Staff of Homa",
     "weapons": [
      "Staff of Homa"
     ],
     "note": "is a good stat stick for Xiangling even without fully activating its passive. At R1, it performs on par with The Catch."
    },
    {
     "label": "Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "possesses a valuable EM secondary stat and a strong passive. It is competitive with The Catch at equal refinements in Reverse Vape and Overvape teams, and it performs incredibly well in a Burgeon team with Bennett."
    },
    {
     "label": "Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "is a good option in Chevreuse teams with Raiden if you need to put the Catch on Raiden. It is worse than Ballad of the Fjords where Ballad's passive is active."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.5"
   }
  }
 },
 {
  "id": "xinyan",
  "name": "Xinyan",
  "title": "Blazing Riff",
  "element": "Pyro",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "\"The Red Strings\"",
  "birthday": "October 16",
  "constellation": "Fila Ignium",
  "released": "2020-12-02",
  "talents": {
   "normal": "Dance on Fire",
   "skill": "Sweeping Fervor",
   "burst": "Riff Revolution"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Violetgrass",
   "localSpecialtySource": "Found near cliffs in Liyue",
   "worldBoss": "Everflame Seed",
   "worldBossSource": "Dropped by Lv. 30+ Pyro Regisvines",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tusk of Monoceros Caeli",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "yanfei",
  "name": "Yanfei",
  "title": "Wise Innocence",
  "element": "Pyro",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Yanfei Legal Consultancy",
  "birthday": "July 28",
  "constellation": "Bestia Iustitia",
  "released": "2021-04-27",
  "talents": {
   "normal": "Seal of Approval",
   "skill": "Signed Edict",
   "burst": "Done Deal"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Noctilucous Jade",
   "localSpecialtySource": "Found in caves in Liyue",
   "worldBoss": "Juvenile Jade",
   "worldBossSource": "Dropped by Lv. 30+ Primo Geovishaps",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Gold",
   "domain": "Domain of Mastery: Circle of Embers",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Bloodjade Branch",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": "Normal Attack > Elemental Burst > Elemental Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [],
   "weapons": [],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.5"
   }
  }
 },
 {
  "id": "yoimiya",
  "name": "Yoimiya",
  "title": "Frolicking Flames",
  "element": "Pyro",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Naganohara Fireworks",
  "birthday": "June 21",
  "constellation": "Carassius Auratus",
  "released": "2021-08-10",
  "talents": {
   "normal": "Firework Flare-Up",
   "skill": "Niwabi Fire-Dance",
   "burst": "Ryuukin Saxifrage"
  },
  "ascension": {
   "gem": "Agnidus Agate",
   "localSpecialty": "Naku Weed",
   "localSpecialtySource": "Found in Tatarasuna",
   "worldBoss": "Smoldering Pearl",
   "worldBossSource": "Dropped by Lv.30+ Pyro Hypostases",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Transience",
   "domain": "Domain of Mastery: Reign of Violet",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dragon Lord's Crown",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack >> Skill > Burst",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Echoes of an Offering",
     "sets": [
      "Echoes of an Offering"
     ],
     "note": "(Echoes) is the best alternative option. With 4pc Echoes, Yoimiya's damage may fluctuate, especially on Vaporized hits. The proc rate of the 4-piece effect is affected by ping; the higher the ping, the lower the proc rate. However, the exact losses between different pings have not been investigated in detail."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "is only viable with Furina, but it is by far the best option in such teams. An ATK% or EM Goblet can be viable depending on substats and external buffs."
    },
    {
     "label": "4pc Night of the Sky's Unveiling",
     "sets": [
      "Night of the Sky's Unveiling"
     ],
     "note": "is a strong set for Yoimiya in teams that can activate its full effect. This is possible in an Overvape team with both Ineffa and Aino."
    },
    {
     "label": "4pc Crimson Witch of Flames",
     "sets": [
      "Crimson Witch of Flames"
     ],
     "note": "is an alternative option that can be used in Vaporize-related teams, but is not worth using otherwise. Yoimiya gains 1 stack of its 4-piece effect in a typical rotation."
    },
    {
     "label": "4pc Gilded Dreams",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "is similar to 4pc CW in usage and performance. It is effective in Vaporize-related teams thanks to the EM it provides, but falls behind otherwise. An ATK% Sands is preferred with this artifact set."
    },
    {
     "label": "4pc Retracing Bolide",
     "sets": [
      "Retracing Bolide"
     ],
     "note": "is not recommended. It performs worse than 4pc SR even with a shielder. Additionally, 100% shield uptime is not guaranteed in practice, since even Zhongli's shield can break in the hardest content."
    }
   ],
   "weapons": [
    {
     "label": "5★ Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "is Yoimiya's best option. This is the only 5-star Bow worth pulling for Yoimiya. It is relatively easy to maintain three stacks since Yoimiya's Elemental Burst is not up frequently. The Energy consumption from 4pc SR also helps maintain stacks."
    },
    {
     "label": "Solid 5-star weapons",
     "weapons": [
      "Skyward Harp",
      "Hunter's Path",
      "Polar Star"
     ],
     "note": "The First Great Magic, Skyward Harp, Hunter's Path, Polar Star"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna I\""
   }
  }
 },
 {
  "id": "aloy",
  "name": "Aloy",
  "title": "Savior From Another World",
  "element": "Cryo",
  "weapon": "Bow",
  "rarity": 5,
  "region": null,
  "affiliation": "Wandering Heroine",
  "birthday": "April 4",
  "constellation": "Nora Fortis",
  "released": "2021-09-01",
  "talents": {
   "normal": "Rapid Fire",
   "skill": "Frozen Wilds",
   "burst": "Prophecies of Dawn"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Crystal Marrow",
   "localSpecialtySource": "Found on Yashiori Island",
   "worldBoss": "Crystalline Bloom",
   "worldBossSource": "Dropped by Lv.30+ Cryo Hypostases",
   "common": [
    "Spectral Husk",
    "Spectral Heart",
    "Spectral Nucleus"
   ],
   "commonSource": "Dropped by Specters"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Molten Moment",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "needs_update",
   "talentPriority": "Burst > Skill > Normal Attack",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [],
   "weapons": [],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.5"
   }
  }
 },
 {
  "id": "anastasya",
  "name": "Anastasya",
  "title": "Frostcrown Revival",
  "element": "Cryo",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Court of the Pale Star",
  "birthday": "December 22",
  "constellation": "Autocratrix Anastasis",
  "released": "2026-12-15",
  "talents": {
   "normal": "The Dawn Beyond the Everwinter",
   "skill": "Polestar's Divine Judgment",
   "burst": "To the New World"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Fairy Wormwood",
   "localSpecialtySource": "Found in Teplo Oasis",
   "worldBoss": "Shattered Stability Anchor",
   "worldBossSource": "Dropped by Lv. 30+ Wavebinders",
   "common": [
    "Chimeric Core",
    "Symbiotic Chimeric Nucleus",
    "Prime Chimeric Nexus"
   ],
   "commonSource": "Dropped by Aberrant Chimeric Monsters"
  },
  "talentBooks": {
   "set": "Charity",
   "domain": "Domain of Mastery: Contemplation",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Effulgent Illusion's Crown",
   "source": "Lv. 70+ Matrix of Eternally Transcendent Algorithms"
  },
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "charlotte",
  "name": "Charlotte",
  "title": "Lens of Verity",
  "element": "Cryo",
  "weapon": "Catalyst",
  "rarity": 4,
  "region": "Fontaine",
  "affiliation": "The Steambird",
  "birthday": "April 10",
  "constellation": "Hualina Veritas",
  "released": "2023-11-07",
  "talents": {
   "normal": "Cool-Color Capture",
   "skill": "Framing: Freezing Point Composition",
   "burst": "Still Photo: Comprehensive Confirmation"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Beryl Conch",
   "localSpecialtySource": "Found in Salacia Plain",
   "worldBoss": "\"Tourbillon Device\"",
   "worldBossSource": "Dropped by Lv. 30+ Experimental Field Generators",
   "common": [
    "Meshing Gear",
    "Mechanical Spur Gear",
    "Artificed Dynamic Gear"
   ],
   "commonSource": "Dropped by Clockwork Meka"
  },
  "talentBooks": {
   "set": "Justice",
   "domain": "Domain of Mastery: Admonishing Engraving",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Lightless Silk String",
   "source": "Lv. 70+ All-Devouring Narwhal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill >> Normal Attack",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Grants a teamwide ATK% buff for 12s and a marginal increase to Charlotte's personal damage. Highly incentivises using her Burst every rotation, even if her healing is not necessary."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "While the HP% stat is wasted on Charlotte, she can provide a useful team ATK% buff due to her off-field Skill damage."
    },
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "Provides a decent bonus to Charlotte's healing, while also converting it into additional damage via Bubble detonations."
    },
    {
     "label": "4pc Blizzard Strayer",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "In teams that can maintain Cryo or Frozen aura, this set allows Charlotte to build more offensive stats and to very reliably proc Favonius Codex's passive without a CRIT Rate Circlet."
    },
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "Good for Charlotte's personal damage, as her Hold Skill is her strongest Talent damage-wise. Works especially well if she is buffed by Shenhe's Icy Quill."
    },
    {
     "label": "4pc Maiden Beloved",
     "sets": [
      "Maiden Beloved"
     ],
     "note": "Charlotte's healing is quite substantial already, making this set excessive in many cases. It is often better to equip sets that provide some other utility."
    }
   ],
   "weapons": [
    {
     "label": "Prototype Amber",
     "weapons": [
      "Prototype Amber"
     ],
     "note": "Charlotte's best weapon for healing by a large margin."
    },
    {
     "label": "Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "Recommended alternative to Prototype Amber."
    },
    {
     "label": "Thrilling Tales of Dragon Slayers (TTDS)",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "Only usable in scenarios with very low ER requirements."
    },
    {
     "label": "Kagura's Verity",
     "weapons": [
      "Kagura's Verity"
     ],
     "note": "The best weapon for buffing Charlotte's Skill, as she makes good use of its passive, assuming her ER requirements are already met. Its CRIT DMG and DMG Bonus synergize well with Shenhe's Icy Quill."
    },
    {
     "label": "Offensive Catalysts",
     "weapons": [
      "Lost Prayer to the Sacred Winds",
      "Cashflow Supervision",
      "The Widsith",
      "Blackcliff Agate",
      "Solar Pearl",
      "Memory of Dust",
      "Skyward Atlas",
      "Flowing Purity"
     ],
     "note": "Tome of the Eternal Flow, Lost Prayer to the Sacred Winds, Cashflow Supervision, The Widsith, Blackcliff Agate, Solar Pearl, Memory of Dust, Skyward Atlas, Flowing Purity"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.7"
   }
  }
 },
 {
  "id": "chongyun",
  "name": "Chongyun",
  "title": "Frozen Ardor",
  "element": "Cryo",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Liyue",
  "affiliation": "Tianheng Thaumaturges",
  "birthday": "September 7",
  "constellation": "Nubis Caesor",
  "released": "2020-09-15",
  "talents": {
   "normal": "Demonbane",
   "skill": "Spirit Blade: Chonghua's Layered Frost",
   "burst": "Spirit Blade: Cloud-Parting Star"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Cor Lapis",
   "localSpecialtySource": "Found under cliffs in Liyue",
   "worldBoss": "Hoarfrost Core",
   "worldBossSource": "Dropped by Lv. 30+ Cryo Regisvines",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dvalin's Sigh",
   "source": "Lv. 70+ Stormterror"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige (4NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Chongyun can use 4NO to provide a teamwide ATK% buff with his Burst. He almost always holds 4NO in Forward Melt and Freeze teams. He can also use 4NO to allow Bennett to run another set like 4pc Instructor. Chongyun on 4NO sacrifices some personal damage for a much valued contribution to team damage."
    },
    {
     "label": "4pc Gilded Dreams (4GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Provided that Chongyun is able to Melt his Burst, 4GD is viable due to the EM and ATK%. However, it is not significantly better than the other options and may not be Resin-efficient to farm if you don't also need pieces of Deepwood Memories."
    },
    {
     "label": "4pc Lavawalker (4LW)",
     "sets": [
      "Lavawalker"
     ],
     "note": "4LW is a strong choice for Reverse Melt teams, but is not recommended to farm unless you are also farming 4pc Crimson Witch of Flames for another character."
    }
   ],
   "weapons": [
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "is Chongyun's most recommended weapon due to its teamwide ATK% buff, despite its inconsistent uptime. While it offers slightly lower personal damage than Serpent Spine, it offers higher overall team damage."
    },
    {
     "label": "Beacon of the Reed Sea",
     "weapons": [
      "Beacon of the Reed Sea"
     ],
     "note": "One of the best weapons for Chongyun's personal damage due to its CRIT Rate secondary stat and ATK% passive. Its passive is conditional, but rather easy to trigger. However, other characters may take better advantage of this weapon."
    },
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "is another strong choice for personal damage. If possible, Chongyun should stack its passive prior to combat by waiting on-field for 20s. If Serpent Spine is contested among your characters, using another weapon on Chongyun is likely better for your overall damage."
    },
    {
     "label": "Sacrificial Greatsword",
     "weapons": [
      "Sacrificial Greatsword"
     ],
     "note": "allows Chongyun to proc his A4 Passive in the first rotation and fit a second Skill use if necessary e.g., to generate Energy in solo Cryo scenarios. However, even with Sacrificial Greatsword, it may not be feasible to use his Skill twice due to Chongyun's short rotations. However, it can still permit more flexible team rotations, fully cover Chongyun's ER requirements, and generate more Cryo Part"
    },
    {
     "label": "Sacrificial Greatsword",
     "weapons": [
      "Sacrificial Greatsword"
     ],
     "note": "is on par with Lithic Blade for the first rotation, but performs sl"
    },
    {
     "label": "Lithic Blade",
     "weapons": [
      "Lithic Blade"
     ],
     "note": "is a competitive option when it has at least 2 stacks on its passive (requiring at least one teammate from Liyue). It allows Chongyun to deal slightly more damage than with Redhorn Stonethresher."
    },
    {
     "label": "Redhorn Stonethresher",
     "weapons": [
      "Redhorn Stonethresher"
     ],
     "note": "As a stat stick, Redhorn Stonethresher is comparable to Sacrificial Greatsword and Lithic Blade. It is not worth pulling this weapon solely for Chongyun."
    },
    {
     "label": "Akuoumaru",
     "weapons": [
      "Akuoumaru"
     ],
     "note": "can be a good option to increase Chongyun's Burst damage in Melt teams. The Burst DMG Bonus it provides if the team's combined Burst cost is 240 is equivalent to Lithic Blade at 2 stacks."
    },
    {
     "label": "Luxurious Sea-Lord",
     "weapons": [
      "Luxurious Sea-Lord"
     ],
     "note": "R5 Luxurious Sea-Lord grants hefty amounts of ATK% and Burst DMG Bonus. It is Chongyun's best free-to-play option if you have it. The fish aesthetic is also fun."
    },
    {
     "label": "Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "Chongyun's best free-to-play option in Melt teams if you start the rotation with his Skill and can Melt his Burst. Mailed Flower provides a good EM secondary stat and an additional EM and ATK boost from its passive."
    },
    {
     "label": "Bloodtainted Greatsword",
     "weapons": [
      "Bloodtainted Greatsword"
     ],
     "note": "Free-to-play option if Chongyun is able to Melt his Burst. Both Claymores have an EM secondary stat; Bloodtainted Greatsword has decent uptime with its DMG% uptime and has a welcome EM secondary stat."
    },
    {
     "label": "Blackcliff Slasher",
     "weapons": [
      "Blackcliff Slasher"
     ],
     "note": "is a free-to-play option available to purchase with Starglitter. Its damage is respectable, but other options with similar availability deal comparable or greater damage. It is not recommended to purchase Blackcliff Slasher solely for Chongyun."
    },
    {
     "label": "Prototype Archaic",
     "weapons": [
      "Prototype Archaic"
     ],
     "note": "can be used if you have nothing else, since it is the only permanent free-to-play option worth using. However, all other options mentioned are better in terms of damage or team utility."
    },
    {
     "label": "Favonius Greatsword",
     "weapons": [
      "Favonius Greatsword"
     ],
     "note": "lags behind in terms of Chongyun's personal damage, but it lowers his team's ER requirements. As such, his teammates can invest into more offensive stats, which can lead to higher damage output."
    },
    {
     "label": "Skyward Pride",
     "weapons": [
      "Skyward Pride"
     ],
     "note": "may seem like a good option since it has a high Base ATK, provides both ER, and slightly buffs DMG%. However, in practice, it is often worse than the other options; this is especially true if Bennett is on the team."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "3.5"
   }
  }
 },
 {
  "id": "citlali",
  "name": "Citlali",
  "title": "Obsidian Opalstar",
  "element": "Cryo",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Natlan",
  "affiliation": "Mictlan",
  "birthday": "January 20",
  "constellation": "Patina Anavatlaca",
  "released": "2024-12-31",
  "talents": {
   "normal": "Shadow-Stealing Spirit Vessel",
   "skill": "Dawnfrost Darkstar",
   "burst": "Edict of Entwined Splendor"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Quenepa Berry",
   "localSpecialtySource": "Found on Coatepec Mountain",
   "worldBoss": "Talisman of the Enigmatic Land",
   "worldBossSource": "Dropped by Lv. 30+ Wayward Hermetic Spiritspeakers",
   "common": [
    "Juvenile Fang",
    "Seasoned Fang",
    "Tyrant's Fang"
   ],
   "commonSource": "Dropped by Natlan Saurians"
  },
  "talentBooks": {
   "set": "Kindling",
   "domain": "Domain of Mastery: Myriad Illusions",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Denial and Judgment",
   "source": "Lv. 70+ The Knave"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "Citlali's best set, providing a 40% DMG Bonus buff whenever she triggers a reaction. It needs some planning to make sure she triggers the right reaction. However, since this set's buff for the same Element does not stack when two members of the team use it, Citlali will sometimes use a different set."
    },
    {
     "label": "4pc Tenacity of the Millelith / 4pc Noblesse Oblige",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Citlali easily triggers its passive with Itzpapa's Opal Fire state. Although its ATK% buff is weaker and less universal than 4pc Scroll's DMG% buff, it can be used when another character uses Scroll. Noblesse Oblige provides the same buff but less shield HP, and is often already used by another character on her team."
    },
    {
     "label": "4pc Archaic Petra",
     "sets": [
      "Archaic Petra"
     ],
     "note": "An alternative buffing set when run with Xilonen. Citlali will pick up Xilonen's Crystallize shards. Her best option after Scroll if a Geo unit is on her team."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Another viable option to run in teams with Xilonen who is already on Scroll. Note that due to Instructor's lower 4-star stats, Citlali will have a hard time meeting her ER requirements and/or building a good shield."
    }
   ],
   "weapons": [
    {
     "label": "5★ Starcaller's Watch",
     "weapons": [
      "Starcaller's Watch"
     ],
     "note": "Citlali's best weapon, providing high EM to herself and an easy-to-trigger DMG% buff to the on-fielder in the team."
    },
    {
     "label": "3★ Thrilling Tales of Dragon Slayers",
     "weapons": [
      "Thrilling Tales of Dragon Slayers"
     ],
     "note": "Her best weapon after Starcaller's Watch in general. This weapon provides a strong ATK% buff for your ATK-scaling DPS. Make sure to use Citlali right before your desired DPS unit's field time."
    },
    {
     "label": "4★ Wandering Evenstar",
     "weapons": [
      "Wandering Evenstar"
     ],
     "note": "This weapon's passive synergizes with Citlali's EM stat. It provides a teamwide Flat ATK buff but is generally behind TTDS unless there is a rotational issue or lack of a dedicated on-field DPS."
    },
    {
     "label": "5★ A Thousand Floating Dreams",
     "weapons": [
      "A Thousand Floating Dreams"
     ],
     "note": "Providing high EM and a minor teamwide EM buff, this weapon is viable, though not better than TTDS for Citlali when buffing ATK-scaling teammates."
    },
    {
     "label": "4★ Favonius Codex",
     "weapons": [
      "Favonius Codex"
     ],
     "note": "Provides Energy for the whole team, but not worth it unless there are no ATK scalers on her team and you do not own Starcaller's Watch."
    },
    {
     "label": "4★ Mappa Mare, Sacrificial Fragments, 3★ Magic Guide",
     "weapons": [
      "Mappa Mare",
      "Sacrificial Fragments",
      "Magic Guide"
     ],
     "note": "These EM stat-sticks can be used when you lack the above options."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.4"
   }
  }
 },
 {
  "id": "diona",
  "name": "Diona",
  "title": "Kätzlein Cocktail",
  "element": "Cryo",
  "weapon": "Bow",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "The Cat's Tail",
  "birthday": "January 18",
  "constellation": "Feles",
  "released": "2020-11-11",
  "talents": {
   "normal": "Kätzlein Style",
   "skill": "Icy Paws",
   "burst": "Signature Mix"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Calla Lily",
   "localSpecialtySource": "Found near lakes",
   "worldBoss": "Hoarfrost Core",
   "worldBossSource": "Dropped by Lv. 30+ Cryo Regisvines",
   "common": [
    "Firm Arrowhead",
    "Sharp Arrowhead",
    "Weathered Arrowhead"
   ],
   "commonSource": "Dropped by Hilichurl Shooters"
  },
  "talentBooks": {
   "set": "Freedom",
   "domain": "Domain of Mastery: Frosted Altar",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Shard of a Foul Legacy",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Character Level ≥ Skill ≥ Burst",
   "talentOrder": [
    [
     "skill",
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc NO is Diona's default set for ATK-scaling DPS teammates if no one else on the team can hold it. Often, if the team has another support, they can hold 4pc NO instead and let Diona hold one of the options below."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll is a viable option for teammates who care about Elemental DMG% buffs. While Diona cannot make full use of the 4pc set, a 12% Elemental DMG buff is better than nothing."
    },
    {
     "label": "4pc Song of Days Past (SoDP)",
     "sets": [
      "Song of Days Past"
     ],
     "note": "4pc SoDP is another option if a teammate can hold 4pc NO. While Diona doesn't have the greatest healing, she can still use it to buff on-field DPS teammates."
    },
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "4pc TotM is only a viable option in Stellar-Conduct, Stellar Swirl, and Superconduct teams, or in teams where Cryo Swirl can trigger."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "In teams with Dendro damage (direct or from Bloom-related reactions), Diona can hold 4pc Deepwood Memories."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "allows Diona to provide an additional 120 EM buff to her team at the expense of her shield strength and healing."
    }
   ],
   "weapons": [
    {
     "label": "4★ Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "is Diona's default weapon option. One copy is given for free after defeating Dvalin in the Mondstadt Archon Quest."
    },
    {
     "label": "4★ Sacrificial Bow",
     "weapons": [
      "Sacrificial Bow"
     ],
     "note": "improves Diona's ability to battery Cryo teammates. In teams where Diona can take the field twice per rotation, it also allows for higher shield uptime."
    },
    {
     "label": "5★ Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "provides a nice EM and ATK% buff to the team when its passive activates. Diona also appreciates its high ER secondary stat."
    },
    {
     "label": "4★ Breezeborne Refrain",
     "weapons": [
      "Breezeborne Refrain"
     ],
     "note": "is a weapon banner-exclusive 4-star Bow that Diona can use to grant the team Stellar Glimmer DMG Bonus. Diona can easily activate its passive every rotation with her Elemental Skill. Its passive also helps her reach her ER requirements."
    },
    {
     "label": "5★ Silvershower Heartstrings",
     "weapons": [
      "Silvershower Heartstrings"
     ],
     "note": "maximizes Diona's HP thanks to its secondary stat and passive. Diona can consistently maintain 2 Remedy stacks with her Skill use and Burst healing."
    },
    {
     "label": "3★ Recurve Bow",
     "weapons": [
      "Recurve Bow"
     ],
     "note": "is randomly found in chests in Mondstadt."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "escoffier",
  "name": "Escoffier",
  "title": "Tasteful Excellence",
  "element": "Cryo",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Fontaine",
  "birthday": "June 8",
  "constellation": "Dulciaria Structura",
  "released": "2025-05-06",
  "talents": {
   "normal": "Kitchen Skills",
   "skill": "Low-Temperature Cooking",
   "burst": "Scoring Cuts"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Beryl Conch",
   "localSpecialtySource": "Found in Salacia Plain",
   "worldBoss": "Secret Source Airflow Accumulator",
   "worldBossSource": "Dropped by Lv. 30+ Secret Source Automaton: Overseer Device",
   "common": [
    "Meshing Gear",
    "Mechanical Spur Gear",
    "Artificed Dynamic Gear"
   ],
   "commonSource": "Dropped by Clockwork Meka"
  },
  "talentBooks": {
   "set": "Justice",
   "domain": "Domain of Mastery: Admonishing Engraving",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Eroded Horn",
   "source": "Lv. 70+ Lord of Eroded Primal Fire"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Golden Troupe",
     "sets": [
      "Golden Troupe"
     ],
     "note": "is Escoffier's default set for personal damage. However, it is rarely the optimal option in terms of team DPS because 4pc support sets usually perform better overall."
    },
    {
     "label": "4pc Blizzard Strayer",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "can situationally perform slightly better than 4pc Golden Troupe when facing Freezable opponents. Against enemies that cannot be Frozen, however, it loses out on 20% CRIT Rate and thus performs significantly worse, making it overall less consistent than 4pc Golden Troupe."
    }
   ],
   "weapons": [
    {
     "label": "5★ Symphonist of Scents",
     "weapons": [
      "Symphonist of Scents"
     ],
     "note": "Escoffier's Best-in-Slot weapon by a significant margin. Symphonist provides both plenty of CRIT for her and an ATK% buff for herself and the active character whenever she heals. This requires Escoffier to use her Elemental Burst."
    },
    {
     "label": "5★ Fractured Halo",
     "weapons": [
      "Staff of Homa",
      "Lumidouce Elegy"
     ],
     "note": ", Calamity Queller, Staff of Homa, Lumidouce ElegyGreat 5-star Polearms that perform above the rest thanks to their secondary stats and useful passives."
    },
    {
     "label": "Calamity Queller",
     "weapons": [
      "Calamity Queller"
     ],
     "note": "is a slightly stronger option when there's a lack of ATK% or ATK-related"
    },
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is an underwhelming option for Escoffier's personal damage, but it can be used in teams where the Energy from its passive is needed, in particular with teammates who have limited particle generation. If Escoffier's ER requirements are high, it also helps her meet her ER requirements more easily."
    },
    {
     "label": "4★ Frostbreath",
     "weapons": [
      "Frostbreath"
     ],
     "note": "is a Battle-Pass Polearm alternative to Favonius Lance if teammates require Energy. However, its passive's Energy regeneration does not affect Escoffier as the wielder."
    },
    {
     "label": "4★ Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "Escoffier's best 4-star weapon. At high refinements in single-target scenarios, it outperforms some 5-star Polearms. Its high CRIT Rate secondary stat can make it hard to build around."
    },
    {
     "label": "4★ Sacrificer's Staff",
     "weapons": [
      "Sacrificer's Staff"
     ],
     "note": "is a 4-star fantastic option for Escoffier if available, performing slightly worse than Deathmatch at equal refinements. Its passive buffs her ATK and grants her ER. She can maintain max stacks indefinitely after the first 3 hits of her Elemental Skill."
    },
    {
     "label": "5★ CRIT Rate Polearms",
     "weapons": [
      "Crimson Moon's Semblance",
      "Staff of the Scarlet Sands",
      "Disaster and Remorse"
     ],
     "note": "Primordial Jade Winged-Spear, Crimson Moon's Semblance, Staff of the Scarlet Sands, Disaster and Remorse"
    },
    {
     "label": "5★ Engulfing Lightning",
     "weapons": [
      "Engulfing Lightning"
     ],
     "note": "'s performance heavily depends on Escoffier's ER requirements. It is on par with her best 5-star options at high ER requirements but performs only similarly to her 4-star options at low ER requirements. Its massive ER stat lets her easily meet her ER needs."
    },
    {
     "label": "4★ Prospector's Drill, Mountain-Bracing Bolt",
     "weapons": [
      "Prospector's Drill",
      "Mountain-Bracing Bolt"
     ],
     "note": "These limited banner 4-star weapons are decent options at high refinements; however, getting refinements on them can be challenging since they are only available through the weapon banner."
    },
    {
     "label": "4★ Prospector's Shovel",
     "weapons": [
      "Prospector's Shovel"
     ],
     "note": "is Escoffier's more recommended accessible weapon. It provides good ATK stats. Its passive is useless, so you only need to forge one copy."
    },
    {
     "label": "4★ Blackcliff Pole",
     "weapons": [
      "Blackcliff Pole"
     ],
     "note": "is one of Escoffier's best accessible weapons, although by a small margin even when you don't account for its passive. Unless this weapon is already owned or the other alternatives are inaccessible, it's not recommended to purchase this weapon."
    },
    {
     "label": "5★ Skyward Spine",
     "weapons": [
      "Skyward Spine"
     ],
     "note": "is only recommended if Escoffier faces high ER requirements. In such scenarios, its high ER secondary stat and Base ATK allow it to perform on par with other 5-star stat sticks."
    },
    {
     "label": "4★ Missive Windspear, Tamayuratei no Ohanashi, Wavebreaker's Fin",
     "weapons": [
      "Missive Windspear",
      "Tamayuratei no Ohanashi",
      "Wavebreaker's Fin"
     ],
     "note": "and Tamayuratei no Ohanashi are event 4-star weapons. Missive performs slightly better on average due to Tamayuratei's limited 10s uptime. However, Tamayuratei's ER secondary stat helps Escoffier reach her ER requirements easier. Wavebreaker's Fin performs similarly due to its high Base ATK."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "eula",
  "name": "Eula",
  "title": "Dance of the Shimmering Wave",
  "element": "Cryo",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "October 25",
  "constellation": "Aphros Delos",
  "released": "2021-05-18",
  "talents": {
   "normal": "Favonius Bladework - Edel",
   "skill": "Icetide Vortex",
   "burst": "Glacial Illumination"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Dandelion Seed",
   "localSpecialtySource": "Found at Mondstadt gates",
   "worldBoss": "Crystalline Bloom",
   "worldBossSource": "Dropped by Lv.30+ Cryo Hypostases",
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Dragon Lord's Crown",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Elemental Burst ≥ Normal Attack > Elemental Skill",
   "talentOrder": [
    [
     "burst",
     "normal"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Pale Flame (PF)",
     "sets": [
      "Pale Flame"
     ],
     "note": "Eula's Best-in-Slot artifact set, developed with her kit in mind. She can easily maintain two stacks and the 18% ATK until her Burst detonation. Her C2 is not necessary for the set to function well."
    },
    {
     "label": "4pc Emblem of Severed Fate (EoSF)",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "Eula's relatively high ER needs and emphasis on Elemental Burst damage make this a serviceable set for her. Just like the 2pc combinations, use whichever has better substats."
    }
   ],
   "weapons": [
    {
     "label": "Song of Broken Pines",
     "weapons": [
      "Song of Broken Pines"
     ],
     "note": "Eula's signature weapon. Boasts the highest Base ATK in the game as well as a Physical DMG% substat, with an additional team buff to top it off. Its ATK% buff is helpful while the Attack SPD less so; however, with certain teammates or higher refinements, it can help Eula achieve more Lightfall stacks."
    },
    {
     "label": "Beacon of the Reed Sea",
     "weapons": [
      "Beacon of the Reed Sea"
     ],
     "note": "Provides high Base ATK, a large amount of CRIT Rate, and ATK% through its passive. It can be Eula's best weapon for consistent damage, assuming you are able to proc both parts of the passive. In turn, the second part makes shielders less synergistic in her teams. Song of Broken Pines can still be better in Raiden teams and damage per screenshot showcases."
    },
    {
     "label": "Wolf's Gravestone",
     "weapons": [
      "Wolf's Gravestone"
     ],
     "note": "A massive ATK stat stick, situationally outperforming the above weapons with its passive active."
    },
    {
     "label": "The Unforged",
     "weapons": [
      "The Unforged"
     ],
     "note": "Similar to Wolf's Gravestone, but with a more consistent passive. Its passive synergizes well with a shielder, though changing teams purposely to utilize it is not recommended."
    },
    {
     "label": "Skyward Pride",
     "weapons": [
      "Skyward Pride"
     ],
     "note": "Offers a high Base ATK and a respectable amount of ER. Its passive deals non-negligible damage, scaling off the stats Eula builds. Can make artifact farming more difficult since Energy Recharge substats lose value with this weapon."
    },
    {
     "label": "Redhorn Stonethresher",
     "weapons": [
      "Redhorn Stonethresher"
     ],
     "note": "Mostly a CRIT DMG stat stick. While Eula does have innate DEF% buffs in her kit, it is not worth maximizing DEF for this passive. Ultimately held back by its low Base ATK unless Bennett is used."
    },
    {
     "label": "Serpent Spine",
     "weapons": [
      "Serpent Spine"
     ],
     "note": "The quintessential 4-star Claymore, offering CRIT Rate and additional DMG% to top it off. A shielder may be necessary to maintain stacks on its passive."
    },
    {
     "label": "Akuoumaru",
     "weapons": [
      "Akuoumaru"
     ],
     "note": "'s high ATK stats and Burst DMG% in its passive allow it to compete with other 4-star weapons. Its overall performance depends on refinements and teammates."
    },
    {
     "label": "Luxurious Sea-Lord",
     "weapons": [
      "Luxurious Sea-Lord"
     ],
     "note": "A free event weapon and Eula's strongest F2P (Free-to-Play) option, also providing ATK% and Burst DMG%."
    },
    {
     "label": "Prototype Archaic",
     "weapons": [
      "Prototype Archaic"
     ],
     "note": "A craftable Claymore that can be used if the above weapons are not available."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "3.8"
   }
  }
 },
 {
  "id": "freminet",
  "name": "Freminet",
  "title": "Yearning for Unseen Depths",
  "element": "Cryo",
  "weapon": "Claymore",
  "rarity": 4,
  "region": "Fontaine",
  "affiliation": "Hotel Bouffes d'ete",
  "birthday": "September 24",
  "constellation": "Automaton",
  "released": "2023-09-05",
  "talents": {
   "normal": "Flowing Eddies",
   "skill": "Pressurized Floe",
   "burst": "Shadowhunter's Ambush"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Romaritime Flower",
   "localSpecialtySource": "Found in Salacia Plain",
   "worldBoss": "Artificed Spare Clockwork Component — Coppelius",
   "worldBossSource": "Dropped by Lv. 30+ \"Icewind Suite\"",
   "common": [
    "Transoceanic Pearl",
    "Transoceanic Chunk",
    "Xenochromatic Crystal"
   ],
   "commonSource": "Dropped by Fontemer Aberrants"
  },
  "talentBooks": {
   "set": "Justice",
   "domain": "Domain of Mastery: Admonishing Engraving",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Worldspan Fern",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill DPS: Skill > Normal Attack >>> Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "normal"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": "Skill DPS",
   "artifacts": [
    {
     "label": "4pc Blizzard Strayer (BS)",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "4pc BS is one of Freminet's best artifact sets in his Cryo Skill DPS playstyle, even with lower Freeze aura uptime due to Shatter."
    },
    {
     "label": "4pc Golden Troupe (GT)",
     "sets": [
      "Golden Troupe"
     ],
     "note": "4pc GT is another top pick if you can consistently execute 5-6 casts of Level 0 Shattering Pressure in a rotation. It performs on par with 2pc set combinations if Freminet executes only 4 casts."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc MH is a great option in teams with Furina; however, it is marginally worse than 4pc BS and 4pc GT if Freminet holds Serpent Spine or another weapon with a CRIT Rate secondary stat."
    },
    {
     "label": "4pc Pale Flame (PF)",
     "sets": [
      "Pale Flame"
     ],
     "note": "4pc PF is still a good option for Cryo Freminet due to its 4-piece set effect and his Physical Normal Attacks during Skill downtime. It performs as well as the 2pc set combinations below."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "2pc Bonuses: Golden Troupe, Blizzard Strayer, ATK%, EM"
    },
    {
     "label": "4pc Pale Flame (PF)",
     "sets": [
      "Pale Flame"
     ],
     "note": "4pc PF is one of Freminet's best artifact sets in his Physical Skill DPS playstyle, even in teams with Furina. Its value diminishes if Freminet wields a weapon with an ATK% secondary stat, such as Tidal Shadow."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc Marechaussee Hunter is a top pick for Freminet in teams with Furina. However, 4pc PF outperforms if he holds Serpent Spine or another weapon with a CRIT Rate secondary stat."
    },
    {
     "label": "4pc Blizzard Strayer (BS)",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "4pc BS can still be a decent pick in teams with off-field Cryo and Hydro application. However, it usually performs worse than or on par with 2pc set combinations listed below."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Golden Troupe"
     ],
     "note": "2pc Bonuses: Physical DMG Bonus, Golden Troupe, ATK%, EM"
    },
    {
     "label": "4pc Long Night's Oath (LNO)",
     "sets": [
      "Long Night's Oath"
     ],
     "note": "4pc LNO is Freminet's unequivocal best-in-slot artifact set in any Plunging Attack DPS team. Other options perform roughly 10% worse."
    },
    {
     "label": "4pc Pale Flame (PF)",
     "sets": [
      "Pale Flame"
     ],
     "note": "4pc PF is the second-best artifact set for Freminet's Physical Plunging Attack DPS playstyle."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "4pc MH can be a viable alternative to 4pc LNO in Plunging Attack DPS teams with Furina. In Physical teams, 4pc PF is often still better."
    }
   ],
   "weapons": [
    {
     "label": "5",
     "weapons": [
      "Fang of the Mountain King"
     ],
     "note": "★ A Thousand Blazing Suns, Fang of the Mountain KingA Thousand Blazing Suns and Fang of the Mountain King are Freminet's best 5-star options in both of his Skill DPS playstyles. They offer fantastic stats and relevant passives. At R1, they are roughly 10% better than his best 4-star options."
    },
    {
     "label": "Other 5",
     "weapons": [
      "Redhorn Stonethresher",
      "The Unforged",
      "Verdict",
      "Wolf's Gravestone"
     ],
     "note": "★ ClaymoresBeacon of the Reed Sea, Redhorn Stonethresher, The Unforged, Verdict, Wolf's Gravestone"
    },
    {
     "label": "4★ Fruitful Hook",
     "weapons": [
      "Fruitful Hook"
     ],
     "note": "at high refinements is a solid option in Freminet's Plunging Attack DPS teams."
    },
    {
     "label": "4★ Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "R5 Mailed Flower is consistently Freminet's third-best 4-star option in all his playstyles with his best 4pc artifact sets. If you managed to obtain it during Version 3.5, it can be a decent option if you wish to save billets by avoiding Tidal Shadow."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna III\""
   }
  }
 },
 {
  "id": "ganyu",
  "name": "Ganyu",
  "title": "Plenilune Gaze",
  "element": "Cryo",
  "weapon": "Bow",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Yuehai Pavilion",
  "birthday": "December 2",
  "constellation": "Sinae Unicornis",
  "released": "2021-01-12",
  "talents": {
   "normal": "Liutian Archery",
   "skill": "Trail of the Qilin",
   "burst": "Celestial Shower"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Qingxin",
   "localSpecialtySource": "Found in Jueyun Karst",
   "worldBoss": "Hoarfrost Core",
   "worldBossSource": "Dropped by Lv. 30+ Cryo Regisvines",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Diligence",
   "domain": "Domain of Mastery: Heart of the Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Shadow of the Warrior",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack ≥ Burst > Skill (Freeze)",
   "talentOrder": [
    [
     "normal",
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Blizzard Strayer",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": ""
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": ""
    },
    {
     "label": "4pc Wanderer's Troupe",
     "sets": [
      "Wanderer's Troupe"
     ],
     "note": ""
    },
    {
     "label": "4pc Shimenawa's Reminiscence",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": ""
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": ""
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": ""
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": ""
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": ""
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "grants Ganyu a DMG Bonus to her Elemental Burst based on her Energy Recharge."
    }
   ],
   "weapons": [
    {
     "label": "The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "In Triple Cryo teams, Ganyu is able to get all 3 stacks of this weapon's ATK buff. Its Charged Attack DMG Bonus, as well as CRIT DMG secondary stat, are greatly appreciated."
    },
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "A strong CRIT DMG stat stick with an additional 20% DMG Bonus. Depending on the build, an ATK% Circlet may be a viable option to make up for its low Base ATK."
    },
    {
     "label": "Polar Star",
     "weapons": [
      "Polar Star"
     ],
     "note": "An amazing bow that gives a 12% DMG Bonus to Skill and Burst damage, as well as an ATK% buff, stacking up to 48%. Ganyu can easily maintain this weapon's full passive. Note that it may be difficult to build around due to its CRIT Rate secondary stat."
    },
    {
     "label": "Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "A decent stat stick that gives a high amount of CRIT DMG, alongside a 20% ATK buff. Its Normal Attack DMG Bonus is, however, of no use for Ganyu."
    },
    {
     "label": "Astral Vulture's Crimson Plumage",
     "weapons": [
      "Astral Vulture's Crimson Plumage"
     ],
     "note": "Despite Ganyu being unable to activate this weapon's ATK% buff, its Charged Attack and Elemental Burst DMG Bonus, alongside a CRIT DMG secondary stat, make it a very powerful option."
    },
    {
     "label": "Amos' Bow",
     "weapons": [
      "Amos' Bow"
     ],
     "note": "A nice ATK% stat stick that comes with a Charged Attack DMG Bonus that increases with the distance between Ganyu and her enemies."
    },
    {
     "label": "The Daybreak Chronicles",
     "weapons": [
      "The Daybreak Chronicles"
     ],
     "note": "This weapon, aside from a high CRIT DMG secondary stat, also provides a 60% DMG Bonus to Elemental Skills and Bursts, but requires Ganyu to spend as little field time as possible."
    },
    {
     "label": "Prototype Crescent",
     "weapons": [
      "Prototype Crescent"
     ],
     "note": "A good craftable weapon. Its 72% ATK buff at R5 is extremely valuable in Freeze teams; however, it performs significantly worse if the enemy lacks a weak spot, which prevents the activation of this weapon's passive."
    },
    {
     "label": "Song of Stillness",
     "weapons": [
      "Song of Stillness"
     ],
     "note": "Another craftable weapon, from the Fontaine series, that performs excellently. A healer is required to activate its passive."
    },
    {
     "label": "Range Gauge",
     "weapons": [
      "Range Gauge"
     ],
     "note": "A gacha weapon that performs well with a healer, giving a nice ATK% buff and a DMG Bonus. However, refinements may be hard to acquire."
    },
    {
     "label": "Scion of the Blazing Sun",
     "weapons": [
      "Scion of the Blazing Sun"
     ],
     "note": "A Battle Pass weapon that, aside from a CRIT Rate stat, also applies a powerful debuff on the enemies via its Sunfire Arrow, making them take more damage from Charged Attacks."
    },
    {
     "label": "The Viridescent Hunt",
     "weapons": [
      "The Viridescent Hunt"
     ],
     "note": "Another Battle Pass weapon. It provides additional grouping. However, the CRIT Rate secondary stat can result in overcapping due to the amount of CRIT Rate Ganyu gets from other sources."
    },
    {
     "label": "Astral Vulture's Crimson Plumage",
     "weapons": [
      "Astral Vulture's Crimson Plumage"
     ],
     "note": "By far Ganyu's best 5-star weapon. It offers high Base ATK, a large amount of CRIT DMG, along with a Charged Attack and Elemental Burst DMG Bonus."
    },
    {
     "label": "Hunter's Path",
     "weapons": [
      "Hunter's Path"
     ],
     "note": "An extremely strong option for Melt Ganyu. It provides a huge amount of CRIT Rate, as well as a flat Charged Attack DMG Bonus. Note that due to the limited amount of damage instances buffed by its passive, this weapon performs slightly worse in AoE scenarios."
    },
    {
     "label": "The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "Even though usually Ganyu only gets 1 stack of this weapon's passive, it's enough to be comparable to Hunter's Path. It also provides a large amount of CRIT DMG and a decent amount of ATK%."
    },
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "Provides a huge amount of CRIT DMG, and a DMG% buff that requires Ganyu to stay close to her enemies, which is not usually a problem. Its low Base ATK can be compensated for by Bennett's buff."
    },
    {
     "label": "Amos' Bow",
     "weapons": [
      "Amos' Bow"
     ],
     "note": "gives a large amount of ATK% and a Charged Attack DMG Bonus, increasing the longer Ganyu's arrows spend flying."
    },
    {
     "label": "Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "A respectable stat stick offering a high CRIT DMG secondary stat in addition to a 20% ATK increase. However, the Normal Attack DMG Bonus is useless for Ganyu."
    },
    {
     "label": "Polar Star",
     "weapons": [
      "Polar Star"
     ],
     "note": "This weapon offers a nice CRIT Rate secondary stat, a 12% DMG Bonus to Skill and Burst, and a 48% ATK increase, which Ganyu has no problems maintaining. With Bennett's buff, the ATK% from this weapon is of less value."
    },
    {
     "label": "Skyward Harp",
     "weapons": [
      "Skyward Harp"
     ],
     "note": "is a nice stat stick, giving a nice amount of CRIT Rate and CRIT DMG. Its passive also has a chance of inflicting an extra attack that deals Physical damage."
    },
    {
     "label": "Prototype Crescent",
     "weapons": [
      "Prototype Crescent"
     ],
     "note": "is a strong craftable option that falls behind Hamayumi if the passive cannot be activated (i.e. the enemy does not have a weak spot)."
    },
    {
     "label": "Hamayumi",
     "weapons": [
      "Hamayumi"
     ],
     "note": "An extremely strong option for Melt. Note that to maximize its passive, it requires Ganyu to not use her Burst, which creates an anti-synergy with 4pc Shimenawa."
    },
    {
     "label": "Scion of the Blazing Sun",
     "weapons": [
      "Scion of the Blazing Sun"
     ],
     "note": "A Battle Pass weapon that offers CRIT Rate as its main stat and inflicts a potent Heartsearer debuff on enemies, increasing the damage they receive from Charged Attacks."
    },
    {
     "label": "The Viridescent Hunt",
     "weapons": [
      "The Viridescent Hunt"
     ],
     "note": "A Battle Pass weapon providing a CRIT Rate secondary stat and grouping, which may be useful depending on the scenario or build."
    },
    {
     "label": "The First Great Magic",
     "weapons": [
      "The First Great Magic"
     ],
     "note": "is Ganyu's best option in Freeze teams as an off-field DPS or support, due to the nice amount of ATK% and CRIT DMG it provides."
    },
    {
     "label": "Polar Star",
     "weapons": [
      "Polar Star"
     ],
     "note": "Despite Ganyu being unable to snapshot most of the ATK% buffs Polar Star offers in her off-field playstyle, it is still an amazing choice for its CRIT Rate secondary stat, and the unconditional 12% increase to Skill and Burst damage."
    },
    {
     "label": "Thundering Pulse",
     "weapons": [
      "Thundering Pulse"
     ],
     "note": "is a good stat stick, giving CRIT DMG and an unconditional 20% ATK increase."
    },
    {
     "label": "Aqua Simulacra",
     "weapons": [
      "Aqua Simulacra"
     ],
     "note": "is another great choice as it provides a large amount of CRIT DMG and a 20% DMG Bonus, which Ganyu has no problems maintaining, as it requires being close to the enemies. In addition, the DMG Bonus still remains active when Ganyu is off-field."
    },
    {
     "label": "Amos' Bow",
     "weapons": [
      "Amos' Bow"
     ],
     "note": "While Ganyu's off-field playstyle does not use the Charged Attack DMG Bonus from Amos' Bow, it is still a good stat stick that gives a large amount of ATK%."
    },
    {
     "label": "The Daybreak Chronicles",
     "weapons": [
      "The Daybreak Chronicles"
     ],
     "note": "gives Ganyu a massive 60% DMG Bonus for Bursts, Skills, and Normal Attacks, and encourages Ganyu to spend less time on-field."
    },
    {
     "label": "Elegy for the End",
     "weapons": [
      "Elegy for the End"
     ],
     "note": "In teams where Ganyu serves as a Melt enabler, this weapon provides a valuable ATK and EM buff to the on-field DPS, and its ER secondary stat helps with Ganyu's own ER requirements."
    },
    {
     "label": "Song of Stillness",
     "weapons": [
      "Song of Stillness"
     ],
     "note": "is a craftable bow that provides a nice DMG Bonus after receiving healing; therefore, a healer is a requirement to trigger this weapon's effect."
    },
    {
     "label": "Alley Hunter",
     "weapons": [
      "Alley Hunter"
     ],
     "note": "This weapon's unique passive encourages Ganyu to spend as much time off-field as possible, which synergizes with her off-field playstyle."
    },
    {
     "label": "Fading Twilight",
     "weapons": [
      "Fading Twilight"
     ],
     "note": "was featured as an event weapon in Version 2.7. It gives a"
    },
    {
     "label": "The Viridescent Hunt",
     "weapons": [
      "The Viridescent Hunt"
     ],
     "note": "a Battle Pass weapon, provides a respectable amount of CRIT Rate. Note that in order to summon the Cyclone, which attracts nearby enemies, Ganyu needs to be on-field."
    },
    {
     "label": "Mouun's Moon",
     "weapons": [
      "Mouun's Moon"
     ],
     "note": "provides a large Elemental Burst DMG Bonus, which makes it a good option for teams where Ganyu focuses on her off-field damage."
    },
    {
     "label": "Favonius Warbow",
     "weapons": [
      "Favonius Warbow"
     ],
     "note": "lowers the ER requirements of Ganyu's entire team, making it a good option for Burst-intensive teams, at the cost of Ganyu's personal damage."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna IV\""
   }
  }
 },
 {
  "id": "kaeya",
  "name": "Kaeya",
  "title": "Frostwind Swordsman",
  "element": "Cryo",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "November 30",
  "constellation": "Pavo Ocellus",
  "released": "2020-09-15",
  "talents": {
   "normal": "Ceremonial Bladework",
   "skill": "Frostgnaw",
   "burst": "Glacial Waltz"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Calla Lily",
   "localSpecialtySource": "Found near lakes",
   "worldBoss": "Hoarfrost Core",
   "worldBossSource": "Dropped by Lv. 30+ Cryo Regisvines",
   "common": [
    "Treasure Hoarder Insignia",
    "Silver Raven Insignia",
    "Golden Raven Insignia"
   ],
   "commonSource": "Dropped by Treasure Hoarders"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Spirit Locket of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill >> Normal Attack",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ],
    [
     "normal"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Blizzard Strayer (BS)",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "Kaeya's best set for personal damage against Frozen enemies. It can also perform decently in Mono Cryo teams if he does not run a support set."
    },
    {
     "label": "4pc Emblem of Severed Fate (EoSF)",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "Kaeya's best generalist set for personal damage that works in all team archetypes. 4pc EoSF is his recommended set in non-Burning Melt teams. It can compete with 4pc BS at high ER requirements in Freeze teams, although this is a rare scenario."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "Performs well in Reverse Melt playstyle with its mixture of ATK% and EM stats."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": ""
    },
    {
     "label": "4pc Unfinished Reverie (UR)",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "Niche but strong artifact sets. With Furina, 4pc MH beats 4pc BS if the enemies cannot be Frozen as long as Kaeya stays on-field to gain the set's effect before casting his Burst to snapshot the CRIT Rate buff."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc NO is often Kaeya's preferred set for team DPS. For Kaeya's personal damage, 4pc NO performs similarly to 2pc mixed sets."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll can substitute 4pc NO if someone is already holding it or if Kaeya's teammates do not scale with ATK. Note that Kaeya can only trigger the 12% DMG buff as he cannot enter the Nightsoul's Blessing state."
    },
    {
     "label": "4pc Archaic Petra (AP)",
     "sets": [
      "Archaic Petra"
     ],
     "note": "4pc AP is a niche set in a team with a Geo character. Picking up a Cryo shard in Mono Cryo teams gives 35% Cryo DMG Bonus to Kaeya and his teammates, which makes the set extremely valuable for the entire team's performance. Picking up other Elemental shards (often Pyro shards) does not increase Kaeya's damage, but the team buff is well worth it."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "Another buffing set to use for Kaeya's Melt support playstyle. However, it can be difficult to meet his ER requirements with Instructor's 4-star artifact statlines."
    }
   ],
   "weapons": [
    {
     "label": "5★ Mistsplitter Reforged",
     "weapons": [
      "Mistsplitter Reforged"
     ],
     "note": "Kaeya's overall best-in-slot for personal damage in Freeze and Mono Cryo teams, even when only being able to get 1 stack for the passive via his Burst (not accounting for teammates that have infusion like C6 Bennett or Chongyun). However, the difference in team DPS may not be as impactful compared to other options as Kaeya's damage contribution is quite modest in his teams."
    },
    {
     "label": "5★ Azurelight, Absolution",
     "weapons": [
      "Azurelight",
      "Absolution"
     ],
     "note": "Two other good CRIT DMG Swords that only perform slightly behind Mistsplitter. Similar to Mistsplitter, Kaeya cannot utilize the full passive of these weapons."
    },
    {
     "label": "Other 5★ CRIT Swords",
     "weapons": [
      "Light of Foliar Incision",
      "Splendor of Tranquil Waters",
      "Haran Geppaku Futsu",
      "Primordial Jade Cutter"
     ],
     "note": "Uraku Misugiri, Light of Foliar Incision, Splendor of Tranquil Waters, Haran Geppaku Futsu, Primordial Jade Cutter"
    },
    {
     "label": "5★ Summit Shaper, Skyward Blade",
     "weapons": [
      "Summit Shaper",
      "Skyward Blade"
     ],
     "note": "Viable options that perform better than the 4-star Swords in certain scenarios. Summit Shaper is decent in Freeze teams where the lack of ATK buffs is favorable to the weapon. Skyward Blade is useful if Kaeya's ER requirements are high."
    },
    {
     "label": "5★ Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "While Freedom-Sworn's EM secondary stat is useless in Freeze or Forward Melt teams, it provides team buffs that make it still worthwhile to use."
    },
    {
     "label": "4★ Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Kaeya's most notable 4-star option. It reduces both his and other party members' ER requirements, which can make it optimal in some teams for team DPS. It also helps to meet his own ER needs that he could not meet otherwise."
    },
    {
     "label": "4★ Moonweaver's Dawn",
     "weapons": [
      "Moonweaver's Dawn"
     ],
     "note": "is a freely obtained weapon from a Nod-Krai World Quest, and its copies are only obtained from exclusive weapon banners. At R1, it performs slightly worse than R5 Finale of the Deep without needing healing to activate its passive. At higher refinements, Moonweaver's Dawn becomes one of Kaeya's top options, surpassing many 5-star ones."
    },
    {
     "label": "4★ Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "requires healing to clear its Bond of Life (BoL) in order to give Kaeya a Flat ATK buff. It ranks as one of Kaeya's best 4-star Swords when the conditions are met, but it still remains a fine option even when its BoL cannot be cleared."
    },
    {
     "label": "3★ Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "A free-to-play option that is only viable if you can maintain Kaeya's HP above 90%. If you cannot, it is a terrible candidate due to its low Base ATK."
    },
    {
     "label": "4★ Amenoma Kageuchi, Fleuve Cendre Ferryman",
     "weapons": [
      "Amenoma Kageuchi",
      "Fleuve Cendre Ferryman"
     ],
     "note": "Acceptable options to use when Kaeya's ER requirements are high and Favonius Sword is not available. However, they lack the teamwide utility that Favonius Sword gives, and their damage output is not competitive compared to the aforementioned Swords."
    },
    {
     "label": "5★ Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "has stellar performance and is Kaeya's best-in-slot option in Reverse Melt teams thanks to its high CRIT Rate stat and useful ATK buff from its passive."
    },
    {
     "label": "5★ Mistsplitter Reforged",
     "weapons": [
      "Mistsplitter Reforged"
     ],
     "note": "Mistsplitter is still one of Kaeya's top performing Swords in Reverse Melt. With C6 Bennett or Chongyun, Kaeya can have 2 stacks thanks to their Elemental Infusions. Otherwise, he can only get 1 stack."
    },
    {
     "label": "Other 5★ CRIT Swords",
     "weapons": [
      "Light of Foliar Incision",
      "Splendor of Tranquil Waters",
      "Haran Geppaku Futsu",
      "Absolution",
      "Azurelight"
     ],
     "note": "Uraku Misugiri, Light of Foliar Incision, Splendor of Tranquil Waters, Haran Geppaku Futsu, Absolution, Azurelight"
    },
    {
     "label": "5★ Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "is a good option in Reverse Melt teams for personal damage. It also buffs teammates with ATK% and DMG% buffs, so it can be notable for team performance."
    },
    {
     "label": "4★ Wolf-Fang",
     "weapons": [
      "Wolf-Fang"
     ],
     "note": "One of Kaeya's top 4-star choices for Reverse Melt teams. While Kaeya can only maintain some stacks of the weapon passive before he swaps out, the buff duration is fairly long and lasts for his whole Burst at 8s baseline."
    },
    {
     "label": "4★ Moonweaver's Dawn",
     "weapons": [
      "Moonweaver's Dawn"
     ],
     "note": "is a freely obtained weapon from a Nod-Krai World Quest, and its copies are only obtained from exclusive weapon banners. At R1, it performs slightly worse than Wolf-Fang. At higher refinements, Moonweaver's Dawn becomes one of Kaeya's top options, surpassing many 5-star ones."
    },
    {
     "label": "4★ EM Swords",
     "weapons": [
      "Toukabou Shigure",
      "Xiphos' Moonlight"
     ],
     "note": "Iron Sting, Toukabou Shigure, Xiphos' Moonlight"
    },
    {
     "label": "4★ Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "Kaeya's most notable 4-star option. It reduces both his and other party members' ER requirements, which can make it optimal in some teams for team DPS. It also helps to meet his own ER needs that he could not meet otherwise."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna II\" (6.1)"
   }
  }
 },
 {
  "id": "kamisatoayaka",
  "name": "Kamisato Ayaka",
  "title": "Frostflake Heron",
  "element": "Cryo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Inazuma",
  "affiliation": "Yashiro Commission",
  "birthday": "September 28",
  "constellation": "Grus Nivis",
  "released": "2021-07-21",
  "talents": {
   "normal": "Kamisato Art: Kabuki",
   "skill": "Kamisato Art: Hyouka",
   "burst": "Kamisato Art: Soumetsu"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Sakura Bloom",
   "localSpecialtySource": "Found on Narukami Island",
   "worldBoss": "Perpetual Heart",
   "worldBossSource": "Dropped by Lv. 30+ Perpetual Mechanical Arrays",
   "common": [
    "Old Handguard",
    "Kageuchi Handguard",
    "Famed Handguard"
   ],
   "commonSource": "Dropped by Nobushi"
  },
  "talentBooks": {
   "set": "Elegance",
   "domain": "Domain of Mastery: Thundering Valley",
   "entrance": "Violet Court",
   "region": "Inazuma",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Bloodjade Branch",
   "source": "Lv. 70+ Azhdaha"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Normal Attack > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "normal"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Blizzard Strayer",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "(BS)4pc Blizzard Strayer is Ayaka's best set on paper because of its powerful statline. However, its performance is unreliable and highly variable as it requires enemies to have a Cryo or Freeze aura. Some enemies cannot have Cryo or Freeze auras due to their being Bosses or having innate Elemental auras. Nonetheless, 4pc BS is still the ideal option in Mono Cryo teams."
    },
    {
     "label": "4pc Marechaussee Hunter",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "(MH)4pc Marechaussee Hunter is Ayaka's recommended artifact set for most content when Furina is on the team. While the 4pc effect cannot stack while Ayaka is off-field, it can fully stack before her Elemental Burst snapshots her stats if Furina and a healer are present. This results in a powerful 36% CRIT Rate and 15% Normal and Charged Attack DMG buff, regardless of enemy content."
    }
   ],
   "weapons": [
    {
     "label": "Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "and Haran Geppaku Futsu have high CRIT Rate stats, which can make i"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.8"
   }
  }
 },
 {
  "id": "layla",
  "name": "Layla",
  "title": "Fantastical Evening Star",
  "element": "Cryo",
  "weapon": "Sword",
  "rarity": 4,
  "region": "Sumeru",
  "affiliation": "Rtawahist",
  "birthday": "December 19",
  "constellation": "Luscinia",
  "released": "2022-11-18",
  "talents": {
   "normal": "Sword of the Radiant Path",
   "skill": "Nights of Formal Focus",
   "burst": "Dream of the Star-Stream Shaker"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Nilotpala Lotus",
   "localSpecialtySource": "Found at water bodies in Sumeru",
   "worldBoss": "Perpetual Caliber",
   "worldBossSource": "Dropped by Lv. 30+ Aeonblight Drakes",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Ingenuity",
   "domain": "Domain of Mastery: Witticism",
   "entrance": "Steeple of Ignorance",
   "region": "Sumeru",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mirror of Mushin",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill ≥ Character Level > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "Layla's general Best-in-Slot set. It provides the strongest shield by a large margin alongside a high-uptime partywide ATK% buff. It is recommended to obtain this set via the Artifact Strongbox."
    },
    {
     "label": "4pc Blizzard Strayer",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "Layla's strongest option for personal damage in Freeze and Mono Cryo teams. The added CRIT Rate allows for more HP% and CRIT DMG, improving both her shield and damage. Additionally, it helps her reliably proc Favonius Sword's passive."
    },
    {
     "label": "4pc Emblem of Severed Fate",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "4pc Emblem packs a substantial Burst DMG Bonus while also accommodating Layla's ER requirements, which can be fairly high. The set is also not reliant on specific teams."
    },
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc Noblesse is essentially a worse 4pc Tenacity for Layla - it has less uptime on its ATK% buff, has a much weaker shield, and does not significantly improve her personal damage. Use this if you don't have a 4pc Tenacity set available."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "provides a sizable teamwide EM buff if Layla triggers a reaction while on-field (typically with her Skill cast). However, its 4-star stats will result in a significantly weaker shield."
    },
    {
     "label": "4pc Deepwood Memories",
     "sets": [
      "Deepwood Memories"
     ],
     "note": "Layla can hold this set in Dendro teams if there is no other user, since she can maintain its effect with her Skill and Burst. However, she can struggle to apply the RES Shred in AoE."
    }
   ],
   "weapons": [
    {
     "label": "Key of Khaj-Nisut",
     "weapons": [
      "Key of Khaj-Nisut"
     ],
     "note": "The best weapon for Layla's Shield Absorption due to its massive HP% secondary stat. It also performs decently well damage-wise, making it still useful in off-field DPS builds."
    },
    {
     "label": "The Dockhand's Assistant",
     "weapons": [
      "The Dockhand's Assistant"
     ],
     "note": "The next best option for Layla's shield. Refinements are not necessary as its passive is useless."
    },
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "A strong supportive option, as its passive provides valuable team Energy and helps fulfill Layla's ER requirement."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "While Freedom-Sworn's EM stat is useless for Layla, it can provide strong buffs in teams such as Vapemelt. However, Layla may struggle to trigger its buffs if she has a Cryo teammate, and she cannot trigger it at all in Mono Cryo teams."
    },
    {
     "label": "ER% Swords",
     "weapons": [
      "Skyward Blade",
      "Festering Desire",
      "Fleuve Cendre Ferryman"
     ],
     "note": "Sacrificial Sword, Skyward Blade, Festering Desire, Fleuve Cendre Ferryman"
    },
    {
     "label": "Sword of Narzissenkreuz",
     "weapons": [
      "Sword of Narzissenkreuz"
     ],
     "note": "This weapon's passive can deal Pneuma- or Ousia-aligned damage; Layla can notably use its Ousia form to deactivate Coppelius' Cryo shield. It is otherwise useless for her."
    },
    {
     "label": "Primordial Jade Cutter",
     "weapons": [
      "Primordial Jade Cutter"
     ],
     "note": "Layla's general Best-in-Slot for damage, with the added benefit of an HP% buff from its passive. However, this weapon can lead to an excess of CRIT Rate if used with 4pc Blizzard Strayer."
    },
    {
     "label": "Uraku Misugiri",
     "weapons": [
      "Uraku Misugiri"
     ],
     "note": "Second-best damage option, as even without its full passive it performs slightly ahead of Harbinger of Dawn. It is not necessary to run a Geo unit solely to activate the full passive effect."
    },
    {
     "label": "Harbinger of Dawn",
     "weapons": [
      "Harbinger of Dawn"
     ],
     "note": "Easily obtainable 3-star weapon that performs similarly or even surpasses most of Layla's 5-star options if its passive is maintained. Its HP requirement is relatively easy to fulfill due to Layla's strong shield and low field time requirement. However, its performance drops significantly if she does take damage."
    },
    {
     "label": "CRIT Swords",
     "weapons": [
      "Haran Geppaku Futsu",
      "Light of Foliar Incision",
      "Wolf-Fang"
     ],
     "note": "Mistsplitter Reforged, Haran Geppaku Futsu, Light of Foliar Incision, Wolf-Fang"
    },
    {
     "label": "Splendor of Tranquil Waters",
     "weapons": [
      "Splendor of Tranquil Waters"
     ],
     "note": "Splendor is usually comparable to other CRIT weapons since Layla cannot effectively use its passive by herself. If its passive can be activated (via Furina), Splendor's performance will surpass even that of Jade Cutter; however, Furina may be a better user for this weapon."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.6"
   }
  }
 },
 {
  "id": "lohen",
  "name": "Lohen",
  "title": "Sharpened Arrowhead",
  "element": "Cryo",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "April 3",
  "constellation": "Lepus Miles",
  "released": "2026-06-09",
  "talents": {
   "normal": "Spear of Favonius — Broken Oath",
   "skill": "Unforeseen Strike",
   "burst": "Manifest Judgment"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Etherwing Moth",
   "localSpecialtySource": "Found on Windrest Peak and Temple of Space",
   "worldBoss": "Prismatic Severed Tail",
   "worldBossSource": "Dropped by Lv. 30+ Radiant Moongeckos",
   "common": [
    "Firm Arrowhead",
    "Sharp Arrowhead",
    "Weathered Arrowhead"
   ],
   "commonSource": "Dropped by Hilichurl Shooters"
  },
  "talentBooks": {
   "set": "Resistance",
   "domain": "Domain of Mastery: Frozen Abyss",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Tuesday",
    "Friday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Knight",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc A Day Carved From Rising Winds (Rising Winds)",
     "sets": [
      "A Day Carved From Rising Winds"
     ],
     "note": "In almost all of his playstyles and team archetypes, Lohen's best-in-slot artifact set is 4pc Rising Winds. Farm this set."
    },
    {
     "label": "4pc Shimenawa's Reminiscence (SR)",
     "sets": [
      "Shimenawa's Reminiscence"
     ],
     "note": "4pc Shimenawa's Reminiscence is Lohen's second-best artifact set (except in Freeze teams). He can trigger the 4-piece set bonus at the beginning of his field time. Note that Lohen will rarely use his Burst due to the Energy drain."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "is slightly better than 4pc Rising Winds in Burnmelt teams. Despite this, unless you have a spare set lying around, 4pc Rising Winds is a much better option to farm. The DPS difference is equivalent to only a couple substats, and Lohen should hold 4pc Rising Winds in any other team archetype."
    },
    {
     "label": "4pc Marechaussee Hunter, 4pc Blizzard Strayer",
     "sets": [
      "Marechaussee Hunter",
      "Blizzard Strayer"
     ],
     "note": "4pc Marechaussee Hunter (with Furina) and 4pc Blizzard Strayer are Lohen's runner-up artifact set options in Freeze teams."
    }
   ],
   "weapons": [
    {
     "label": "5★ Disaster and Remorse",
     "weapons": [
      "Disaster and Remorse"
     ],
     "note": "is Lohen's best-in-slot Polearm. Its passive is tailor-made to maximize the damage from every part of his kit."
    },
    {
     "label": "5★ Primordial Jade Winged-Spear",
     "weapons": [
      "Primordial Jade Winged-Spear"
     ],
     "note": "is one of Lohen's runner-up weapon options. He quickly reaches the maximum number of stacks with his Normal and Charged Attack combos."
    },
    {
     "label": "5★ Crimson Moon's Semblance",
     "weapons": [
      "Crimson Moon's Semblance"
     ],
     "note": "is another one of Lohen's runner-up weapon options, thanks to its stats."
    },
    {
     "label": "5★ Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "In Burnmelt and Reverse Melt teams, Staff of the Scarlet Sands (SoSS) is a solid option due to its passive. In other teams, R1 SoSS performs on par with R5 Deathmatch. With SoSS in the aforementioned Melt teams, an EM Sands performs better than an ATK% Sands."
    },
    {
     "label": "Other 5★ Polearms",
     "weapons": [
      "Lumidouce Elegy",
      "Symphonist of Scents",
      "Calamity Queller",
      "Fractured Halo",
      "Bloodsoaked Ruins"
     ],
     "note": "Staff of Homa, Lumidouce Elegy, Symphonist of Scents, Calamity Queller, Fractured Halo, Bloodsoaked Ruins"
    },
    {
     "label": "4★ Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "is Lohen's default 4-star option. It performs slightly worse in multi-target scenarios, but it is still his best overall 4-star option."
    },
    {
     "label": "4★ Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "is a solid option in Burnmelt and Reverse Melt teams with at least 3 characters of different Elements, where it performs on par with Deathmatch at equal refinements."
    },
    {
     "label": "4★ Blackcliff Pole",
     "weapons": [
      "Blackcliff Pole"
     ],
     "note": "underperforms compared to Deathmatch in single-target scenarios. It performs on par with Ballad of the Fjords without consideration of either's passive."
    },
    {
     "label": "Blackcliff Pole",
     "weapons": [
      "Blackcliff Pole"
     ],
     "note": "fares better in multi-wave content since its passive is relevant after def"
    },
    {
     "label": "4★ Sacrificer's Staff",
     "weapons": [
      "Sacrificer's Staff"
     ],
     "note": "is a competitive gacha-exclusive option for Lohen, performing similarly to Deathmatch at equal refinements."
    },
    {
     "label": "4★ Prospector's Drill",
     "weapons": [
      "Prospector's Drill"
     ],
     "note": "performs on par with Deathmatch at equal refinements in teams where Lohen can be healed."
    },
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "In teams where Lohen comprises a smaller share of the team's overall damage (e.g. a Forward Melt team with Durin, Nicole, and Citlali), Favonius Lance may compete with Deathmatch in team DPS. It allows Lohen's teammates to invest more into offensive stats by lowering their ER requirements."
    },
    {
     "label": "4★ Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "can be a decent option in Burnmelt or Reverse Melt teams since there should be a stable-enough Pyro aura to maintain its passive. At R5, it is only slightly worse than R1 Deathmatch in such teams."
    },
    {
     "label": "4★ Missive Windspear, Tamayuratei no Ohanashi",
     "weapons": [
      "Missive Windspear",
      "Tamayuratei no Ohanashi"
     ],
     "note": "and Tamayuratei no Ohanashi are Lohen's best \"technically free\" 4-star options, obtainable only in Versions 3.1 and 5.4, respectively."
    },
    {
     "label": "3★ White Tassel",
     "weapons": [
      "White Tassel"
     ],
     "note": "R5 White Tassel is Lohen's best permanently free option. It can be found in chests in Liyue."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "mika",
  "name": "Mika",
  "title": "Coordinates of Clear Frost",
  "element": "Cryo",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Knights of Favonius",
  "birthday": "August 11",
  "constellation": "Palumbus",
  "released": "2023-03-21",
  "talents": {
   "normal": "Spear of Favonius - Arrow's Passage",
   "skill": "Starfrost Swirl",
   "burst": "Skyfeather Song"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Wolfhook",
   "localSpecialtySource": "Found in Wolvendom",
   "worldBoss": "Pseudo-Stamens",
   "worldBossSource": "Dropped by Lv. 30+ Setekh Wenut",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Mirror of Mushin",
   "source": "Lv. 70+ Shouki no Kami, the Prodigal"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst ≥ Skill",
   "talentOrder": [
    [
     "burst",
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "Assuming Mika's teammates can take advantage of the ATK% buff, 4pc Noblesse is Mika's best option due to its strong supporting capabilities. The 4pc effect's 12s duration perfectly matches the 12s duration of Mika's Skill buffs."
    },
    {
     "label": "4pc Ocean-Hued Clam",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "Aside from his initial Burst cast, Mika does not provide teamwide healing, which prevents him from maximizing 4pc Clam's damage potential. While Mika's own Physical damage buffs do not affect 4pc Clam's damage, Physical RES Shred (e.g., Superconduct, Eula's Hold Skill) does. A viable option if there is already a 4pc Noblesse holder on the team."
    },
    {
     "label": "4pc Song of Days Past",
     "sets": [
      "Song of Days Past"
     ],
     "note": "is a viable option for its 2pc Healing Bonus and 4pc Additive Base DMG Bonus. However, it is generally not recommended to farm since it is not available in the strongbox and its domain is relatively Resin-inefficient."
    },
    {
     "label": "4pc The Exile",
     "sets": [
      "The Exile"
     ],
     "note": "does not refund Energy for Mika, but it helps the rest of the team. As a 4-star set, it gives fewer stats compared to a 5-star set. However, this is generally not an issue since Mika is not a stat-hungry unit. If necessary, a 5-star ER Sands or CRIT Rate Circlet as an off-piece will suffice."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "One of the most recommended options since its passive lowers the ER require"
    },
    {
     "label": "Dialogues of the Desert Sages",
     "weapons": [
      "Dialogues of the Desert Sages"
     ],
     "note": "If Favonius Lance is not necessary for the team, Desert Sages is one of Mika's best weapon options."
    },
    {
     "label": "Rightful Reward",
     "weapons": [
      "Rightful Reward"
     ],
     "note": "is a craftable option if Favonius Lance is not necessary a"
    },
    {
     "label": "Prototype Starglitter",
     "weapons": [
      "Prototype Starglitter"
     ],
     "note": "A craftable ER stat stick if the above options are not available."
    },
    {
     "label": "Black Tassel",
     "weapons": [
      "Black Tassel"
     ],
     "note": "Provides slightly more HP% than Desert Sages but lacks any ER or Energy gener"
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "4.6"
   }
  }
 },
 {
  "id": "odette",
  "name": "Odette",
  "title": "Swirling Snow",
  "element": "Cryo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Korolevskiy Troupe",
  "birthday": "February 20",
  "constellation": "Cygnus Olor",
  "released": "2026-08-11",
  "talents": {
   "normal": "Snow Swan Variation",
   "skill": "Adagio: Phantom Night Dancers",
   "burst": "Presto: Bluebird Finale"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Frostfairy Flower",
   "localSpecialtySource": "Found near Snezhnograd",
   "worldBoss": "Unscorched Blossom Branch",
   "worldBossSource": "Dropped by Lv. 30+ Immortal Constructs",
   "common": [
    "Ethereal Glimmershard",
    "Ethereal Crystal",
    "Ethereal Crystalscale Stone"
   ],
   "commonSource": "Dropped by Fae of Crystalline Flesh"
  },
  "talentBooks": {
   "set": "Charity",
   "domain": "Domain of Mastery: Contemplation",
   "entrance": "Relics of the Fallen Grace",
   "region": "Snezhnaya",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Twisted Withered Branch",
   "source": "Lv. 70+ Il Dottore"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill >> Level 90 ≥ Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Heart of the Furnace (HotF)",
     "sets": [
      "Heart of the Furnace"
     ],
     "note": "Generally one of her best options if the team does not have other suitable holders."
    },
    {
     "label": "4pc Disenchantment in Deep Shadow (DDS)",
     "sets": [
      "Disenchantment in Deep Shadow"
     ],
     "note": "A more damage oriented set for Stellar-Conduct teams, usually optimal if the team already has a good HotF user."
    },
    {
     "label": "4pc A Day Carved From Rising Winds / 4pc Blizzard Strayer",
     "sets": [
      "A Day Carved From Rising Winds"
     ],
     "note": "A placeholder option if you already have a set on standby and there is already a HotF user."
    },
    {
     "label": "4pc Tenacity of the Millelith",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "An alternative option for team DPS if buffing teamwide members outpaces Odette's personal damage in teams with another HotF user."
    }
   ],
   "weapons": [
    {
     "label": "Whitelake Frostfeather",
     "weapons": [
      "Whitelake Frostfeather"
     ],
     "note": "Odette's signature weapon. It buffs her Stellar Glimmer damage while also refunding Energy; however, since Odette typically skips her Burst before C4, the Energy refund is not particularly useful until then."
    },
    {
     "label": "5★ CRIT Swords",
     "weapons": [
      "Absolution",
      "Primordial Jade Cutter",
      "Uraku Misugiri",
      "Light of Foliar Incision",
      "Mistsplitter Reforged",
      "Haran Geppaku Futsu",
      "Athame Artis",
      "Splendor of Tranquil Waters"
     ],
     "note": "Azurelight, Absolution, Primordial Jade Cutter, Uraku Misugiri, Light of Foliar Incision, Mistsplitter Reforged, Haran Geppaku Futsu, Athame Artis, Light Bearing Moonshard, Splendor of Tranquil Waters, Summit Shaper"
    },
    {
     "label": "Exaiphanes Blade",
     "weapons": [
      "Exaiphanes Blade"
     ],
     "note": "Typically used on Cryo Traveler, but can be a good stat stick if it is unused."
    },
    {
     "label": "Aquila Favonia",
     "weapons": [
      "Aquila Favonia"
     ],
     "note": "A solid choice due to its high base ATK and unconditional ATK% passive."
    },
    {
     "label": "Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "The best 4 star weapon for Odette if you can clear the BoL, and remains one of her best 4-star weapons even if BoL cannot be cleared."
    },
    {
     "label": "Emberwell",
     "weapons": [
      "Emberwell"
     ],
     "note": "Outperforms Finale of the Deep only if BoL is left uncleared and the weapon's passive is active. If BoL is cleared, Finale of the Deep performs much better; if Emberwell's passive is not active, it noticeably underperforms."
    },
    {
     "label": "Heretic's Molten Blade",
     "weapons": [
      "Heretic's Molten Blade"
     ],
     "note": "A decent option due to the nature of her Elemental Skill teleporting you to the enemy. While the passive is lost once you swap off, the damage from Coda at Dawn's Tolling while on-field is a significant part of her personal damage."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.0"
   }
  }
 },
 {
  "id": "qiqi",
  "name": "Qiqi",
  "title": "Icy Resurrection",
  "element": "Cryo",
  "weapon": "Sword",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Bubu Pharmacy",
  "birthday": "March 3",
  "constellation": "Pristina Nola",
  "released": "2020-09-15",
  "talents": {
   "normal": "Ancient Sword Art",
   "skill": "Adeptus Art: Herald of Frost",
   "burst": "Adeptus Art: Preserver of Fortune"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Violetgrass",
   "localSpecialtySource": "Found near cliffs in Liyue",
   "worldBoss": "Hoarfrost Core",
   "worldBossSource": "Dropped by Lv. 30+ Cryo Regisvines",
   "common": [
    "Divining Scroll",
    "Sealed Scroll",
    "Forbidden Curse Scroll"
   ],
   "commonSource": "Dropped by samachurls"
  },
  "talentBooks": {
   "set": "Prosperity",
   "domain": "Domain of Mastery: Altar of Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Tail of Boreas",
   "source": "Lv. 70+ Wolf of the North"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Tenacity of the Millelith (TotM)",
     "sets": [
      "Tenacity of the Millelith"
     ],
     "note": "4pc TotM is a good buffing set with ATK-scaling teammates. However, if Qiqi is C6 in Stellar-Conduct teams, 4pc Noblesse Oblige may be preferred to let another teammate hold 4pc TotM instead."
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll gives a teamwide 12% DMG Bonus to the Element with which Qiqi triggers a reaction. In teams without an ATK-scaling DPS or where 4pc TotM is already in use, this set can be a decent alternative."
    },
    {
     "label": "4pc Instructor",
     "sets": [
      "Instructor"
     ],
     "note": "grants the team 120 EM for 8s if Qiqi triggers an Elemental Reaction while on-field."
    },
    {
     "label": "4pc Noblesse Oblige (NO)",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "4pc NO is a good alternative to 4pc TotM in teams where Qiqi uses her Burst every rotation. However, this may extend the rotation or lead to unfeasible ER requirements in most teams, making 4pc NO undesirable."
    },
    {
     "label": "4pc Ocean-Hued Clam (OHC)",
     "sets": [
      "Ocean-Hued Clam"
     ],
     "note": "4pc OHC is an option in teams where Qiqi has more field time. Qiqi can easily max out the upper limit of the Sea-Dyed Foam's healing absorption to deal 27,000 AoE Physical damage every 3.5s. In teams with an Electro character, the damage from the Sea-Dyed Foam increases thanks to Superconduct's Physical RES Shred."
    },
    {
     "label": "4pc Song of Days Past (SoDP)",
     "sets": [
      "Song of Days Past"
     ],
     "note": "4pc SoDP is another buffing set that records the amount of healing done and converts it into an Additive DMG Bonus. However, the buffs from this set may be used up fast in multi-target combat or by the wrong teammate."
    }
   ],
   "weapons": [
    {
     "label": "Favonius Sword",
     "weapons": [
      "Favonius Sword"
     ],
     "note": "is the best option for decreasing both Qiqi's and her teammates' ER requirements. Qiqi requires some CRIT Rate investment to consistently trigger Favonius's passive."
    },
    {
     "label": "Freedom-Sworn",
     "weapons": [
      "Freedom-Sworn"
     ],
     "note": "'s passive gives a teamwide Normal Attack, Charged Attack, and Plunging Attack DMG Bonus and ATK%. Qiqi needs to trigger two reactions to proc this passive, which may be difficult in some teams."
    },
    {
     "label": "Key of Khaj-Nisut",
     "weapons": [
      "Key of Khaj-Nisut"
     ],
     "note": "provides a large teamwide EM buff, which can make it a strong option for team damage in Melt teams. Qiqi can build HP% main stats to increase the passive at the cost of her healing output."
    },
    {
     "label": "Peak Patrol Song",
     "weapons": [
      "Peak Patrol Song"
     ],
     "note": "gives an Elemental DMG% buff based on the wearer's DEF. This can be an option for teams that deal a lot of Elemental damage. Qiqi should build some DEF (up to 3200) to maximize the passive, which is easier thanks to her high Base DEF. Make sure Qiqi performs at least 2 Normal Attacks to activate this weapon's passive."
    },
    {
     "label": "Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "is a craftable weapon from Fontaine. It offers the most ATK% for a 4-star weapon. Qiqi can easily trigger the first part of its passive."
    },
    {
     "label": "Azurelight",
     "weapons": [
      "Azurelight"
     ],
     "note": "ⓘ, Summit Shaper ⓘ, Aquila Favonia ⓘThese 5-star weapons have high total ATK. But, they are only worth using if you have them available and do not want to waste billets crafting Finale of the Deep."
    },
    {
     "label": "Other ATK% Swords",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "If you have no billets for Finale of the Deep, other ATK% Swords can be used. However, Finale of the Deep is generally a better weapon."
    },
    {
     "label": "Xiphos Moonlight",
     "weapons": [
      "Xiphos' Moonlight"
     ],
     "note": "gives ER% to the entire team based on Qiqi's EM. Qiqi should build EM main stats to maximize this passive. However, Favonius Sword is generally a better choice."
    },
    {
     "label": "Sacrificial Sword",
     "weapons": [
      "Sacrificial Sword"
     ],
     "note": "is no longer needed for full uptime on Qiqi's Skill, thanks to her Witch's Revelation Passive."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "\"Luna VIII\""
   }
  }
 },
 {
  "id": "rosaria",
  "name": "Rosaria",
  "title": "Thorny Benevolence",
  "element": "Cryo",
  "weapon": "Polearm",
  "rarity": 4,
  "region": "Mondstadt",
  "affiliation": "Church of Favonius",
  "birthday": "January 24",
  "constellation": "Spinea Corona",
  "released": "2021-04-06",
  "talents": {
   "normal": "Spear of the Church",
   "skill": "Ravaging Confession",
   "burst": "Rites of Termination"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Valberry",
   "localSpecialtySource": "Found on Stormbearer Mountains",
   "worldBoss": "Hoarfrost Core",
   "worldBossSource": "Dropped by Lv. 30+ Cryo Regisvines",
   "common": [
    "Recruit's Insignia",
    "Sergeant's Insignia",
    "Lieutenant's Insignia"
   ],
   "commonSource": "Dropped by Fatui Skirmishers"
  },
  "talentBooks": {
   "set": "Ballad",
   "domain": "Domain of Mastery: Realm of Slumber",
   "entrance": "Forsaken Rift",
   "region": "Mondstadt",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Shadow of the Warrior",
   "source": "Lv. 70+ Childe"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Burst > Skill",
   "talentOrder": [
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "The 2pc and 4pc bonus EM and ATK% make 4pc Gilded Dreams one of Rosaria's best sets for Reverse Melt at lower ER requirements."
    },
    {
     "label": "4pc Lavawalker",
     "sets": [
      "Lavawalker"
     ],
     "note": "grants 35% DMG Bonus from the 4pc set bonus, which makes it a very competitive option if you have good pieces."
    },
    {
     "label": "4pc Unfinished Reverie",
     "sets": [
      "Unfinished Reverie"
     ],
     "note": "Rosaria's best option in a Burnmelt team at lower ER requirements."
    },
    {
     "label": "4pc Emblem of Severed Fate (EoSF)",
     "sets": [
      "Emblem of Severed Fate"
     ],
     "note": "4pc EoSF is a great generalist set and may outperform other sets at higher ER requirements."
    }
   ],
   "weapons": [
    {
     "label": "5★ Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "is Rosaria's best weapon in Reverse Melt teams. It offers a high CRIT Rate secondary stat and a passive that gives her Flat ATK based on her EM."
    },
    {
     "label": "4★ Ballad of the Fjords",
     "weapons": [
      "Ballad of the Fjords"
     ],
     "note": "performs on par with Deathmatch at the same refinements, assuming the team has at least three different Elements. While one would expect it to be higher, Rosaria already gets all the EM she needs for Amplifying Reactions from three different-Element teammates while on 4pc Gilded Dreams. Choose between Ballad or Deathmatch based on your Sands; if EM, use Deathmatch. If ATK%, use Ballad."
    },
    {
     "label": "4★ Deathmatch",
     "weapons": [
      "Deathmatch"
     ],
     "note": "has the highest CRIT Rate for a 4-star Polearm, which helps boost Rosaria's CRIT Rate share from her A4 Passive."
    },
    {
     "label": "4★ Wavebreaker's Fin",
     "weapons": [
      "Wavebreaker's Fin"
     ],
     "note": "is a competitive option that provides Burst DMG%, ATK%, and a high Base ATK. It scales very well with refinements, even beating some 5-star options at R5."
    },
    {
     "label": "5★ Primordial Jade Winged-Spear",
     "weapons": [
      "Primordial Jade Winged-Spear"
     ],
     "note": "PJWS performs on-par with R1 Deathmatch. It offers high Base ATK, some CRIT Rate with its secondary stat, and a small ATK% buff with its passive."
    },
    {
     "label": "4★ Dragon's Bane",
     "weapons": [
      "Dragon's Bane"
     ],
     "note": "'s EM secondary stat and DMG% passive make it an excellent choice for Reverse Melt. Rosaria benefits from the passive as long as there is a Pyro aura on the enemy. This makes Dragon's Bane Rosaria's default accessible 4-star option."
    },
    {
     "label": "4★ Missive Windspear",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "is a viable event-exclusive weapon that performs on par with \"The Catch\". Most other weapons surpass it."
    },
    {
     "label": "4★ \"The Catch\"",
     "weapons": [
      "\"The Catch\""
     ],
     "note": "is the strongest free and permanent option for Rosaria in Reverse Melt. Any of the options above perform better, but it improves at higher ER requirements."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.8"
   }
  }
 },
 {
  "id": "sandrone",
  "name": "Sandrone",
  "title": "Mirrored Analysis",
  "element": "Cryo",
  "weapon": "Claymore",
  "rarity": 5,
  "region": "Snezhnaya",
  "affiliation": "Fatui",
  "birthday": "January 13",
  "constellation": "Narcissorolegium",
  "released": "2026-06-30",
  "talents": {
   "normal": "Formule Phenomenale: Self-Evident Proposition",
   "skill": "Formule Phenomenale: Differential Analysis",
   "burst": "Formule Phenomenale: Q.E.D."
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Subdetection Unit",
   "localSpecialtySource": "Found in Fontaine Research Institute of Kinetic Energy Engineering Region",
   "worldBoss": "Plume of the Fallen Watcher",
   "worldBossSource": "Dropped by Lv. 30+ Watchers: Fallen Vigil",
   "common": [
    "Broken Drive Shaft",
    "Reinforced Drive Shaft",
    "Precision Drive Shaft"
   ],
   "commonSource": "Dropped by Landcruisers"
  },
  "talentBooks": {
   "set": "Vagrancy",
   "domain": "Domain of Mastery: Overturned Roost",
   "entrance": "Lightless Capital",
   "region": "Nod-Krai",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Madman's Restraint",
   "source": "Lv. 70+ The Doctor"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack > Burst > Skill",
   "talentOrder": [
    [
     "normal"
    ],
    [
     "burst"
    ],
    [
     "skill"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Disenchantment in Deep Shadows (DDS)",
     "sets": [
      "Disenchantment in Deep Shadow"
     ],
     "note": "As an on-field Stellar-Conduct DPS Unit, 4pc DDS is Sandrone's best artifact set by far."
    },
    {
     "label": "4pc Gilded Dreams (GD)",
     "sets": [
      "Gilded Dreams"
     ],
     "note": "4pc GD is a good back-up option since Stellar-Conduct scales with ATK% and EM. If you don't have 4pc DDS artifact pieces ready, then 4pc GD is the next-best set."
    },
    {
     "label": "4pc A Day Carved From Rising Winds",
     "sets": [
      "A Day Carved From Rising Winds"
     ],
     "note": "technically provides greater ATK% than 2pc ATK% + 2pc ATK% combinations, but you shouldn't try to force the set if it has worse overall stats."
    }
   ],
   "weapons": [
    {
     "label": "5★ A Teaspoon of Transcendence",
     "weapons": [
      "A Teaspoon of Transcendence"
     ],
     "note": "is Sandrone's best-in-slot Claymore. Its high Base ATK and passive buffs are tailor-made for Sandrone."
    },
    {
     "label": "5★ A Thousand Blazing Suns",
     "weapons": [
      "A Thousand Blazing Suns"
     ],
     "note": "is Sandrone's second-best option thanks to its plethora of stats. Sandrone should start her field time with her Elemental Skill (which can be quickly canceled by a Normal Attack or Dash)."
    },
    {
     "label": "Other 5★ Claymores",
     "weapons": [
      "Redhorn Stonethresher",
      "Verdict",
      "Beacon of the Reed Sea",
      "The Unforged"
     ],
     "note": "Wolf's Gravestone, Redhorn Stonethresher, Verdict, Beacon of the Reed Sea, The Unforged"
    },
    {
     "label": "Beacon of the Reed Sea",
     "weapons": [
      "Beacon of the Reed Sea"
     ],
     "note": "becomes competitive with A Thousand Blazing Suns if Sandrone takes"
    },
    {
     "label": "The Unforged",
     "weapons": [
      "The Unforged"
     ],
     "note": "also becomes more competitive with a shielder (e.g. C6 Diona, C6 Beidou, or N"
    },
    {
     "label": "4★ Forged by the Golden Melody",
     "weapons": [
      "Forged by the Golden Melody"
     ],
     "note": "is a Battle Pass-exclusive Claymore released in Version 7.0. At R1, it performs comparably to R5 Tidal Shadow in teams with a healer. At higher refinements, it is Sandrone's definitive best-in-slot 4-star Claymore option."
    },
    {
     "label": "4★ Blade of Atonement",
     "weapons": [
      "Blade of Atonement"
     ],
     "note": "is a craftable Claymore released in Version 7.0. At R5, it is Sandrone's second-best weapon option as long as she triggers Stellar-Conduct. This is most easily achieved with 2 Electro appliers on the team or establishing an Electro Aura immediately before Sandrone takes the field (e.g. with Alyosha or Beidou)."
    },
    {
     "label": "4★ Tidal Shadow",
     "weapons": [
      "Tidal Shadow"
     ],
     "note": "R5 Tidal Shadow is Sandrone's best 4-star option in teams with a healer (e.g. Qiqi, Diona, or Escoffier). Even without a healer on the team, it is still one of the stronger 4-star Claymores available."
    },
    {
     "label": "Tidal Shadow",
     "weapons": [
      "Tidal Shadow"
     ],
     "note": "is a free, accessible option whose blueprint is obtainable in Fontaine."
    },
    {
     "label": "4★ Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "In teams with a healer, R5 Mailed Flower performs on par with R5 Tidal Shadow. In teams without a healer, R5 Mailed Flower performs better."
    },
    {
     "label": "Mailed Flower",
     "weapons": [
      "Mailed Flower"
     ],
     "note": "was only obtainable during the Flagship Event of Version 3.5."
    },
    {
     "label": "4★ Blackcliff Slasher, Serpent Spine",
     "weapons": [
      "Blackcliff Slasher",
      "Serpent Spine"
     ],
     "note": "and Serpent Spine perform worse than R5 Tidal Shadow in teams with a healer. However, they are still good options if you lack billets to forge Tidal Shadow or the team lacks a healer."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "shenhe",
  "name": "Shenhe",
  "title": "Lonesome Transcendence",
  "element": "Cryo",
  "weapon": "Polearm",
  "rarity": 5,
  "region": "Liyue",
  "affiliation": "Cloud Retainer's Abode",
  "birthday": "March 10",
  "constellation": "Crista Doloris",
  "released": "2022-01-05",
  "talents": {
   "normal": "Dawnstar Piercer",
   "skill": "Spring Spirit Summoning",
   "burst": "Divine Maiden's Deliverance"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Qingxin",
   "localSpecialtySource": "Found in Jueyun Karst",
   "worldBoss": "Dragonheir's False Fin",
   "worldBossSource": "Dropped by Lv. 30+ Bathysmal Vishap Herds",
   "common": [
    "Whopperflower Nectar",
    "Shimmering Nectar",
    "Energy Nectar"
   ],
   "commonSource": "Dropped by whopperflowers"
  },
  "talentBooks": {
   "set": "Prosperity",
   "domain": "Domain of Mastery: Altar of Flames",
   "entrance": "Taishan Mansion",
   "region": "Liyue",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Hellfire Butterfly",
   "source": "Lv. 70+ Signora"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Noblesse Oblige",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": ""
    },
    {
     "label": "4pc Scroll of the Hero of Cinder City (4pc Scroll)",
     "sets": [
      "Scroll of the Hero of Cinder City"
     ],
     "note": "4pc Scroll of the Hero of Cinder City can be used if no Natlan holders of this set are present. It results in Shenhe's Icy Quill buff being diminished in favour of the DMG% to the reacted Elements, which makes it a strong, albeit situational, option. It also buffs non-ATK-scaling characters, unlike 4pc NO."
    },
    {
     "label": "Other 2pc Mixed Sets",
     "sets": [
      "Noblesse Oblige"
     ],
     "note": "2pc Bonuses: ATK%, Cryo DMG Bonus, Noblesse Oblige, Emblem, Scroll"
    },
    {
     "label": "4pc Blizzard Strayer (BS)",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "4pc Blizzard Strayer boosts Shenhe's personal damage by a fair margin in Freeze and Mono Cryo teams. In teams where other supports can hold 4pc Noblesse, 4pc BS makes for a viable option. However, increasing Shenhe's own personal damage through this set may not be worth the commitment."
    }
   ],
   "weapons": [
    {
     "label": "5★ Calamity Queller",
     "weapons": [
      "Calamity Queller"
     ],
     "note": "is usually Shenhe's Best-in-Slot Polearm. It possesses the highest Base ATK stat of any Polearm and has an extremely useful passive. Its passive doubles when Shenhe is off-field after using her Skill, but will not reach full effect until after 6 seconds. Calamity Queller is best used in tandem with an ER Sands to meet higher ER requirements."
    },
    {
     "label": "4★ Favonius Lance",
     "weapons": [
      "Favonius Lance"
     ],
     "note": "is often Shenhe's best 4-star option and is sometimes even more valuable than Calamity Queller. It has a high Base ATK for a 4-star and significantly lowers her and her teammates' ER requirements, which allows them to invest into more offensive stats. Favonius Lance is particularly useful for batterying Burst-reliant DPS units like Ayaka or Eula."
    },
    {
     "label": "5★ Engulfing Lightning",
     "weapons": [
      "Engulfing Lightning"
     ],
     "note": "provides a high Base ATK stat and an often necessary ER secondary stat. Since it grants more ATK with ER investment, it can allow Shenhe to deal with her potential Energy issues while still increasing her Icy Quill damage."
    },
    {
     "label": "5★ Skyward Spine",
     "weapons": [
      "Skyward Spine"
     ],
     "note": "offers a high Base ATK and an appreciated ER secondary stat. While it can offer higher personal damage than Favonius Lance, it lacks team utility."
    },
    {
     "label": "5★ Vortex Vanquisher",
     "weapons": [
      "Vortex Vanquisher"
     ],
     "note": "has the same Base ATK as Staff of Homa and Engulfing Lightning. It can be a strong option even without a shield due to its ATK% stat. Unfortunately, its passive cannot stack off-field."
    },
    {
     "label": "5★ Staff of Homa",
     "weapons": [
      "Staff of Homa"
     ],
     "note": "provides high Base ATK and a decent passive for increasing Shenhe's ATK stat even when she is above 50% HP. However, other characters may make better use of this weapon."
    },
    {
     "label": "5★ Primordial Jade Winged-Spear",
     "weapons": [
      "Primordial Jade Winged-Spear"
     ],
     "note": "This Polearm has a high Base ATK and an appreciated CRIT secondary stat. It is not worth using Shenhe's Normal Attacks to trigger its passive."
    },
    {
     "label": "4★ Tamayuratei no Ohanashi",
     "weapons": [
      "Tamayuratei no Ohanashi"
     ],
     "note": "is a limited-event 4-star Polearm that provides high Base ATK and a secondary ER stat. Shenhe can maintain great uptime on its ATK% passive if she's using her Elemental Skill twice per rotation, which makes this weapon a powerful 4-star option, albeit lacking in Favonius Lance's teamwide utility."
    },
    {
     "label": "4★ Missive Windspear",
     "weapons": [
      "Missive Windspear"
     ],
     "note": "is a limited-event 4-star Polearm that provides good ATK stats through its Base ATK, secondary ATK% stat, and passive (if she triggers an Elemental Reaction). It is a good free-to-play option to maximize Shenhe's ATK stat, granted she can meet her Energy requirements."
    },
    {
     "label": "4★ Prospector's Drill",
     "weapons": [
      "Prospector's Drill"
     ],
     "note": "is a weapon banner-exclusive weapon that is viable when Shenhe is paired with a healer, provided her ER requirements can be met through substats. However, its limited uptime, lack of notable teamwide buffs, and availability make it a hard-to-recommend weapon."
    },
    {
     "label": "4★ Wavebreaker's Fin",
     "weapons": [
      "Wavebreaker's Fin"
     ],
     "note": "is a fine stat stick, possessing a higher base ATK than some 5-star Polearms. At higher refinements and combined team Energy Costs, it moderately increases Shenhe's Burst damage."
    },
    {
     "label": "5★ Staff of the Scarlet Sands",
     "weapons": [
      "Staff of the Scarlet Sands"
     ],
     "note": "is a limited 5-star Polearm that can be used to increase Shenhe's personal damage in Reverse Melt teams. While Shenhe can only maintain one stack of its passive at C0, the bonus Flat ATK and CRIT Rate secondary stat are still appreciated. However, its low Base ATK lowers her Icy Quill damage."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "5.6"
   }
  }
 },
 {
  "id": "skirk",
  "name": "Skirk",
  "title": "Void Star",
  "element": "Cryo",
  "weapon": "Sword",
  "rarity": 5,
  "region": null,
  "affiliation": "Cosmic Calamity",
  "birthday": "November 5",
  "constellation": "Crystallina",
  "released": "2025-06-17",
  "talents": {
   "normal": "Havoc: Sunder",
   "skill": "Havoc: Warp",
   "burst": "Havoc: Ruin"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Skysplit Gembloom",
   "localSpecialtySource": "Found in Atocpan",
   "worldBoss": "Ensnaring Gaze",
   "worldBossSource": "Dropped by Lv. 30+ Tenebrous Papilla",
   "common": [
    "Meshing Gear",
    "Mechanical Spur Gear",
    "Artificed Dynamic Gear"
   ],
   "commonSource": "Dropped by Clockwork Meka"
  },
  "talentBooks": {
   "set": "Contention",
   "domain": "Domain of Mastery: Sublime Turning",
   "entrance": "Blazing Ruins",
   "region": "Natlan",
   "days": [
    "Monday",
    "Thursday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Ascended Sample: Knight",
   "source": "Lv. 70+ The Game Before the Gate"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Skill > Burst",
   "talentOrder": [
    [
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [
    "normal"
   ],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Finale of the Deep Galleries (Galleries)",
     "sets": [
      "Finale of the Deep Galleries"
     ],
     "note": "4pc Galleries is Skirk's signature artifact set. It performs on par with 4pc Marechaussee Hunter but is not reliant on Furina to maintain the 4pc set bonus."
    },
    {
     "label": "4pc Marechaussee Hunter (MH)",
     "sets": [
      "Marechaussee Hunter"
     ],
     "note": "Skirk's best artifact set for her on-field playstyle in teams with Furina. However, this set ties her to Furina and is difficult to use with a CRIT Rate weapon without overcapping. Notably, 4pc Galleries outperforms 4pc MH if Skirk holds Azurelight."
    },
    {
     "label": "4pc Blizzard Strayer (BS)",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "Despite Blizzard Strayer slightly outperforming both Marechaussee and Galleries on paper, it's unreliable due to its dependence on freezable enemies. This leaves its performance at the whim of HoYo's endgame lineup choices, making it far less futureproof than the above options."
    }
   ],
   "weapons": [
    {
     "label": "5★ Azurelight",
     "weapons": [
      "Azurelight"
     ],
     "note": "is Skirk's signature weapon and offers high Base ATK, a CRIT Rate secondary stat, and an additional 48% ATK and 40% CRIT DMG from its passive, which Skirk has no issue maintaining. While the gap between it and her other alternatives aren't as large as with some recent characters, it still outperforms her next closest alternatives by a sizable margin."
    },
    {
     "label": "5★ Haran Geppaku Futsu (Haran), Primordial Jade Cutter (PJC), Beyond the Chrysalis, Mistsplitter Reforged",
     "weapons": [
      "Haran Geppaku Futsu",
      "Primordial Jade Cutter",
      "Beyond the Chrysalis",
      "Mistsplitter Reforged"
     ],
     "note": "Skirk's best non-signature options. She makes good use of all of their passives, which puts them a sizable step up from other 5-star CRIT stat sticks. Haran's passive focuses on Normal Attack damage and as such does not perform as well as the other 3 Swords for quickswap Skirk."
    },
    {
     "label": "4★ Calamity of Eshu (Eshu)",
     "weapons": [
      "Calamity of Eshu"
     ],
     "note": "Eshu is Skirk's best 4-star Sword for her on-field playstyle if a shield can be maintained. In such scenarios, it performs nearly as well as the 5-star options above and better than the 5-star options below. However, its passive is completely focused on Normal and Charged Attacks, so it is significantly worse than Finale of the Deep for quickswap Skirk."
    },
    {
     "label": "Uraku Misugiri, Light of Foliar Incision, Absolution",
     "weapons": [
      "Uraku Misugiri",
      "Light of Foliar Incision",
      "Absolution"
     ],
     "note": ""
    },
    {
     "label": "Exaiphanes Blade, Athame Artis, Splendor of Tranquil Waters, Whitelake Frostfeather, Lightbearing Moonshard",
     "weapons": [
      "Exaiphanes Blade",
      "Athame Artis",
      "Splendor of Tranquil Waters",
      "Whitelake Frostfeather",
      "Lightbearing Moonshard"
     ],
     "note": ""
    },
    {
     "label": "5★ Summit Shaper, 4★ The Black Sword, 4★ Heretic's Molten Blade (Heretic's)",
     "weapons": [
      "Summit Shaper",
      "The Black Sword",
      "Heretic's Molten Blade"
     ],
     "note": "These Swords narrowly outperform R5 Finale of the Deep, depending on the situation. Without a shield, Summit Shaper is practically equivalent to R5 Finale of the Deep."
    },
    {
     "label": "4★ Finale of the Deep",
     "weapons": [
      "Finale of the Deep"
     ],
     "note": "is Skirk's best freely accessible 4-star Sword by a large margin, even without sufficient healing. The requirement for a healer is usually mitigated by the fact that Skirk's most common teammates, Furina, Escoffier, and Vodyanitsa, require a healer or are healers."
    },
    {
     "label": "4★ Moonweaver's Dawn",
     "weapons": [
      "Moonweaver's Dawn"
     ],
     "note": "is Skirk's best 4-star Sword for her quickswap playstyle. A free copy can be obtained through the Nod-Krai World Quest \"Echoes of an Unfinished Past\", although further refinements can only be obtained when it is rate-up on a weapon banner. Since its passive only buffs Elemental Burst damage, it is not recommended for on-field Skirk."
    },
    {
     "label": "4★ New Bough",
     "weapons": [
      "New Bough"
     ],
     "note": "Without Stellar Glimmer, New Bough at any refinement is strictly worse than R5 Finale of the Deep. However, if Skirk is unable to clear her Bond of Life (e.g. from lack of a healer), New Bough outperforms Finale of the Deep at any refinement."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.1"
   }
  }
 },
 {
  "id": "wriothesley",
  "name": "Wriothesley",
  "title": "Emissary of Solitary Iniquity",
  "element": "Cryo",
  "weapon": "Catalyst",
  "rarity": 5,
  "region": "Fontaine",
  "affiliation": "Fortress of Meropide",
  "birthday": "November 23",
  "constellation": "Cerberus",
  "released": "2023-10-17",
  "talents": {
   "normal": "Forceful Fists of Frost",
   "skill": "Icefang Rush",
   "burst": "Darkgold Wolfbite"
  },
  "ascension": {
   "gem": "Shivada Jade",
   "localSpecialty": "Subdetection Unit",
   "localSpecialtySource": "Found in Fontaine Research Institute of Kinetic Energy Engineering Region",
   "worldBoss": "\"Tourbillon Device\"",
   "worldBossSource": "Dropped by Lv. 30+ Experimental Field Generators",
   "common": [
    "Meshing Gear",
    "Mechanical Spur Gear",
    "Artificed Dynamic Gear"
   ],
   "commonSource": "Dropped by Clockwork Meka"
  },
  "talentBooks": {
   "set": "Order",
   "domain": "Domain of Mastery: Chiming Recitation",
   "entrance": "Pale Forgotten Glory",
   "region": "Fontaine",
   "days": [
    "Wednesday",
    "Saturday",
    "Sunday"
   ]
  },
  "weeklyBoss": {
   "item": "Primordial Greenbloom",
   "source": "Lv. 70+ Guardian of Apep's Oasis"
  },
  "build": {
   "dataStatus": "verified",
   "talentPriority": "Normal Attack ≥ Skill > Burst",
   "talentOrder": [
    [
     "normal",
     "skill"
    ],
    [
     "burst"
    ]
   ],
   "talentUnranked": [],
   "talentNote": null,
   "artifacts": [
    {
     "label": "4pc Disenchantment in Deep Shadow (DiDS)",
     "sets": [
      "Disenchantment in Deep Shadow"
     ],
     "note": "In Stellar-Conduct teams, 4pc DiDS is Wriothesley's best set, but it only provides a slight DPS increase (up to 6%) over 4pc MH, varying with Wriothesley's weapon and team buffs. As such, if players already have a good 4pc MH set, there's no need to farm 4pc DiDS from scratch."
    },
    {
     "label": "2pc Mixed Sets",
     "sets": [
      "Blizzard Strayer"
     ],
     "note": "2-piece combinations of Marechaussee Hunter, Blizzard Strayer, and ATK% sets."
    }
   ],
   "weapons": [
    {
     "label": "4★ R5 Clash of Kings",
     "weapons": [
      "Clash of Kings"
     ],
     "note": "At R5, Clash of Kings shares the runner-up position with R1 Reliquary of Truth thanks to its plentiful CRIT Rate, ATK%, and EM stats. Wriothesley can easily extend the passive's duration by performing a normal Charged Attack during the first 6s of his field time."
    },
    {
     "label": "5★ Reliquary of Truth",
     "weapons": [
      "Reliquary of Truth"
     ],
     "note": "Reliquary is a simple but effective stat stick that holds the joint second-best position in Stellar-Conduct teams, along with R5 Clash of Kings."
    },
    {
     "label": "5★ Kagura's Verity",
     "weapons": [
      "Kagura's Verity"
     ],
     "note": "The Stellar-Conduct DMG% buff from this weapon's passive can be stacked over multiple rotations, adding up to 36% Bonus from the third rotation onwards. This allows the weapon to perform competitively with Reliquary of Truth and R5 Clash of Kings."
    },
    {
     "label": "5★ Memory of Dust",
     "weapons": [
      "Memory of Dust"
     ],
     "note": "Despite providing no CRIT stats, Memory of Dust's abundant ATK stat in teams with a shielder make it not much worse than the above options."
    },
    {
     "label": "4★ R1 Clash of Kings",
     "weapons": [
      "Clash of Kings"
     ],
     "note": "is Wriothesley's best 4-star weapon, and even at R1, it already has similar performance to Wriothesley's mid-tier 5-star options. Wriothesley can easily extend the passive's duration by performing a normal Charged Attack during the first 6s of his field time."
    },
    {
     "label": "4★ Echoes of the Heart",
     "weapons": [
      "Echoes of the Heart"
     ],
     "note": "is a craftable Catalyst whose performance is slightly better than Widsith. However, its passive is difficult to trigger as it requires Electro aura during Wriothesley's field time, which is mostly not feasible when using Yae as the only Electro teammate. If Wriothesley cannot reliably trigger this weapon's passive, he should use Widsith instead."
    }
   ],
   "source": {
    "name": "Keqing Mains quick guide",
    "updatedFor": "7.0"
   }
  }
 },
 {
  "id": "aether",
  "name": "Aether",
  "title": null,
  "element": "None",
  "weapon": "Sword",
  "rarity": 5,
  "region": null,
  "affiliation": null,
  "birthday": null,
  "constellation": "Viator",
  "released": "2020-09-15",
  "talents": null,
  "ascension": {
   "gem": "Brilliant Diamond",
   "localSpecialty": "Windwheel Aster",
   "localSpecialtySource": "Found near the Statue of The Seven at Windrise",
   "worldBoss": null,
   "worldBossSource": null,
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": null,
  "weeklyBoss": null,
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "lumine",
  "name": "Lumine",
  "title": null,
  "element": "None",
  "weapon": "Sword",
  "rarity": 5,
  "region": null,
  "affiliation": null,
  "birthday": null,
  "constellation": "Viatrix",
  "released": "2020-09-15",
  "talents": null,
  "ascension": {
   "gem": "Brilliant Diamond",
   "localSpecialty": "Windwheel Aster",
   "localSpecialtySource": "Found near the Statue of The Seven at Windrise",
   "worldBoss": null,
   "worldBossSource": null,
   "common": [
    "Damaged Mask",
    "Stained Mask",
    "Ominous Mask"
   ],
   "commonSource": "Dropped by hilichurls"
  },
  "talentBooks": null,
  "weeklyBoss": null,
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "manekin",
  "name": "Manekin",
  "title": null,
  "element": "None",
  "weapon": "Sword",
  "rarity": 5,
  "region": null,
  "affiliation": "——",
  "birthday": null,
  "constellation": "——",
  "released": "2025-10-21",
  "talents": null,
  "ascension": {
   "gem": null,
   "localSpecialty": null,
   "localSpecialtySource": null,
   "worldBoss": null,
   "worldBossSource": null,
   "common": [],
   "commonSource": null
  },
  "talentBooks": null,
  "weeklyBoss": null,
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 },
 {
  "id": "manekina",
  "name": "Manekina",
  "title": null,
  "element": "None",
  "weapon": "Sword",
  "rarity": 5,
  "region": null,
  "affiliation": "——",
  "birthday": null,
  "constellation": "——",
  "released": "2025-10-21",
  "talents": null,
  "ascension": {
   "gem": null,
   "localSpecialty": null,
   "localSpecialtySource": null,
   "worldBoss": null,
   "worldBossSource": null,
   "common": [],
   "commonSource": null
  },
  "talentBooks": null,
  "weeklyBoss": null,
  "build": {
   "dataStatus": "needs_update",
   "note": "No curated build source found for this character yet.",
   "source": null,
   "talentOrder": [],
   "talentUnranked": [
    "normal",
    "skill",
    "burst"
   ],
   "talentNote": null
  }
 }
];

export default characters;
