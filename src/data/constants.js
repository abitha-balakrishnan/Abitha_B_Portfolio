export const personalInfo = {
  name: "Abitha B",
  title: "IT Student & Full-Stack Developer",
  location: "Dindigul, Tamil Nadu, India",
  phone: "+91 9345606672",
  email: "abithabalakrishnan2005@gmail.com",
  github: "https://github.com/abitha-balakrishnan",
  leetcode: "https://leetcode.com/u/abitha_balakrishnan/",
  hackerrank: "https://www.hackerrank.com/profile/abithabalakrish1",
  linkedin: "#", // Coming soon
  objective: "An aspiring IT professional pursuing a Bachelor of Technology in Information Technology. Passionate about software development, problem-solving, and building innovative full-stack applications. Committed to leveraging technical knowledge and teamwork skills to contribute to a leading technology organization.",
  stats: [
    { label: "CGPA", value: "8.42", desc: "Out of 10.0" },
    { label: "Major Projects", value: "2", desc: "AI & Dev Tools" },
    { label: "Internship", value: "3 Months", desc: "Infosys Springboard" }
  ]
};

export const education = [
  {
    institution: "V.S.B Engineering College, Karur",
    degree: "Bachelor of Technology in Information Technology",
    duration: "2023 – 2027",
    grade: "CGPA: 8.42"
  },
  {
    institution: "P A Vidya Bhavan Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC)",
    duration: "2021 – 2023",
    grade: "Percentage: 79.3%"
  }
];

export const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", level: "Advanced" },
      { name: "Java", level: "Intermediate" },
      { name: "HTML", level: "Expert" },
      { name: "CSS", level: "Expert" }
    ]
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "ReactJS", level: "Intermediate" },
      { name: "Spring Boot", level: "Intermediate" },
      { name: "FastAPI", level: "Advanced" }
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", level: "Intermediate" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "SQLite", level: "Advanced" }
    ]
  },
  {
    category: "Developer Tools",
    items: [
      { name: "VS Code", level: "Expert" },
      { name: "Eclipse", level: "Intermediate" },
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "Canva", level: "Intermediate" }
    ]
  }
];

export const experience = [
  {
    company: "Infosys Springboard",
    role: "Developer Intern",
    duration: "Oct 2025 – Dec 2025",
    description: [
      "Independently designed and developed the SkillForge LMS, building backend REST APIs, JWT authentication, course/quiz modules, and a responsive frontend.",
      "Delivered a production-ready LMS with AI-powered quiz generation, role-based access for three user types, and a real-time analytics dashboard."
    ]
  }
];

export const projects = [
  {
    title: "Cattle Identification System",
    category: "AI & Computer Vision",
    tech: ["Python", "PyTorch", "FastAPI", "ResNet-18", "OpenCV", "Docker", "Render"],
    description: [
      "Built an AI system using PyTorch/ResNet-18 to classify Indian cattle and buffalo breeds via a FastAPI backend, achieving 85–90% accuracy across 5 breeds.",
      "Deployed via Docker on Render with a drag-and-drop web interface for easy breed identification."
    ],
    github: "#"
  },
  {
    title: "SnipSense",
    category: "Developer Tool",
    tech: ["Python", "FastAPI", "React (Vite)", "Endee Vector DB", "Groq LLaMA3"],
    description: [
      "Built a semantic code search engine using FastAPI and React (Vite) with an Endee vector database storing 5000+ code embeddings.",
      "Implemented a 4-step agentic AI pipeline with Groq LLaMA3, returning relevant code with AI explanations across Python, JavaScript, Java, Go, and Ruby."
    ],
    github: "#"
  }
];

export const certifications = [
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    year: "2026",
    link: "https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm"
  },
  {
    name: "Data Science for Beginners",
    issuer: "NASSCOM FutureSkills Prime",
    year: "2026",
    link: "https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm"
  },
  {
    name: "Programming in Java",
    issuer: "NPTEL",
    year: "2025",
    link: "https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm"
  },
  {
    name: "Introduction to Web Development with HTML, CSS, JavaScript",
    issuer: "Coursera",
    year: "2025",
    link: "https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm"
  }
];
