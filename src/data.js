// ── Portfolio Data ────────────────────────────────────────────────────────────
// All personal content derived from Archana Kolli's resume

export const personal = {
  name: 'Archana Kolli',
  title: 'Software Engineering Intern Aspirant',
  tagline: 'CS Undergraduate · Full-Stack Developer · Problem Solver',
  shortBio: 'Building production-grade software from Kakinada.',
  email: 'kolliarchana5@gmail.com',
  phone: '+91 63057 70653',
  location: 'Kakinada, AP',
  github: 'https://github.com/kolliarchana156',
  linkedin: 'https://linkedin.com',
  leetcode: 'https://leetcode.com/Archanakolli',
  gfg: 'https://gfg.org/kolliargf6d',
}

export const bio = [
  'I\'m a Computer Science undergraduate at Aditya College of Engineering & Technology (CGPA 8.9) with a deep passion for building systems that scale.',
  'My experience spans full-stack web development, mobile (Flutter), and algorithmic problem-solving — with 400+ LeetCode problems solved across trees, graphs, DP, and sliding window patterns.',
  'I\'ve built production-grade applications like a Retail Inventory Management System and a Distributed URL Shortener, applying real-world patterns like RBAC, caching, and clean architecture.',
  'Currently pursuing an internship in Software Engineering where I can contribute meaningfully from day one — and grow alongside a team building technology at scale.',
]

export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Aditya College of Engineering & Technology, Kakinada (JNTUK)',
    period: '2023 – 2027',
    grade: 'CGPA: 8.9 / 10.0',
  },
  {
    degree: 'Intermediate (MPC) — Class XII',
    institution: 'Narayana Junior College',
    period: '2021 – 2023',
    grade: 'Aggregate: 95.5%',
  },
  {
    degree: 'Secondary School (SSC) — Class X',
    institution: 'ZP High School',
    period: '2021',
    grade: 'CGPA: 10.0 / 10.0',
  },
]

export const skills = {
  Languages: [
    { name: 'C / C++', level: 90 },
    { name: 'Java', level: 82 },
    { name: 'Python', level: 78 },
    { name: 'JavaScript', level: 80 },
  ],
  Frontend: [
    { name: 'React', level: 78 },
    { name: 'HTML5 / CSS3', level: 88 },
    { name: 'Flutter', level: 75 },
    { name: 'Tailwind CSS', level: 80 },
  ],
  Backend: [
    { name: 'Node.js', level: 77 },
    { name: 'REST APIs', level: 85 },
    { name: 'MongoDB', level: 80 },
    { name: 'RBAC / JWT', level: 75 },
  ],
  'CS Fundamentals': [
    { name: 'DSA', level: 90 },
    { name: 'OOPs', level: 88 },
    { name: 'DBMS', level: 80 },
    { name: 'OS / Networks', level: 78 },
  ],
  'DevOps & Tools': [
    { name: 'Git / GitHub', level: 85 },
    { name: 'Linux (RHCSA)', level: 80 },
    { name: 'Docker Basics', level: 65 },
    { name: 'CI/CD Concepts', level: 68 },
  ],
  'AI & Cloud': [
    { name: 'GitHub Copilot', level: 82 },
    { name: 'Generative AI', level: 75 },
    { name: 'Prompt Engineering', level: 78 },
    { name: 'Agile / Scrum', level: 72 },
  ],
}

// Flat list for badge display
export const techBadges = [
  { name: 'C++', icon: 'SiCplusplus', color: '#00599C' },
  { name: 'Java', icon: 'FaJava', color: '#ed8b00' },
  { name: 'Python', icon: 'SiPython', color: '#3776AB' },
  { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
  { name: 'React', icon: 'SiReact', color: '#61DAFB' },
  { name: 'Node.js', icon: 'SiNodedotjs', color: '#339933' },
  { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
  { name: 'Flutter', icon: 'SiFlutter', color: '#02569B' },
  { name: 'Git', icon: 'SiGit', color: '#F05032' },
  { name: 'Linux', icon: 'SiLinux', color: '#FCC624' },
  { name: 'Docker', icon: 'SiDocker', color: '#2496ED' },
  { name: 'Redis', icon: 'SiRedis', color: '#DC382D' },
  { name: 'HTML5', icon: 'SiHtml5', color: '#E34F26' },
  { name: 'CSS3', icon: 'SiCss3', color: '#1572B6' },
  { name: 'Tailwind', icon: 'SiTailwindcss', color: '#06B6D4' },
  { name: 'GitHub', icon: 'SiGithub', color: '#ffffff' },
]

export const projects = [
  {
    id: 1,
    title: 'Retail Inventory & Order Management System',
    description:
      'Full-stack inventory platform simulating a retail supply chain with real-time stock tracking, low-stock alerts, and order lifecycle management. Features JWT authentication and RBAC for three user tiers mirroring enterprise associate hierarchies.',
    highlights: [
      'MongoDB schema with indexing for 50,000+ product records',
      'Sub-100ms query response via aggregation pipelines',
      '20+ RESTful API endpoints with validation middleware',
      'Real-time dashboard (React + Chart.js) with sales velocity',
    ],
    tech: ['Node.js', 'MongoDB', 'React', 'REST APIs', 'JWT', 'Chart.js'],
    github: 'https://github.com/kolliarchana156',
    live: null,
    featured: true,
    accentColor: '#6ee7f7',
  },
  {
    id: 2,
    title: 'Distributed URL Shortener with Analytics',
    description:
      'High-throughput URL shortener engineered to handle 10,000+ concurrent requests. Implements an LRU caching layer serving redirects in O(1) time, with an analytics module tracking clicks, geolocation, and device type.',
    highlights: [
      'LRU caching (Redis-inspired) cutting latency by 65%',
      'Collision-resistant Base62 hashing with retry logic',
      'Analytics: click count, geo, device stored in MongoDB',
      'Unit + integration tests for redirect and cache-eviction logic',
    ],
    tech: ['Java', 'Redis', 'MongoDB', 'Docker Basics', 'Base62'],
    github: 'https://github.com/kolliarchana156',
    live: null,
    featured: true,
    accentColor: '#a78bfa',
  },
  {
    id: 3,
    title: 'Flutter Production Mobile Application',
    description:
      'Designed and built a production-grade mobile application during my internship at Technical Hub. Created reusable, modular UI components in Flutter, reducing redundant code by 30% and improving render performance for 500+ active users.',
    highlights: [
      'Modular UI components reducing redundant code by 30%',
      'State management with Provider/setState patterns',
      'Structured navigation flows for 500+ active users',
      'Git-based version control with PRs and issue tracking',
    ],
    tech: ['Flutter', 'Dart', 'Provider', 'Git'],
    github: 'https://github.com/kolliarchana156',
    live: null,
    featured: false,
    accentColor: '#f472b6',
  },
]

export const certifications = [
  { name: 'Generative AI Fundamentals', issuer: 'Microsoft' },
  { name: 'Red Hat Certified System Administrator (RHCSA)', issuer: 'Red Hat' },
  { name: 'SQL Intermediate', issuer: 'HackerRank' },
  { name: 'OS Basics (Linux & Networking)', issuer: 'Cisco' },
  { name: 'MongoDB Associate Developer', issuer: 'MongoDB University' },
  { name: 'GitHub Foundations', issuer: 'GitHub' },
]

export const achievements = [
  { label: 'LeetCode Problems', value: '400+', detail: 'Arrays, Trees, Graphs, DP, Sliding Window' },
  { label: 'GFG Problems', value: '200+', detail: 'Consistent top-performer in weekly challenges' },
  { label: 'HackerRank Rating', value: '5★', detail: 'C++ and SQL — top 10% globally in C++' },
  { label: 'CGPA', value: '8.9', detail: '5 semesters, zero backlogs' },
]

export const experience = [
  {
    title: 'Flutter Developer Intern',
    company: 'Technical Hub, Surampalem',
    period: 'May 2025 – Jul 2025',
    type: 'On-site',
    bullets: [
      'Designed modular Flutter UI components, reducing redundant code by 30% and improving render performance.',
      'Applied state management (Provider/setState) and structured navigation for a production app with 500+ active users.',
      'Participated in code reviews following industry best practices for readability, scalability, and maintainability.',
      'Collaborated with a cross-functional team of 5 engineers using Git branching, pull requests, and issue tracking.',
    ],
  },
]
