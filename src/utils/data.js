
// ============================================
// IMPORTS
// ============================================

import TEMPLATE_ONE_IMG from '../assets/template-one.png';
import TEMPLATE_TWO_IMG from '../assets/template-two.png';
import TEMPLATE_THREE_IMG from '../assets/template-three.png';


// ============================================
// RESUME TEMPLATES
// ============================================

export const resumeTemplates = [
  {
    id: '01',
    thumbnailImg: TEMPLATE_ONE_IMG,
    colorPaletteCode: 'themeOne',
    isPremium: false
  },
  {
    id: '02',
    thumbnailImg: TEMPLATE_TWO_IMG,
    colorPaletteCode: 'themeTwo',
    isPremium: true
  },
  {
    id: '03',
    thumbnailImg: TEMPLATE_THREE_IMG,
    colorPaletteCode: 'themeThree',
    isPremium: true
  }
];


// ============================================
// THEME COLOR PALETTE
// ============================================

export const themeColorPalette = {
  themeOne: [
    ["#EBFDFF", "#A1F4FD", "#CEFAFE", "#00B8DB", "#4A5565"],
    ["#E9FBF8", "#B4EFE7", "#93E2DA", "#2AC9A0", "#3D4C5A"],
    ["#F5F4FF", "#E0DBFF", "#C9C2F8", "#8579D1", "#4B4B5C"],
    ["#F0FAFF", "#D6F0FF", "#AFDEFF", "#3399FF", "#445361"],
    ["#FFF5F7", "#FFE0EC", "#FAC6D4", "#F6729C", "#5A5A5A"],
    ["#F9FAFB", "#E4E7EB", "#CBD5E0", "#7F9CF5", "#2D3748"],
    ["#F4FFFD", "#D3FDF2", "#B0E9D4", "#34C79D", "#384C48"],
    ["#FFF7F0", "#FFE6D9", "#FFD2BA", "#FF9561", "#4C4743"],
    ["#F9FCFF", "#E3F0F9", "#C0DDEE", "#6CA6CF", "#46545E"],
    ["#FFFDF6", "#FFF4D7", "#FFE7A0", "#FFD000", "#57534E"],
    ["#EFFCFF", "#C8F0FF", "#99E0FF", "#007BA7", "#2B3A42"],
    ["#F7F7F7", "#E4E4E4", "#CFCFCF", "#4A4A4A", "#222222"],
    ["#E3F2FD", "#90CAF9", "#a8d2f4", "#1E88E5", "#0D47A1"],
  ],

  themeTwo: [
    ["#E9FBF8", "#B4EFE7", "#93E2DA", "#2AC9A0", "#3D4C5A"],
    ["#F5F4FF", "#E0DBFF", "#C9C2F8", "#8579D1", "#4B4B5C"],
    ["#F0FAFF", "#D6F0FF", "#AFDEFF", "#3399FF", "#445361"],
    ["#FFF5F7", "#FFE0EC", "#FAC6D4", "#F6729C", "#5A5A5A"],
    ["#F9FAFB", "#E4E7EB", "#CBD5E0", "#7F9CF5", "#2D3748"],
    ["#F4FFFD", "#D3FDF2", "#B0E9D4", "#34C79D", "#384C48"],
    ["#FFF7F0", "#FFE6D9", "#FFD2BA", "#FF9561", "#4C4743"],
    ["#F9FCFF", "#E3F0F9", "#C0DDEE", "#6CA6CF", "#46545E"],
    ["#FFFDF6", "#FFF4D7", "#FFE7A0", "#FFD000", "#57534E"],
    ["#EFFCFF", "#C8F0FF", "#99E0FF", "#007BA7", "#2B3A42"],
    ["#F7F7F7", "#E4E4E4", "#CFCFCF", "#4A4A4A", "#222222"],
    ["#E3F2FD", "#90CAF9", "#a8d2f4", "#1E88E5", "#0D47A1"],
  ],

  themeThree: [
    ["#F5F4FF", "#E0DBFF", "#C9C2F8", "#8579D1", "#4B4B5C"],
    ["#F0FAFF", "#D6F0FF", "#AFDEFF", "#3399FF", "#445361"],
    ["#FFF5F7", "#FFE0EC", "#FAC6D4", "#F6729C", "#5A5A5A"],
    ["#F9FAFB", "#E4E7EB", "#CBD5E0", "#7F9CF5", "#2D3748"],
    ["#F4FFFD", "#D3FDF2", "#B0E9D4", "#34C79D", "#384C48"],
    ["#FFF7F0", "#FFE6D9", "#FFD2BA", "#FF9561", "#4C4743"],
    ["#F9FCFF", "#E3F0F9", "#C0DDEE", "#6CA6CF", "#46545E"],
    ["#FFFDF6", "#FFF4D7", "#FFE7A0", "#FFD000", "#57534E"],
    ["#EFFCFF", "#C8F0FF", "#99E0FF", "#007BA7", "#2B3A42"],
    ["#F7F7F7", "#E4E4E4", "#CFCFCF", "#4A4A4A", "#222222"],
    ["#E3F2FD", "#90CAF9", "#a8d2f4", "#1E88E5", "#0D47A1"],
    ["#E9FBF8", "#B4EFE7", "#93E2DA", "#2AC9A0", "#3D4C5A"],
  ]
};


// ============================================
// DUMMY RESUME DATA - MORPAL MAURYA
// ============================================

export const DUMMY_RESUME_DATA = {
  profileInfo: {
    profileImg: null,
    previewUrl: "",
    fullName: "Morpal Maurya",
    designation: "Java Full Stack Developer",
    summary:
      "Aspiring Java Full Stack Developer and GenAI Application Developer with hands-on experience in Java, Spring Boot, Spring Security, Spring Data JPA, React.js and JavaScript. Skilled in developing REST APIs, database-driven applications, authentication systems and AI-powered chatbot applications using LangChain4j and Spring AI. Passionate about building scalable applications and modern software solutions."
  },

  contactInfo: {
    email: "",
    phone: "",
    location: "Bareilly, Uttar Pradesh, India",
    linkedin: "",
    github: "https://github.com/MORPALMAURYA",
    website: "https://morpalmaurya.vercel.app/",
  },

  workExperience: [
    {
      company: "Personal & Academic Projects",
      role: "Java Full Stack Developer",
      startDate: "2025-01",
      endDate: "Present",
      description:
        "Developing full-stack applications using Java, Spring Boot, React.js and modern databases. Building REST APIs, implementing CRUD operations, authentication and exploring Generative AI integrations."
    }
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Invertis University, Bareilly",
      startDate: "2024-07",
      endDate: "2026-06",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "M.J.P. Rohilkhand University, Bareilly",
      startDate: "2021-07",
      endDate: "2024-06",
    },
    {
      degree: "Intermediate (12th)",
      institution: "Shri Gulab Rai Inter College",
      startDate: "2019-07",
      endDate: "2021-06",
    },
    {
      degree: "High School (10th)",
      institution: "Mahatma Gandhi H.S. Public School",
      startDate: "2017-07",
      endDate: "2018-06",
    },
  ],

  skills: [
    { name: "Java", progress: 85 },
    { name: "JavaScript", progress: 85 },
    { name: "Spring Boot", progress: 85 },
    { name: "Spring Security", progress: 80 },
    { name: "Spring Data JPA", progress: 85 },
    { name: "Spring Cloud", progress: 75 },
    { name: "Spring AI", progress: 75 },
    { name: "LangChain4j", progress: 75 },
    { name: "React.js", progress: 85 },
    { name: "Node.js", progress: 80 },
    { name: "Express.js", progress: 80 },
    { name: "PostgreSQL", progress: 80 },
    { name: "MySQL", progress: 80 },
    { name: "MongoDB", progress: 80 },
    { name: "HTML5", progress: 90 },
    { name: "CSS3", progress: 85 },
    { name: "REST APIs", progress: 85 },
    { name: "Git & GitHub", progress: 85 },
    { name: "Docker", progress: 60 },
    { name: "Postman", progress: 85 },
  ],

  projects: [
    {
      title: "AI Chatbot Application",
      description:
        "Developed an AI-powered chatbot using Core Java, Maven and LangChain4j. Integrated Large Language Model capabilities to create an interactive conversational application.",
      github:
        "https://github.com/MORPALMAURYA/Chatbot-applicatiion-using-Langhain4j",
    },
    {
      title: "StudyNotion - E-Learning Platform",
      description:
        "Developed a full-stack e-learning platform using MongoDB, Express.js, React.js and Node.js. Implemented frontend, backend and database integration.",
      github:
        "https://github.com/MORPALMAURYA/studynotion-edtech-project-main",
      liveDemo:
        "https://studynotion-edtech-project-main-1r4.vercel.app/",
    },
    {
      title: "Student Management System",
      description:
        "Built a Student CRUD application using Java and Spring Boot. Implemented REST APIs for student record management and database operations.",
      github:
        "https://github.com/MORPALMAURYA/Student-CRUD-Project-Using-Spring-Boot-",
    },
    {
      title: "Mac OS Web Clone",
      description:
        "Created an interactive Mac OS inspired web interface using React.js and modern frontend technologies with responsive UI components.",
      github:
        "https://github.com/MORPALMAURYA/Mac-os-morpalmaurya",
      liveDemo:
        "https://mac-os-morpalmaurya-vqfp.vercel.app/",
    },
    {
      title: "Razorpay Website Clone",
      description:
        "Developed a responsive frontend website inspired by Razorpay with modern layouts and interactive UI components.",
      github:
        "https://github.com/MORPALMAURYA/Rezorpayclone-morpal",
    },
    {
      title: "Personal Developer Portfolio",
      description:
        "Designed and developed a personal portfolio website to showcase technical skills, projects and professional profile using modern frontend technologies.",
      github:
        "https://github.com/MORPALMAURYA",
      liveDemo:
        "https://morpalmaurya.vercel.app/",
    },
  ],

  certifications: [],

  languages: [
    { name: "English", progress: 50 },
    { name: "Hindi", progress: 100 },
  ],

  interests: [
    "Full Stack Development",
    "Generative AI",
    "AI Engineering",
    "Software Development",
    "Problem Solving",
    "Technical Content Creation",
  ],
};
