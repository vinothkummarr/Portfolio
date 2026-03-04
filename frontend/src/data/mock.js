// Portfolio Data for Vinothkumar R

export const personalInfo = {
  name: "Vinothkumar R",
  title: "Full Stack MERN Developer",
  titles: ["Full Stack Developer", "MERN Stack Engineer", "Product Engineer", "Backend Architect"],
  location: "Tirunelveli, Tamil Nadu, India",
  email: "vinothkumar8987@gmail.com",
  linkedin: "https://linkedin.com/in/vinothkumarr8987",
  github: "https://github.com/vinothkummarr",
  summary:
    "Full Stack MERN Developer with 2+ years of experience building production-grade enterprise applications. Strong expertise in React, Node.js, MongoDB, and TypeScript with a product-focused mindset. Experienced in ERP systems, cloud cost optimization, and internal tool development.",
  yearsOfExperience: 2,
  projectsBuilt: 10,
  awsSavings: "₹45,000/mo",
  toolsBuilt: 4,
};

export const skills = [
  {
    category: "Frontend",
    icon: "Monitor",
    color: "#00e5c0",
    items: [
      { name: "React", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Redux Toolkit", level: 80 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    category: "Backend",
    icon: "Server",
    color: "#f4c015",
    items: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "JWT / RBAC", level: 82 },
      { name: "Middlewares", level: 80 },
    ],
  },
  {
    category: "Database",
    icon: "Database",
    color: "#3ecf8e",
    items: [
      { name: "MongoDB", level: 88 },
      { name: "Mongoose", level: 85 },
      { name: "Aggregations", level: 80 },
      { name: "Query Optimization", level: 78 },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "Cloud",
    color: "#ff9f43",
    items: [
      { name: "AWS EC2 / S3", level: 80 },
      { name: "AWS Lambda", level: 75 },
      { name: "CloudWatch / Route53", level: 72 },
      { name: "Amplify / Cognito", level: 70 },
      { name: "API Gateway", level: 72 },
    ],
  },
  {
    category: "Testing & Tools",
    icon: "TestTube2",
    color: "#a78bfa",
    items: [
      { name: "Jest / Vitest", level: 75 },
      { name: "Testing Library", level: 72 },
      { name: "Supertest", level: 70 },
      { name: "Git / GitHub", level: 90 },
      { name: "Postman", level: 88 },
    ],
  },
];

export const experience = [
  {
    id: 1,
    role: "Full Stack MERN Developer / Product Engineer",
    company: "Insytix Technologies",
    period: "Jan 2024 – Present",
    duration: "1.5+ years",
    type: "Full-time",
    highlights: [
      "Built and maintained enterprise ERP and construction management platforms used in production",
      "Owned end-to-end backend development and contributed to complex frontend modules",
      "Implemented authentication and role-based access control (RBAC) for multi-user systems",
      "Designed scalable REST APIs and optimized MongoDB queries and aggregations",
      "Introduced structured sprint planning, weekly reviews, and daily updates to improve team efficiency",
    ],
  },
];

export const achievements = [
  {
    id: 1,
    icon: "TrendingDown",
    title: "AWS Cost Reduction",
    metric: "46% savings",
    description:
      "Analyzed and optimized AWS infrastructure across multiple accounts, reducing monthly cloud costs from ₹97,000 to ₹52,000",
    color: "#00e5c0",
    highlight: "₹45,000/mo saved",
  },
  {
    id: 2,
    icon: "Layers",
    title: "Internal Task Management",
    metric: "₹8,500/mo saved",
    description:
      "Built internal task management replacing Jira and integrated directly with Microsoft Teams Planner, eliminating duplicate task updates",
    color: "#f4c015",
    highlight: "Replaced Jira",
  },
  {
    id: 3,
    icon: "Zap",
    title: "Serverless Migration",
    metric: "₹6,000/mo saved",
    description:
      "Migrated Microsoft Teams presence tracking from Google Cloud to AWS Lambda with cron-based scheduling, making it serverless and cost-free",
    color: "#ff9f43",
    highlight: "Google Cloud → AWS Lambda",
  },
  {
    id: 4,
    icon: "Clock",
    title: "Biometric Automation",
    metric: "Days → Minutes",
    description:
      "Built automation utilities for work-hour calculation from biometric punch data, reducing manual effort from days to minutes",
    color: "#a78bfa",
    highlight: "Massive time savings",
  },
];

export const projects = [
  {
    id: 1,
    title: "Enterprise ERP System",
    type: "Production",
    description:
      "Multi-module ERP supporting attendance, reporting, administrative workflows, and access control. Built for enterprise-scale with role-based permissions and real-time dashboards.",
    tech: ["React", "Node.js", "MongoDB", "Express", "JWT", "RBAC", "AWS"],
    highlights: [
      "Multi-module architecture",
      "Role-based access control",
      "Real-time reporting",
      "Enterprise-scale",
    ],
    status: "Live",
    color: "#00e5c0",
  },
  {
    id: 2,
    title: "Construction Management System",
    type: "Production",
    description:
      "Web and mobile platform for managing construction operations — from project tracking to resource management. Serves active construction teams in production.",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "REST API", "AWS S3"],
    highlights: [
      "Web + Mobile platform",
      "Project tracking",
      "Resource management",
      "Live in production",
    ],
    status: "Live",
    color: "#f4c015",
  },
  {
    id: 3,
    title: "Vehicle Rental Management",
    type: "Personal Project",
    description:
      "Comprehensive rental platform with bookings, KM tracking, deposit management, automated invoices, maintenance scheduling, and detailed analytics reports.",
    tech: ["React", "Node.js", "MongoDB", "Express", "TypeScript", "Tailwind"],
    highlights: [
      "Booking management",
      "KM tracking",
      "Automated invoices",
      "Maintenance scheduling",
    ],
    status: "In Progress",
    color: "#ff9f43",
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science & Engineering",
    institution: "SCAD College of Engineering & Technology",
    location: "Cheranmahadevi",
    icon: "GraduationCap",
  },
];

export const stats = [
  { label: "Years Experience", value: "2+", icon: "Briefcase" },
  { label: "AWS Cost Saved/mo", value: "₹45K", icon: "TrendingDown" },
  { label: "Projects Built", value: "10+", icon: "Code2" },
  { label: "Tools Automated", value: "4", icon: "Zap" },
];
