export type Experience = {
  /** Display period, e.g. "Feb 2023 – Oct 2025". */
  period: string;
  role: string;
  org?: string;
  /** Optional. Leave out until you have something concrete to say. */
  description?: string;
  tags?: string[];
};

export type Education = {
  period: string;
  school: string;
  degree: string;
};

/** Newest first. Sourced from the LinkedIn profile export. */
export const experience: Experience[] = [
  {
    period: "Mar 2026 – now",
    role: "Cohort 2026",
    org: "Apple Developer Academy Bali @BINUS",
    description:
      "Building Apple-platform apps in SwiftUI: a children's learning app with a parent analytics dashboard, a stock tracker with Live Activities and widgets, and a watchOS controller that streams audio to an ESP32 speaker. Two are on TestFlight.",
    tags: ["SwiftUI", "SwiftData", "watchOS", "WidgetKit"],
  },
  {
    period: "Feb 2023 – Oct 2025",
    role: "Junior Software Engineer",
    org: "Rheem Indonesia (DVS)",
    description:
      "Owned the CRM: mapped the business processes, configured Odoo CRM until it carried day-to-day operations, and kept product data synchronised between Odoo instances. Nearly three years of Odoo from both sides of the table, as the developer and as the client.",
    tags: ["Odoo", "CRM", "Business Process", "Data Sync"],
  },
  {
    period: "2024 – now",
    role: "Freelance Software Engineer",
    description:
      "Delivered production systems for four clients: an Odoo-based ERP for a Balinese village enterprise, a Flutter and Laravel bakery ordering and operations platform, an internal company operations system in Vue, and an ESP32 vessel-trim monitoring prototype.",
    tags: ["Odoo", "Flutter", "Laravel", "Vue", "ESP32"],
  },
  {
    period: "2025 – 2026",
    role: "Web3 Builder",
    org: "Hackathons",
    description:
      "Shipped dApps and Solidity contracts across Base, Lisk, Mantle, 0G, and Stellar, seven submissions in all. Placed 1st in the Mantle Research Challenge (Track 1, of 430+ entries) and reached the Base Batches 002 Builder Track finals (top 50 of 900+) with SynauLearn.",
    tags: ["Solidity", "Next.js", "Multichain", "TEE"],
  },
  {
    period: "Dec 2022 – Jan 2024",
    role: "Research & Development",
    org: "PT Garuda Insani Gigih Teknologi",
    description:
      "Researched and built MRS, an Android app for clinic check-ins: patients register against a clinic using face-based identification, then follow their checkup queue. Kotlin with MVVM, Retrofit, and Room-backed paging so the queue stays readable offline.",
    tags: ["Kotlin", "Android", "MVVM", "Retrofit", "Room"],
  },
  {
    period: "Feb 2021 – Jun 2023",
    role: "Teaching Assistant",
    org: "Universitas Kristen Duta Wacana",
    description:
      "Assisted six courses over six semesters: Object-Oriented Software Engineering, Internet of Things, Android Mobile Programming, Web Programming, Computer Technology, and Programming Algorithms.",
    tags: ["Teaching", "IoT", "Android", "Web"],
  },
  {
    period: "Feb 2022 – Aug 2022",
    role: "Android Learning Path Student",
    org: "Bangkit Academy (Google, Tokopedia, Gojek & Traveloka)",
    description:
      "Google-backed program across Mobile Development, Machine Learning, and Cloud Computing. Built the Kotlin Android app for the team capstone, ABA (Aplikasi Belajar Anak), a children's learning app with speech-recognition practice.",
    tags: ["Android", "Kotlin"],
  },
];

export const education: Education[] = [
  {
    period: "2019 – 2023",
    school: "Universitas Kristen Duta Wacana",
    degree: "Bachelor's degree, Informatics",
  },
  {
    period: "2016 – 2019",
    school: "Kolese De Britto Yogyakarta",
    degree: "Natural Sciences",
  },
];
