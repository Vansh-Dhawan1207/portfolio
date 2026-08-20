/**
 * Central Portfolio Data Source
 * 
 * Edit this file to update all information across the portfolio website.
 * No backend or database is required.
 */

export const personalInfo = {
  name: "Vansh Dhawan",
  role: "Student & Computer Science Enthusiast",
  tagline: "Dedicated computer science student focused on academic excellence, problem-solving, and continuous learning.",
  college: "Swami Vivekanand Institute of Engineering and Technology (SVIET)",
  degree: "B.Tech — Computer Science & Engineering",
  location: "Tarkhan Majra, Sirhind",
  email: "dvansh1207@gmail.com",
  phone: "91-79865-20307",
  github: "https://github.com/Vansh-Dhawan1207",
  linkedin: "https://linkedin.com",
  resume: "#resume",
  availableForHire: true,
};

export const aboutMe = {
  summary: [
    "I am a hardworking and motivated student with a strong interest in academic excellence and continuous learning. I am passionate about improving my knowledge, problem-solving skills, and discipline through structured guidance and challenging opportunities like the Super 60 program.",
    "Driven by curiosity and a commitment to self-improvement, I actively work on strengthening my logical reasoning and programming foundations to solve complex technical challenges."
  ],
  whatImStudying: "B.Tech in Computer Science & Engineering at Swami Vivekanand Institute of Engineering and Technology (SVIET)",
  technicalInterests: [
    "Problem Solving & Algorithm Design",
    "Systems & Core Programming (C/C++)",
    "Web Layouts (HTML)",
  ],
  currentlyLearning: "Advanced programming paradigms, logical reasoning, and data structures.",
  projectTypes: "Algorithmic challenges, foundational core programming utilities, and web layouts.",
  careerGoals: "Excel academically and secure challenging engineering roles in high-impact technology groups.",
  highlights: [
    {
      title: "Super 60 Scholar",
      description: "Selected for the prestigious Super 60 program/batch at SVIET for advanced grooming and guidance.",
      icon: "GraduationCap",
    },
    {
      title: "Academic Excellence",
      description: "Consistent academic performance, achieving 92.8% in Class 12 and 89.7% in Class 10.",
      icon: "Award",
    },
    {
      title: "Logical Reasoning",
      description: "Strong logical thinking, problem-solving abilities, and high discipline.",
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
      name: "Programming & Languages",
      description: "Languages for core development and systems programming",
      skills: [
        { name: "C Language", level: "Proficient", icon: "Code" },
        { name: "C++ (Basics)", level: "Intermediate", icon: "Cpu" },
      ],
    },
    {
      name: "Web Development",
      description: "Foundational web layout and markup standards",
      skills: [
        { name: "HTML", level: "Proficient", icon: "Layout" },
      ],
    },
    {
      name: "Core Competencies",
      description: "Essential professional and cognitive abilities",
      skills: [
        { name: "Problem Solving", level: "Advanced", icon: "Sparkles" },
        { name: "Quick Learning", level: "Advanced", icon: "Zap" },
        { name: "Self-Motivated", level: "Advanced", icon: "CheckCircle" },
      ],
    },
  ],
};

export const projectsData = []; // Hides projects section cleanly as no projects were provided.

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
];

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
