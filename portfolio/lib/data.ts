// Single source of truth for all portfolio content.
// Every value here is sourced directly from the provided profile brief.

export const profile = {
  name: "Samir Raj",
  eyebrow: "Mathematics & Computing @ IIT Guwahati",
  tagline: "Software Engineering · Machine Learning · Quantitative Research",
  description:
    "I build software, machine learning systems, and quantitative research pipelines — combining mathematical thinking with practical engineering.",
  email: "samir.raj.work@gmail.com",
  academicEmail: "r.samir@iitg.ac.in",
  phone: "+91-9369037530",
  github: "https://github.com/samirraj1512",
  linkedin: "https://www.linkedin.com/in/samir-raj-5a18b8284/",
  cvPath: "/Samir_Raj_CV.pdf",
};

export const heroMetrics = [
  { value: "500+", label: "DSA Problems" },
  { value: "1589", label: "Codeforces Max Rating" },
  { value: "70+", label: "Trading Curve Instruments" },
  { value: "1st", label: "Axxela Intern Cohort" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const currentlyExploring = [
  "Machine Learning",
  "Systems",
  "Quantitative Research",
  "Real-Time Applications",
  "Algorithms",
];

export type ExperienceItem = {
  role: string;
  org: string;
  location: string;
  period: string;
  github?: string;
  bullets: string[];
  highlight?: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Trading Research Analyst",
    org: "Axxela Research & Analytics Private Limited",
    location: "Bengaluru, India",
    period: "May 2026 — July 2026",
    github: "https://github.com/samirraj1512/Axxela_Project-main",
    bullets: [
      "Built a Python pipeline for Brent futures data, generating 70+ curve instruments and research reports.",
      "Implemented vectorized backtesting with transaction costs, exposure limits, and walk-forward evaluation.",
      "Developed and benchmarked ML and rule-based strategies using strictly separate out-of-sample windows.",
      "Applied research in simulated live-market trading sessions amid changing commodity prices and risk constraints.",
    ],
    highlight:
      "1st Overall — Axxela Intern Cohort. Ranked 1st among Axxela interns across India offices and received a Pre-Placement Offer.",
  },
  {
    role: "Web Development Intern",
    org: "Rixi Lab",
    location: "Remote",
    period: "August 2025",
    bullets: [
      "Built an AI platform that transforms natural-language prompts into responsive website layouts and generated code.",
      "Designed prompt workflows using the OpenAI API to convert user intent into structured generation requests.",
      "Developed a React editor with preview, regeneration, repositioning, and block insertion for iterative refinement.",
      "Enabled users to refine AI-generated layouts through feedback-driven prompt updates and live visual previews.",
    ],
  },
];

export type ProjectCategory =
  | "Software"
  | "Machine Learning"
  | "Systems"
  | "Algorithms"
  | "Web3";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  filterCategories: ProjectCategory[];
  tech: string[];
  date?: string;
  description: string;
  highlights: string[];
  github: string;
  demo?: string;
  badge?: string;
  featured?: boolean;
  visual: "hotcorner" | "btp" | "greenledger" | "xv6" | "cbs" | "yolo" | "fraud";
};

export const projects: Project[] = [
  {
    slug: "hot-corner",
    title: "Hot Corner",
    subtitle: "Full-Stack Movie Ticket Booking Platform",
    category: "Software Engineering · Full Stack",
    filterCategories: ["Software"],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Redis", "WebRTC", "Stripe"],
    date: "June 2026 — August 2026",
    description:
      "A full-stack movie ticket booking platform with authentication, payments, real-time rooms, chat, and video communication.",
    highlights: [
      "Built and deployed a complete ticket-booking platform using React, Express.js, and MongoDB with separate user/admin interfaces.",
      "Implemented Clerk authentication, role-based CRUD, TMDB integration, and Brevo confirmation emails.",
      "Integrated Stripe Checkout with booking metadata and payment-status workflows using Inngest.",
      'Built "Watch Together" using Socket.IO, WebRTC, and Redis-backed shared room state.',
    ],
    github: "https://github.com/samirraj1512/Hot-Corner",
    demo: "https://hot-corner.vercel.app/",
    featured: true,
    visual: "hotcorner",
  },
  {
    slug: "arsvd-ecg",
    title: "Adaptive-Rank SVD Model Compression for ECG Classification",
    subtitle: "BTP under Prof. Sweta Tiwari",
    category: "Machine Learning · Research · Model Compression",
    filterCategories: ["Machine Learning"],
    tech: ["PyTorch", "CNN", "SVD", "PTB-XL"],
    date: "July 2026 — Present",
    description:
      "Research project investigating adaptive-rank SVD compression of CNN models for ECG classification on resource-constrained wearable devices.",
    highlights: [
      "Built a PyTorch CNN for ECG classification using the PTB-XL dataset.",
      "Implemented SVD-based model compression and evaluated accuracy–compression trade-offs after reconstruction.",
      "Compared SVD with truncation, quantization, pruning, and knowledge-distillation approaches.",
      "Developing adaptive-rank SVD to preserve classification performance under resource constraints.",
    ],
    github: "https://github.com/samirraj1512/ARSVD_Compression_on_ECG",
    badge: "BTP · ONGOING RESEARCH",
    visual: "btp",
  },
  {
    slug: "green-ledger",
    title: "Green Ledger",
    subtitle: "Decentralized Energy & Sustainability Infrastructure",
    category: "Blockchain · Web3 · Zero-Knowledge Proofs · Renewable Energy",
    filterCategories: ["Web3"],
    tech: ["Ethereum", "Solidity", "ERC20", "zk-SNARKs", "Chainlink VRF", "MetaMask"],
    description:
      "A decentralized renewable-energy trading platform where dealers and consumers trade energy and ERC20-based CarbonCredits using blockchain, IoT measurements, zero-knowledge verification, and fair on-chain seller selection.",
    highlights: [
      "Built a decentralized energy and CarbonCredit marketplace using Ethereum smart contracts and ERC20 tokens.",
      "Integrated IoT-based energy monitoring to track renewable energy generation and mint CarbonCredits.",
      "Used zk-SNARKs with Poseidon Hash to verify energy and CarbonCredit availability without exposing unnecessary information.",
      "Used Chainlink VRF to fairly select eligible sellers during order matching.",
      "Implemented MetaMask-based authentication and decentralized transaction execution.",
      "Added gas-fee estimation and transaction notifications.",
    ],
    github: "https://github.com/samirraj1512/defi-kriti",
    visual: "greenledger",
  },
  {
    slug: "os-xv6",
    title: "OS-Xv6 Kernel Extensions",
    subtitle: "Systems · Operating Systems · Kernel Development",
    category: "Systems · Operating Systems · Kernel Development",
    filterCategories: ["Systems"],
    tech: ["C", "xv6", "RISC-V"],
    date: "August 2025 — November 2025",
    description:
      "Extended the xv6 teaching operating system with scheduling, memory-management, filesystem, and process-management functionality.",
    highlights: [
      "Extended xv6 with system calls and utilities for process monitoring, priority control, and symbolic links.",
      "Implemented weighted round-robin scheduling and copy-on-write fork.",
      "Implemented paging and doubly-indirect file mapping.",
      "Added safe symbolic-link resolution with O_NOFOLLOW handling and recursion-depth limits.",
      "Validated scheduler behavior, large-file integrity, and symbolic-link resolution through user-space regression tests.",
    ],
    github: "https://github.com/samirraj1512/OS-Xv6-main",
    visual: "xv6",
  },
  {
    slug: "conflict-based-search",
    title: "Conflict-Based Search for Multi-Agent Pathfinding",
    subtitle: "Algorithms · Artificial Intelligence",
    category: "Algorithms · Artificial Intelligence",
    filterCategories: ["Algorithms"],
    tech: ["Python", "A*", "Conflict-Based Search"],
    date: "May 2025 — June 2025",
    description:
      "Implemented Conflict-Based Search for collision-free multi-agent pathfinding on grid environments.",
    highlights: [
      "Implemented Conflict-Based Search with A* as the low-level planner.",
      "Used a constraint tree to resolve dynamic vertex and edge conflicts.",
      "Stored new constraints per node and reconstructed inherited constraints using backtracking.",
      "Replanned only affected agents to reduce redundant low-level searches.",
    ],
    github: "https://github.com/samirraj1512/Conflict-based-Search-using-A-star-algorithm",
    visual: "cbs",
  },
  {
    slug: "yolov9-weed-detection",
    title: "Semi-Supervised YOLOv9 Weed Detection",
    subtitle: "Computer Vision · Machine Learning",
    category: "Computer Vision · Machine Learning",
    filterCategories: ["Machine Learning"],
    tech: ["PyTorch", "YOLOv9", "OpenCV", "Albumentations"],
    date: "January 2025 — February 2025",
    description:
      "A semi-supervised YOLOv9 pipeline for agricultural weed detection, using pseudo-labelling to expand training data.",
    highlights: [
      "Developed a semi-supervised YOLOv9 pipeline for agricultural weed detection.",
      "Used pseudo-labelling to expand training data using approximately 1,000 images.",
      "Applied Albumentations and GIoU-based optimization.",
      "Achieved 0.89 precision, 0.89 F1, and 0.62 mAP@50–95.",
      "Won Bronze Medal at Kriti '25.",
    ],
    github: "https://github.com/DataWorshipper/12_Semi_Supervised_Weed_Detection",
    visual: "yolo",
  },
  {
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    subtitle: "Machine Learning · Applied Data Science",
    category: "Machine Learning · Applied Data Science",
    filterCategories: ["Machine Learning"],
    tech: ["Python", "scikit-learn", "XGBoost", "Flask"],
    date: "August 2026",
    description:
      "A fraud-classification pipeline built on a dataset of 30 transaction features, comparing multiple models before deployment.",
    highlights: [
      "Built a fraud-classification pipeline using a dataset containing 30 transaction features.",
      "Performed EDA and engineered transaction-hour, log-amount, and outlier features.",
      "Compared Logistic Regression, Decision Trees, Random Forest, and XGBoost across resampled datasets.",
      "Selected Random Forest achieving 99.96% accuracy, 0.87 F1, and 0.98 ROC-AUC.",
      "Deployed the model using Flask.",
    ],
    github: "https://github.com/samirraj1512/Credit-Card-Fraud-Detection",
    visual: "fraud",
  },
];

export const projectFilters: { label: string; value: "All" | ProjectCategory }[] = [
  { label: "All", value: "All" },
  { label: "Software", value: "Software" },
  { label: "Machine Learning", value: "Machine Learning" },
  { label: "Systems", value: "Systems" },
  { label: "Algorithms", value: "Algorithms" },
  { label: "Web3", value: "Web3" },
];

export const skillGroups = [
  { category: "Programming", skills: ["C/C++", "Python", "Java", "JavaScript", "SQL"] },
  { category: "Frontend", skills: ["React", "Next.js", "HTML/CSS", "Tailwind CSS"] },
  { category: "Backend", skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
  { category: "Databases", skills: ["MongoDB", "Mongoose", "Redis"] },
  { category: "Machine Learning", skills: ["PyTorch", "scikit-learn", "CNNs", "YOLO", "XGBoost"] },
  { category: "Data", skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"] },
  { category: "Systems", skills: ["Linux", "xv6", "RISC-V"] },
  { category: "Tools / Infrastructure", skills: ["Git", "GitHub", "Vercel", "Stripe", "Clerk"] },
  { category: "Other", skills: ["WebRTC", "OpenCV", "Albumentations"] },
];

export type Achievement = {
  title: string;
  org?: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    title: "Codeforces Specialist",
    description: "Maximum rating of 1589. Solved 500+ DSA problems.",
  },
  {
    title: "First Place Overall — Axxela",
    description:
      "Ranked 1st among Axxela interns across India offices. Received a Pre-Placement Offer.",
  },
  {
    title: "Bronze Medal Winner",
    org: "Kriti Inter-Hostel Tech Competition",
    description: "Semi-Supervised Learning for Weed Detection.",
  },
  {
    title: "Bronze Medal",
    org: "Kriti Inter-Hostel Tech Competition",
    description: "Energy Chain Challenge.",
  },
  {
    title: "NTSE Stage I Scholar",
    description: "Ranked in the top 0.8% among 1M+ candidates.",
  },
  {
    title: "Swimming",
    description:
      "Silver and Bronze medals in Inter-Hostel Sports and Spardha competitions at IIT Guwahati.",
  },
];

export const education = {
  institute: "Indian Institute of Technology Guwahati",
  degree: "B.Tech — Mathematics and Computing",
  duration: "2023 — Present",
  cgpa: "6.53",
  coursework: {
    "Computer Science": [
      "Data Structures",
      "Design & Analysis of Algorithms",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "Computer Architecture",
      "Theory of Computation",
      "Approximation Algorithms",
      "Digital Design",
    ],
    Mathematics: [
      "Discrete Mathematics",
      "Linear Algebra",
      "Probability & Random Processes",
      "Optimization",
      "Number Theory",
      "Monte Carlo Simulation",
      "Statistical Inference",
      "Multivariate Analysis",
    ],
  },
};

export type Certification = {
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
};

export const certifications: Certification[] = [
  {
    title: "Artificial Intelligence A-Z",
    issuer: "Udemy",
    issued: "Jul 2024",
    credentialId: "UC-3873b3a7-19e1-4662-b8cf-a0ff103e3e88",
    skills: ["Artificial Intelligence (AI)", "Large Language Models (LLM)"],
  },
  {
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "DeepLearning.AI",
    issued: "May 2026",
    credentialId: "4RDCJZ4OEHSR",
    skills: ["Reinforcement Learning", "Unsupervised Learning"],
  },
  {
    title: "Web3 Unveiled",
    issuer: "Finance & Economics Club — IIT Guwahati",
    issued: "Mar 2024",
    credentialId: "4719f16e-7dfe-40b2-a00d-1d3f0889d888",
    skills: ["Web3", "Blockchain"],
  },
];

export const codingActivity = {
  codeforcesRating: "1589",
  codeforcesLabel: "Codeforces Specialist",
  dsaCount: "500+",
  github: "https://github.com/samirraj1512",
};
