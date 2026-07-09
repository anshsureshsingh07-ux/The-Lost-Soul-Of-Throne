// Structured data for Ansh Singh's Author Portfolio Website

export interface Kingdom {
  id: string;
  name: string;
  capital: string;
  ruler: string;
  population: string;
  culture: string;
  history: string;
  imageSeed: string;
  color: string;
  house: string;
  title: string;
  knownFor: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  kingdom: string;
  bio: string;
  portraitSeed: string;
  color: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  status: string;
  percentage: number;
  description: string;
  date: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageSeed: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  readTime: string;
}

export const KINGDOMS: Kingdom[] = [
  {
    id: "rankcurse",
    name: "Rankcurse",
    capital: "Rankcurse City",
    ruler: "Emperor Endar Crimson",
    population: "4.5 Billion",
    culture: "Martial hierarchy, heavy steelworks, and devotion to the Crimson Throne.",
    history: "The seat of the Emperor and the industrial crown of the continent. Possessing a formidable military apparatus and unparalleled geopolitical influence, Rankcurse serves as the core of the newly established United Nations of Rankcurse (UNR).",
    imageSeed: "castle",
    color: "from-red-950 to-neutral-950",
    house: "House Crimson",
    title: "Emperor of the United Nations of Rankcurse (UNR)",
    knownFor: "Military, strategy, industry, innovation, politics"
  },
  {
    id: "drectures",
    name: "Drectures",
    capital: "Lorenzo",
    ruler: "Emperor Endar Crimson",
    population: "1.2 Billion",
    culture: "Ancient mysteries, shadow arts, and preservation of forgotten lore.",
    history: "A dark, ancient territory shrouded in mist. Previously ruled by Lorenzo, it is now integrated under the dominion of Emperor Endar Crimson, housing the powerful Crimkor Ring and numerous forgotten histories.",
    imageSeed: "swamp",
    color: "from-purple-950 to-neutral-950",
    house: "House Crimson",
    title: "Emperor (formerly ruled by Lorenzo)",
    knownFor: "Ancient mysteries, Crimkor Ring, forgotten history"
  },
  {
    id: "broniwest",
    name: "Broniwest",
    capital: "Broniwest",
    ruler: "King Aurelius Droncon",
    population: "3.1 Billion",
    culture: "Wealth accumulation, alchemical accounting, and high-stakes diplomacy.",
    history: "The financial backbone and golden center of the continent's commerce. Governed by King Aurelius Droncon of House Droncon, Broniwest handles high-level banking, trade canals, and deep diplomatic negotiations.",
    imageSeed: "gold",
    color: "from-amber-950 to-neutral-950",
    house: "House Droncon",
    title: "King of Broniwest, King of Wealth",
    knownFor: "Banking, commerce, archives, diplomacy"
  },
  {
    id: "ashara",
    name: "Ashara",
    capital: "Ashara",
    ruler: "Queen Elyria Ashara",
    population: "5.2 Billion",
    culture: "Astrology, desert wisdom, historical cataloging, and glass-blowing.",
    history: "A majestic golden oasis realm dedicated to scholars, intelligence gathering, and historical preservations. Queen Elyria Ashara rules over massive libraries detailing the ancient ruins of the red sands.",
    imageSeed: "desert",
    color: "from-yellow-950 to-neutral-950",
    house: "House Ashara",
    title: "Queen of Ashara",
    knownFor: "History, intelligence, scholars, ancient ruins"
  },
  {
    id: "icestrom",
    name: "Icestrom",
    capital: "Frosthold",
    ruler: "King Alaric",
    population: "1.8 Billion",
    culture: "Runic shield-walls, tundra survival, and strict military discipline.",
    history: "A harsh, snow-swept kingdom situated in the far northern reaches of the world. Led by King Alaric of House First, Icestrom is respected for its veteran warriors and unbreakable combat structures.",
    imageSeed: "glacier",
    color: "from-cyan-950 to-neutral-950",
    house: "House First",
    title: "King of Icestrom",
    knownFor: "Snow, discipline, veteran warriors"
  },
  {
    id: "flalemate",
    name: "Flalemate",
    capital: "Flalemate",
    ruler: "King Frencon",
    population: "2.4 Billion",
    culture: "Desert survival, nomadic endurance, and trade-route defense.",
    history: "A resilient desert empire that masters long-distance cavalry movements and trans-continental trading roads. Under the rule of King Frencon, it stands as a stronghold of raw endurance.",
    imageSeed: "volcano",
    color: "from-orange-950 to-neutral-950",
    house: "House Flalemate",
    title: "Last of His Name, King of the Desert",
    knownFor: "Desert empire, cavalry, endurance, trade routes"
  },
  {
    id: "solmere",
    name: "Solmere",
    capital: "Solmere",
    ruler: "King Westorias II Solmere",
    population: "3.8 Billion",
    culture: "River-valley farming, agricultural engineering, and distribution logistics.",
    history: "The main breadbasket of the continent, Solmere possesses fertile plains and advanced farming setups. It is led by King Westorias II Solmere, whose focus on agriculture feeds much of the surrounding territories.",
    imageSeed: "ocean",
    color: "from-blue-950 to-neutral-950",
    house: "House Solmere",
    title: "Last of His Name, King of Agriculture",
    knownFor: "Farming, food production, fertile plains"
  },
  {
    id: "ironvale",
    name: "Ironvale",
    capital: "Ironvale",
    ruler: "Unknown (Not Present at Council)",
    population: "2.9 Billion",
    culture: "Heavy metallurgy, deep mining, and impenetrable underground fortresses.",
    history: "A major military-industrial state specializing in high-grade steel and weapon casting. Ironvale remains highly isolated; its king was notoriously absent from the Council of Crowns.",
    imageSeed: "mine",
    color: "from-zinc-900 to-neutral-950",
    house: "House Ironvale",
    title: "King of Ironvale",
    knownFor: "Steel production, fortresses, military industry"
  },
  {
    id: "uomc",
    name: "UOMC",
    capital: "Union Capital",
    ruler: "The First Lord",
    population: "850,000",
    culture: "Magical research, leyline monitoring, and academic governance.",
    history: "The Union of Magical Cities comprises floating aetheric sectors dedicated to study, magic preservation, and objective global governance, led by the enigmatic First Lord.",
    imageSeed: "sky",
    color: "from-teal-950 to-neutral-950",
    house: "—",
    title: "First Lord of the Union",
    knownFor: "Magic, research, education, magical governance"
  }
];

export const CHARACTERS: Character[] = [
  {
    id: "endar-crimson",
    name: "King Endar Crimson",
    role: "The Sovereign",
    kingdom: "Rankcurse",
    bio: "An absolute strategist known as the 'Iron Monarch.' Endar claimed the crown at nineteen after executing his traitorous kin. He commands the Crimson Legion with severe tactical precision and believes that mercy is a fatal design flaw.",
    portraitSeed: "endar",
    color: "border-red-600/40 text-red-400 bg-red-950/20"
  },
  {
    id: "norseui",
    name: "Queen Norseui",
    role: "The Void Seer",
    kingdom: "Drectures",
    bio: "A mystic queen who sacrificed her sight to the Void in exchange for infinite foresight. She can peek into adjacent realities and orchestrates silent, devastating shadow alliances from her seat in the Hollow Spires.",
    portraitSeed: "norseui",
    color: "border-purple-600/40 text-purple-400 bg-purple-950/20"
  },
  {
    id: "alan",
    name: "Alan",
    role: "The Exile Prince",
    kingdom: "Solmere",
    bio: "The disinherited prince who was exiled for refusing to execute civilian captives. Wielding the legendary Crescent Spear, he operates in the shadows, building a secret resistance to redeem his bloodline and overthrow tyrant rules.",
    portraitSeed: "alan",
    color: "border-blue-600/40 text-blue-400 bg-blue-950/20"
  },
  {
    id: "elena",
    name: "Elena",
    role: "The Royal Spymaster",
    kingdom: "Ashara",
    bio: "Orphaned in the desert dunes, Elena rose to become Solarion's most lethal shadow-weaver. She commands a continent-wide network of informants and guards secrets powerful enough to topple three empires at once.",
    portraitSeed: "elena",
    color: "border-amber-500/40 text-amber-400 bg-amber-950/20"
  },
  {
    id: "aurelius",
    name: "King Aurelius",
    role: "The Golden Tactician",
    kingdom: "Broniwest",
    bio: "A brilliant but deeply paranoid monarch who believes that any soul—and any throne—has a literal purchase price. He has outfitted his mountaintop towers with defensive gears and automated black-powder crossbows.",
    portraitSeed: "aurelius",
    color: "border-yellow-600/40 text-yellow-400 bg-yellow-950/20"
  },
  {
    id: "elyria",
    name: "Queen Elyria",
    role: "The Wave Empress",
    kingdom: "Solmere",
    bio: "The wave-born queen who rules the Sapphire seas with an unyielding diplomat's hand. Sceptical of land-dweller wars, she commands sea leviathans and is sworn to protect the ancient ocean cores at all costs.",
    portraitSeed: "elyria",
    color: "border-cyan-500/40 text-cyan-400 bg-cyan-950/20"
  },
  {
    id: "frencon",
    name: "King Frencon",
    role: "The Shield-Breaker",
    kingdom: "Ironvale",
    bio: "A battle-tested king who forged his reputation on the front lines of ancient border wars. Frencon is loud, fiercely loyal to his alliance, and firmly believes a leader's worth is written in the weight of their iron shield.",
    portraitSeed: "frencon",
    color: "border-zinc-500/40 text-zinc-300 bg-zinc-900/40"
  },
  {
    id: "alaric",
    name: "King Alaric",
    role: "Sovereign of Frost",
    kingdom: "Icestrom",
    bio: "Standing over seven feet tall, Alaric is bound to the ancient Glacial Heart. Clad in unbreakable cold-forged armor, he is rumored to never sleep, perpetually gazing from his frost ramparts at the southern lands.",
    portraitSeed: "alaric",
    color: "border-teal-500/40 text-teal-400 bg-teal-950/20"
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    id: "beginning",
    title: "The Beginning",
    status: "Volume I Arc",
    percentage: 100,
    description: "The spark that ignites the destiny of Endar Crimson and the foundation of Rankcurse.",
    date: "Chapters 1-3"
  },
  {
    id: "ring",
    title: "The Ring",
    status: "Volume I Arc",
    percentage: 100,
    description: "The ancient Crimkor Ring awakens, signaling forgotten powers and dark secrets.",
    date: "Chapters 4-7"
  },
  {
    id: "vampire-lord",
    title: "The Vampire Lord",
    status: "Volume I Arc",
    percentage: 100,
    description: "A dangerous encounter in the shadowlands of Drectures, testing alliances.",
    date: "Chapters 8-12"
  },
  {
    id: "battle",
    title: "The Battle",
    status: "Volume I Arc",
    percentage: 100,
    description: "The Crimson Legion clashes with rebel forces in a brutal display of tactical warfare.",
    date: "Chapters 13-16"
  },
  {
    id: "council",
    title: "The Council of Crowns",
    status: "Volume I Arc",
    percentage: 100,
    description: "Monarchs of the kingdoms meet in a high-stakes game of political intrigue and threats.",
    date: "Chapters 17-20"
  },
  {
    id: "treaty",
    title: "The Treaty of Crimson",
    status: "Volume I Arc",
    percentage: 100,
    description: "A fragile peace signed in blood, shifting the power dynamics of the continent.",
    date: "Chapters 21-23"
  },
  {
    id: "homecoming",
    title: "The Homecoming",
    status: "Volume I Arc",
    percentage: 100,
    description: "Endar Crimson returns to the capital to face the ultimate conspiracy from within.",
    date: "Chapter 24"
  },
  {
    id: "end-vol-1",
    title: "End of Volume I",
    status: "Completed",
    percentage: 100,
    description: "The final pieces fall into place, setting the stage for the rise of the Crimson Throne.",
    date: "Chapter 25"
  }
];

export const STATS: StatItem[] = [
  {
    label: "Volume Number",
    value: 1,
    suffix: "",
    description: "The Rise of the Crimson Throne"
  },
  {
    label: "Chapters",
    value: 25,
    suffix: "",
    description: "Complete Epic Sagas"
  },
  {
    label: "Pages",
    value: 380,
    suffix: "+",
    description: "Printed pages"
  },
  {
    label: "Words Written",
    value: 77000,
    suffix: "+",
    description: "Complete Volume I text"
  },
  {
    label: "Kingdoms",
    value: 13,
    suffix: "",
    description: "Fully realized lore realms"
  },
  {
    label: "Major Characters",
    value: 30,
    suffix: "+",
    description: "Unique named profiles"
  },
  {
    label: "World Population",
    value: 14,
    suffix: " Billion",
    description: "Total realm citizens"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "castle",
    title: "The Crimson Keep of Rankcurse",
    category: "Castle",
    imageSeed: "gothic_castle_lava_red_sky"
  },
  {
    id: "ring",
    title: "The Signet of the Sovereign",
    category: "Ring",
    imageSeed: "ancient_gold_ring_ruby_gemstone"
  },
  {
    id: "dragon",
    title: "The Obsidian Ley-Dragon",
    category: "Dragon",
    imageSeed: "dark_dragon_volcanic_sky"
  },
  {
    id: "battlefield",
    title: "The Siege of Obsidian Valley",
    category: "Battlefield",
    imageSeed: "fantasy_epic_war_battlefield_embers"
  },
  {
    id: "throne",
    title: "The Gilded Throne of Iron",
    category: "Throne",
    imageSeed: "gothic_stone_throne_gold_crown"
  },
  {
    id: "ships",
    title: "The Leviathan Ocean Fleet",
    category: "Ships",
    imageSeed: "wooden_galleons_stormy_ocean_cyan_glowing"
  },
  {
    id: "maps",
    title: "Continent of Rankcurse map",
    category: "Maps",
    imageSeed: "antique_fantasy_cartography_map_aged_paper"
  }
];

export const NEWS: NewsItem[] = [
  {
    id: "news-1",
    title: "The Lost Soul of Throne: Volume I Climax Released!",
    date: "July 7, 2026",
    category: "Latest Chapter",
    summary: "The final chapters of Volume I are now live! Witness King Endar's decisive battle and the incredible choices he must make for the future of Rankcurse.",
    readTime: "5 min read"
  },
  {
    id: "news-2",
    title: "Volume I Official Paperback Now Available on Amazon!",
    date: "June 25, 2026",
    category: "Paperback Released",
    summary: "Experience the physical beauty of 'The Lost Soul of Throne' with a high-contrast matte finish cover, custom map prints inside, and beautiful typography illustrations.",
    readTime: "3 min read"
  },
  {
    id: "news-3",
    title: "Royal Road Campaign Hits Trending #1 in High Fantasy!",
    date: "June 14, 2026",
    category: "Royal Road Update",
    summary: "Thanks to our legendary community, Volume I has reached the absolute peak of the Rising Stars list on Royal Road. Join the discussion today!",
    readTime: "4 min read"
  },
  {
    id: "news-4",
    title: "Author's Log: Deep-Dive into Volume I Worldbuilding",
    date: "May 30, 2026",
    category: "Writing Progress",
    summary: "A behind-the-scenes look at the design and power structures of the nine major kingdoms of the continent. Explaining the politics, economics, and lore.",
    readTime: "8 min read"
  }
];
