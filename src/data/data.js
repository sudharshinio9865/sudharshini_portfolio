// ─── Centralized Portfolio Data ────────────────────────────────────────
// Accurate data for Sudharshini B's portfolio

import { FaPython, FaJava, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaDatabase, FaHtml5, FaJs, FaHeartbeat, FaShieldAlt, FaComments } from 'react-icons/fa';
import { SiMongodb, SiJupyter, SiExpress } from 'react-icons/si';
import { BsCodeSlash, BsCpu, BsBarChartLine, BsRobot, BsGraphUp, BsTerminal, BsLightbulb, BsStars, BsLayers, BsCheckCircleFill } from 'react-icons/bs';

// ─── Personal Info ─────────────────────────────────────────────────────
export const personalInfo = {
  name: "Sudharshini B",
  roles: [
    "AI & Data Science Student",
    "Deep Learning Enthusiast",
    "Generative AI Specialist",
    "Data Analytics Enthusiast",
    "Full Stack Developer",
  ],
  tagline: "B.Tech AI & Data Science Student | Deep Learning, Generative AI & Full Stack Developer",
  description:
    "B.Tech Artificial Intelligence and Data Science undergraduate at Kongu Engineering College. Passionate about Deep Learning, Generative AI, Data Analytics, and engineering modern Full Stack web applications.",
  email: "bsudharshini0@gmail.com",
  phone: "+91 6374839874",
  github: "https://github.com/sudharshinio9865",
  linkedin: "https://www.linkedin.com/in/sudharshini-b-a46061360/",
  resumeUrl: `${import.meta.env.BASE_URL}Sudharshini_Resume.pdf`,
  location: "Tamil Nadu, India",
  status: "Open to AI/ML Internships & Software Roles",
};

// ─── Quick Stats / Highlights ──────────────────────────────────────────
export const stats = [
  { value: "3", label: "Featured AI & Web Projects", suffix: "+", isNumber: true },
  { value: "4", label: "Technical Certification Tracks", suffix: "+", isNumber: true },
  { value: "8.04", label: "Academic CGPA", suffix: "/10", isNumber: true },
  { value: "86.86", label: "HSC Board Score", suffix: "%", isNumber: true },
];

// ─── Education ─────────────────────────────────────────────────────────
export const education = [
  {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Kongu Engineering College",
    period: "2024 – 2028",
    cgpa: "8.04",
    highlight: "Autonomous Institution • Perundurai, Erode",
    description:
      "Comprehensive coursework specializing in Artificial Intelligence, Deep Learning, Data Structures & Algorithms with Java, Database Management Systems, Data Analytics, and Web Development.",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Mother's Matriculation Higher Secondary School",
    period: "2023 – 2024",
    percentage: "86.86%",
    highlight: "State Board Examination",
    description:
      "Completed Higher Secondary Education in Mathematics and Science, building strong analytical problem-solving and mathematical foundations.",
  },
];

// ─── What I Do & Specialize In ─────────────────────────────────────────
export const services = [
  {
    icon: BsCpu,
    title: "Deep Learning",
    description:
      "Building and experimenting with deep learning models, neural networks, and computer vision approaches for practical AI applications.",
  },
  {
    icon: BsStars,
    title: "Generative AI",
    description:
      "Exploring LLMs, prompt engineering, RAG pipelines, and generative AI applications for intelligent software solutions.",
  },
  {
    icon: BsBarChartLine,
    title: "Data Analytics & BI",
    description:
      "Analyzing datasets, extracting insights, creating visualizations, and building interactive Power BI dashboards.",
  },
  {
    icon: BsCodeSlash,
    title: "Full Stack Web Development",
    description:
      "Building responsive web applications using HTML, CSS, JavaScript, React, Node.js, Express.js, and MongoDB.",
  },
];

// ─── Skills Matrix (Exact 6 Categories as Specified) ───────────────────
export const skillCategories = [
  {
    id: "deep-learning",
    title: "Deep Learning",
    icon: BsCpu,
    skills: [
      { name: "Deep Learning", icon: BsCpu, desc: "Architecting multilayer networks & feature representations" },
      { name: "Neural Networks", icon: BsStars, desc: "Feedforward networks, backpropagation, gradient optimization" },
      { name: "CNNs", icon: BsLayers, desc: "Convolutional layers, pooling, spatial feature extraction" },
      { name: "Model Training", icon: BsLightbulb, desc: "Loss functions, hyperparameter tuning, validation workflows" },
    ],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    icon: BsRobot,
    skills: [
      { name: "Generative AI", icon: BsRobot, desc: "Foundational AI models & creative task synthesis" },
      { name: "LLMs", icon: BsStars, desc: "Large language model architectures & downstream applications" },
      { name: "Prompt Engineering", icon: BsTerminal, desc: "Zero-shot, few-shot, reasoning chains, structured output" },
      { name: "RAG", icon: FaDatabase, desc: "Retrieval-augmented generation & document context grounding" },
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    icon: BsBarChartLine,
    skills: [
      { name: "Data Analytics", icon: BsBarChartLine, desc: "Extracting actionable insights from complex datasets" },
      { name: "Data Cleaning", icon: BsCheckCircleFill, desc: "Handling missing values, deduplication, schema normalization" },
      { name: "Exploratory Data Analysis", icon: BsGraphUp, desc: "Correlation analysis, distribution profiling, trend discovery" },
      { name: "Data Visualization", icon: BsBarChartLine, desc: "Visual storytelling through intuitive charts and graphs" },
      { name: "Statistical Analysis", icon: BsCpu, desc: "Hypothesis testing, variance estimation, descriptive statistics" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    icon: BsCodeSlash,
    skills: [
      { name: "Java", icon: FaJava, desc: "OOP principles, collections framework, data structures" },
      { name: "C", icon: BsCodeSlash, desc: "Procedural logic, pointers, memory allocation fundamentals" },
      { name: "Python", icon: FaPython, desc: "Data processing, algorithms, AI pipelines, scripting" },
      { name: "SQL", icon: FaDatabase, desc: "Relational queries, joins, filtering, database aggregations" },
    ],
  },
  {
    id: "web",
    title: "Web Development",
    icon: FaReact,
    skills: [
      { name: "HTML5", icon: FaHtml5, desc: "Semantic structure, modern web standards, accessibility" },
      { name: "CSS3", icon: BsCodeSlash, desc: "Flexbox, CSS Grid, animations, responsive styling" },
      { name: "JavaScript", icon: FaJs, desc: "Modern ES6+ syntax, asynchronous promises, DOM manipulation" },
      { name: "React.js", icon: FaReact, desc: "Component architecture, hooks, state management" },
      { name: "Node.js", icon: FaNodeJs, desc: "JavaScript runtime, event loop, backend microservices" },
      { name: "Express.js", icon: SiExpress, desc: "RESTful API routing, middleware, server endpoints" },
      { name: "MongoDB", icon: SiMongodb, desc: "NoSQL document database, collections, querying" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    icon: FaGitAlt,
    skills: [
      { name: "Git", icon: FaGitAlt, desc: "Distributed version control, branching, committing" },
      { name: "GitHub", icon: FaGithub, desc: "Repository hosting, collaboration, project workflows" },
      { name: "VS Code", icon: BsTerminal, desc: "Development environment, extensions, debugging" },
      { name: "Jupyter Notebook", icon: SiJupyter, desc: "Interactive code prototyping & analytics execution" },
      { name: "Google Colab", icon: BsLightbulb, desc: "Cloud computing & deep learning experiment runs" },
      { name: "Power BI", icon: BsGraphUp, desc: "Interactive dashboards, business intelligence reporting" },
    ],
  },
];

// ─── Projects (Accurate & Verified) ───────────────────────────────────
export const projects = [
  {
    id: "cardiac-survival",
    title: "Privacy Preserving Cardiac Survival Prediction Using Federated Learning",
    category: "Healthcare & Predictive Modeling",
    year: "2026",
    problem: "Cardiovascular risk prediction typically requires sharing sensitive patient hospital records with a centralized server, raising severe data privacy and HIPAA/GDPR concerns.",
    solution: "Developed a privacy-focused AI healthcare prediction system using Federated Learning to predict cardiac survival risk while preserving patient data confidentiality across decentralized clinical nodes.",
    technologies: ["Python", "Federated Learning", "TensorFlow", "Healthcare Analytics"],
    icon: FaHeartbeat,
    gradient: "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)",
    accentColor: "#06b6d4",
    github: "https://github.com/sudharshinib/cardiac-survival-federated-learning",
    live: null,
  },
  {
    id: "fraud-detection",
    title: "Real-Time Financial Fraud Detection System",
    category: "Financial Analytics & Deep Learning",
    year: "2026",
    problem: "High-volume digital payment platforms suffer from fraudulent transactions that bypass traditional rule-based filters, causing financial losses.",
    solution: "Built a real-time fraud detection system using Deep Learning models to identify fraudulent transactions and enhance digital payment security with low latency.",
    technologies: ["Python", "MLP", "LSTM", "Deep Learning", "Neural Networks"],
    icon: FaShieldAlt,
    gradient: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
    accentColor: "#ec4899",
    github: "https://github.com/sudharshinib/realtime-financial-fraud-detection",
    live: null,
  },
  {
    id: "smart-delay-messaging",
    title: "Smart Delay Messaging System with Emotional Context Awareness",
    category: "Full Stack & Intelligent Systems",
    year: "2025",
    problem: "Unscheduled mass notifications cause notification fatigue and low response rates when sent at inopportune moments without emotional context awareness.",
    solution: "Developed an AI-based messaging platform that intelligently schedules delayed message delivery based on user-defined timing and emotional context analysis.",
    technologies: ["Python", "NLP", "Flask", "React.js", "MongoDB"],
    icon: FaComments,
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    accentColor: "#f59e0b",
    github: "https://github.com/sudharshinib/smart-delay-messaging-system",
    live: null,
  },
];

// ─── Certifications & Learning Tracks ──────────────────────────────────
export const certifications = [
  {
    id: "cert-infosys",
    title: "Infosys Springboard Technical Certifications",
    platform: "Infosys Springboard",
    issuer: "Infosys",
    category: "Professional Learning Pathway",
    year: "Active",
    description: "Industry-aligned digital courses and technical learning pathways completed on the Infosys Springboard platform.",
    skillsLearned: ["Software Fundamentals", "Industry Concepts", "Technical Skill Enhancement"],
    verificationLink: null,
  },
  {
    id: "cert-nonformal",
    title: "Non-Formal Course in Data Structures using Java & Advanced C",
    platform: "Kongu Engineering College",
    issuer: "Department of AI & DS, KEC",
    category: "Core Computer Science",
    year: "Completed",
    description: "Comprehensive non-formal academic course focusing on Data Structures, Object-Oriented Programming, and algorithmic problem solving with Java and Advanced C.",
    skillsLearned: ["Java", "Advanced C", "Data Structures", "Algorithms", "Problem Solving"],
    verificationLink: null,
  },
  {
    id: "cert-nptel",
    title: "NPTEL Online Certification",
    platform: "NPTEL / SWAYAM",
    issuer: "IIT / IISc under NPTEL",
    category: "National Certification",
    year: "Completed",
    description: "Rigorous technical online certification course conducted through the National Programme on Technology Enhanced Learning (NPTEL).",
    skillsLearned: ["Advanced Technical Concepts", "Analytical Methods", "Academic Rigor"],
    verificationLink: null,
  },
  {
    id: "cert-inplant",
    title: "In-Plant Industrial Training",
    platform: "Industry Training",
    issuer: "Engineering Industry Partner",
    category: "Industrial Exposure",
    year: "Completed",
    description: "Hands-on industrial training program observing real-world engineering workflows, software development lifecycles, and industry practices.",
    skillsLearned: ["Industrial Workflows", "Engineering Practices", "Team Collaboration"],
    verificationLink: null,
  },
];

// ─── AI Assistant Knowledge Base ──────────────────────────────────────
export const aiKnowledgeBase = [
  {
    keywords: ["project", "cardiac", "fraud", "messaging", "work", "build", "built"],
    question: "What projects has Sudharshini built?",
    answer: "Sudharshini has engineered 3 major projects:\n1. 🫀 Privacy Preserving Cardiac Survival Prediction: A healthcare AI model using Federated Learning & TensorFlow to predict cardiac survival risk while keeping hospital patient data private.\n2. 🛡️ Real-Time Financial Fraud Detection: A deep learning system utilizing MLP & LSTM architectures to detect transaction anomalies in real time.\n3. 💬 Smart Delay Messaging System: An AI-based platform with emotional context awareness scheduling delivery windows for maximum recipient response.",
  },
  {
    keywords: ["skill", "tech", "python", "java", "react", "stack", "tools", "deep learning", "generative ai", "analytics"],
    question: "What are Sudharshini's technical skills?",
    answer: "Sudharshini specializes in:\n• Deep Learning: Deep Learning, Neural Networks, CNNs, Model Training\n• Generative AI: Generative AI, LLMs, Prompt Engineering, RAG\n• Data Analytics: Data Analytics, Data Cleaning, EDA, Data Visualization, Statistical Analysis\n• Programming: Java, C, Python, SQL\n• Web Development: HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, MongoDB\n• Tools & Workflow: Git, GitHub, VS Code, Jupyter Notebook, Google Colab, Power BI",
  },
  {
    keywords: ["education", "college", "cgpa", "degree", "school", "grade", "kec"],
    question: "What is Sudharshini's educational background?",
    answer: "Sudharshini is pursuing her B.Tech in Artificial Intelligence & Data Science (2024–2028) at Kongu Engineering College with an 8.04 CGPA. She completed HSC at Mother's Matriculation Higher Secondary School with 86.86%.",
  },
  {
    keywords: ["cert", "certificate", "learning", "nptel", "infosys", "course", "inplant"],
    question: "What certifications and learning tracks does she have?",
    answer: "Her verified learning tracks include:\n• Infosys Springboard Technical Certifications\n• Non-Formal Course in Data Structures using Java & Advanced C (Kongu Engineering College)\n• NPTEL Online Certification (IIT / SWAYAM)\n• In-Plant Industrial Training",
  },
  {
    keywords: ["contact", "email", "hire", "reach", "linkedin", "github", "connect", "phone"],
    question: "How can I contact or hire Sudharshini?",
    answer: "You can connect with Sudharshini via:\n• Email: bsudharshini0@gmail.com\n• LinkedIn: linkedin.com/in/sudharshini-b-a46061360\n• GitHub: github.com/sudharshinio9865\nShe is open to AI/ML internships, data analytics roles, and software engineering opportunities!",
  },
];

// ─── Navigation Links ─────────────────────────────────────────────────
export const navLinks = [
  { name: "Home", to: "hero" },
  { name: "About", to: "about" },
  { name: "Capabilities", to: "services" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "AI Lab", to: "playground" },
  { name: "Education", to: "education" },
  { name: "Certifications", to: "certifications" },
  { name: "Contact", to: "contact" },
];
