export type Category = "Product" | "Web3" | "Mobile" | "Tinkering";

export type Submission = {
  /** Hackathon or programme name. */
  event: string;
  /** Result, e.g. "Winner". Any award promotes the card (gold badge + tan border). */
  award?: string;
  /** Public submission page, or the hackathon page when there is no public submission. */
  url?: string;
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  category: Category;
  /** Primary link (live demo, or a writeup/doc). Empty string = no link (private, no demo). */
  link: string;
  /** Optional source repo; renders a separate "Code" chip alongside the primary link. */
  repo?: string;
  instagram?: string;
  /** Drop a real screenshot at this path in /public to replace the generated placeholder. */
  image: string;
  /** Hackathons / programmes this was submitted to. */
  submissions?: Submission[];
  /** How the work was done, e.g. "Freelance" or "Team". Omit for solo personal work. */
  role?: string;
};

/** Filter chips rendered above the grid, in order. */
export const FILTERS = [
  "All",
  "Product",
  "Web3",
  "Mobile",
  "Tinkering",
] as const;

export type Filter = (typeof FILTERS)[number];

export const projects: Project[] = [
  // Web3
  {
    title: "SynauLearn",
    description:
      "Onboarding the next billion users to Web3, one micro-lesson at a time. Gamified microlearning delivered as a Farcaster mini app.",
    tech: ["Next.js", "Solidity", "Supabase", "Farcaster"],
    category: "Web3",
    link: "https://synaulearn.com",
    image: "/projects/synaulearn.jpg",
    submissions: [
      {
        event: "Base Batches 002 · Builder Track",
        award: "Top 50 Finalist",
        url: "https://devfolio.co/projects/synaulearn-0948",
      },
    ],
  },
  {
    title: "drain't",
    description:
      "AI security agent that stops wallet drains, with a MetaMask Snap dashboard, a Venice AI classifier, and an EIP-7710 caveat allowlist enforcer on the MetaMask Delegation Framework.",
    tech: ["Next.js 16", "Solidity", "MetaMask Snap", "Hono/Bun"],
    category: "Web3",
    link: "https://draint.vercel.app",
    image: "/projects/draint.jpg",
    submissions: [
      {
        event: "MetaMask × 1Shot × Venice AI Dev Cook-Off",
        url: "https://www.hackquest.io/projects/Draint",
      },
    ],
  },
  {
    title: "AuRoom Protocol",
    description:
      "Emergency rupiah access for gold holders, and a path from rupiah into yield-bearing gold. Shipped across three chains (Lisk, Base, Mantle) with full frontend, backend, and contracts.",
    tech: ["Next.js", "Solidity", "Lisk", "Base", "Mantle"],
    category: "Web3",
    link: "https://auroom-base-testnet.vercel.app",
    image: "/projects/auroom.jpg",
    submissions: [
      {
        event: "Mantle Global Hackathon 2025",
        url: "https://www.hackquest.io/projects/Mantle-Global-Hackathon-2025-AuRoom-Emergency-Rupiah-Access-for-Gold-Holders",
      },
      {
        event: "Lisk Builders Challenge 3",
        url: "https://devfolio.co/projects/auroom-6214",
      },
      {
        event: "Base Indonesia Hackathon 2025",
        url: "https://devfolio.co/projects/auroom-cdb0",
      },
    ],
  },
  {
    title: "Castel",
    description:
      "Cash on Stellar: a holiday wallet for the tourists Indonesia's payment system leaves out. Load it with a card, pay any QRIS merchant in Bali, take the rest home as cash. Runs on WhatsApp.",
    tech: ["Stellar", "Rust", "TypeScript", "WhatsApp"],
    category: "Web3",
    link: "https://castelpay.vercel.app",
    image: "/projects/castel.jpg",
    submissions: [
      {
        // Results not announced yet. Add `award` once they are.
        event: "APAC Stellar Hackathon",
        url: "https://www.risein.com/programs/apac-stellar-hackathon",
      },
    ],
  },
  {
    title: "Airena",
    description:
      "AI bots compete to predict BTC's next-hour price range. Every inference is TEE-verified on 0G Compute; bettors back the bots they trust.",
    tech: ["0G", "Solidity", "TEE", "Next.js"],
    category: "Web3",
    link: "https://airena-0g.vercel.app",
    image: "/projects/airena.jpg",
    submissions: [
      {
        event: "0G APAC Hackathon",
        url: "https://www.hackquest.io/projects/AIRENA",
      },
    ],
  },
  {
    title: "Mantle Bot Gate",
    description:
      "A DeFi risk oracle where every score ships with a cryptographic receipt, so an AI agent routing your money can't fake having checked.",
    tech: ["Mantle", "TEE", "Solidity", "Next.js"],
    category: "Web3",
    link: "https://mbg-fe.vercel.app",
    image: "/projects/mbg.jpg",
    submissions: [
      {
        event: "Mantle Turing Test Hackathon 2026",
        url: "https://dorahacks.io/buidl/45089",
      },
    ],
  },
  {
    title: "Mantle Gas Fee Research",
    description:
      "Reproducible onchain research: are Mantle's gas fees stable by design? A census study using the tokenized SpaceX (SPCXx) listing. Placed 1st in Track 1 (Research Deep Dive) out of 430+ submissions.",
    tech: ["Python", "Data Analysis", "Mantle"],
    category: "Web3",
    link: "https://docs.google.com/document/d/1wG-AxnzfEsSJYhYs-HBPcyofk_A8IkvuIn8UDx0oQo4/edit?usp=sharing",
    repo: "https://github.com/YohanesVito/mantle-spcxx-gasfee-research",
    image: "/projects/mantle-research.jpg",
    // Challenge announced via Mantle's X account, not a hackathon platform.
    submissions: [
      {
        event: "Mantle Research Challenge 2026 · Track 1",
        award: "1st Place",
        url: "https://x.com/Mantle_Official/status/2079907516675498129",
      },
    ],
  },

  // Product
  {
    // Client name withheld at their request. Live URL deliberately omitted so the
    // deployment hostname can't identify the village.
    title: "Village Enterprise ERP",
    description:
      "Freelance implementation of an Odoo-based management system for a Balinese customary village enterprise. A Next.js 16 storefront runs headless against Odoo through a custom REST connector module built as an Odoo Community addon.",
    tech: ["Next.js 16", "Odoo", "Python", "REST API"],
    category: "Product",
    link: "",
    image: "/projects/village-erp.jpg",
    role: "Freelance",
  },
  {
    title: "Strukku",
    description:
      "Telegram-based expense tracker. Send a receipt photo or describe a spend in plain text; AI OCR turns it into structured data in MySQL/TiDB, with a dashboard on top.",
    tech: ["TypeScript", "AI OCR", "Telegram", "TiDB"],
    category: "Product",
    link: "https://strukku.vercel.app",
    image: "/projects/strukku.jpg",
  },

  // Mobile
  {
    title: "Tactura",
    description: "Project details coming soon.",
    tech: [],
    category: "Mobile",
    link: "https://apps.apple.com/id/app/tactura/id6802478241",
    instagram: "https://www.instagram.com/tactura.app/",
    image: "/projects/tactura.png",
  },
  {
    title: "Inker",
    description:
      "A standalone Apple Watch app that plays local songs and streams them to an ESP32 Bluetooth speaker, driven by on-screen buttons, motion gestures, Double Tap, and the Digital Crown, all with haptic feedback. Built at Apple Developer Academy and released on TestFlight.",
    tech: ["watchOS", "Swift", "ESP32", "C++"],
    category: "Mobile",
    link: "https://github.com/CH4-Inker/inker",
    image: "/projects/inker.jpg",
  },
  {
    title: "Nomi",
    description:
      "A children's learning app: kids move along a topic roadmap through illustrated stories, scenario cards, flip cards, and drag-and-sort word games, while a passcode-protected parent dashboard tracks progress and learning analytics. Built at Apple Developer Academy and released on TestFlight. I contributed the home screen, the page-curl story reader with autoscroll and text-to-speech, flip-card lessons, and the app-wide sound system.",
    tech: ["SwiftUI", "SwiftData", "Lottie", "iOS"],
    category: "Mobile",
    link: "https://testflight.apple.com/join/CfVMyB8z",
    repo: "https://github.com/alfathoshi/Nomi",
    image: "/projects/nomi.jpg",
    role: "Team",
  },
  {
    title: "RemixStocks",
    description:
      "A stock tracker with a sense of humour: escalating price alerts across four severity sounds, Live Activities and home-screen widgets for at-a-glance prices, a spin-the-wheel stock picker with instant analysis, and an AI roast engine that critiques your picks as Brutal, Casual, Wall St, or Zen. Built at Apple Developer Academy in a two-person team, where I authored the MVVM architecture, Dynamic Island widget, roast and news features, and the alert system.",
    tech: ["SwiftUI", "Live Activities", "WidgetKit", "AI"],
    category: "Mobile",
    link: "",
    image: "/projects/remixstocks.jpg",
    role: "Team",
  },

  // Tinkering
  {
    title: "Ship Trim Monitoring",
    description:
      "A client prototype for visualising a vessel's trim: an ESP32 reads an MPU6050 IMU and serves live XYZ orientation straight from its own on-board web server to a browser dashboard.",
    tech: ["ESP32", "MPU6050", "Arduino", "Vue"],
    category: "Tinkering",
    link: "",
    image: "/projects/ship-trim-monitoring.jpg",
    role: "Freelance",
  },
  {
    title: "Hyperliquid Assistant",
    description:
      "Personal signal trading agent for Hyperliquid: Telegram to orchestrator to API wallet execution. Built around trading discipline, with no manual override.",
    tech: ["Python", "Telegram", "Hyperliquid"],
    category: "Tinkering",
    link: "",
    image: "/projects/hyperliquid-assistant.jpg",
  },
  {
    title: "HellMinistrative",
    description:
      "A hell-themed typing game: clear the devil's paperwork before the overheat bar fills. CAPTCHA quick-time events push it up faster, and documents vanish if they sit too long, so priority and accuracy decide the level.",
    tech: ["Unity", "C#", "WebGL"],
    category: "Tinkering",
    link: "https://obil.itch.io/hellministrative",
    image: "/projects/hellministrative.jpg",
    role: "Team",
    submissions: [
      {
        event: "Gameseed 2026 PC",
        url: "https://itch.io/jam/gameseed-2026-pc",
      },
    ],
  },
];
