export type ProjectCategory =
  | "web-app"
  | "mobile"
  | "tool"
  | "ai"
  | "saas"
  | "open-source";

export type ProjectStatus = "live" | "beta" | "archived" | "coming-soon";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  sourceUrl?: string;
  thumbnail: string;
  category: ProjectCategory[];
  techStack: string[];
  status: ProjectStatus;
  featured?: boolean;
  year: number;
}

export const projects: Project[] = [
  {
    id: "safetyforge-ai",
    name: "SafetyForge.ai",
    tagline: "AI-powered functional safety compliance automation",
    description:
      "Designed, developed, and deployed a full compliance automation platform for ISO 26262 workflows with agentic orchestration, Dockerized services, and AWS-backed infrastructure.",
    url: "https://safetyforge.ai",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas", "ai"],
    techStack: [
      "Next.js",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Redis",
      "Docker",
      "AWS",
    ],
    status: "live",
    featured: true,
    year: 2026,
  },
  {
    id: "curolyn",
    name: "Curolyn.com",
    tagline: "Healthcare job discovery and matchmaking platform",
    description:
      "Built Android and backend systems for real-time healthcare job matching with secure APIs, authentication, cloud synchronization, and retention-focused onboarding UX.",
    url: "https://curolyn.com",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["mobile", "saas"],
    techStack: [
      "Android",
      "Node.js",
      "REST API",
      "Authentication",
      "Cloud Database",
    ],
    status: "beta",
    featured: true,
    year: 2026,
  },
  {
    id: "askajo",
    name: "Askajo.com",
    tagline: "Feedback and survey automation platform",
    description:
      "Developed full-stack survey and analytics experiences with dynamic forms, admin controls, visualization workflows, and automated feedback routing.",
    url: "https://askajo.com",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas", "tool"],
    techStack: [
      "Next.js",
      "Node.js",
      "TypeScript",
      "Analytics",
      "Visualization",
    ],
    status: "live",
    year: 2026,
  },
  {
    id: "modelshoot-ai",
    name: "Modelshoot.ai",
    tagline: "AI-powered virtual modeling and generation platform",
    description:
      "Built iOS and backend architecture with AI worker pipelines, Bull queue orchestration, and scalable microservice deployment for image generation workloads.",
    url: "https://modelshoot.ai",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["mobile", "ai"],
    techStack: [
      "Swift",
      "Next.js",
      "Node.js",
      "Bull",
      "Microservices",
      "AI Pipelines",
    ],
    status: "beta",
    year: 2026,
  },
  {
    id: "verza",
    name: "Verza",
    tagline: "Language learning with immersive AI tutors",
    description:
      "Created Android and backend systems for interactive AI conversation loops, with a scoring engine and real-time progress tracking for learner feedback.",
    url: "https://verza.bostrix.com",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["mobile", "ai"],
    techStack: [
      "Android",
      "Node.js",
      "LLM",
      "Real-time Tracking",
      "Scoring Engine",
    ],
    status: "beta",
    featured: true,
    year: 2026,
  },
  {
    id: "biteiq",
    name: "BiteIQ",
    tagline: "AI-powered nutrition assistant",
    description:
      "Built Android and backend services for AI meal analysis, personalized diet recommendations, and nutrient-aware guidance using food recognition pipelines.",
    url: "https://biteiq.bostrix.com",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["mobile", "ai"],
    techStack: [
      "Android",
      "Node.js",
      "Food Recognition",
      "Nutrition APIs",
      "AI Analysis",
    ],
    status: "beta",
    year: 2026,
  },
  {
    id: "memoa",
    name: "Memoa",
    tagline: "AI-assisted memory machine",
    description:
      "Created Android and backend features around LLM memory embeddings and retrieval, including contextual recall and summary generation for users.",
    url: "https://memoa.bostrix.com",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["mobile", "ai"],
    techStack: ["Android", "Node.js", "LLM", "Embeddings", "Memory Retrieval"],
    status: "beta",
    year: 2026,
  },
  {
    id: "collabsy",
    name: "Collabsy",
    tagline: "Influencer-brand collaboration marketplace",
    description:
      "Developed Android and backend systems connecting brands and influencers, with messaging, analytics dashboards, and payment integration.",
    url: "https://collabsy.bostrix.com",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["mobile", "saas"],
    techStack: ["Android", "Node.js", "Messaging", "Analytics", "Payments"],
    status: "beta",
    year: 2026,
  },
  {
    id: "rariti-ecosystem",
    name: "Rariti.io Ecosystem",
    tagline: "Blockchain product suite for multi-chain finance",
    description:
      "Designed cloud and blockchain architecture for Rariti products, including Payezy.io and Rade.rariti.io, with crypto/fiat payments and event-driven AWS microservices.",
    url: "https://rariti.io",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas", "tool"],
    techStack: [
      "Blockchain",
      "AWS",
      "Terraform",
      "SNS",
      "SQS",
      "Lambda",
      "CloudFront",
      "CloudWatch",
      "Stripe",
      "USDT/BTC/ETH",
    ],
    status: "live",
    featured: true,
    year: 2026,
  },
  {
    id: "python-koabra-codes",
    name: "KoabraCodes Python",
    tagline: "Kid-friendly Python learning platform",
    description:
      "An interactive learning platform that teaches Python through playful lessons, challenge missions, hands-on playground practice, and progress-based achievements.",
    url: "https://python.koabra.codes",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas", "ai"],
    techStack: [
      "Python",
      "Interactive Lessons",
      "Challenge Missions",
      "Learning Dashboard",
      "Gamification",
    ],
    status: "live",
    featured: true,
    year: 2026,
  },
  {
    id: "kidpoints",
    name: "KidPoints",
    tagline: "Behavior tracking made simple for families",
    description:
      "A family-focused behavior tracking platform with custom rewards, co-parent collaboration, real-time sync, and progress analytics to build positive habits together.",
    url: "https://kidspoint.maviosa.com/",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas"],
    techStack: [
      "Rewards System",
      "Real-time Sync",
      "Progress Analytics",
      "Goal Tracking",
      "Privacy-first",
    ],
    status: "live",
    year: 2026,
  },
  {
    id: "carenest",
    name: "CareNest",
    tagline: "Modern fundraising campaign management platform",
    description:
      "A collaborative fundraising platform for charitable organizations with donor management, campaign analytics, and team coordination to improve campaign outcomes.",
    url: "https://carene.st/",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas"],
    techStack: [
      "Donor Management",
      "Campaign Analytics",
      "Team Collaboration",
      "Reporting",
      "Fundraising Workflows",
    ],
    status: "live",
    year: 2026,
  },
  {
    id: "informedkerala",
    name: "InformedKerala",
    tagline: "Interactive voter awareness and discussion platform",
    description:
      "An election-awareness platform for Kerala that lets users explore districts and constituencies, review candidate and issue context, and participate in moderated public discussion.",
    url: "https://kerala2026.com/",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas"],
    techStack: [
      "Interactive District Map",
      "Constituency Explorer",
      "Community Comments",
      "Voting Discussions",
      "Authentication",
    ],
    status: "live",
    year: 2026,
  },
  {
    id: "datamist",
    name: "DataMist",
    tagline: "Multi-store e-commerce analytics command center",
    description:
      "A real-time analytics suite for e-commerce teams with multi-store integrations, collaborative dashboards, custom reporting, and always-on performance monitoring.",
    url: "https://datami.st/",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas", "tool"],
    techStack: [
      "Real-time Analytics",
      "Shopify",
      "Amazon",
      "Custom Reports",
      "Team Management",
    ],
    status: "live",
    year: 2026,
  },
  {
    id: "signgenix",
    name: "SignGenix",
    tagline: "Indoor digital signage themes for TVs and displays",
    description:
      "A digital hoarding solution for indoor TV displays that helps masjids and community spaces publish prayer times, announcements, events, and themed signage layouts.",
    url: "https://signgenix.com/",
    thumbnail: "/thumbnails/placeholder.svg",
    category: ["web-app", "saas", "tool"],
    techStack: [
      "Digital Signage",
      "TV Display Themes",
      "Prayer Time Display",
      "Announcements",
      "Event Management",
    ],
    status: "live",
    year: 2026,
  },
];
