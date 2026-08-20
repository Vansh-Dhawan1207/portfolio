/**
 * Central Portfolio Data Source for Vansh Dhawan
 * 
 * Edit this file to update all information across the portfolio website.
 */

export const personalInfo = {
  name: "Vansh Dhawan",
  role: "CSE Student · Full-Stack Developer · Designer",
  tagline: "Aspiring Software Engineer and Full-Stack Developer passionate about building practical solutions, solving problems, and continuously improving through technology.",
  taglineSecondary: "Dedicated to learning. Motivated to build. Inspired to grow.",
  highlight: "SUPER 60 — Selected Student",
  college: "Swami Vivekanand Institute of Engineering and Technology (SVIET), Banur, Punjab",
  degree: "Bachelor of Technology (B.Tech) in Computer Science Engineering",
  location: "Punjab, India",
  email: "dvansh1207@gmail.com",
  github: "https://github.com/Vansh-Dhawan1207",
  linkedin: "https://linkedin.com/in/vansh-dhawan-placeholder", // Placeholder URL
  resume: "/resume.pdf", // Placeholder URL
  availableForHire: true,
};

export const aboutMe = {
  heading: "About Me",
  paragraph1: "I am Vansh Dhawan, a Computer Science Engineering student at Swami Vivekanand Institute of Engineering and Technology (SVIET), Banur, Punjab. I am a dedicated and motivated student with a strong interest in Software Engineering, Full-Stack Development, problem solving, and digital design.",
  paragraph2: "I enjoy understanding how technology works, developing practical projects, and continuously improving my programming and development skills. I believe that strong fundamentals, consistency, and hands-on experience are essential for becoming a good software engineer.",
  paragraph3: "As a member of the Super 60 batch at my college, I am motivated to maintain a high standard of learning, discipline, and personal growth.",
  
  cards: [
    {
      title: "Dedicated",
      description: "Consistent effort toward learning and personal growth.",
      icon: "ShieldAlert"
    },
    {
      title: "Problem Solver",
      description: "Interested in logical thinking, DSA, and solving programming problems.",
      icon: "Cpu"
    },
    {
      title: "Builder",
      description: "Focused on turning concepts and ideas into practical projects.",
      icon: "FileCode"
    },
    {
      title: "Creative",
      description: "Interested in combining technology with visual and digital design.",
      icon: "Sparkles"
    }
  ]
};

export const super60Data = {
  heading: "Super 60",
  badge: "Selected Member — Super 60 Batch",
  description: "Proud to be part of the Super 60 student batch at SVIET. This opportunity motivates me to continuously improve my technical skills, maintain discipline, and make the most of every learning opportunity."
};

export const educationData = [
  {
    id: "edu-sviet",
    degree: "B.Tech — Computer Science Engineering",
    institution: "Swami Vivekanand Institute of Engineering and Technology (SVIET)",
    location: "Banur, Punjab",
    status: "Currently Pursuing",
    highlight: "Computer Science Engineering",
    icon: "GraduationCap"
  },
  {
    id: "edu-class12",
    degree: "Class XII",
    institution: "Ashoka Senior Secondary School",
    location: "Punjab, India",
    year: "2025",
    percentage: "92.8%",
    icon: "BookOpen"
  },
  {
    id: "edu-class10",
    degree: "Class X",
    institution: "Ashoka Senior Secondary School",
    location: "Punjab, India",
    year: "2023",
    percentage: "89.7%",
    icon: "Award"
  }
];

export const skillsData = {
  categories: [
    {
      name: "Programming Languages",
      skills: [
        { name: "C++", level: "Practicing", icon: "Code" },
        { name: "Java", level: "Learning", icon: "Code" },
        { name: "JavaScript", level: "Practicing", icon: "Code" }
      ]
    },
    {
      name: "Frontend Development",
      skills: [
        { name: "HTML", level: "Practicing", icon: "Layers" },
        { name: "CSS", level: "Practicing", icon: "Layers" },
        { name: "JavaScript", level: "Practicing", icon: "Layers" }
      ]
    },
    {
      name: "Backend / Full-Stack",
      skills: [
        { name: "Backend Development", level: "Learning", icon: "Cpu" },
        { name: "REST APIs", level: "Learning", icon: "Cpu" },
        { name: "Node.js", level: "Learning", icon: "Cpu" },
        { name: "Express.js", level: "Learning", icon: "Cpu" }
      ]
    },
    {
      name: "Databases",
      skills: [
        { name: "MySQL", level: "Familiar", icon: "Database" },
        { name: "MongoDB", level: "Learning", icon: "Database" }
      ]
    },
    {
      name: "Computer Science",
      skills: [
        { name: "Data Structures & Algorithms", level: "Learning", icon: "Cpu" },
        { name: "Object-Oriented Programming", level: "Familiar", icon: "Cpu" },
        { name: "Problem Solving", level: "Practicing", icon: "Cpu" },
        { name: "Programming Fundamentals", level: "Practicing", icon: "Cpu" }
      ]
    },
    {
      name: "Tools",
      skills: [
        { name: "Git", level: "Familiar", icon: "Wrench" },
        { name: "GitHub", level: "Practicing", icon: "Wrench" },
        { name: "Visual Studio Code", level: "Practicing", icon: "Wrench" }
      ]
    },
    {
      name: "Design",
      skills: [
        { name: "Adobe Photoshop", level: "Practicing", icon: "Palette" },
        { name: "Digital Design", level: "Practicing", icon: "Palette" },
        { name: "UI/UX Design", level: "Exploring", icon: "Palette" },
        { name: "Creative Visual Design", level: "Practicing", icon: "Palette" }
      ]
    }
  ]
};

export const projectsData = [
  {
    id: "proj-queue",
    title: "Digital Queue Management System",
    description: "A digital queue management concept designed to improve the traditional queue experience by organizing users, reducing waiting confusion, and making queue handling more efficient.",
    tech: ["HTML", "CSS", "JavaScript", "Backend", "Database"],
    status: "Project / Development",
    githubUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    liveUrl: null,
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "proj-fullstack",
    title: "Full-Stack Web Application",
    description: "A full-stack application developed to practice frontend, backend, API integration, database handling, and real-world application architecture.",
    tech: ["JavaScript", "Frontend", "Backend", "Database"],
    status: "In Progress",
    githubUrl: "https://github.com/Vansh-Dhawan1207/Portpolio",
    liveUrl: null,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "proj-add-placeholder",
    title: "Add Project",
    description: "This is a customizable placeholder card. You can replace the title, description, GitHub link, technologies, and image when you start a new project.",
    tech: ["Technologies"],
    status: "Placeholder",
    githubUrl: "https://github.com/Vansh-Dhawan1207",
    liveUrl: null,
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1000&auto=format&fit=crop"
  }
];

export const mindsetData = {
  quote: "I don't want to simply learn technologies. I want to understand them, build with them, and use them to solve meaningful problems.",
  subtitle: "Dedicated to learning. Motivated to build. Inspired to grow."
};

export const goalsData = {
  heading: "Goals",
  shortTerm: [
    "Strengthen Data Structures & Algorithms",
    "Improve Java and C++",
    "Build stronger programming fundamentals",
    "Learn Full-Stack Development",
    "Build meaningful real-world projects",
    "Improve backend and database knowledge",
    "Become more consistent with Git and GitHub"
  ],
  longTerm: "Become a skilled Software Engineer capable of understanding complex problems, designing effective solutions, and building reliable real-world applications.",
  cycle: ["Build", "Learn", "Improve", "Contribute"]
};

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Super 60", href: "#super60" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Goals", href: "#goals" },
  { name: "Contact", href: "#contact" },
];
