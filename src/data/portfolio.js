/**
 * Central Portfolio Data Source
 * 
 * Edit this file to update all information across the portfolio website.
 * No backend or database is required.
 */

export const personalInfo = {
  name: "Vansh Dhawan", // Replace with your name
  role: "Frontend & Full Stack Developer", // Replace with your role
  tagline: "Crafting modern, accessible, and high-performance web experiences with React & modern technologies.",
  college: "University Institute of Technology", // Replace with your college
  degree: "Bachelor of Technology in Computer Science",
  location: "San Francisco, CA, USA", // Replace with your location
  email: "alex.rivera.dev@example.com", // Replace with your email
  github: "https://github.com", // Replace with your GitHub URL
  linkedin: "https://linkedin.com", // Replace with your LinkedIn URL
  resume: "#resume", // Replace with your Resume URL or PDF link
  availableForHire: true,
};

export const aboutMe = {
  summary: [
    "I am a passionate software developer and computer science student who thrives at the intersection of aesthetic design and engineering rigor. I specialize in building responsive, user-centric web applications using modern JavaScript and React.",
    "Currently pursuing my degree, I spend my time mastering frontend architecture, modern CSS/Tailwind layouts, and exploring full-stack web technologies. My goal is to engineer scalable software solutions that solve real-world problems while delivering delightful digital experiences.",
  ],
  whatImStudying: "Computer Science & Engineering with a focus on Web Systems, Data Structures, and Software Architecture.",
  technicalInterests: [
    "Frontend Engineering & Modern UI/UX",
    "Component Architecture & Design Systems",
    "Web Performance Optimization & Accessibility (a11y)",
    "Full-Stack State Management & API Integration",
  ],
  currentlyLearning: "Advanced React 19 patterns, Next.js App Router, and TypeScript performance best practices.",
  projectTypes: "Modern responsive web applications, interactive SaaS dashboards, and developer tooling.",
  careerGoals: "Seeking impactful Frontend / Full-Stack Developer roles and internships to collaborate with world-class engineering teams.",
  highlights: [
    {
      title: "Clean Architecture",
      description: "Writing modular, maintainable, and type-safe code with reusable components.",
      icon: "Code2",
    },
    {
      title: "Performance First",
      description: "Fast loading times, responsive fluid layouts, and smooth 60fps micro-interactions.",
      icon: "Zap",
    },
    {
      title: "Continuous Learner",
      description: "Always adopting industry best practices and experimenting with bleeding-edge web tech.",
      icon: "GraduationCap",
    },
  ],
};

export const skillsData = {
  categories: [
    {
      name: "Languages",
      description: "Core programming and scripting languages for frontend & systems development",
      skills: [
        { name: "JavaScript (ES6+)", level: "Advanced", icon: "FileCode" },
        { name: "Python", level: "Proficient", icon: "Code" },
        { name: "Java", level: "Intermediate", icon: "Coffee" },
        { name: "C++", level: "Intermediate", icon: "Cpu" },
        { name: "TypeScript", level: "Intermediate", icon: "FileCode2" },
      ],
    },
    {
      name: "Frontend",
      description: "Modern web libraries, styling frameworks, and responsive design toolkits",
      skills: [
        { name: "React.js", level: "Advanced", icon: "Atom" },
        { name: "Tailwind CSS", level: "Advanced", icon: "Palette" },
        { name: "HTML5 & Semantic Markup", level: "Expert", icon: "Layout" },
        { name: "CSS3 / Modern Layouts (Flex/Grid)", level: "Advanced", icon: "Sparkles" },
        { name: "Responsive UI/UX Design", level: "Advanced", icon: "Smartphone" },
      ],
    },
    {
      name: "Tools & Ecosystem",
      description: "Development environment, version control, and design tooling",
      skills: [
        { name: "Git", level: "Advanced", icon: "GitBranch" },
        { name: "GitHub", level: "Advanced", icon: "Github" },
        { name: "VS Code", level: "Expert", icon: "Terminal" },
        { name: "Figma", level: "Proficient", icon: "Figma" },
        { name: "Vite", level: "Advanced", icon: "Flame" },
      ],
    },
  ],
};

export const projectsData = [
  {
    id: "project-1",
    title: "DevPulse - Developer Activity & Analytics Hub",
    description:
      "A high-performance developer dashboard that visualizes GitHub commit trends, repository statistics, code velocity, and project milestones in real-time with customizable charts.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Lucide Icons", "Vite"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    category: "Frontend Web App",
  },
  {
    id: "project-2",
    title: "TaskFlow - Collaborative Kanban Board",
    description:
      "An intuitive drag-and-drop project management application featuring column customization, tag filtering, priority labels, activity history, and responsive mobile gesture support.",
    tech: ["React.js", "Tailwind CSS", "Context API", "LocalStorage", "Lucide"],
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    category: "Productivity",
  },
  {
    id: "project-3",
    title: "AuraUI - Glassmorphic Component Library",
    description:
      "A modern developer design system and component showcase featuring glassmorphic cards, accessible buttons, interactive modals, and copy-paste ready Tailwind snippets.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "CSS Modules"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    category: "Design System",
  },
];

export const educationData = [
  {
    id: "edu-1",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    institution: "University Institute of Technology",
    location: "San Francisco, CA",
    duration: "2023 - 2027",
    gpa: "3.85 / 4.0",
    description: "Relevant coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management, Operating Systems, Computer Networks, and Human-Computer Interaction.",
    achievements: [
      "Dean's Honor List for Academic Excellence (3 consecutive semesters)",
      "Core Member of the University Coding Club & Open Source Society",
    ],
  },
  {
    id: "edu-2",
    degree: "Higher Secondary Certificate (Science & Mathematics)",
    institution: "St. Xavier's Senior High School",
    location: "California, USA",
    duration: "2021 - 2023",
    gpa: "Top 5% percentile",
    description: "Specialized in Physics, Chemistry, Mathematics, and Computer Science fundamentals.",
    achievements: [
      "First Prize in Regional Interschool Science & Technology Fair",
    ],
  },
];

export const achievementsData = [
  {
    id: "ach-1",
    title: "Hackathon Winner - Best UI/UX Design",
    organization: "Bay Area Student Hackathon 2025",
    date: "November 2025",
    description: "Built an accessibility-first healthcare portal in 36 hours competing against 40+ collegiate teams.",
    badge: "1st Place",
  },
  {
    id: "ach-2",
    title: "Certified Meta Frontend Developer Specialization",
    organization: "Coursera / Meta",
    date: "August 2025",
    description: "Demonstrated proficiency in React, JavaScript, Responsive Web Design, and Version Control.",
    badge: "Certified",
  },
  {
    id: "ach-3",
    title: "500+ LeetCode Problem Solved",
    organization: "LeetCode & Competitive Platforms",
    date: "Ongoing",
    description: "Consistently practicing algorithms, dynamic programming, graph theory, and algorithmic problem solving.",
    badge: "Achievement",
  },
];

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
