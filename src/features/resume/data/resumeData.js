export const resumeData = {
  profile: {
    name: "Arif Mohammad",
    email: "arifmohammad3010@gmail.com",
    linkedin: "https://linkedin.com/in/arifmohammad30",
    github: "https://github.com/arifmohammad30",
    instagram: "https://www.instagram.com/art_by_arif30?cnvx=OWxucnM1dzlycWRn",
    summary:
      "Computer Science undergraduate specializing in AI & ML with hands-on experience in React.js, REST APIs, real-time dashboards, and full-stack intelligent systems."
  },

  projects: [
    {
      id: "ev-charging-dashboard",
      title: "EV Charging Admin Dashboard",
      subtitle: "Charging Network Management Frontend",
      tag: "Frontend • May–Sep 2026",
      image: "/images/projects/openev.jpg",
      githubUrl: "https://github.com/arifmohammad30",
      description:
        "React admin dashboard for managing EV charging stations and charge points with reusable tables, filtering, OTP auth, RBAC, and live Socket.IO session updates.",
      tech: ["React.js", "JavaScript", "REST APIs", "Socket.IO"]
    },
    {
      id: "orbitbot",
      title: "OrbitBot",
      subtitle: "AI Knowledge Assistant",
      tag: "ISRO Hackathon",
      image: "/images/projects/orbitbot.jpg",
      githubUrl: "https://github.com/kundanareddy2830/OrbitBot.git",
      description:
        "Retrieval-Augmented Generation (RAG) system combining semantic search and Neo4j knowledge graphs with a React.js interface and FastAPI REST APIs.",
      tech: ["React.js", "FastAPI", "Neo4j", "LangChain", "ChromaDB"]
    },
    {
      id: "project-foresight",
      title: "Project Foresight",
      subtitle: "Quantum-Classical Fraud Detection",
      tag: "AQVH 2025 Winner",
      image: "/images/projects/foresight.jpg",
      githubUrl: "https://github.com/arifmohammad30",
      description:
        "Hybrid fraud detection engine combining graph-based transaction modeling with quantum support vector classification and VQE feature optimization.",
      tech: ["Qiskit", "PyTorch Geometric", "Neo4j", "Scikit-learn"]
    },
    {
      id: "nexusqa",
      title: "NexusQA",
      subtitle: "Autonomous Quality Intelligence",
      tag: "Automated Testing",
      image: "/images/projects/nexusqa.jpg",
      githubUrl: "https://github.com/kundanareddy2830/NexusQA.git",
      description:
        "Automated testing engine modeling application state graphs and integrating Playwright exploration to detect UI, API, and accessibility defects.",
      tech: ["Python", "FastAPI", "React", "Neo4j", "Playwright"]
    },
    {
      id: "driver-distraction",
      title: "Driver Distraction Alert",
      subtitle: "Real-Time Road Safety CV",
      tag: "APSRTC",
      image: "/images/projects/driver-distraction.jpg",
      githubUrl: "https://github.com/kundanareddy2830/driver-distraction.git",
      description:
        "Real-time driver monitoring system using YOLOv8 and MediaPipe to detect mobile-phone usage and steering wheel hand position for instant safety alerts.",
      tech: ["Python", "OpenCV", "MediaPipe", "PyTorch", "YOLOv8"]
    },
    {
      id: "resumegenius",
      title: "ResumeGenius",
      subtitle: "ATS Resume Builder",
      tag: "Full-Stack Web App",
      image: "/images/projects/resumegenius.jpg",
      githubUrl: "https://github.com/arifmohammad30",
      description:
        "Full-stack ATS-friendly resume builder featuring live reactive previews, multiple clean templates, schema validation, and server-side PDF export.",
      tech: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Puppeteer"]
    },
    {
      id: "study-chain",
      title: "Study-Chain",
      subtitle: "AI Academic Digest Platform",
      tag: "AI EdTech",
      image: "/images/projects/study-chain.jpg",
      githubUrl: "https://github.com/arifmohammad30",
      description:
        "Transforms lecture topics and PDFs into structured study digests with automated resource discovery, concise summaries, and active-recall quizzes.",
      tech: ["React", "FastAPI", "Gemini", "Groq", "PostgreSQL"]
    },
    {
      id: "news-veracity",
      title: "News Veracity Detector",
      subtitle: "Explainable Fact Verification",
      tag: "SuPrathon 2K25",
      image: "/images/projects/news-veracity.jpg",
      githubUrl: "https://github.com/arifmohammad30",
      description:
        "AI news verification platform combining ML classification, Google Fact Check API signals, and LLM reasoning for explainable credibility scoring.",
      tech: ["Python", "FastAPI", "React", "Scikit-learn", "LLMs"]
    },
    {
      id: "insurance-intelligent",
      title: "Insurance Intelligent System",
      subtitle: "AI Claim Adjudication",
      tag: "FinTech AI",
      image: "/images/projects/insurance-intelligent.jpg",
      githubUrl: "https://github.com/arifmohammad30",
      description:
        "Processes complex insurance documents and evaluates claims using hybrid BM25 + dense vector search with LLM policy compliance reasoning.",
      tech: ["Python", "FastAPI", "LanceDB", "BM25", "Groq"]
    }
  ],

  skillGroups: [
    {
      id: "development",
      category: "Web & Backend",
      items: ["React.js", "JavaScript", "HTML", "CSS", "FastAPI", "REST APIs", "SpringBoot"]
    },
    {
      id: "ai-ml",
      category: "AI & Machine Learning",
      items: [
        "Machine Learning",
        "Deep Learning",
        "Generative AI",
        "Retrieval-Augmented Generation",
        "Large Language Models (LLMs)"
      ]
    },
    {
      id: "languages-tools",
      category: "Languages & Tools",
      items: ["Python", "Java", "SQL", "Git", "GitHub"]
    },
    {
      id: "fundamentals",
      category: "CS Fundamentals",
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Operating Systems",
        "DBMS",
        "Computer Networks"
      ]
    }
  ],

  education: {
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    period: "2023 – 2027",
    institution: "Dhanekula Institute of Engineering and Technology, Vijayawada",
    cgpa: "CGPA: 8.7 / 10"
  },

  achievements: [
    {
      id: "aqvh",
      title: "Winner — Amaravati Quantum Valley Hackathon 2025",
      subtitle: "National-level hackathon recognition",
      icon: "award"
    },
    {
      id: "apsrtc",
      title: "Driver Distraction Alert System — APSRTC",
      subtitle: "Real-time computer vision safety system built for APSRTC",
      icon: "shield"
    }
  ],

  certifications: [
    { title: "AI Fundamentals", issuer: "IBM" },
    { title: "Data Analytics", issuer: "Google Cloud Career Launchpad" },
    { title: "Fundamentals of Generative AI", issuer: "Microsoft" },
    { title: "Intro to LLMs", issuer: "Google Cloud" }
  ]
};
