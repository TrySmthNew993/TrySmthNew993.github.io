/**
 * Apexware — Game Catalog Manifest
 * ---------------------------------
 * Add new GitHub-hosted games here.
 *
 * Next Update (Adding Game Icons):
 * 1. Place icon files inside ./assets/icons/ (e.g. rally.png, formula-manager.png, or .svg/.webp)
 * 2. Set `icon: "./assets/icons/<filename>"` on each game entry below.
 * 3. Any missing or null `icon` automatically renders the Obsidian Frosted Icon Slot placeholder.
 */

window.APEXWARE_CONFIG = {
  brand: "Apexware",
  githubProfile: "https://github.com/TrySmthNew993",
  showSlotHints: true
};

window.APEXWARE_GAMES = [
  {
    id: "apex-group-b-rally",
    title: "Apex Group B Rally",
    subtitle: "1986 WRC Rally Simulator",
    description:
      "First-person 3D WebGL rally simulator with an animated co-pilot, 10 physical terrain surfaces, 4 iconic Group B machines, and 8 international stages.",
    category: "racing",
    status: "LIVE",
    icon: "./assets/icons/rally.jpeg",
    iconSlot: {
      code: "01",
      monogram: "BR",
      accent: "#f43f5e",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/apex-group-b-rally/",
    repoUrl: "https://github.com/TrySmthNew993/apex-group-b-rally",
    secondaryLink: {
      label: "Mobile Edition",
      url: "https://trysmthnew993.github.io/apex-group-b-rally/mobile.html"
    },
    tags: ["Three.js", "WebGL", "Cockpit POV", "PC & Mobile"]
  },
  {
    id: "formula-manager",
    title: "Formula Manager",
    subtitle: "2026–2027 Team Principal Sim",
    description:
      "Zero-dependency Grand Prix management simulator featuring active-aero R&D, 3-phase qualifying, live 2D race telemetry, driver contracts, and a Paddock Editor.",
    category: "simulation",
    status: "LIVE",
    icon: "./assets/icons/formula-manager.jpeg",
    iconSlot: {
      code: "02",
      monogram: "FM",
      accent: "#38bdf8",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/formula-manager/",
    repoUrl: "https://github.com/TrySmthNew993/formula-manager",
    secondaryLink: null,
    tags: ["Strategy", "Live Telemetry", "60+ Drivers", "Single-File"]
  },
  {
    id: "knightlink-chess",
    title: "KnightLink Chess",
    subtitle: "Online P2P & Local Chess",
    description:
      "Online and local multiplayer chess with timers, clean board animations, and zero-server peer-to-peer WebRTC networking designed for browser play.",
    category: "strategy",
    status: "LIVE",
    icon: "./assets/icons/chess.jpeg",
    iconSlot: {
      code: "03",
      monogram: "KC",
      accent: "#a855f7",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/chess-online/",
    repoUrl: "https://github.com/TrySmthNew993/chess-online",
    secondaryLink: null,
    tags: ["Chess", "WebRTC P2P", "Multiplayer", "Timers"]
  },
  {
    id: "voxel-sandbox",
    title: "Voxel Sandbox",
    subtitle: "3D Procedural WebGL World",
    description:
      "A modular, 60 FPS browser-based 3D voxel sandbox featuring procedural infinite worlds, biomes, subterranean caves, first-person physics, and browser P2P WebRTC multiplayer.",
    category: "sandbox",
    status: "LIVE",
    icon: "./assets/icons/voxel.jpeg",
    iconSlot: {
      code: "04",
      monogram: "VX",
      accent: "#10b981",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/voxel-sandbox/",
    repoUrl: "https://github.com/TrySmthNew993/voxel-sandbox",
    secondaryLink: null,
    tags: ["Three.js", "Voxel", "WebRTC P2P", "Procedural", "60 FPS"]
  },
  {
    id: "apex-formula-gp",
    title: "Apex Formula GP",
    subtitle: "2026 World Grand Prix Sim",
    description:
      "A 3D WebGL open-wheel Formula racing simulator featuring 10 constructors, 20 drivers, 8 iconic circuits, AI wheel-to-wheel grid racing, DRS, ERS boost, and a true 1st-person cockpit view.",
    category: "racing",
    status: "LIVE",
    icon: "./assets/icons/formula-gp.jpeg",
    iconSlot: {
      code: "05",
      monogram: "FG",
      accent: "#f59e0b",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/apex-formula-gp/",
    repoUrl: "https://github.com/TrySmthNew993/apex-formula-gp",
    secondaryLink: null,
    tags: ["Three.js", "WebGL", "Open-Wheel", "DRS & ERS", "Cockpit POV"]
  },
  {
    id: "apex-ex",
    title: "ApexEX",
    subtitle: "Stock & Crypto Market Sim",
    description:
      "A mobile-first browser market simulator featuring 16 crypto and company stock pairs, live order book, candlestick charts, limit/market orders, and portfolio simulation.",
    category: "simulation",
    status: "UNDER TESTING",
    icon: "./assets/icons/apex-ex.jpeg",
    iconSlot: {
      code: "06",
      monogram: "EX",
      accent: "#38bdf8",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/apex-market-simulator/",
    repoUrl: "https://github.com/TrySmthNew993/apex-market-simulator",
    secondaryLink: null,
    tags: ["Market Sim", "Stocks & Crypto", "Candlestick Charts", "Order Book", "PnL"]
  },
  {
    id: "bloodcore-ultraquake",
    title: "UltraQuake",
    subtitle: "Kinetic Retro-Cyber Browser FPS",
    description:
      "A fast-paced kinetic retro-cyber FPS in ULTRAKILL & Quake style with PS1 dithered textures, dynamic lighting, 4 combo weapons (coin ricoshots, core nukes), and endless generative mode.",
    category: "action",
    status: "LIVE",
    icon: "./assets/icons/ultraquake.jpeg",
    iconSlot: {
      code: "07",
      monogram: "UQ",
      accent: "#ef4444",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/bloodcore-ultraquake/",
    repoUrl: "https://github.com/TrySmthNew993/bloodcore-ultraquake",
    secondaryLink: null,
    tags: ["Three.js", "FPS", "Retro 3D", "Quake / ULTRAKILL", "Breakcore Synth"]
  },
  {
    id: "rooftop-vertigo",
    title: "Rooftop Vertigo",
    subtitle: "3D Urban Exploration & Roofing Sim",
    description:
      "A 3D first-person illegal urban exploration, roofing, and high-altitude extraction game. Explore wet alleys, bunker wings, ventilation ducts, and scale skyscrapers up to a 220m TV lattice mast.",
    category: "simulation",
    status: "LIVE",
    icon: "./assets/icons/rooftop-vertigo.jpeg",
    iconSlot: {
      code: "08",
      monogram: "RV",
      accent: "#64748b",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/rooftop-vertigo/",
    repoUrl: "https://github.com/TrySmthNew993/rooftop-vertigo",
    secondaryLink: null,
    tags: ["Three.js", "First-Person", "Urban Exploration", "Parkour & Climbing", "PBR Night"]
  },
  {
    id: "zachep-bunker",
    title: "Zachep // Object-47",
    subtitle: "Train Surfing & Bunker Infiltration",
    description:
      "A fast-paced 3D first-person train surfing (зачеп) and underground military bunker infiltration game. Cling to high-speed trains, dodge overhead beams, jump between railcars, penetrate sealed underground sectors, and bypass security drones.",
    category: "action",
    status: "LIVE",
    icon: "./assets/icons/zachep-bunker.jpeg",
    iconSlot: {
      code: "09",
      monogram: "ZB",
      accent: "#f97316",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/zachep-bunker/",
    repoUrl: "https://github.com/TrySmthNew993/zachep-bunker",
    secondaryLink: null,
    tags: ["Three.js", "First-Person", "Train Surfing", "Bunker", "Retro 3D", "Zero Alloc"]
  },
  {
    id: "baraholka-pro",
    title: "Baraholka PRO",
    subtitle: "Flea Market & Auto/Realty Haggling Sim",
    description:
      "Mobile-first marketplace negotiation simulator with 89 real-photo listings (23 cars, 8 flats, genuine & scammer traps, aggressive sellers), VIN/registry/IMEI checks, Career Mode, and UA/EN + UAH/EUR.",
    category: "simulation",
    status: "LIVE",
    icon: "./assets/icons/baraholka-pro.jpeg",
    iconSlot: {
      code: "10",
      monogram: "BP",
      accent: "#000000",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/baraholka-game/",
    repoUrl: "https://github.com/TrySmthNew993/baraholka-game",
    secondaryLink: null,
    tags: ["Simulation", "89 Listings", "Supercars & Scams", "Career Mode", "UA / EN"]
  },
  {
    id: "baraholka-gemini",
    title: "Baraholka PRO [Gemini AI]",
    subtitle: "AI Free-Text Marketplace Sim",
    description:
      "AI-powered edition of Baraholka PRO: type anything to negotiate with 89 AI-roleplayed sellers (incl. aggressive sellers & 10 scammer traps), VIN/registry/IMEI checks & Career Mode. Supports Gemini, Groq, OpenRouter, OpenAI.",
    category: "simulation",
    status: "LIVE",
    icon: "./assets/icons/baraholka-pro.jpeg",
    iconSlot: {
      code: "11",
      monogram: "BG",
      accent: "#23e5db",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/baraholka-gemini/",
    repoUrl: "https://github.com/TrySmthNew993/baraholka-gemini",
    secondaryLink: null,
    tags: ["Gemini / Groq AI", "Free-Text Chat", "89 Listings", "Scam Traps", "BYOK"]
  },
  {
    id: "gta-olx-car-flipper",
    title: "АвтоПерекуп: Тіньовий OLX",
    subtitle: "46 Real Cars × Multi-Stage Heist Sim",
    description:
      "Mobile-first car flipping & crime tycoon with 46 real-photo cars (Rolls-Royce, Bentley, Maybach, Cadillac, Ferrari, Lamborghini, McLaren). Inspect VINs, haggle in chat, beat 4-stage security heists (key cloning, alarm wires, GPS jammer, lockpick), choose career origins, and complete VIP contracts.",
    category: "simulation",
    status: "LIVE",
    icon: "./assets/icons/gta-olx-car-flipper.svg",
    iconSlot: {
      code: "12",
      monogram: "AO",
      accent: "#000000",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/gta-olx-car-flipper/",
    repoUrl: "https://github.com/TrySmthNew993/gta-olx-car-flipper",
    secondaryLink: null,
    tags: ["Simulation", "46 Real Cars", "4-Stage Heists", "Origins & Contracts", "Mobile-First"]
  },
  {
    id: "mercadona-sim",
    title: "CAJERO! — Mercadona Sim",
    subtitle: "Checkout Cashier & Shop Career Sim",
    description:
      "Browser-based Mercadona shop worker simulator: scan groceries on the moving belt inside the perfect zone, process card taps and exact cash change, earn promotions from Trainee to Regional Director, or branch off to run your own Mi Mercado shop.",
    category: "simulation",
    status: "LIVE",
    icon: "./assets/icons/mercadona-sim.svg",
    iconSlot: {
      code: "13",
      monogram: "MS",
      accent: "#000000",
      hint: "ICON SLOT"
    },
    pageUrl: "https://trysmthnew993.github.io/mercadona-sim/",
    repoUrl: "https://github.com/TrySmthNew993/mercadona-sim",
    secondaryLink: null,
    tags: ["Simulation", "Cashier Career", "Tycoon Mode", "Web Audio SFX", "Zero Dependencies"]
  }
];
