/**
 * Central Portfolio Data Source
 * 
 * Edit this file to update all information across the portfolio website.
 * No backend or database is required.
 */

export const personalInfo = {
  name: "Vansh Dhawan",
  role: "Full Stack Web Developer & Software Engineer",
  tagline: "Building scalable, high-performance web applications using modern MERN stack and software engineering principles.",
  college: "Swami Vivekanand Institute of Engineering and Technology (SVIET)",
  degree: "B.Tech — Computer Science & Engineering",
  location: "Tarkhan Majra, Sirhind",
  email: "dvansh1207@gmail.com",
  phone: "91-79865-20307",
  github: "https://github.com/Vansh-Dhawan1207",
  linkedin: "https://linkedin.com", // Replace with your LinkedIn URL
  resume: "#resume", // Replace with your Resume URL
  availableForHire: true,
};

export const aboutMe = {
  summary: [
    "I am a passionate and dedicated Full Stack Web Developer and computer science student with a strong drive for academic excellence and technical engineering. I specialize in building responsive frontend interfaces and robust backend systems using React, Node.js, Express, and databases.",
    "Selected as a scholar in the elite Super 60 program at SVIET, I consistently challenge myself to improve my problem-solving skills, algorithmic thinking, and professional discipline. I love architecting clean software solutions, refining user experiences, and learning cutting-edge web technologies."
  ],
  whatImStudying: "B.Tech in Computer Science & Engineering at Swami Vivekanand Institute of Engineering and Technology (SVIET)",
  technicalInterests: [
    "Full-Stack Web Development (MERN Stack)",
    "Database Management & System Architecture",
    "Data Structures & Algorithmic Problem Solving",
    "Responsive UI/UX & Interaction Design"
  ],
  currentlyLearning: "Advanced Node.js architectures, containerization with Docker, and cloud deployments.",
  projectTypes: "Responsive single page apps, secure RESTful APIs, real-time collaboration dashboards, and database integrations.",
  careerGoals: "Seeking Full-Stack / Frontend Developer roles and internships to solve challenging real-world problems with modern web technologies.",
  highlights: [
    {
      title: "Super 60 Scholar",
      description: "Selected into the elite SVIET Super 60 cohort for advanced academic and career grooming.",
      icon: "GraduationCap",
    },
    {
      title: "Full Stack Mastery",
      description: "Proficient in designing scalable frontends, backends, and databases using MERN stack.",
      icon: "Code2",
    },
    {
      title: "Problem Solving",
      description: "Strong foundation in programming logic, algorithms, and analytical reasoning.",
      icon: "Zap",
    },
  ],
  hobbies: [
    "Cricket",
    "Chess",
    "Listening to Songs"
  ],
  strengths: [
    "Hardworking",
    "Self-Motivated",
    "Quick Learner"
  ],
  languages: [
    "English",
    "Hindi"
  ]
};

export const skillsData = {
  categories: [
    {
      name: "Languages",
      description: "Core programming and scripting languages for systems & web logic",
      skills: [
        { name: "JavaScript (ES6+)", level: "Advanced", icon: "FileCode" },
        { name: "C Language", level: "Proficient", icon: "Code" },
        { name: "C++ (Basics)", level: "Intermediate", icon: "Cpu" },
        { name: "HTML5 / CSS3", level: "Advanced", icon: "Layout" },
      ],
    },
    {
      name: "Frontend Development",
      description: "Frameworks, styling toolkits, and client-side systems",
      skills: [
        { name: "React.js", level: "Advanced", icon: "Atom" },
        { name: "Tailwind CSS", level: "Advanced", icon: "Palette" },
        { name: "Redux Toolkit", level: "Intermediate", icon: "Flame" },
        { name: "Responsive UI/UX", level: "Advanced", icon: "Smartphone" },
      ],
    },
    {
      name: "Backend & Databases",
      description: "Server architectures, RESTful APIs, and database engines",
      skills: [
        { name: "Node.js", level: "Intermediate", icon: "Cpu" },
        { name: "Express.js", level: "Intermediate", icon: "Terminal" },
        { name: "MongoDB", level: "Intermediate", icon: "Database" },
        { name: "SQL", level: "Intermediate", icon: "Database" },
      ],
    },
    {
      name: "Tools & Workflow",
      description: "Development tools, version control, and environments",
      skills: [
        { name: "Git & GitHub", level: "Advanced", icon: "GitBranch" },
        { name: "VS Code", level: "Expert", icon: "Terminal" },
        { name: "Postman", level: "Advanced", icon: "Zap" },
      ],
    },
  ],
};

export const projectsData = [
  {
    id: "project-1",
    title: "SocioSphere - Full-Stack Social Platform",
    description:
      "A real-time social networking platform featuring user authorization, responsive feed grids, image uploading, like & comment interactions, and a live private chat system.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    liveUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    featured: true,
    category: "Full Stack Web App",
  },
  {
    id: "project-2",
    title: "ShopEase - E-Commerce App & Dashboard",
    description:
      "A secure online storefront displaying dynamic category filters, persistent cart features, checkout state simulation, and a dedicated administrator catalog inventory dashboard.",
    tech: ["React.js", "Context API", "Tailwind CSS", "LocalStorage"],
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    liveUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    featured: true,
    category: "E-Commerce",
  },
  {
    id: "project-3",
    title: "TaskSync - Kanban Workspace Manager",
    description:
      "An interactive workspace coordination application featuring customizable boards, drag-and-drop workflow updates, deadline indicators, and responsive panel sizing.",
    tech: ["React.js", "Tailwind CSS", "HTML5", "CSS Modules"],
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    liveUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    featured: true,
    category: "Productivity",
  },
];

export const educationData = [
  {
    id: "edu-1",
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Swami Vivekanand Institute of Engineering and Technology (SVIET)",
    location: "Punjab, India",
    duration: "Ongoing",
    description: "Pursuing Bachelor of Technology in Computer Science & Engineering. Actively participating in specialized training and elite core academic programs.",
    achievements: [
      "Selected for the elite Super 60 program/batch",
    ],
  },
  {
    id: "edu-2",
    degree: "Class 12 (Higher Secondary)",
    institution: "Ashoka Senior Secondary School",
    location: "India",
    duration: "Year of Passing: 2025",
    gpa: "92.8%",
    description: "Completed higher secondary education with focus on science and mathematics, achieving outstanding academic standing.",
  },
  {
    id: "edu-3",
    degree: "Class 10 (Secondary School)",
    institution: "Ashoka Senior Secondary School",
    location: "India",
    duration: "Year of Passing: 2023",
    gpa: "89.7%",
    description: "Completed secondary education with excellent academic records.",
  },
];

export const achievementsData = [
  {
    id: "ach-1",
    title: "Selected for Super 60 Program",
    organization: "Swami Vivekanand Institute of Engineering and Technology (SVIET)",
    date: "Ongoing",
    description: "Selected into the elite Super 60 program/batch designed to groom top academic performers with advanced guidance and resources.",
    badge: "Selected",
  },
  {
    id: "ach-2",
    title: "Best Innovation Award Candidate",
    organization: "SVIET Annual Tech Innovation Hackathon",
    date: "2025",
    description: "Honored with recognition for building a responsive student activity tracker web portal.",
    badge: "Best Design",
  },
  {
    id: "ach-3",
    title: "150+ Coding Challenges Solved",
    organization: "LeetCode & Codeforces",
    date: "Ongoing",
    description: "Developing consistent problem-solving skills in data structures and logic recursion.",
    badge: "Milestone",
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
