export type SectionId = 'map' | 'about' | 'inventory' | 'quests' | 'skills' | 'contact';

export interface MapLocation {
  id: Exclude<SectionId, 'map'> | 'arena';
  name: string;
  subtitle: string;
  regionLabel: string;
  x: number; // percentage on 16:9 overworld map
  y: number;
  iconType: 'camp' | 'vault' | 'guild' | 'academy' | 'arena' | 'post';
  npcQuote: string;
}

export type RarityTier = 'Legendary' | 'Epic' | 'Rare';

export interface InventoryProject {
  id: string;
  name: string;
  slotCode: string;
  category: 'Games';
  rarity: RarityTier;
  releaseOrder: string;
  genre: string;
  role: string;
  platform: string;
  itchUrl: string;
  stack: string[];
  imageUrl: string;
  summary: string;
  highlights: string[];
  stats: {
    label: string;
    value: string;
  }[];
}

export interface QuestEntry {
  id: string;
  type: 'Main' | 'Side';
  title: string;
  guild: string;
  location: string;
  period: string;
  status: 'Completed' | 'Active';
  summary: string;
  objectives: string[];
  lootSkills: string[];
}

export interface SkillNode {
  id: string;
  name: string;
  branch: 'Engines & Runtime' | 'Core Languages' | 'Rendering & Shaders' | 'Systems & Netcode';
  years: string;
  shippedCount: number;
  tier: 'Mastery' | 'Proficient' | 'Specialized';
  description: string;
  tools: string[];
}

export const HERO_PROFILE = {
  name: 'Hamdan Akmal',
  title: 'Game Developer',
  guild: 'Independent & Studio Collaborator',
  location: 'PC & Mobile',
  availability: 'Available for Game Dev Roles & Projects',
  email: 'hamdanakmal171@gmail.com',
  itchProfileUrl: 'https://hamdanakmal.itch.io/',
  portraitUrl: '/src/assets/images/hero_pixel_portrait_1797093057797.jpg',
  overworldMapUrl: '/src/assets/images/rpg_overworld_map_1797093058335.jpg',
  bio: 'I build responsive gameplay logic, combat feel, and polished game systems for PC and Mobile. Over the past 3+ years, I have shipped 6 commercial and indie titles and participated in 4 game jams.',
  coreAttributes: [
    { label: 'Shipped Commercial Titles', value: '6 Released', detail: 'PC & Mobile' },
    { label: 'Years in Game Dev', value: '3+ Years', detail: 'Gameplay & Game Logic' },
    { label: 'Target Frame Budget', value: '16.6 ms', detail: '60 FPS Smooth Gameplay' },
    { label: 'Game Jam Entries', value: '4 Jams', detail: 'Rapid Prototyping' },
  ],
};

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'about',
    name: "Hero's Camp",
    subtitle: 'Character Sheet & Bio',
    regionLabel: 'Westwood Path',
    x: 17.5,
    y: 43.5,
    iconType: 'camp',
    npcQuote: 'Inspect my character stats, game logic approach, and shipped platforms.',
  },
  {
    id: 'quests',
    name: 'Resume',
    subtitle: 'Quest Log & Experience',
    regionLabel: 'Harbor Port',
    x: 35.5,
    y: 72.5,
    iconType: 'guild',
    npcQuote: 'Review completed studio campaigns, shipped milestones, and game jam quests.',
  },
  {
    id: 'skills',
    name: 'Skills',
    subtitle: 'Tech Tree & Engines',
    regionLabel: 'Glowing Woods',
    x: 62.5,
    y: 45.5,
    iconType: 'academy',
    npcQuote: 'Check out my game engines, programming languages, and gameplay systems.',
  },
  {
    id: 'inventory',
    name: 'Projects',
    subtitle: 'Games Inventory',
    regionLabel: 'Eastmere Ruins',
    x: 88,
    y: 42.5,
    iconType: 'vault',
    npcQuote: 'Open the inventory bag to inspect and play all 6 of my published games on Itch.io.',
  },
  {
    id: 'arena',
    name: 'Practice Arena',
    subtitle: 'Flappy Controller Mini-Game',
    regionLabel: 'Southfield Clearing',
    x: 73.5,
    y: 74.5,
    iconType: 'arena',
    npcQuote: 'Play a 16-bit Flappy Controller trial: dodge stacks of game dev books and set a high score.',
  },
  {
    id: 'contact',
    name: 'Contact Me',
    subtitle: 'Send a Message',
    regionLabel: 'Northern Pass',
    x: 52.5,
    y: 19.5,
    iconType: 'post',
    npcQuote: 'Send a carrier dispatch for game development roles or collaborations.',
  },
];

// Ordered from most recently published (last) to earliest published (first)
export const INVENTORY_PROJECTS: InventoryProject[] = [
  {
    id: 'astral-protocol',
    name: 'Astral Protocol: Sea of Asteroids',
    slotCode: 'SLOT 01',
    category: 'Games',
    rarity: 'Legendary',
    releaseOrder: 'Release #6 (Latest)',
    genre: 'Space Survival',
    role: 'Game Developer · GameLogic',
    platform: 'WebGL · PC',
    itchUrl: 'https://hamdanakmal.itch.io/astral-protocol',
    stack: ['Survival Systems', 'Resource Logic', 'Zero-G Movement', 'Browser & PC'],
    imageUrl: '/src/assets/images/game_astral_protocol_1797094993409.jpg',
    summary:
      'A space survival game where you pilot an astronaut through asteroid storms, manage oxygen and energy reserves, and complete high-stakes missions across three planets.',
    highlights: [
      'Built dual-resource survival logic balancing oxygen depletion, thruster energy, and asteroid collision hazards.',
      'Designed multi-planet mission objectives with escalating environmental hazards across three distinct worlds.',
      'Tuned responsive thruster physics for smooth navigation through dense asteroid fields.',
    ],
    stats: [
      { label: 'Genre', value: 'Space Survival' },
      { label: 'Planets', value: '3 Worlds' },
      { label: 'Platform', value: 'Browser · PC' },
    ],
  },
  {
    id: 'a-level-below',
    name: 'A Level Below',
    slotCode: 'SLOT 02',
    category: 'Games',
    rarity: 'Legendary',
    releaseOrder: 'Release #5',
    genre: '3D Anomaly Puzzle',
    role: 'Game Developer · GameLogic',
    platform: '3D · Browser & PC',
    itchUrl: 'https://hamdanakmal.itch.io/a-level-below',
    stack: ['3D Exploration', 'Anomaly State Logic', 'Game Jam Build', 'Atmospheric Audio'],
    imageUrl: '/src/assets/images/game_a_level_below_1797094992884.jpg',
    summary:
      'An atmospheric 3D anomaly-spotting puzzle and horror game created for a game jam. Descend through 7 repeating floors and spot subtle environmental changes where a single mistake costs everything.',
    highlights: [
      'Architected a randomized floor-anomaly manager controlling subtle lighting, prop, and audio shifts across 7 levels.',
      'Implemented high-stakes progression logic where overlooking a single anomaly resets your descent.',
      'Crafted tense environmental storytelling inside a compact game jam timeline.',
    ],
    stats: [
      { label: 'Perspective', value: '3D First-Person' },
      { label: 'Floors', value: '7 Levels' },
      { label: 'Origin', value: 'Game Jam' },
    ],
  },
  {
    id: 'exploit-to-the-top',
    name: 'Exploit to the Top',
    slotCode: 'SLOT 03',
    category: 'Games',
    rarity: 'Epic',
    releaseOrder: 'Release #4',
    genre: '3D Glitch Platformer',
    role: 'Game Developer · GameLogic',
    platform: '3D · Browser & PC',
    itchUrl: 'https://hamdanakmal.itch.io/exploit-to-the-top',
    stack: ['3D Platforming', 'Physics Exploits', 'Level Design', 'Browser & PC'],
    imageUrl: '/src/assets/images/game_exploit_top_1797094994358.jpg',
    summary:
      'A vertical 3D platformer built around climbing to the summit by deliberately abusing glitches, physics quirks, and developer-intended exploits.',
    highlights: [
      'Designed intentional collision and momentum edge cases that reward creative player experimentation.',
      'Built vertical obstacle sequences engineered specifically around clipping, boosts, and physics tricks.',
      'Tuned responsive air control and checkpoint flow for speedrun-friendly climbing.',
    ],
    stats: [
      { label: 'Genre', value: '3D Platformer' },
      { label: 'Core Hook', value: 'Glitch Mechanics' },
      { label: 'Platform', value: 'Browser · PC' },
    ],
  },
  {
    id: 'reapers-fall',
    name: "Reaper's Fall",
    slotCode: 'SLOT 04',
    category: 'Games',
    rarity: 'Epic',
    releaseOrder: 'Release #3',
    genre: '2D Arcade',
    role: 'Game Developer · GameLogic',
    platform: '2D · Browser & PC',
    itchUrl: 'https://hamdanakmal.itch.io/reapers-fall',
    stack: ['2D Arcade Logic', 'Wave Spawner', 'Score Combo System', 'Browser & PC'],
    imageUrl: '/src/assets/images/game_reapers_fall_1797094994294.jpg',
    summary:
      'A fast-paced 2D arcade game where you must catch falling skulls before they shatter and allow the earth to be devoured.',
    highlights: [
      'Implemented escalating wave spawner curves with varied drop speeds and spawn patterns.',
      'Built crisp 2D catch hitboxes, combo multipliers, and fail-state feedback.',
      'Focused on instant pick-up-and-play arcade pacing for browser sessions.',
    ],
    stats: [
      { label: 'Perspective', value: '2D Arcade' },
      { label: 'Loop', value: 'Catch & Survive' },
      { label: 'Platform', value: 'Browser · PC' },
    ],
  },
  {
    id: 'mortal-kind',
    name: 'Mortal Kind FPS',
    slotCode: 'SLOT 05',
    category: 'Games',
    rarity: 'Rare',
    releaseOrder: 'Release #2',
    genre: 'Tactical Horror FPS',
    role: 'Game Developer · GameLogic',
    platform: '3D · Browser & PC',
    itchUrl: 'https://hamdanakmal.itch.io/mortal-kind',
    stack: ['First-Person Shooter', 'Random Chaos Events', 'Enemy AI', 'Horror Atmosphere'],
    imageUrl: '/src/assets/images/game_mortal_kind_1797094994178.jpg',
    summary:
      'A horror-themed first-person shooter blending tactical combat with unpredictable chaos events triggered every few seconds.',
    highlights: [
      'Programmed a timed chaos-event director injecting modifiers, hazards, and surprises mid-firefight.',
      'Combined first-person shooting mechanics with horror lighting and survival pressure.',
      'Balanced tactical weapon pacing against sudden rule-bending chaos rounds.',
    ],
    stats: [
      { label: 'Genre', value: 'Horror FPS' },
      { label: 'Signature', value: 'Chaos Events' },
      { label: 'Platform', value: 'Browser · PC' },
    ],
  },
  {
    id: 'the-forbidden-one',
    name: 'The Forbidden One: Demon Verse',
    slotCode: 'SLOT 06',
    category: 'Games',
    rarity: 'Rare',
    releaseOrder: 'Release #1 (First)',
    genre: 'Horror Escape',
    role: 'Game Developer · GameLogic',
    platform: 'Browser & PC',
    itchUrl: 'https://hamdanakmal.itch.io/the-forbidden-one',
    stack: ['Stealth & Escape AI', 'Horror Tension', 'Patrol & Detection', 'Browser & PC'],
    imageUrl: '/src/assets/images/game_forbidden_one_1797094994924.jpg',
    summary:
      'A tense horror escape game focused on outsmarting, hiding from, and surviving pursuit by a mysterious demonic entity.',
    highlights: [
      'Built entity patrol, line-of-sight detection, and pursuit state transitions.',
      'Designed hiding spots and escape routes that reward patience and spatial awareness.',
      'Marked my first published release on Itch.io, establishing core gameplay and AI fundamentals.',
    ],
    stats: [
      { label: 'Genre', value: 'Horror Escape' },
      { label: 'Milestone', value: 'First Release' },
      { label: 'Platform', value: 'Browser · PC' },
    ],
  },
];

export const QUEST_LOG: QuestEntry[] = [
  {
    id: 'q-lead-gameplay',
    type: 'Main',
    title: 'Game Developer (Gameplay & Logic)',
    guild: 'Independent & Studio Projects',
    location: 'PC & Mobile',
    period: '2024 – Present',
    status: 'Active',
    summary:
      'Architecting core gameplay loops, combat state machines, save systems, and cross-platform controls across PC and Mobile releases.',
    objectives: [
      'Published 6 games on Itch.io spanning 3D anomaly horror, glitch platforming, space survival, FPS, and 2D arcade.',
      'Designed modular ability, inventory, and quest progression systems built for rapid iteration.',
      'Profiled memory and CPU budgets to keep frame pacing steady at 60 FPS across PC and Mobile.',
    ],
    lootSkills: ['Unity C#', 'Godot 4', 'Game Logic', 'Mobile Optimization', 'UI Systems'],
  },
  {
    id: 'q-studio-dev',
    type: 'Main',
    title: 'Gameplay Programmer',
    guild: 'Indie Game Collaborations',
    location: 'Remote (PC & Mobile)',
    period: '2023 – 2024',
    status: 'Completed',
    summary:
      'Built enemy AI, survival resource systems, and progression mechanics for stylized 2D and 3D titles.',
    objectives: [
      'Implemented stealth detection AI, chaos event directors, and wave-spawner gameplay loops.',
      'Integrated cross-platform input handling supporting keyboard/mouse, gamepads, and mobile touch controls.',
      'Collaborated with artists and audio designers to wire hit-stop, screen shake, and sound feedback.',
    ],
    lootSkills: ['C#', 'State Machines', 'AI Behavior', 'Input Systems', 'Audio Integration'],
  },
  {
    id: 'q-jams',
    type: 'Side',
    title: '4 Game Jam Completions',
    guild: 'Itch.io & Community Jams',
    location: '48–72 Hour Sprints',
    period: '2023 – 2025',
    status: 'Completed',
    summary:
      'Designed and programmed complete playable prototypes under tight deadlines, including A Level Below.',
    objectives: [
      'Delivered 4 finished playable jam builds on schedule with polished title screens, audio, and core loops.',
      'Led gameplay programming and rapid mechanic tuning.',
    ],
    lootSkills: ['Rapid Prototyping', 'Game Feel', 'WebGL & PC Builds'],
  },
  {
    id: 'q-cs-edu',
    type: 'Side',
    title: 'Intro to GameDev',
    guild: 'Self-Directed & Practice Projects',
    location: 'Foundation Quest',
    period: '2021 – 2023',
    status: 'Completed',
    summary:
      'Learnt basics of game dev through practice projects on GDevelop.',
    objectives: [
      'Created custom 2D collision demos, movement prototypes, and event-driven game mechanics.',
      'Built foundational problem-solving skills before shipping my first published titles.',
    ],
    lootSkills: ['Basic GameDev Knowledge', 'VectorMath', 'Collisions', 'Debugging'],
  },
];

export const SKILL_TREE: SkillNode[] = [
  {
    id: 'sk-unity',
    name: 'Unity & C# Gameplay',
    branch: 'Engines & Runtime',
    years: '3+ Years',
    shippedCount: 4,
    tier: 'Mastery',
    description:
      'Core engine for shipping PC and Mobile games: ScriptableObjects, modular state machines, URP rendering, and mobile performance profiling.',
    tools: ['C#', 'Unity URP', 'Input System', 'Addressables'],
  },
  {
    id: 'sk-godot',
    name: 'Godot 4 & GDScript',
    branch: 'Engines & Runtime',
    years: '2+ Years',
    shippedCount: 2,
    tier: 'Proficient',
    description:
      'Scene-tree composition, custom resources, signal-driven UI architecture, and 2D/3D rendering pipelines.',
    tools: ['GDScript', 'C++ GDExtension', '2D Lighting'],
  },
  {
    id: 'sk-csharp',
    name: 'C# Game Logic',
    branch: 'Core Languages',
    years: '3+ Years',
    shippedCount: 6,
    tier: 'Mastery',
    description:
      'Clean, maintainable gameplay architecture with decoupled event buses, zero-GC update loops, and deterministic save/load serialization.',
    tools: ['OOP & Interfaces', 'Coroutines / Async', 'JSON & Binary Saves'],
  },
  {
    id: 'sk-cpp',
    name: 'C++ & TypeScript',
    branch: 'Core Languages',
    years: '2+ Years',
    shippedCount: 2,
    tier: 'Proficient',
    description:
      'Performance-critical gameplay modules in C++ alongside interactive web prototypes and game tooling in TypeScript.',
    tools: ['C++17/20', 'TypeScript', 'Web Audio API'],
  },
  {
    id: 'sk-ui-juice',
    name: 'Game Feel & Pixel UI',
    branch: 'Rendering & Shaders',
    years: '3+ Years',
    shippedCount: 6,
    tier: 'Mastery',
    description:
      'Responsive player feel through hit-stop, camera trauma, snappy menus, tactile inventory systems, and crisp 16-bit UI feedback.',
    tools: ['Tweening', 'Camera Systems', 'HUD & Menus'],
  },
  {
    id: 'sk-shaders',
    name: '2D/3D Shaders & Lighting',
    branch: 'Rendering & Shaders',
    years: '2+ Years',
    shippedCount: 3,
    tier: 'Proficient',
    description:
      'Atmospheric horror lighting, sprite outlines, hit-flash effects, and mobile-friendly fragment shaders.',
    tools: ['Shader Graph', 'GLSL', 'HLSL'],
  },
  {
    id: 'sk-gamelogic',
    name: 'Combat, AI & Quest Systems',
    branch: 'Systems & Netcode',
    years: '3+ Years',
    shippedCount: 6,
    tier: 'Mastery',
    description:
      'Designing and coding core game loops: enemy state machines, anomaly directors, chaos modifiers, inventory bags, and quest trackers.',
    tools: ['State Machines', 'Pathfinding (A*)', 'Economy Balancing'],
  },
  {
    id: 'sk-mobile',
    name: 'PC & Mobile Optimization',
    branch: 'Systems & Netcode',
    years: '3+ Years',
    shippedCount: 6,
    tier: 'Mastery',
    description:
      'Object pooling, draw-call batching, adaptive touch/gamepad controls, and memory profiling for smooth 60 FPS across devices.',
    tools: ['Object Pooling', 'Touch & Gamepad', 'Frame Profiling'],
  },
];
