export const profile = {
  name: "Shivam Pandey",
  role: "Full-Stack Software Engineer",
  location: "Mumbai, India",
  email: "Shivampandey19981313@gmail.com",
  phone: "+91 9769663304",
  links: {
    linkedin: "https://www.linkedin.com/in/shivampandey98/",
    github: "https://github.com/Shivam13-tech",
    portfolio: "https://shivam-pandey-portfolio.vercel.app/",
  },
  summary:
    "Full-stack engineer with 4+ years of experience building scalable production systems across fintech, SaaS, and enterprise domains. I specialize in designing reliable architectures, developing high-performance web applications, and delivering software that balances technical excellence with real business impact, from initial concept to production deployment.",
};

export const stats = [
  { value: "4+", label: "years shipping production code" },
  { value: "₹200+ Cr", label: "annual txn volume in systems built" },
  { value: "25,000+", label: "monthly active users served" },
  { value: "9", label: "production platforms delivered" },
];

export const skills = [
  {
    group: "languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    group: "frontend",
    items: [
      "React.js",
      "Redux Toolkit",
      "Angular",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    group: "backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSocket / Socket.io",
      "JWT Auth",
    ],
  },
  {
    group: "data_and_cloud",
    items: ["MongoDB", "PostgreSQL", "AWS", "Stripe API"],
  },
  {
    group: "tooling",
    items: ["Git", "GitHub", "Postman"],
  },
];

export const experience = [
  {
    id: "smfg",
    company: "SMFG India Credit",
    role: "Assistant Manager, IT Development",
    location: "Mumbai, India",
    period: "Sept 2024 — Present",
    status: "current",
    summary:
      "Leading enterprise application development at a fintech NBFC — owning platforms end-to-end from requirements through production, in close collaboration with business, QA, and product teams.",
    highlights: [
      {
        title: "Bank Auction Property Portal",
        detail: "Angular · Node.js · Express.js · MongoDB",
        text: "Engineered a property-listing and auction portal serving 25,000+ monthly active users, managing high-volume listing data at scale.",
      },
      {
        title: "eConsent",
        detail: "Angular · Partner integrations",
        text: "Built an insurance and loan consent platform integrated with HDFC and ICICI partner systems, enabling ₹200+ Cr in annual transaction volume.",
      },
      {
        title: "Home Finance (HFC) Platform",
        detail: "End-to-end digital lending",
        text: "Developed an end-to-end digital loan processing platform, streamlining 10,000+ customer applications a year.",
      },
      {
        title: "ID Management Platform",
        detail: "MEAN stack",
        text: "Architected an internal identity platform handling onboarding and lifecycle management for 1,500+ business partners across enterprise systems.",
      },
      {
        title: "eKYC Device Management",
        detail: "Angular",
        text: "Built a system to track and allocate 8,000+ KYC devices across 500+ branches, improving field-device accountability.",
      },
    ],
    award:
      "Company-wide recognition award (2025) for application development contributing to ₹10,000+ Cr in AUM growth.",
  },
  {
    id: "epek",
    company: "Epek Software Solutions",
    role: "Software Developer",
    location: "Remote",
    period: "Sept 2023 — Aug 2024",
    status: "past",
    summary:
      "Delivered full-stack SaaS products within a fully remote engineering team, owning features end-to-end through asynchronous collaboration.",
    highlights: [
      {
        title: "Lasagne",
        detail: "Project management platform",
        text: "Led development of a full-stack PM platform with integrated video/audio calling, Google Drive and Dropbox file management, and a responsive real-time dashboard.",
      },
      {
        title: "Dojo",
        detail: "Crypto-learning platform",
        text: "Built a secure crypto-learning platform, driving a 28% increase in user engagement.",
      },
      {
        title: "Marketing site & landing pages",
        detail: "Performance-focused frontend",
        text: "Designed and developed the company website and multiple landing pages, improving load performance and overall UX.",
      },
    ],
  },
  {
    id: "freelance",
    company: "Self-Employed",
    role: "Full-Stack Developer (Freelance)",
    location: "Mumbai, India",
    period: "Mar 2022 — Jul 2023",
    status: "past",
    summary:
      "Owned complete client engagements solo — technical scoping, architecture, development, and deployment — across hospitality, manufacturing (PCB/LED), and government-affiliated education sectors.",
    highlights: [
      {
        title: "Multi-sector delivery",
        detail: "MERN / MEAN",
        text: "Independently delivered full-stack applications across multiple concurrent projects, tailoring each system to sector-specific operational needs.",
      },
      {
        title: "End-to-end ownership",
        detail: "Scoping → deployment",
        text: "Owned direct client communication, architecture decisions, and iteration without a supporting team.",
      },
    ],
  },
];

export const projects = [
  {
    id: "syncspace",
    name: "SyncSpace",
    tagline: "Real-time SaaS collaboration platform",
    stack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Socket.io",
      "AWS",
    ],
    description:
      "Workspace management, task tracking, and team dashboards with secure JWT-based auth. Live messaging over Socket.io, AWS S3-powered file management, and role-based access control for secure, scalable team communication.",
    link: "https://sync-space-frontend-dun.vercel.app/",
  },
  {
    id: "flowledger",
    name: "FlowLedger",
    tagline: "Multi-tenant expense management SaaS",
    stack: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "AWS",
    ],
    description:
      "Organization-based workspaces with approval workflows and financial analytics. Secure REST APIs backed by PostgreSQL data models, with AWS S3 document storage for enterprise expense operations.",
    link: "https://flow-ledger-frontend.vercel.app/auth/login",
  },
  {
    id: "wandermate",
    name: "Wandermate",
    tagline: "Full-stack travel booking platform",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Socket.io",
    ],
    description:
      "Discover and book guided tours through secure Stripe payments. Dedicated user and guide portals with tour management, booking administration, RBAC, and anonymous real-time chat for pre-booking communication.",
    link: "https://wandermate-frontend.vercel.app/",
  },
];

export const education = [
  {
    school: "Thakur College of Engineering and Technology",
    degree: "B.E. in Information Technology",
    meta: "CGPA 7.9",
  },
  {
    school: "Thakur Polytechnic",
    degree: "Diploma in Information Technology",
    meta: "79%",
  },
];
