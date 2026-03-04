// Portfolio Data for Vinothkumar R

export const personalInfo = {
  name: "Vinothkumar R",
  title: "Full Stack MERN Developer",
  titles: ["Full Stack Developer", "MERN Stack Engineer", "Product Engineer", "Backend Architect"],
  location: "Tenkasi, Tamil Nadu, India",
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

// Each skill: name, brand hex color, devicon slug (for logo), fallback: show initials
export const skillCategories = [
  {
    category: "Frontend",
    items: [
      { name: "React",        color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "TypeScript",   color: "#3178C6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "JavaScript",   color: "#F7DF1E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "HTML5",        color: "#E34F26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3",         color: "#1572B6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "Tailwind CSS", color: "#06B6D4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Redux Toolkit",color: "#764ABC", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js",     color: "#339933", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js",  color: "#e8e8e8", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "Passport.js", color: "#34E27A", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/passport/passport-original.svg" },
      { name: "REST APIs",   color: "#f5c518", icon: null, initials: "API" },
      { name: "JWT Auth",    color: "#d63aff", icon: null, initials: "JWT" },
      { name: "RBAC",        color: "#ff6b35", icon: null, initials: "RBAC" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB",    color: "#47A248", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "Mongoose",   color: "#880000", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongoose/mongoose-original.svg" },
    ],
  },
  {
    category: "Cloud & AWS",
    items: [
      { name: "AWS",          color: "#FF9900", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
      { name: "EC2",          color: "#FF9900", icon: "https://customer-assets.emergentagent.com/job_mern-fullstack-7/artifacts/aws-ec2.svg", initials: "EC2",
        awsSvg: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><rect width='60' height='60' rx='8' fill='#232F3E'/><text x='30' y='38' text-anchor='middle' font-size='13' font-weight='700' fill='#FF9900' font-family='Arial'>EC2</text></svg>` },
      { name: "S3",           color: "#FF9900", initials: "S3" },
      { name: "Lambda",       color: "#FF9900", initials: "λ" },
      { name: "CloudWatch",   color: "#FF9900", initials: "CW" },
      { name: "Route 53",     color: "#FF9900", initials: "R53" },
      { name: "API Gateway",  color: "#FF9900", initials: "GW" },
      { name: "Amplify",      color: "#FF9900", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", initials: "AMP" },
      { name: "Cognito",      color: "#FF9900", initials: "IDP" },
      { name: "SES",          color: "#FF9900", initials: "SES" },
      { name: "SNS",          color: "#FF9900", initials: "SNS" },
      { name: "CodeBuild",    color: "#FF9900", initials: "CB" },
      { name: "EBS",          color: "#FF9900", initials: "EBS" },
    ],
  },
  {
    category: "Testing & Tools",
    items: [
      { name: "Jest",             color: "#C21325", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jest/jest-plain.svg" },
      { name: "Vitest",           color: "#729B1B", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitest/vitest-original.svg" },
      { name: "Testing Library",  color: "#E33332", icon: null, initials: "TL" },
      { name: "Supertest",        color: "#888888", icon: null, initials: "ST" },
      { name: "Git",              color: "#F05032", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub",           color: "#e8e8e8", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "Postman",          color: "#FF6C37", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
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
    color: "#f5c518",
    highlight: "₹45,000/mo saved",
  },
  {
    id: 2,
    icon: "Layers",
    title: "Internal Task Management",
    metric: "₹8,500/mo saved",
    description:
      "Built internal task management replacing Jira and integrated directly with Microsoft Teams Planner, eliminating duplicate task updates",
    color: "#f5c518",
    highlight: "Replaced Jira",
  },
  {
    id: 3,
    icon: "Zap",
    title: "Serverless Migration",
    metric: "₹6,000/mo saved",
    description:
      "Migrated Microsoft Teams presence tracking from Google Cloud to AWS Lambda with cron-based scheduling, making it serverless and cost-free",
    color: "#f5c518",
    highlight: "Google Cloud → AWS Lambda",
  },
  {
    id: 4,
    icon: "Clock",
    title: "Biometric Automation",
    metric: "Days → Minutes",
    description:
      "Built automation utilities for work-hour calculation from biometric punch data, reducing manual effort from days to minutes",
    color: "#f5c518",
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
    ],
    status: "Live",
    number: "01",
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
    ],
    status: "Live",
    number: "02",
  },
  {
    id: 3,
    title: "Vehicle Rental Management",
    type: "Personal Project",
    description:
      "Comprehensive rental platform with bookings, KM tracking, deposit management, automated invoices, maintenance scheduling, and detailed analytics reports.",
    tech: ["React", "Node.js", "MongoDB", "Express", "TypeScript", "Tailwind"],
    highlights: [
      "Booking & KM tracking",
      "Automated invoices",
      "Maintenance scheduling",
    ],
    status: "In Progress",
    number: "03",
  },
  {
    id: 4,
    title: "Internal Task Manager",
    type: "Internal Tool",
    description:
      "Built a custom task management system to replace Jira (saving ₹8,500/month). Integrated directly with Microsoft Teams Planner to eliminate duplicate task updates across platforms.",
    tech: ["React", "Node.js", "MongoDB", "MS Teams API", "REST API"],
    highlights: [
      "Replaced Jira entirely",
      "MS Teams integration",
      "₹8,500/mo cost saving",
    ],
    status: "Live",
    number: "04",
  },
  {
    id: 5,
    title: "Biometric → Excel Converter",
    type: "Automation Tool",
    description:
      "Automation utility to parse biometric punch data and calculate accurate work hours per employee. Exports structured reports directly to Excel, reducing manual HR effort from days to minutes.",
    tech: ["Node.js", "ExcelJS", "JavaScript", "Biometric API", "CSV Parser"],
    highlights: [
      "Auto work-hour calculation",
      "Excel report export",
      "Days of work → minutes",
    ],
    status: "Live",
    number: "05",
  },
  {
    id: 6,
    title: "AWS Bill Analyzer & Exporter",
    type: "Internal Tool",
    description:
      "Internal tool to analyze AWS Cost Explorer data across multiple accounts, identify cost spikes, and export structured billing breakdowns to Excel for finance review and optimization decisions.",
    tech: ["Node.js", "AWS SDK", "Cost Explorer API", "ExcelJS", "Lambda"],
    highlights: [
      "Multi-account AWS analysis",
      "Cost spike detection",
      "Excel billing export",
    ],
    status: "Live",
    number: "06",
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science & Engineering",
    institution: "SCAD College of Engineering & Technology",
    location: "Cheranmahadevi",
  },
];

export const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "AWS Cost Saved/mo", value: "₹45K" },
  { label: "Projects Built", value: "10+" },
  { label: "Tools Automated", value: "4" },
];

export const marqueeItems = [
  "React", "Node.js", "MongoDB", "TypeScript", "Express.js",
  "AWS Lambda", "Redux Toolkit", "Passport.js", "REST APIs",
  "JWT Auth", "Mongoose", "AWS EC2", "AWS S3", "Tailwind CSS",
  "Jest", "Vitest", "Git", "Postman", "CloudWatch", "RBAC",
];
