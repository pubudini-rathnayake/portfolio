export const portfolioData = {
  name: "Pubudini Rathnayake",
  title: "Full Stack Developer",
  subtitle: "BSc in AI | Passionate about NLP & Multilingual Development",
  tagline:
    "I build intelligent, multilingual web experiences — from pixel to model.",
  email: "pubudinithamali@gmail.com",
  github: "https://github.com/pubudini-rathnayake",
  linkedin: "https://www.linkedin.com/in/pubudini-rathnayake-388b062b7",
  researchgate: "https://www.researchgate.net/profile/Pubudini-Rathnayake",
  location: "Sri Lanka",
  availability: "Available for opportunities",

  multilingualIntros: [
    {
      code: "en",
      label: "EN",
      greeting: "Hi, I'm",
      title: "Full Stack Developer",
      subtitle: "BSc in AI | Passionate about NLP & Multilingual Development",
      tagline:
        "I build intelligent, multilingual web experiences — from pixel to model.",
    },
    {
      code: "si",
      label: "සිංහල",
      greeting: "ආයුබෝවන්, මම",
      title: "Full Stack & AI Developer",
      subtitle: "කෘත්‍රිම බුද්ධි උපාධි අපේක්ෂිකා | NLP සහ බහුභාෂා පද්ධති",
      tagline:
        "සිංහල සහ බහුභාෂා AI තාක්ෂණයෙන් බුද්ධිමත් වෙබ් අත්දැකීම් නිර්මාණය කරමි.",
    },
    {
      code: "ja",
      label: "日本語",
      greeting: "こんにちは、私は",
      title: "AI・フルスタック開発者",
      subtitle: "AI専攻 | 自然言語処理（NLP）・多言語システム開発",
      tagline:
        "多言語に対応したインテリジェントなWeb体験を、モデルからUIまで構築します。",
    },
  ] as const,

  education: {
    degree: "BSc (Hons) in Information Technology",
    specialization: "Specializing in Artificial Intelligence",
    institution: "SLIIT — Sri Lanka Institute of Information Technology",
    status: "Currently in Year 3",
  },

  about:
    "I'm an AI Engineer Intern at Sri Lanka Telecom PLC and an IT undergraduate specializing in Artificial Intelligence at SLIIT. My work spans AI-agent backend services, cloud integrations and React/TypeScript interfaces. I'm especially interested in Natural Language Processing and multilingual development, turning AI ideas into practical applications with reliable APIs and intuitive user experiences.",

  skills: {
    languages: ["Python", "Java", "JavaScript", "TypeScript", "C", "SQL"],
    frontend: [
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Figma",
    ],
    backend: [
      "Spring Boot",
      "FastAPI",
      "Flask",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
    ],
    ai_nlp: [
      "NLP",
      "Machine Learning",
      "LangChain",
      "RAG",
      "ChromaDB",
      "Google Gemini",
      "Hugging Face",
    ],
    tools: [
      "Git",
      "GitHub",
      "Android Studio",
      "MySQL",
      "MongoDB",
      "Microsoft SQL Server",
      "Netlify",
      "IntelliJ IDEA",
      "PyCharm",
      "Microsoft Visual Studio Code",
      "Microsoft Azure",
      "AWS S3",
      "Amazon DynamoDB",
      "Amazon Cognito",
      "LocalStack",
      "Postman",
    ],
  },

  languages: [
    {
      name: "English",
      nativeName: "English",
      level: "Professional",
      percent: 90,
      cert: "IELTS Academic — Band Score 7.0",
    },
    {
      name: "Japanese",
      nativeName: "日本語",
      level: "Conversational",
      percent: 65,
      cert: "JLPT N5 & N4 — Mainichi Japanese Language School",
    },
    {
      name: "Sinhala",
      nativeName: "සිංහල",
      level: "Native",
      percent: 100,
      cert: "Mother tongue",
    },
  ],

  milestones: [
    {
      period: "Year 3 · Ongoing",
      title: "BSc (Hons) in IT — Artificial Intelligence",
      org: "SLIIT (Sri Lanka Institute of Information Technology)",
      detail:
        "Specializing in Machine Learning, Natural Language Processing, Intelligent Agents, and Full-Stack Systems.",
      tag: "Education",
    },
    {
      period: "AI & Full-Stack",
      title: "Building Bilingual & RAG-Powered Apps",
      org: "Independent & Academic Projects",
      detail:
        "Engineered Student Reflection AI (bilingual Sinhala/English wellness platform) and an NLP Research Assistant powered by LangChain & ChromaDB.",
      tag: "Engineering",
    },
    {
      period: "Certification",
      title: "JLPT N5 & N4 — Japanese Language",
      org: "Mainichi Japanese Language School",
      detail:
        "Developed conversational Japanese proficiency, fueling hands-on interest in multilingual NLP and cross-lingual AI.",
      tag: "Language",
    },
    {
      period: "Certification",
      title: "IELTS Academic — Band 7.0",
      org: "International English Language Testing System",
      detail:
        "Demonstrated strong professional and academic English communication for research and global engineering teams.",
      tag: "Language",
    },
  ],

  experience: [
    {
      role: "AI Engineer Intern",
      company: "Sri Lanka Telecom PLC (SLT)",
      period: "July 2026 – Present",
      summary:
        "Contributing to an AI-assisted customer engagement platform as part of a development team, spanning agent functionality, backend services, cloud integration and administrative interfaces.",
      contributions: [
        "Developed React and TypeScript administrative interfaces for dashboards, AI-agent management, communication channels and user workflows.",
        "Implemented backend functionality for AI-agent routing, conversation management, document handling and live-agent handoff.",
        "Contributed to AWS-integrated services using S3, DynamoDB and Cognito, alongside API integration, debugging, testing and documentation.",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "REST APIs",
        "AWS S3",
        "DynamoDB",
        "Amazon Cognito",
        "Git",
      ],
    },
  ],

  projects: [
    {
      title: "Student Reflection AI — Frontend",
      description:
        "AI-powered student wellness platform with JWT auth, daily journaling, voice input, real-time sentiment analysis, emotion classification, burnout detection, and multilingual Sinhala/English support using Google Gemini 2.5.",
      tags: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Framer Motion",
        "Web Speech API",
      ],
      github:
        "https://github.com/pubudini-rathnayake/student-reflection-ai-frontend",
      live: "",
    },
    {
      title: "Student Reflection AI — Backend",
      description:
        "Secure Spring Boot REST API with JWT authentication, MySQL persistence, and Google Gemini 2.5 AI integration for personalized emotional insights, stress detection, and bilingual Sinhala/English responses.",
      tags: [
        "Java",
        "Spring Boot",
        "MySQL",
        "Google Gemini",
        "JWT",
        "Spring Security",
      ],
      github:
        "https://github.com/pubudini-rathnayake/student-reflection-ai-backend",
      live: "",
    },
    {
      title: "NLP Research Assistant",
      description:
        "Full-stack SaaS RAG-powered platform for researchers to upload, search, summarize, and compare NLP papers. Features LangChain RAG pipelines, ChromaDB vector storage, Google Gemini embeddings, trend analysis, and Free/Pro/Team subscription plans.",
      tags: [
        "Python",
        "FastAPI",
        "LangChain",
        "ChromaDB",
        "Google Gemini",
        "React",
        "PostgreSQL",
      ],
      github: "https://github.com/pubudini-rathnayake/nlp-research-assistant",
      live: "",
    },
  ],
};
