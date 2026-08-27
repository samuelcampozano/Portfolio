export type Language = 'en' | 'es';

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  categoryKey: 'web3' | 'ai' | 'backend' | 'all';
  tagline: string;
  description: string;
  event?: string;
  stats: string[];
  tech: string[];
  links: {
    github?: string;
    demo?: string;
    pkg?: string;
  };
  featured?: boolean;
}

export interface ExperienceData {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export interface EducationData {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  tag?: string;
}

export interface CertificationData {
  title: string;
  issuer: string;
  date?: string;
  type: 'hackathon' | 'certification' | 'language';
}

export interface CompetencyData {
  title: string;
  description: string;
  iconName: string;
}

export interface TranslationContent {
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
    resumeBtn: string;
  };
  hero: {
    badge: string;
    greeting: string;
    name: string;
    title: string;
    roles: string[];
    bio: string;
    viewProjects: string;
    downloadCV: string;
    contactMe: string;
    location: string;
    status: string;
    cvUrl: string;
  };
  about: {
    sectionTag: string;
    title: string;
    titleHighlight: string;
    p1: string;
    p2: string;
    p3: string;
    stats: {
      stat1: { value: string; label: string; sub: string };
      stat2: { value: string; label: string; sub: string };
      stat3: { value: string; label: string; sub: string };
      stat4: { value: string; label: string; sub: string };
    };
    competenciesTitle: string;
    competencies: CompetencyData[];
    languagesTitle: string;
    languages: { name: string; level: string; percent: number }[];
  };
  experience: {
    sectionTag: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    present: string;
    items: ExperienceData[];
  };
  education: {
    sectionTag: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    degreesTitle: string;
    certificationsTitle: string;
    degrees: EducationData[];
    certifications: CertificationData[];
  };
  projects: {
    sectionTag: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    filterAll: string;
    filterWeb3: string;
    filterAI: string;
    filterBackend: string;
    viewGithub: string;
    liveDemo: string;
    sourceCode: string;
    packageRegistry: string;
    items: ProjectData[];
  };
  skills: {
    sectionTag: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    categories: {
      title: string;
      icon: string;
      skills: string[];
    }[];
  };
  contact: {
    sectionTag: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    infoTitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    availabilityLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      submitting: string;
      successMessage: string;
      errorMessage: string;
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageRequired: string;
    };
  };
  footer: {
    rights: string;
    builtWith: string;
    backToTop: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
      resumeBtn: "CV",
    },
    hero: {
      badge: "Sui & Web3 Builder • Systems & AI Architect",
      greeting: "Hello, I am",
      name: "Samuel S. Campozano López",
      title: "Lead Software Engineer • Software Architect • AI & Blockchain Specialist",
      roles: [
        "Lead Software Engineer",
        "Software Architect",
        "Go & Systems Developer",
        "AI & Blockchain Specialist",
        "Sui Move & Web3 Developer",
        "MLOps & Data Scientist"
      ],
      bio: "Designing and engineering mission-critical systems: from industrial IoT telemetries & enterprise ERPs in Go, to clinical AI pipelines in Python and decentralized protocols on Sui and Arbitrum.",
      viewProjects: "Explore Projects",
      downloadCV: "Download CV (EN)",
      contactMe: "Get in Touch",
      location: "Manta, Manabí, Ecuador",
      status: "Available for high-impact roles & Web3 consulting",
      cvUrl: "/Samuel_Campozano_Lopez_CV.pdf",
    },
    about: {
      sectionTag: "ARCHITECT & BUILDER",
      title: "Engineering Scalable Intelligence &",
      titleHighlight: "Decentralized Systems",
      p1: "I am a Lead Software Engineer and Software Architect specializing in Artificial Intelligence and Blockchain technologies, currently pursuing a Master's Degree in Artificial Intelligence at Universidad Internacional de Valencia (VIU).",
      p2: "At Manacripex Cía. Ltda., I architected and built 95% of an enterprise-grade ERP in Go, PostgreSQL, and React from the ground up, successfully replacing legacy infrastructure across industrial processing facilities. In open source, I engineer specialized Go libraries ranging from electronic invoicing & cryptography to industrial Modbus TCP telemetry for solar inverters.",
      p3: "As a Web3 pioneer on the Sui blockchain, I architect resource-oriented Move smart contracts and decentralized applications leveraging zkLogin, Walrus decentralized storage, and Arbitrum Stylus Rust WASM.",
      stats: {
        stat1: { value: "95%", label: "Core ERP Built", sub: "Go, Postgres & React from scratch" },
        stat2: { value: "92.2%", label: "Recall Rate", sub: "Predictive early-warning ML model" },
        stat3: { value: "120K+", label: "TPS Tested", sub: "Sui Move smart contract capability" },
        stat4: { value: "C1", label: "Advanced English", sub: "Oxford Institute Certified" },
      },
      competenciesTitle: "Core Professional Competencies",
      competencies: [
        {
          title: "Technical Architecture & Communication",
          description: "Translating complex engineering and data concepts into clear business insights and executive technical blueprints.",
          iconName: "FileText"
        },
        {
          title: "End-to-End Product Ownership",
          description: "Managing complete software lifecycles: from domain-driven architectural design to post-launch hypercare and adoption.",
          iconName: "ShieldCheck"
        },
        {
          title: "Systematic Problem Solving",
          description: "Analytical mindset, deep debugging, and operational process optimization under strict production constraints.",
          iconName: "Cpu"
        },
        {
          title: "Continuous Learning & Mentorship",
          description: "Active contributor in open-source ecosystems, technical documentation reader, and community technology instructor.",
          iconName: "Sparkles"
        }
      ],
      languagesTitle: "Languages & Communication",
      languages: [
        { name: "Spanish", level: "Native", percent: 100 },
        { name: "English", level: "C1 Advanced (Oxford Institute)", percent: 90 },
        { name: "Portuguese", level: "Intermediate", percent: 60 },
        { name: "French", level: "Basic / Elementary", percent: 30 },
      ]
    },
    experience: {
      sectionTag: "CAREER TRACK RECORD",
      title: "Professional",
      titleHighlight: "Experience",
      subtitle: "Proven experience architecting enterprise systems, clinical AI solutions, and decentralized Web3 platforms.",
      present: "Present",
      items: [
        {
          id: "manacripex",
          role: "Lead Software Engineer / Software Architect",
          company: "Manacripex Cía. Ltda.",
          location: "Manta, Manabí, Ecuador",
          period: "Late 2025 – Present",
          type: "Full-time",
          description: "Spearheaded architectural design and implementation of 95% of the core full-stack corporate ERP (Go, PostgreSQL, React) from scratch, entirely replacing legacy accounting and operational software.",
          highlights: [
            "Architected and implemented 95% of the full-stack corporate ERP in Go, PostgreSQL, and React, replacing obsolete legacy systems.",
            "Led product launch, hypercare stabilization, and adoption across physical processing plants, guaranteeing real-time data integrity and training managers.",
            "Collaborated with DevOps on zero-downtime deployment strategies, secure network tunnels, and Meta/WhatsApp Business API enterprise messaging.",
            "Defined long-term product roadmap: architectural foundation for corporate mobile app and plant camera Computer Vision integration."
          ],
          skills: ["Go", "PostgreSQL", "React", "Docker", "DevOps", "WhatsApp Business API", "Computer Vision Roadmap"]
        },
        {
          id: "instituto-neurociencias",
          role: "Bioinformatics & Data Science Intern",
          company: "Instituto de Neurociencias – ULEAM",
          location: "Manta, Ecuador",
          period: "Jan 2025 – Aug 2025",
          type: "Internship",
          description: "Designed and implemented NeuroRiskLogic, an AI platform for assessing neurodevelopmental disorder risks, managing complete end-to-end lifecycle.",
          highlights: [
            "Built automated data cleaning and validation pipelines for multifactor clinical and sociodemographic datasets.",
            "Developed high-performance RESTful API using FastAPI with JWT authentication and automated OpenAPI (Swagger) documentation.",
            "Established MLOps pipeline featuring automated model retraining, real-time monitoring (Prometheus / Grafana), and CI/CD via GitHub Actions.",
            "Integrated a model explainability layer (XAI) to generate interpretable risk recommendations for healthcare professionals."
          ],
          skills: ["Python", "FastAPI", "scikit-learn", "MLOps", "Prometheus", "Grafana", "GitHub Actions", "Explainable AI"]
        },
        {
          id: "suiloyal",
          role: "Blockchain Developer & Architect",
          company: "SuiLoyal – Decentralized Loyalty Platform",
          location: "Remote / Project",
          period: "Oct 2025 – Present",
          type: "Project / Founder",
          description: "Architected and developed a decentralized loyalty platform on the Sui blockchain using the Move programming language.",
          highlights: [
            "Engineered resource-oriented smart contracts in Move with built-in security controls for safe token management.",
            "Implemented a cross-platform tokenized rewards engine that significantly enhances interoperability and user asset ownership.",
            "Resolved traditional loyalty program fragmentation through Web3 decentralized architecture (Move, Sui, zkLogin)."
          ],
          skills: ["Sui Blockchain", "Move Language", "Smart Contracts", "zkLogin", "Tokenization", "DeFi"]
        },
        {
          id: "kontiki",
          role: "IT Intern",
          company: "Kontiki S.A. – Luxury Boutique Tourism",
          location: "Ecuador",
          period: "Sep 2024 – Dec 2024",
          type: "Internship",
          description: "Conducted technical infrastructure audits, optimized communications, and provided mission-critical electronic systems maintenance.",
          highlights: [
            "Conducted technical infrastructure audits and site surveys for a luxury tourist vessel.",
            "Configured, maintained, and optimized internal communication and telecommunications systems.",
            "Provided preventive maintenance on electronic systems and technical troubleshooting in a live operational environment."
          ],
          skills: ["Network Infrastructure", "Telecommunications", "Hardware Auditing", "Troubleshooting"]
        },
        {
          id: "juan-montalvo",
          role: "Degree Capstone Project (Successfully Defended)",
          company: "Unidad Educativa Fiscomisional Juan Montalvo",
          location: "Manta, Ecuador",
          period: "2024 – Feb 2026",
          type: "Research & Capstone",
          description: "Engineered an early-warning predictive model to detect socioeconomic barriers affecting student performance.",
          highlights: [
            "Achieved a 92.2% Recall rate — strategically prioritized to maximize at-risk student identification and early intervention.",
            "Applied advanced data mining: Python, scikit-learn, pandas, XGBoost, association rule mining (Apriori), and interactive data visualization."
          ],
          skills: ["Python", "scikit-learn", "XGBoost", "Apriori Association Rules", "Data Mining", "Pandas"]
        }
      ]
    },
    education: {
      sectionTag: "ACADEMIC BACKGROUND & HONORS",
      title: "Education &",
      titleHighlight: "Certifications",
      subtitle: "Formal academic training in Artificial Intelligence and Information Technology alongside international hackathons.",
      degreesTitle: "Academic Degrees",
      certificationsTitle: "Hackathons & Certifications",
      degrees: [
        {
          id: "viu-master",
          degree: "Master's Degree in Artificial Intelligence",
          institution: "Universidad Internacional de Valencia (VIU)",
          location: "Online",
          period: "June 2026 – Present",
          description: "Specializing in advanced AI algorithms, deep machine learning architectures, neural networks, computer vision, and intelligent system applications.",
          tag: "Master's Degree"
        },
        {
          id: "uleam-bachelor",
          degree: "Bachelor's Degree in Information Technology",
          institution: "Universidad Laica Eloy Alfaro de Manabí (ULEAM)",
          location: "Manta, Ecuador",
          period: "2021 – Feb 2026",
          description: "Comprehensive software engineering, distributed systems, database architectures, networking, and applied computer science.",
          tag: "Bachelor's Degree"
        },
        {
          id: "manta-highschool",
          degree: "High School Diploma in Computer Science & IT",
          institution: "Unidad Educativa Fiscal Manta",
          location: "Manta, Ecuador",
          period: "2015 – 2021",
          description: "Foundational coursework in computer systems, programming logic, database administration, and hardware maintenance.",
          tag: "Diploma"
        }
      ],
      certifications: [
        {
          title: "Sui Overflow Hackathon 2026 Participant",
          issuer: "Sui Foundation • Entertainment Track (Cardjoybday & DeepUrge)",
          date: "2026",
          type: "hackathon"
        },
        {
          title: "ETH Lima Hackathon 2026 Participant",
          issuer: "Ethereum Lima • Arbitrum Advanced Track (Lexius Pay)",
          date: "2026",
          type: "hackathon"
        },
        {
          title: "XGBoost Algorithm Specialist",
          issuer: "Great Learning Academy",
          date: "Certified",
          type: "certification"
        },
        {
          title: "Advanced English C1 Level Certification",
          issuer: "Oxford Institute",
          date: "Fluent C1",
          type: "language"
        }
      ]
    },
    projects: {
      sectionTag: "PORTFOLIO & OPEN SOURCE",
      title: "Featured",
      titleHighlight: "Engineering Projects",
      subtitle: "Open-source Go packages, industrial IoT protocols, hackathon dApps on Sui & Arbitrum, and production AI platforms.",
      filterAll: "All Projects",
      filterWeb3: "Sui & Web3",
      filterAI: "AI & ML",
      filterBackend: "Backend & Systems",
      viewGithub: "View GitHub Profile",
      liveDemo: "Live App",
      sourceCode: "Source Code",
      packageRegistry: "pkg.go.dev",
      items: [
        {
          id: "sma-modbus-go",
          title: "sma-modbus-go",
          category: "Industrial IoT & Go Library",
          categoryKey: "backend",
          tagline: "Industrial Modbus TCP Go Client & Real-Time SSE Telemetry Daemon for SMA Solar Inverters",
          description: "Engineered a production-ready Go library and real-time Server-Sent Events (SSE) streaming daemon for SMA Data Manager M (ennexOS) and photovoltaic inverters over Modbus TCP. Features Big-Endian word decoding (S32/U32/U64), sentinel/NaN error filtering, and automatic gateway Unit ID routing.",
          stats: ["Modbus TCP Protocol", "Realtime SSE Stream", "S32/U32/U64 Decoders", "SMA Gateway Routing"],
          tech: ["Go (Golang)", "Modbus TCP", "Industrial IoT", "Server-Sent Events (SSE)", "Hardware Telemetry", "REST API"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sma-modbus-go",
            github: "https://github.com/samuelcampozano/sma-modbus-go"
          },
          featured: true
        },
        {
          id: "sri-ec",
          title: "sri-ec",
          category: "Open-Source Go Library",
          categoryKey: "backend",
          tagline: "High-Performance Go Library for Ecuador SRI Electronic Invoicing & Cryptography",
          description: "Engineered a production-ready Go library solving legacy OpenSSL incompatibilities via PKCS#12 certificate transcoding, XAdES-BES XML DSig digital signing, Modulo 11 access key validation, and native SRI SOAP web service clients.",
          stats: ["PKCS#12 Transcoder", "XAdES-BES XML DSig", "Modulo 11 Validator", "SOAP Client"],
          tech: ["Go", "Cryptography", "PKCS#12", "XML DSig", "OpenSSL Legacy", "SOAP"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sri-ec",
            github: "https://github.com/samuelcampozano/sri-ec"
          },
          featured: true
        },
        {
          id: "cardjoybday",
          title: "Cardjoybday",
          category: "AI-Driven Decentralized dApp",
          categoryKey: "web3",
          tagline: "Collaborative AI Birthday Collage dApp on Sui with Walrus Storage",
          event: "Sui Overflow Hackathon 2026 (Entertainment Track)",
          description: "Architected a modular component dApp with Next.js 14, TypeScript, and TailwindCSS. Integrated Sui dApp Kit and Walrus decentralized storage alongside generative AI image pipelines for on-chain wish signing and permanent asset storage.",
          stats: ["Sui Overflow 2026", "Walrus Storage", "Sui dApp Kit", "Generative AI"],
          tech: ["Next.js 14", "TypeScript", "TailwindCSS", "Sui dApp Kit", "Walrus", "GenAI"],
          links: {
            demo: "https://cardjoybday.com",
            github: "https://github.com/samuelcampozano/cardjoybday"
          },
          featured: true
        },
        {
          id: "deepurge",
          title: "DeepUrge AutoClean Agent",
          category: "Autonomous Agent & Web3 Storage",
          categoryKey: "web3",
          tagline: "Autonomous File Organization Agent with Immutable Walrus Audit Logs on Sui",
          event: "Sui Overflow Hackathon 2026",
          description: "Built an autonomous desktop agent for Windows that intelligently categorizes and reorganizes local file structures, anchoring immutable execution audit logs onto Walrus decentralized storage on the Sui network.",
          stats: ["Autonomous Agent", "Walrus Audit Logs", "Sui Integration", "Desktop Automation"],
          tech: ["Python", "Walrus Protocol", "Sui Network", "Desktop Automation", "Cryptography"],
          links: {
            github: "https://github.com/samuelcampozano/deepurge-autoclean-agent"
          },
          featured: false
        },
        {
          id: "lexius-pay",
          title: "Lexius Pay",
          category: "Decentralized Escrow & AI Protocol",
          categoryKey: "web3",
          tagline: "Decentralized P2P Escrow & AI Dispute Resolution Protocol on Arbitrum Stylus",
          event: "ETH Lima Hackathon 2026 – Arbitrum Advanced Track",
          description: "Architected P2P Escrow smart contracts in Rust (WASM) deployed on Arbitrum Sepolia; implemented on-chain ECDSA signature verification (ecrecover) to validate GPT-4o Vision AI Oracle verdicts, packaged with GCP Cloud Run & Privy SDK.",
          stats: ["Arbitrum Stylus (Rust)", "GPT-4o Vision Oracle", "ECDSA ecrecover", "Privy Passkeys"],
          tech: ["Rust (WASM)", "Arbitrum Stylus", "GPT-4o Vision", "GCP Cloud Run", "Privy SDK", "Viem/Wagmi", "Docker"],
          links: {
            github: "https://github.com/samuelcampozano/lexius-pay"
          },
          featured: true
        },
        {
          id: "neuro-risk-logic",
          title: "NeuroRiskLogic",
          category: "Clinical AI & Healthcare Platform",
          categoryKey: "ai",
          tagline: "AI Neurological & Neurodevelopmental Risk Assessment Platform",
          description: "Built clinical risk evaluation models with explainable AI (XAI) output, JWT-authenticated FastAPI RESTful API, automated MLOps pipelines with Prometheus/Grafana real-time telemetry, and GitHub Actions CI/CD.",
          stats: ["Clinical Explainable AI", "FastAPI + JWT", "Prometheus & Grafana", "MLOps CI/CD"],
          tech: ["Python", "FastAPI", "scikit-learn", "XGBoost", "Docker", "Prometheus", "Grafana"],
          links: {
            github: "https://github.com/samuelcampozano/neuro-risk-logic"
          },
          featured: false
        }
      ]
    },
    skills: {
      sectionTag: "TECHNICAL TOOLKIT",
      title: "Skills & Technical",
      titleHighlight: "Competencies",
      subtitle: "A battle-tested stack spanning systems programming, industrial IoT, applied AI, decentralized protocols, and scalable cloud infrastructure.",
      categories: [
        {
          title: "Data Science & AI / ML",
          icon: "Brain",
          skills: [
            "Pandas", "NumPy", "scikit-learn", "Matplotlib", "Seaborn", "Plotly",
            "Supervised & Unsupervised ML", "Random Forest", "XGBoost", "SVM", "K-Means",
            "DBSCAN", "Apriori (Association Rules)", "ETL Pipelines", "PCA & t-SNE",
            "Time Series", "MLOps", "Model Explainability (XAI)", "AUC-ROC & Recall Metrics"
          ]
        },
        {
          title: "Blockchain & Web3 Ecosystems",
          icon: "Blocks",
          skills: [
            "Sui Network", "Move Language", "Sui dApp Kit", "Walrus Decentralized Storage",
            "Rust (WASM, #![no_std])", "Arbitrum Stylus", "Smart Contracts", "DeFi Protocols",
            "Tokenization", "zkLogin", "Privy SDK (Passkeys)", "Viem / Wagmi", "ECDSA Cryptography"
          ]
        },
        {
          title: "Backend, Systems & Industrial IoT",
          icon: "Server",
          skills: [
            "Go (Golang)", "Modbus TCP Protocol", "Industrial IoT & SCADA", "Server-Sent Events (SSE)",
            "Python (FastAPI, Flask)", "Node.js (Express)", "RESTful APIs", "JWT Authentication",
            "OAuth2", "PKCS#12 & Cryptography", "XAdES-BES XML DSig", "SOAP Web Services",
            "Microservices Architecture"
          ]
        },
        {
          title: "Frontend & Modern Web",
          icon: "Layout",
          skills: [
            "React", "Next.js 14/15/16", "TypeScript", "TailwindCSS",
            "Responsive Web Design", "Framer Motion", "Redux", "Context API"
          ]
        },
        {
          title: "Databases & Storage",
          icon: "Database",
          skills: [
            "PostgreSQL", "MySQL", "MongoDB", "Prisma ORM", "SQLAlchemy",
            "Query Optimization", "Relational Database Design"
          ]
        },
        {
          title: "DevOps, Cloud & Observability",
          icon: "Cloud",
          skills: [
            "Docker", "Docker Compose", "CI/CD (GitHub Actions)", "Git", "GCP Cloud Run",
            "GCP Secret Manager", "Prometheus", "Grafana", "Structured Logging", "AWS/Azure Fundamentals"
          ]
        }
      ]
    },
    contact: {
      sectionTag: "LET'S COLLABORATE",
      title: "Let's Build Something",
      titleHighlight: "Extraordinary",
      subtitle: "Interested in collaborating on industrial IoT systems, AI platforms, Sui/Web3 decentralized applications, or enterprise software architecture? Reach out today.",
      infoTitle: "Direct Channels",
      emailLabel: "Email Address",
      phoneLabel: "Phone / WhatsApp",
      locationLabel: "Location",
      availabilityLabel: "Availability",
      form: {
        nameLabel: "Your Name",
        namePlaceholder: "John Doe",
        emailLabel: "Your Email",
        emailPlaceholder: "john@example.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Industrial IoT / Web3 Architecture / AI Project",
        messageLabel: "Message",
        messagePlaceholder: "Describe your project, goals, or inquiry...",
        submitBtn: "Send Message",
        submitting: "Sending Message...",
        successMessage: "Thank you! Your message has been prepared.",
        errorMessage: "Something went wrong. Please try again or email directly.",
        nameRequired: "Please enter your name",
        emailRequired: "Please enter your email",
        emailInvalid: "Please enter a valid email address",
        subjectRequired: "Please enter a subject",
        messageRequired: "Please enter your message",
      }
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Crafted with Next.js, TypeScript, TailwindCSS & Framer Motion • Emulating Sui Aesthetics",
      backToTop: "Back to top",
    }
  },
  es: {
    nav: {
      about: "Sobre Mí",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Habilidades",
      education: "Educación",
      contact: "Contacto",
      resumeBtn: "CV",
    },
    hero: {
      badge: "Constructor Sui & Web3 • Arquitecto de Sistemas & IA",
      greeting: "Hola, soy",
      name: "Samuel S. Campozano López",
      title: "Lead Software Engineer • Arquitecto de Software • Especialista en IA & Blockchain",
      roles: [
        "Lead Software Engineer",
        "Arquitecto de Software",
        "Desarrollador en Go & Sistemas",
        "Especialista en IA & Blockchain",
        "Desarrollador Sui Move & Web3",
        "Científico de Datos & MLOps"
      ],
      bio: "Diseñando y desarrollando sistemas de misión crítica: desde telemetría IoT industrial y ERPs en Go, hasta pipelines de IA clínica en Python y protocolos descentralizados en Sui y Arbitrum.",
      viewProjects: "Ver Proyectos",
      downloadCV: "Descargar CV (ES)",
      contactMe: "Contáctame",
      location: "Manta, Manabí, Ecuador",
      status: "Disponible para roles de alto impacto y consultoría Web3",
      cvUrl: "/Samuel_Campozano_Lopez_CV_Espanol.pdf",
    },
    about: {
      sectionTag: "ARQUITECTO & DESARROLLADOR",
      title: "Ingeniería de Inteligencia Escalable &",
      titleHighlight: "Sistemas Descentralizados",
      p1: "Soy Lead Software Engineer y Arquitecto de Software especializado en Inteligencia Artificial y tecnologías Blockchain, actualmente cursando una Maestría en Inteligencia Artificial en la Universidad Internacional de Valencia (VIU).",
      p2: "En Manacripex Cía. Ltda., lideré el diseño arquitectónico e implementé el 95% de un ERP corporativo en Go, PostgreSQL y React desde cero, reemplazando con éxito el software contable y operativo legacy en plantas de procesamiento industrial. En código abierto, desarrollo librerías especializadas en Go que van desde facturación electrónica y criptografía hasta telemetría Modbus TCP industrial para inversores solares.",
      p3: "Como pionero Web3 en la red Sui, desarrollo contratos inteligentes orientados a recursos en el lenguaje Move y dApps que aprovechan zkLogin, almacenamiento descentralizado Walrus y Arbitrum Stylus Rust WASM.",
      stats: {
        stat1: { value: "95%", label: "Núcleo ERP Creado", sub: "Go, Postgres y React desde cero" },
        stat2: { value: "92.2%", label: "Recall Rate", sub: "Modelo predictivo de alerta temprana" },
        stat3: { value: "120K+", label: "TPS Capacidad", sub: "Smart contracts Move sobre red Sui" },
        stat4: { value: "C1", label: "Inglés Avanzado", sub: "Certificado Oxford Institute" },
      },
      competenciesTitle: "Competencias Profesionales Clave",
      competencies: [
        {
          title: "Comunicación Técnica & Reportes Ejecutivos",
          description: "Capacidad para traducir conceptos complejos de ingeniería y datos en lenguaje claro e informes técnicos ejecutivos.",
          iconName: "FileText"
        },
        {
          title: "Liderazgo de Producto & Ciclo Completo",
          description: "Gestión end-to-end del ciclo de vida de software: desde el diseño arquitectónico hasta la estabilización hypercare y adopción.",
          iconName: "ShieldCheck"
        },
        {
          title: "Resolución Sistemática de Problemas",
          description: "Pensamiento analítico, debugging sistemático y optimización de procesos operativos bajo estricta presión en producción.",
          iconName: "Cpu"
        },
        {
          title: "Aprendizaje Continuo & Docencia",
          description: "Autodidacta, lectura constante de documentación técnica, participación en comunidades open-source y docencia comunitaria.",
          iconName: "Sparkles"
        }
      ],
      languagesTitle: "Idiomas & Comunicación",
      languages: [
        { name: "Español", level: "Nativo", percent: 100 },
        { name: "Inglés", level: "C1 Avanzado - Fluido (Oxford Institute)", percent: 90 },
        { name: "Portugués", level: "Intermedio", percent: 60 },
        { name: "Francés", level: "Básico (en aprendizaje)", percent: 30 },
      ]
    },
    experience: {
      sectionTag: "TRAYECTORIA PROFESIONAL",
      title: "Experiencia",
      titleHighlight: "Profesional",
      subtitle: "Experiencia comprobada en arquitectura de sistemas corporativos, soluciones clínicas de IA y plataformas Web3 descentralizadas.",
      present: "Actualidad",
      items: [
        {
          id: "manacripex",
          role: "Lead Software Engineer / Arquitecto de Software",
          company: "Manacripex Cía. Ltda.",
          location: "Manta, Manabí, Ecuador",
          period: "Finales de 2025 – Actualidad",
          type: "Tiempo Completo",
          description: "Lideré el diseño arquitectónico e implementé el 95% del núcleo de un ERP corporativo full-stack (Go, PostgreSQL, React) desde cero, reemplazando por completo el software contable y operativo legacy.",
          highlights: [
            "Lideré el diseño arquitectónico e implementé el 95 % del núcleo de un ERP corporativo full-stack (Go, PostgreSQL, React) desde cero.",
            "Dirigí la fase de lanzamiento, estabilización (Hypercare) y adopción del producto en las plantas físicas, garantizando integridad de datos en tiempo real.",
            "Colaboré con el equipo de DevOps en despliegues en producción, túneles de red segura e integración de mensajería empresarial con la API oficial de Meta / WhatsApp Business.",
            "Definí el roadmap tecnológico a largo plazo: bases para la futura app móvil corporativa e integración de modelos de Computer Vision en cámaras de seguridad."
          ],
          skills: ["Go", "PostgreSQL", "React", "Docker", "DevOps", "WhatsApp Business API", "Computer Vision Roadmap"]
        },
        {
          id: "instituto-neurociencias",
          role: "Practicante en Bioinformática y Ciencia de Datos",
          company: "Instituto de Neurociencias – ULEAM",
          location: "Manta, Ecuador",
          period: "Enero 2025 – Agosto 2025",
          type: "Pasantía",
          description: "Diseñé e implementé NeuroRiskLogic, plataforma de IA para evaluación de riesgo de trastornos del neurodesarrollo, abarcando todo el ciclo de vida.",
          highlights: [
            "Construí pipelines automatizados de limpieza y validación sobre datasets clínicos y sociodemográficos multifactor.",
            "Desarrollé una API REST completa con FastAPI, autenticación JWT y documentación automática (Swagger/OpenAPI).",
            "Establecí un pipeline MLOps con reentrenamiento automático, monitoreo en tiempo real (Prometheus / Grafana) y CI/CD con GitHub Actions.",
            "Implementé capa de explicabilidad del modelo (XAI) para generar recomendaciones interpretables destinadas a profesionales de la salud."
          ],
          skills: ["Python", "FastAPI", "scikit-learn", "MLOps", "Prometheus", "Grafana", "GitHub Actions", "Explainable AI"]
        },
        {
          id: "suiloyal",
          role: "Desarrollador Blockchain & Arquitecto",
          company: "SuiLoyal – Plataforma de Lealtad Descentralizada",
          location: "Remoto / Proyecto",
          period: "Octubre 2025 – Actualidad",
          type: "Proyecto / Fundador",
          description: "Arquitecturé y desarrollé una plataforma de lealtad descentralizada sobre Sui blockchain utilizando el lenguaje Move.",
          highlights: [
            "Diseñé contratos inteligentes orientados a recursos en Move con seguridad integrada para la gestión segura de tokens.",
            "Implementé un sistema de recompensas tokenizadas cross-platform que mejora la interoperabilidad y el control del usuario.",
            "Resolví la fragmentación de programas de lealtad tradicionales mediante arquitectura descentralizada (Move, Sui, zkLogin)."
          ],
          skills: ["Sui Blockchain", "Lenguaje Move", "Smart Contracts", "zkLogin", "Tokenización", "DeFi"]
        },
        {
          id: "kontiki",
          role: "Practicante en TI",
          company: "Kontiki S.A. – Turismo Boutique",
          location: "Ecuador",
          period: "Septiembre 2024 – Diciembre 2024",
          type: "Pasantía",
          description: "Realicé análisis y levantamiento de la infraestructura tecnológica de la embarcación turística de lujo.",
          highlights: [
            "Realicé análisis y levantamiento de la infraestructura tecnológica de la embarcación turística.",
            "Configuré, mantuve y optimicé sistemas de comunicación interna y telecomunicaciones.",
            "Brindé soporte preventivo en sistemas electrónicos y resolución de problemas técnicos en entorno operativo real."
          ],
          skills: ["Infraestructura de Red", "Telecomunicaciones", "Auditoría de Hardware", "Soporte Técnico"]
        },
        {
          id: "juan-montalvo",
          role: "Proyecto de Titulación (Concluido y Defendido con Éxito)",
          company: "Unidad Educativa Fiscomisional Juan Montalvo",
          location: "Manta, Ecuador",
          period: "2024 – Febrero 2026",
          type: "Investigación / Titulación",
          description: "Desarrollé un modelo predictivo de alerta temprana para la detección de barreras socioeconómicas que afectan el rendimiento estudiantil.",
          highlights: [
            "Alcancé un Recall del 92.2 % — métrica priorizada estratégicamente para maximizar la identificación oportuna de estudiantes en riesgo.",
            "Apliqué técnicas avanzadas de minería de datos: Python, scikit-learn, pandas, XGBoost, algoritmos de asociación (Apriori) y visualización interactiva."
          ],
          skills: ["Python", "scikit-learn", "XGBoost", "Algoritmos Apriori", "Minería de Datos", "Pandas"]
        }
      ]
    },
    education: {
      sectionTag: "FORMACIÓN Y LOGROS",
      title: "Educación &",
      titleHighlight: "Certificaciones",
      subtitle: "Preparación académica en Inteligencia Artificial y Tecnologías de la Información junto con hackathons internacionales.",
      degreesTitle: "Preparación Académica",
      certificationsTitle: "Hackathons y Certificaciones",
      degrees: [
        {
          id: "viu-master",
          degree: "Maestría en Inteligencia Artificial",
          institution: "Universidad Internacional de Valencia (VIU)",
          location: "Online",
          period: "Junio 2026 – Actualidad",
          description: "Especialización en algoritmos avanzados de IA, modelos de aprendizaje automático, redes neuronales y aplicaciones de sistemas inteligentes.",
          tag: "Maestría"
        },
        {
          id: "uleam-bachelor",
          degree: "Tecnologías de la Información",
          institution: "Universidad Laica Eloy Alfaro de Manabí (ULEAM)",
          location: "Manta, Ecuador",
          period: "2021 – Febrero 2026",
          description: "Ingeniería de software, sistemas distribuidos, arquitectura de bases de datos, redes y computación aplicada.",
          tag: "Grado Universitario"
        },
        {
          id: "manta-highschool",
          degree: "Bachillerato Superior en Informática",
          institution: "Unidad Educativa Fiscal Manta",
          location: "Manta, Ecuador",
          period: "2015 – 2021",
          description: "Bases sólidas en sistemas informáticos, lógica de programación, administración de bases de datos y mantenimiento de computadoras.",
          tag: "Bachillerato"
        }
      ],
      certifications: [
        {
          title: "Participante Sui Overflow Hackathon 2026",
          issuer: "Sui Foundation • Track Entretenimiento (Cardjoybday & DeepUrge)",
          date: "2026",
          type: "hackathon"
        },
        {
          title: "Participante ETH Lima Hackathon 2026",
          issuer: "Ethereum Lima • Arbitrum Advanced Track (Lexius Pay)",
          date: "2026",
          type: "hackathon"
        },
        {
          title: "XGBoost Algorithm Specialist",
          issuer: "Great Learning Academy",
          date: "Certificado",
          type: "certification"
        },
        {
          title: "Certificación de Inglés Avanzado C1",
          issuer: "Oxford Institute",
          date: "Fluido C1",
          type: "language"
        }
      ]
    },
    projects: {
      sectionTag: "PORTAFOLIO & CÓDIGO ABIERTO",
      title: "Proyectos",
      titleHighlight: "Destacados",
      subtitle: "Librerías de código abierto en Go, protocolos de IoT industrial, dApps en Sui y Arbitrum, y plataformas de IA en producción.",
      filterAll: "Todos",
      filterWeb3: "Sui & Web3",
      filterAI: "IA & ML",
      filterBackend: "Backend & Sistemas",
      viewGithub: "Ver Perfil de GitHub",
      liveDemo: "Ver dApp",
      sourceCode: "Código Fuente",
      packageRegistry: "pkg.go.dev",
      items: [
        {
          id: "sma-modbus-go",
          title: "sma-modbus-go",
          category: "IoT Industrial & Librería en Go",
          categoryKey: "backend",
          tagline: "Cliente Modbus TCP en Go y Demonio SSE en Tiempo Real para Inversores Solares SMA",
          description: "Desarrollé una librería en Go y demonio de streaming en tiempo real (Server-Sent Events) de grado industrial para SMA Data Manager M (ennexOS) e inversores fotovoltaicos sobre Modbus TCP. Incluye decodificación Big-Endian (S32/U32/U64), filtrado de centinelas/NaN y enrutamiento por Unit ID.",
          stats: ["Protocolo Modbus TCP", "Streaming SSE en Vivo", "Decodificador S32/U32/U64", "Enrutamiento SMA"],
          tech: ["Go (Golang)", "Modbus TCP", "IoT Industrial", "Server-Sent Events (SSE)", "Telemetría Hardware", "API REST"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sma-modbus-go",
            github: "https://github.com/samuelcampozano/sma-modbus-go"
          },
          featured: true
        },
        {
          id: "sri-ec",
          title: "sri-ec",
          category: "Librería en Go de Código Abierto",
          categoryKey: "backend",
          tagline: "Librería en Go de Alto Rendimiento para Facturación Electrónica SRI y Criptografía en Ecuador",
          description: "Desarrollé una librería en Go para producción que soluciona la incompatibilidad OpenSSL mediante transcodificación PKCS#12 a RC2 Legacy, firma digital XAdES-BES XML DSig, algoritmo Módulo 11 y cliente SOAP nativo del SRI.",
          stats: ["Transcodificador PKCS#12", "Firma XAdES-BES", "Validador Módulo 11", "Cliente SOAP"],
          tech: ["Go", "Criptografía", "PKCS#12", "XML DSig", "OpenSSL Legacy", "SOAP"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sri-ec",
            github: "https://github.com/samuelcampozano/sri-ec"
          },
          featured: true
        },
        {
          id: "cardjoybday",
          title: "Cardjoybday",
          category: "dApp Descentralizada con IA",
          categoryKey: "web3",
          tagline: "dApp Colaborativa de Collages de Cumpleaños sobre Sui con Almacenamiento Walrus",
          event: "Sui Overflow Hackathon 2026 (Track Entretenimiento)",
          description: "Diseñé y construí una interfaz modular Web3 en Next.js 14, TypeScript y TailwindCSS para la creación colaborativa de tarjetas generadas con IA. Integré Sui dApp Kit y almacenamiento descentralizado en Walrus junto con pipelines de IA generativa para firma de felicitaciones on-chain y persistencia de activos.",
          stats: ["Sui Overflow 2026", "Walrus Storage", "Sui dApp Kit", "IA Generativa"],
          tech: ["Next.js 14", "TypeScript", "TailwindCSS", "Sui dApp Kit", "Walrus", "GenAI"],
          links: {
            demo: "https://cardjoybday.com",
            github: "https://github.com/samuelcampozano/cardjoybday"
          },
          featured: true
        },
        {
          id: "lexius-pay",
          title: "Lexius Pay",
          category: "Protocolo de Custodia P2P & Mediación IA",
          categoryKey: "web3",
          tagline: "Protocolo de Custodia P2P Descentralizado y Mediación con IA en Arbitrum Stylus",
          event: "ETH Lima Hackathon 2026 – Arbitrum Advanced Track",
          description: "Arquitecturé contratos inteligentes de custodia P2P en Rust (WASM) sobre Arbitrum Sepolia; implementé verificación de firmas ECDSA en cadena (ecrecover) para validar dictámenes de oráculo IA GPT-4o Vision, con GCP Cloud Run y Privy SDK.",
          stats: ["Arbitrum Stylus (Rust)", "Oráculo GPT-4o Vision", "ECDSA ecrecover", "Privy Passkeys"],
          tech: ["Rust (WASM)", "Arbitrum Stylus", "GPT-4o Vision", "GCP Cloud Run", "Privy SDK", "Viem/Wagmi", "Docker"],
          links: {
            github: "https://github.com/samuelcampozano/lexius-pay"
          },
          featured: true
        },
        {
          id: "deepurge",
          title: "DeepUrge AutoClean Agent",
          category: "Agente Autónomo & Web3",
          categoryKey: "web3",
          tagline: "Agente Autónomo de Organización de Archivos y Auditoría Inmutable en Walrus sobre Sui",
          event: "Sui Overflow Hackathon 2026",
          description: "Desarrollé un agente de escritorio autónomo para Windows que categoriza y organiza archivos locales, registrando auditorías inmutables en el almacenamiento descentralizado Walrus sobre la red Sui.",
          stats: ["Agente Autónomo", "Auditorías Walrus", "Integración Sui", "Automatización Desktop"],
          tech: ["Python", "Protocolo Walrus", "Red Sui", "Automatización", "Criptografía"],
          links: {
            github: "https://github.com/samuelcampozano/deepurge-autoclean-agent"
          },
          featured: false
        },
        {
          id: "neuro-risk-logic",
          title: "NeuroRiskLogic",
          category: "Plataforma de Evaluación Neurológica con IA",
          categoryKey: "ai",
          tagline: "Plataforma de IA para Evaluación de Riesgo en Trastornos del Neurodesarrollo",
          description: "Modelos de evaluación de riesgo con explicabilidad clínica (XAI), API RESTful con FastAPI y JWT, pipelines MLOps automatizados con telemetría Prometheus/Grafana y CI/CD en GitHub Actions.",
          stats: ["IA Explicable Clínica", "FastAPI + JWT", "Prometheus & Grafana", "MLOps CI/CD"],
          tech: ["Python", "FastAPI", "scikit-learn", "XGBoost", "Docker", "Prometheus", "Grafana"],
          links: {
            github: "https://github.com/samuelcampozano/neuro-risk-logic"
          },
          featured: false
        }
      ]
    },
    skills: {
      sectionTag: "ARSENAL TÉCNICO",
      title: "Destrezas &",
      titleHighlight: "Habilidades Técnicas",
      subtitle: "Un conjunto de herramientas de alto rendimiento que abarca programación de sistemas, IoT industrial, IA aplicada, protocolos descentralizados e infraestructura en la nube.",
      categories: [
        {
          title: "Ciencia de Datos & IA / ML",
          icon: "Brain",
          skills: [
            "Pandas", "NumPy", "scikit-learn", "Matplotlib", "Seaborn", "Plotly",
            "ML Supervisado / No Supervisado", "Random Forest", "XGBoost", "SVM", "K-Means",
            "DBSCAN", "Algoritmos Apriori (Asociación)", "Pipelines ETL", "PCA & t-SNE",
            "Series Temporales", "MLOps", "IA Explicable (XAI)", "Métricas AUC-ROC, Recall y F1"
          ]
        },
        {
          title: "Blockchain & Ecosistemas Web3",
          icon: "Blocks",
          skills: [
            "Sui Network", "Lenguaje Move", "Sui dApp Kit", "Almacenamiento Walrus",
            "Rust (WASM, #![no_std])", "Arbitrum Stylus", "Smart Contracts", "Protocolos DeFi",
            "Tokenización", "zkLogin", "Privy SDK (Passkeys)", "Viem / Wagmi", "Criptografía ECDSA"
          ]
        },
        {
          title: "Backend, Sistemas & IoT Industrial",
          icon: "Server",
          skills: [
            "Go (Golang)", "Protocolo Modbus TCP", "IoT Industrial & SCADA", "Server-Sent Events (SSE)",
            "Python (FastAPI, Flask)", "Node.js (Express)", "APIs RESTful", "Autenticación JWT",
            "OAuth2", "PKCS#12 & Criptografía", "Firma XAdES-BES XML DSig", "Servicios Web SOAP",
            "Arquitectura de Microservicios"
          ]
        },
        {
          title: "Frontend & Web Moderna",
          icon: "Layout",
          skills: [
            "React", "Next.js 14/15/16", "TypeScript", "TailwindCSS",
            "Diseño Web Responsivo", "Framer Motion", "Redux", "Context API"
          ]
        },
        {
          title: "Bases de Datos & Almacenamiento",
          icon: "Database",
          skills: [
            "PostgreSQL", "MySQL", "MongoDB", "Prisma ORM", "SQLAlchemy",
            "Optimización de Consultas", "Diseño de Bases de Datos Relacionales"
          ]
        },
        {
          title: "DevOps, Cloud & Observabilidad",
          icon: "Cloud",
          skills: [
            "Docker", "Docker Compose", "CI/CD (GitHub Actions)", "Git", "GCP Cloud Run",
            "GCP Secret Manager", "Prometheus", "Grafana", "Logging Estructurado", "Conceptos AWS/Azure"
          ]
        }
      ]
    },
    contact: {
      sectionTag: "COLABOREMOS",
      title: "Construyamos Algo",
      titleHighlight: "Extraordinario",
      subtitle: "¿Interesado en colaborar en sistemas de IoT industrial, plataformas de IA, aplicaciones descentralizadas en Sui/Web3 o arquitectura de software empresarial? Hablemos.",
      infoTitle: "Canales Directos",
      emailLabel: "Correo Electrónico",
      phoneLabel: "Teléfono / WhatsApp",
      locationLabel: "Ubicación",
      availabilityLabel: "Disponibilidad",
      form: {
        nameLabel: "Tu Nombre",
        namePlaceholder: "Juan Pérez",
        emailLabel: "Tu Correo Electrónico",
        emailPlaceholder: "juan@ejemplo.com",
        subjectLabel: "Asunto",
        subjectPlaceholder: "IoT Industrial / Arquitectura Web3 / Proyecto IA",
        messageLabel: "Mensaje",
        messagePlaceholder: "Cuéntame sobre tu proyecto, objetivos o consulta...",
        submitBtn: "Enviar Mensaje",
        submitting: "Enviando Mensaje...",
        successMessage: "¡Gracias! Tu mensaje ha sido preparado.",
        errorMessage: "Ocurrió un error. Por favor inténtalo de nuevo o escribe directamente por email.",
        nameRequired: "Por favor ingresa tu nombre",
        emailRequired: "Por favor ingresa tu correo electrónico",
        emailInvalid: "Por favor ingresa un correo válido",
        subjectRequired: "Por favor ingresa un asunto",
        messageRequired: "Por favor ingresa tu mensaje",
      }
    },
    footer: {
      rights: "Todos los derechos reservados.",
      builtWith: "Diseñado con Next.js, TypeScript, TailwindCSS y Framer Motion • Emulando la Estética de Sui",
      backToTop: "Volver arriba",
    }
  }
};
