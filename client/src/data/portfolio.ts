export const person = {
  name: "Ashish Kumar Sahu",
  email: "ashish.omm2005@gmail.com",
  location: "Bhubaneswar, Odisha",
  github: "https://github.com/ashishcodes05",
  linkedin: "https://www.linkedin.com/in/ashishcodes05",
  resume: "/Ashish-Kumar-Sahu-Resume.pdf",
};

export type Project = {
  name: string;
  category: string;
  date: string;
  description: string;
  problem: string;
  decisions: string[];
  features: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  kind: "storage" | "tickets" | "blog" | "queue";
};

export const projects: Project[] = [
  {
    name: "SwiftStash", category: "Cloud storage", date: "Oct 2025 – Mar 2026", kind: "storage",
    description: "I built SwiftStash from scratch, from the React interface to the APIs that manage file access, sharing, and direct uploads to Amazon S3.",
    problem: "Give users a way to store and share files with granular access while keeping uploads efficient.",
    decisions: ["Separated business and repository layers for maintainability.", "Used S3 presigned URLs for direct transfers and CloudFront for frontend delivery.", "Added role-based access control, Zod validation and Redis caching."],
    features: ["Secure authentication and authorization", "File sharing with role-based permissions", "Reported 20% faster API responses with Redis caching"],
    stack: ["TypeScript", "Node.js", "AWS S3", "Redis", "React", "Express.js", "MongoDB", "CloudFront", "Zod", "Tailwind CSS"],
    repo: "https://github.com/ashishcodes05/swiftstash",
  },
  {
    name: "MovTick", category: "Ticket booking", date: "Jun 2025 – Jul 2025", kind: "tickets",
    description: "A movie ticket booking experience with real-time seat tracking and secure checkout.",
    problem: "Coordinate time-sensitive seat inventory and payment flows for movie bookings.",
    decisions: ["Built 15+ REST APIs for booking and inventory.", "Used Stripe with idempotency to prevent duplicate requests.", "Moved transactional emails and alerts into Inngest background workflows."],
    features: ["Interactive seat layout", "Movie trailers embedded in the interface", "Clerk authentication and Stripe checkout"],
    stack: ["Node.js", "Express.js", "MongoDB", "React", "Clerk", "Stripe", "Inngest", "Tailwind CSS"],
    repo: "https://github.com/ashishcodes05/MovTick-The-Fast-Ticket-Booking-Platform",
    demo: "https://movtick.vercel.app",
  },
  {
    name: "Vistoria", category: "Publishing", date: "May 2025 – Jun 2025", kind: "blog",
    description: "A responsive blogging platform with AI-assisted content generation and image delivery.",
    problem: "Make writing and publishing a personal blog approachable across screen sizes.",
    decisions: ["Integrated the Gemini API with prompt engineering for dynamic content generation.", "Used ImageKit for asset management and delivery."],
    features: ["Responsive publishing interface", "AI-assisted content generation", "ImageKit asset management"],
    stack: ["Node.js", "Express.js", "MongoDB", "React", "Tailwind CSS", "ImageKit", "Gemini API"],
    repo: "https://github.com/ashishcodes05/Vistoria-Blogging-Platform",
    demo: "https://vistoria-blogging-platform.vercel.app/",
  },
  {
    name: "Distributed Job Queue", category: "Academic research", date: "Oct 2026 – Ongoing", kind: "queue",
    description: "An ongoing investigation of object storage as a persistence layer for distributed jobs.",
    problem: "Explore how persistent storage objects can support queue semantics and reliable distributed execution.",
    decisions: ["Investigating persistence, consistency and execution guarantees.", "Exploring configurable batch sizes and flush intervals.", "Researching recovery and fault tolerance."],
    features: ["Object storage architecture", "Adaptive batching research", "Distributed execution and reliability study"],
    stack: ["Distributed systems", "Object storage", "Queue semantics", "Adaptive batching"],
  },
];

export const skills = [
  { group: "Languages", items: ["C++", "Java", "TypeScript", "JavaScript", "C"] },
  { group: "Frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "OAuth", "Zod"] },
  { group: "Databases & caching", items: ["MongoDB", "MySQL", "Redis"] },
  { group: "Cloud & systems", items: ["AWS S3", "CloudFront", "Ubuntu Linux"] },
  { group: "AI & workflows", items: ["Gemini API", "LLM APIs", "Prompt engineering", "AI workflow automation", "ChatGPT"] },
] as const;

export const profiles = [
  { name: "LeetCode", detail: "Peak contest rating", value: "1862", url: "https://leetcode.com/u/ashishcodes_IN" },
  { name: "CodeChef", detail: "Peak rating · 3 star", value: "1619", url: "https://www.codechef.com/users/ashish_codez" },
];
