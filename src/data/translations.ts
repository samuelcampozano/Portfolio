export type Language = 'en' | 'es';

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  categoryKey: 'web3' | 'ai' | 'backend';
  tagline: string;
  description: string;
  event?: string;
  stats: string[];
  tech: string[];
  stars?: number;
  links: {
    github?: string;
    demo?: string;
    pkg?: string;
    video?: string;
    showcase?: string;
  };
  featured?: boolean;
}

export interface GoPackageData {
  name: string;
  summary: string;
  tag: string;
  pkgUrl: string;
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
  metrics?: string[];
}

export interface CertificationData {
  title: string;
  issuer: string;
  date?: string;
  type: 'award' | 'hackathon' | 'certification' | 'language';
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
    highlights: string[];
    location: string;
    status: string;
    cvUrl: string;
  };
  about: {
    sectionTag: string;
    title: string;
    titleHighlight: string;
    photoCaption: string;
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
    recommendation: {
      label: string;
      quote: string;
      author: string;
      role: string;
      date: string;
    };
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
    showcaseLabel: string;
    demoVideo: string;
    sourceCode: string;
    packageRegistry: string;
    goStripTitle: string;
    goStripSubtitle: string;
    goPackages: GoPackageData[];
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
    availabilityTitle: string;
    availabilityNote: string;
    cvTracksTitle: string;
    cvTracks: { label: string; href: string }[];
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
      mailtoNote: string;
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
      badge: "2nd Place • Banco Guayaquil HackIAthon 2026",
      greeting: "Hello, I am",
      name: "Samuel S. Campozano López",
      title: "AI Engineer • Blockchain Developer • Software Architect",
      roles: [
        "AI Engineer & Agentic Systems",
        "Blockchain Developer (Sui · Solana · Rust)",
        "Lead Software Architect",
        "Go & Industrial IoT Engineer",
        "MLOps & Clinical AI Builder",
      ],
      bio: "Information Technology Engineer shipping auditable agentic AI (Microsoft Foundry / Azure OpenAI), decentralized protocols on Sui, Walrus, Solana & Arbitrum, enterprise Go ERPs, and industrial IoT libraries.",
      viewProjects: "Explore Projects",
      downloadCV: "Download CV (EN)",
      contactMe: "Get in Touch",
      highlights: [
        "Microsoft Foundry · Responsible AI",
        "Sui Move · Walrus · Solana",
        "5 Live Go Packages on pkg.go.dev",
        "MSc AI (VIU) · 8.87/10 GPA",
      ],
      location: "Manta, Manabí, Ecuador",
      status: "Open to remote worldwide & high-impact engineering roles",
      cvUrl: "/Samuel_Campozano_Lopez_CV.pdf",
    },
    about: {
      sectionTag: "ARCHITECT & BUILDER",
      title: "Engineering Auditable AI &",
      titleHighlight: "Decentralized Systems",
      photoCaption: "AI Engineer · Blockchain Dev · Software Architect",
      p1: "I am an Information Technology Engineer (ULEAM, 2026; thesis 20/20) currently pursuing a Master's Degree in Artificial Intelligence at Universidad Internacional de Valencia (VIU, 8.87/10 weighted average across the first 18/60 ECTS). In October 2026, I earned 2nd Place in the Banco Guayaquil HackIAthon 2026 Grand Final (48 finalists out of 692 applicants) as AI Engineer designing regulated-banking agentic architectures.",
      p2: "At Manacripex Cía. Ltda., I architected and implemented 95% of the core of a full-stack corporate ERP (Go, PostgreSQL, React) from scratch, including LLM-powered natural-language querying and WhatsApp Business API integration. In open source, I maintain five live Go libraries on pkg.go.dev spanning Ecuador SRI cryptography, solar/refrigeration Modbus telemetry, fleet video telematics, and read-only IMAP-to-LLM tooling.",
      p3: "Across Web3, I build verifiable, privacy-preserving systems: YetiPure (Sui Move 2024, Walrus proofs & post-quantum account checks — CLAY Hackathon III & Supabase Builder Day Manta), Nodus (zero-custody vault on Walrus & Solana Devnet PDAs), Lexius Pay (Arbitrum Stylus Rust WASM + GPT-4o Vision), Cardjoybday, DeepUrge, and SuiLoyal.",
      stats: {
        stat1: { value: "2nd", label: "HackIAthon 2026", sub: "Grand Final • 48 of 692 applicants" },
        stat2: { value: "95%", label: "Core ERP Built", sub: "Go, PostgreSQL & React from scratch" },
        stat3: { value: "5", label: "Go Packages Live", sub: "Published & indexed on pkg.go.dev" },
        stat4: { value: "8.87", label: "MSc AI GPA / 10", sub: "VIU • Plus ULEAM Thesis 20/20" },
      },
      competenciesTitle: "Core Professional Competencies",
      competencies: [
        {
          title: "Responsible & Auditable AI",
          description: "Designing bounded tool calling, strict JSON schemas, human-in-the-loop reviews, and LOPDP-aligned guardrails.",
          iconName: "ShieldCheck",
        },
        {
          title: "End-to-End Product Ownership",
          description: "Delivering complete lifecycles from domain architecture and smart contracts to production hypercare and user training.",
          iconName: "Cpu",
        },
        {
          title: "Technical Communication",
          description: "Translating complex architecture, cryptography, and ML decisions into executive briefs and jury defenses.",
          iconName: "FileText",
        },
        {
          title: "Continuous Learning & Open Source",
          description: "Shipping documented libraries, hackathon prototypes, and multilingual community apps with reproducible tests.",
          iconName: "Sparkles",
        },
      ],
      languagesTitle: "Languages & Communication",
      languages: [
        { name: "Spanish", level: "Native", percent: 100 },
        { name: "English", level: "C1 Advanced (Oxford Institute)", percent: 90 },
        { name: "Portuguese", level: "Intermediate", percent: 60 },
        { name: "French", level: "Basic (In progress)", percent: 30 },
      ],
      recommendation: {
        label: "LinkedIn Recommendation • ULEAM Thesis Advisor",
        quote:
          "I had the privilege of serving as Samuel Campozano's thesis advisor at Universidad Laica Eloy Alfaro de Manabí. Throughout his machine-learning project for the education sector, Samuel showed exceptional commitment and strong research ability. His work is meticulous and responsible, with solid professional projection. Beyond his technical skill, he stands out for his strong interpersonal attitude and English fluency.",
        author: "Dr. Jorge Iván Pincay Ponce",
        role: "PhD in Computer Science • Professor at ULEAM",
        date: "Sep 2025",
      },
    },
    experience: {
      sectionTag: "CAREER TRACK RECORD",
      title: "Professional",
      titleHighlight: "Experience",
      subtitle: "Verified delivery across regulated-banking agentic AI, enterprise ERPs, clinical ML, Web3 protocols, and IT systems.",
      present: "Present",
      items: [
        {
          id: "hackiathon-2026",
          role: "AI Engineer — Team 05",
          company: "Banco Guayaquil — HackIAthon 2026",
          location: "Guayaquil, Ecuador",
          period: "Oct 2026",
          type: "2nd Place • Grand Final",
          description:
            "Won 2nd Place overall in the Grand Final after being selected among 48 finalists from 692 national applicants (top 6.9%) in partnership with Microsoft, VIAMATICA, ESPOL, Kruger, and Telconet.",
          highlights: [
            "Designed the enterprise Agentic AI architecture on Microsoft Foundry (Azure AI Foundry) / Azure OpenAI with stateful threads, bounded function calling, and strict JSON-schema tool contracts.",
            "Engineered responsible-AI guardrails: Azure AI Content Safety (Prompt Shields), hallucination controls, output validation, decision traceability, human-in-the-loop review, and Microsoft Entra ID.",
            "Aligned sensitive-data handling and masking with Ecuador's data-protection law (LOPDP) for regulated banking.",
            "Collaborated across Solutions Architecture, Full Stack, and DevOps on Azure DevOps & GitHub Copilot Business, and defended the architecture before the executive jury (NDA environment).",
          ],
          skills: ["Microsoft Foundry", "Azure OpenAI", "Agentic AI", "Content Safety", "Function Calling", "LOPDP", "Human-in-the-Loop", "Azure DevOps"],
        },
        {
          id: "manacripex",
          role: "Lead Software Engineer / Software Architect",
          company: "Manacripex Cía. Ltda.",
          location: "Manta, Manabí, Ecuador",
          period: "Nov 2025 – Present",
          type: "Full-time",
          description:
            "Spearheaded architecture and implemented 95% of the core of a full-stack corporate ERP (Go, PostgreSQL, React) from scratch, replacing legacy accounting and operations software.",
          highlights: [
            "Architected and shipped 95% of the core corporate ERP in Go, PostgreSQL, and React across industrial operations and accounting workflows.",
            "Built an LLM-powered natural-language analytics integration allowing managers to query corporate data and generate charts in plain language.",
            "Drove rollout, Hypercare stabilization, and plant-floor adoption, ensuring real-time data integrity and training department leads.",
            "Partnered with DevOps on production deployment strategy, secure network tunnels, CI/CD, and official Meta / WhatsApp Business API messaging; defined mobile app and plant Computer Vision roadmap.",
          ],
          skills: ["Go", "PostgreSQL", "React", "LLMs", "Docker", "DevOps", "WhatsApp Business API", "ERP Architecture"],
        },
        {
          id: "suiloyal",
          role: "Blockchain Developer",
          company: "SuiLoyal — Decentralized Loyalty Platform",
          location: "Remote / Open Source",
          period: "Aug 2025 – Dec 2025",
          type: "Open-Source Project",
          description:
            "Architected and built a cross-merchant decentralized loyalty platform on the Sui blockchain using dual-module Move smart contracts and a React + TypeScript dashboard.",
          highlights: [
            "Engineered gas-efficient, resource-oriented Move smart contracts using capability patterns and deployed on Sui Devnet.",
            "Implemented tokenized rewards, NFT vouchers, Bronze-to-Platinum tier progression, real-time analytics polling, and zkLogin design patterns.",
            "Maintained semantic versioning (v1.7.1), TypeScript strict mode, and documented integration flows.",
          ],
          skills: ["Sui Blockchain", "Move Language", "Smart Contracts", "TypeScript", "React", "Tokenization", "zkLogin"],
        },
        {
          id: "instituto-neurociencias",
          role: "Bioinformatics & Data Science Intern",
          company: "Instituto de Neurociencias — ULEAM",
          location: "Manta, Ecuador",
          period: "Jan 2025 – Aug 2025",
          type: "Internship",
          description:
            "Designed and implemented NeuroRiskLogic, an AI platform evaluating neurodevelopmental and mental-health alteration risk over 18 clinical and sociodemographic factors.",
          highlights: [
            "Built automated ETL cleaning and validation pipelines over multifactor clinical datasets without requiring explicit diagnostic labels.",
            "Developed a FastAPI REST API with JWT authentication, Swagger/OpenAPI docs, PostgreSQL persistence, and interpretable Random Forest risk recommendations.",
            "Implemented automated model retraining, Bandit security scanning, multi-stage Docker builds, GitHub Actions CI/CD, and Prometheus/Grafana monitoring.",
          ],
          skills: ["Python", "FastAPI", "Random Forest", "PostgreSQL", "MLOps", "Prometheus", "Grafana", "GitHub Actions", "Docker"],
        },
        {
          id: "kontiki",
          role: "IT Intern",
          company: "Kontiki S.A. — Luxury Boutique Tourism",
          location: "Ecuador",
          period: "Sep 2024 – Dec 2024",
          type: "Internship",
          description:
            "Conducted infrastructure audits, optimized internal communications, and supported electronic systems aboard luxury tourist vessels.",
          highlights: [
            "Audited and documented onboard technology infrastructure and site topology.",
            "Configured, maintained, and optimized internal telecommunications and networking systems.",
            "Delivered preventive electronic maintenance and live technical troubleshooting under operational constraints.",
          ],
          skills: ["Network Infrastructure", "Telecommunications", "Hardware Auditing", "Troubleshooting"],
        },
        {
          id: "juan-montalvo",
          role: "Degree Capstone Project (TFG) — Scored 20/20",
          company: "Unidad Educativa Fiscomisional Juan Montalvo",
          location: "Manta, Ecuador",
          period: "2024 – Feb 2026",
          type: "ULEAM Thesis",
          description:
            "Built the Academic Early Warning System (SAT) to detect socioeconomic barriers affecting student performance (written thesis 10/10, oral defense 10/10).",
          highlights: [
            "Achieved 92.2% Recall on the final capstone evaluation — strategically prioritized to minimize missed at-risk students.",
            "Shipped a full-stack Flask, React 18, TypeScript, TailwindCSS, and Supabase/PostgreSQL dashboard analyzing 47 socioeconomic variables without data leakage, Recharts analytics, XGBoost, Logistic Regression, and Apriori association rules.",
          ],
          skills: ["Python", "Flask", "React", "TypeScript", "Supabase", "XGBoost", "Apriori", "Data Mining"],
        },
      ],
    },
    education: {
      sectionTag: "ACADEMIC BACKGROUND & HONORS",
      title: "Education &",
      titleHighlight: "Honors",
      subtitle: "Verified official university transcripts, regulated-banking awards, and global hackathons across AI and Web3.",
      degreesTitle: "Academic Degrees",
      certificationsTitle: "Awards, Hackathons & Certifications",
      degrees: [
        {
          id: "viu-master",
          degree: "Master's Degree in Artificial Intelligence (60 ECTS)",
          institution: "Universidad Internacional de Valencia (VIU)",
          location: "Online",
          period: "Apr 2026 – Present (Expected 2027)",
          description:
            "Official 2026-27-ABR cohort — Escuela Superior de Ingeniería, Ciencia y Tecnología. Completed 18/60 ECTS so far with Master's Thesis (TFM, 12 ECTS) currently in progress.",
          tag: "Master's (In Progress)",
          metrics: [
            "Weighted GPA: 8.87 / 10",
            "Mathematics for AI: 9.6 / 10",
            "Optimization Algorithms: 9.3 / 10",
            "Approximate Reasoning: 7.7 / 10",
          ],
        },
        {
          id: "uleam-bachelor",
          degree: "Bachelor's Degree in Information Technology Engineering",
          institution: "Universidad Laica Eloy Alfaro de Manabí (ULEAM)",
          location: "Manta, Ecuador",
          period: "2021 – Mar 2026",
          description:
            "Ingeniero en Tecnologías de la Información (coursework completed Feb 2026; degree conferred Mar 16, 2026). Full engineering training in distributed systems, software engineering, databases, networking, and AI.",
          tag: "Bachelor's Degree",
          metrics: [
            "45 / 45 Subjects Passed (100%)",
            "Written Thesis: 10 / 10",
            "Oral Defense: 10 / 10",
          ],
        },
        {
          id: "manta-highschool",
          degree: "High School Diploma in Computer Science & IT",
          institution: "Unidad Educativa Fiscal Manta",
          location: "Manta, Ecuador",
          period: "2015 – 2021",
          description:
            "Foundational coursework in computer systems, programming logic, database administration, and hardware maintenance.",
          tag: "Diploma",
        },
      ],
      certifications: [
        {
          title: "2nd Place — Banco Guayaquil HackIAthon 2026",
          issuer: "Grand Final • Team 05 AI Engineer (48 of 692 applicants) • Microsoft, ESPOL, VIAMATICA, Kruger, Telconet",
          date: "Oct 2026",
          type: "award",
        },
        {
          title: "Supabase Builder Day Manta",
          issuer: "Global 14-city 90-min build event • YetiPure showcase",
          date: "Dec 2026",
          type: "hackathon",
        },
        {
          title: "CLAY Hackathon III",
          issuer: "YetiPure — Proof of Purity (Sui Move 2024 + Walrus)",
          date: "Dec 2026",
          type: "hackathon",
        },
        {
          title: "Colosseum Hackathon (Solana)",
          issuer: "Nodus — Zero-custody private data layer (Solana Devnet + Walrus)",
          date: "Oct 2026",
          type: "hackathon",
        },
        {
          title: "ETH Lima Hackathon 2026",
          issuer: "Ethereum Lima • Arbitrum Advanced Track (Lexius Pay)",
          date: "Aug 2026",
          type: "hackathon",
        },
        {
          title: "Sui Overflow Hackathon 2026",
          issuer: "Sui Foundation • Entertainment Track (Cardjoybday & DeepUrge)",
          date: "May 2026",
          type: "hackathon",
        },
        {
          title: "XGBoost & Apriori Association Rules",
          issuer: "Great Learning Academy",
          date: "Certified",
          type: "certification",
        },
        {
          title: "Advanced English C1 Certification",
          issuer: "Oxford Institute",
          date: "Fluent C1",
          type: "language",
        },
      ],
    },
    projects: {
      sectionTag: "PUBLIC REPOSITORIES & OPEN SOURCE",
      title: "Featured",
      titleHighlight: "Engineering Projects",
      subtitle: "Verified public projects across Web3 (Sui, Walrus, Solana, Arbitrum), agentic & clinical AI, and 5 Go libraries live on pkg.go.dev.",
      filterAll: "All Projects",
      filterWeb3: "Web3 & Chains",
      filterAI: "Agentic AI & ML",
      filterBackend: "Go & Industrial IoT",
      viewGithub: "GitHub Profile",
      liveDemo: "Live App",
      showcaseLabel: "Builder Day",
      demoVideo: "Demo Video",
      sourceCode: "Source Code",
      packageRegistry: "pkg.go.dev",
      goStripTitle: "Published Go Libraries on pkg.go.dev",
      goStripSubtitle: "5 live, MIT-licensed Go modules — click any card to inspect docs",
      goPackages: [
        {
          name: "sri-ec",
          summary: "Ecuador SRI e-invoicing, PKCS#12 RC2 transcoding, XAdES-BES & SOAP",
          tag: "3★ • Cryptography",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/sri-ec",
        },
        {
          name: "sma-modbus-go",
          summary: "Zero-dep Modbus TCP client & SSE daemon for SMA solar inverters",
          tag: "Solar • Port 502",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/sma-modbus-go",
        },
        {
          name: "go-modbus-softregis",
          summary: "Modbus RTU Func 0x14 ring-buffer & deadman watchdog for cold storage",
          tag: "RTU • Industrial",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/go-modbus-softregis",
        },
        {
          name: "go-tracksolidpro",
          summary: "Thread-safe SDK for Tracksolid Pro v2.7.14 GPS & dashcam video API",
          tag: "Fleet • OAuth2",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/go-tracksolidpro",
        },
        {
          name: "mailai",
          summary: "Read-only IMAP (PEEK) → OpenAI-compatible LLM digest & vision chat",
          tag: "IMAP • LLM",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/mailai",
        },
      ],
      items: [
        {
          id: "yetipure",
          title: "YetiPure — Proof of Purity",
          category: "Sui Move 2024 & Walrus App",
          categoryKey: "web3",
          tagline: "Global Clean-Water Action Feed with Independent SHA-256, Sui & Walrus Proof Verification",
          event: "CLAY Hackathon III & Supabase Builder Day Manta (Dec 2026)",
          description:
            "Multilingual (8 languages: EN/ES/FR/PT/DE/JA/KO/ZH) community platform piloting in Manta, Ecuador (10 real acts, 23 comments, 10/10 Sui Testnet anchors). Built with Sui Move 2024 soulbound YetiBadge, SuiGrpcClient + SuiGraphQLClient, alias-aware wallet checks, post-quantum account audit, Walrus proofs, Supabase RLS/Realtime, and CSV/JSON open data exports.",
          stats: ["10/10 Sui Testnet Anchors", "8 Languages Supported", "Post-Quantum Safe Checks", "Supabase RLS + Realtime"],
          tech: ["TypeScript", "Sui Move 2024", "Walrus", "Sui gRPC/GraphQL", "Supabase", "Open Data CSV/JSON"],
          links: {
            demo: "https://samuelcampozano.github.io/THE-YETI-app/",
            showcase: "https://supabase.com/builderday/city/manta/p/yetipure",
            github: "https://github.com/samuelcampozano/THE-YETI-app",
          },
          featured: true,
        },
        {
          id: "nodus",
          title: "Nodus",
          category: "Zero-Custody Private Data Layer",
          categoryKey: "web3",
          tagline: "Client-Side Encrypted Vault on Walrus Testnet with Solana Devnet Anchor RBAC",
          event: "Colosseum Hackathon (Solana · Sep–Oct 2026)",
          description:
            "Zero-custody control plane and developer API where clients encrypt before upload and retain data keys. Walrus stores ciphertext only while Solana Devnet PDAs + SIWS verify organization/role proofs. Supports ECDH P-256 owner-to-member sharing envelopes, revocation blocking future reads, PostgreSQL tenant isolation, scoped API keys, idempotency, OpenAPI, and nodus-vault/sdk.",
          stats: ["Zero-Custody Encryption", "Solana Anchor PDAs + SIWS", "ECDH P-256 Envelopes", "OpenAPI + Docker Stack"],
          tech: ["Solana", "Anchor", "Walrus", "Sui", "PostgreSQL", "OpenAPI", "TypeScript", "Docker"],
          stars: 2,
          links: {
            github: "https://github.com/samuelcampozano/nodus",
          },
          featured: true,
        },
        {
          id: "viernes-gym-erp",
          title: "Viernes Gym ERP",
          category: "Agent-Native WebMCP ERP",
          categoryKey: "ai",
          tagline: "Autonomous Gym Operations & 2D Visual Floor Commander via WebMCP",
          event: "OpenAI WebMCP Challenge (Aug–Sep 2026)",
          description:
            "Transforms gym management into an agent-native workspace powered by document.modelContext.registerTool. AI agents directly manipulate typed in-memory application state across a 5-zone interactive 2D floor plan, class schedule, member churn radar, and live facility telemetry.",
          stats: ["WebMCP registerTool", "Interactive 2D Floor Plan", "Live Schedule & Churn", "Next.js 15 + React 19"],
          tech: ["Next.js 15", "React 19", "TypeScript", "WebMCP", "TailwindCSS"],
          links: {
            demo: "https://viernes-gym-erp.vercel.app",
            github: "https://github.com/samuelcampozano/viernes-gym-erp",
          },
          featured: true,
        },
        {
          id: "sri-ec",
          title: "sri-ec",
          category: "Open-Source Go Library",
          categoryKey: "backend",
          tagline: "Ecuador SRI Electronic Invoicing, PKCS#12 RC2 Transcoding & XAdES-BES Signing",
          description:
            "Production-ready Go library solving legacy OpenSSL incompatibilities behind a clean single-line facade: automated PKCS#12 to RC2 Legacy certificate transcoding, XAdES-BES XML DSig across 6 document types (01–07), zero-alloc 49-digit Modulo 11 access keys, and native SRI SOAP 1.1 clients.",
          stats: ["PKCS#12 Legacy RC2", "XAdES-BES (01–07)", "49-Digit Modulo 11", "Native SOAP Client"],
          tech: ["Go", "Cryptography", "PKCS#12", "XML DSig", "SOAP 1.1", "OpenSSL Legacy"],
          stars: 3,
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sri-ec",
            github: "https://github.com/samuelcampozano/sri-ec",
          },
          featured: true,
        },
        {
          id: "lexius-pay",
          title: "Lexius Pay",
          category: "P2P Escrow & AI Oracle Protocol",
          categoryKey: "web3",
          tagline: "Rust WASM Escrow on Arbitrum Stylus with ECDSA-Verified GPT-4o Vision Mediation",
          event: "ETH Lima Hackathon 2026 • Arbitrum Advanced",
          description:
            "P2P payment-link escrow smart contracts written in Rust (#![no_std]) WASM on Arbitrum Sepolia with on-chain ECDSA ecrecover verifying GPT-4o Vision dispute verdicts. Paired with GCP Cloud Run, Secret Manager, Privy Passkeys, Viem/Wagmi, and GitHub Actions CI/CD.",
          stats: ["Arbitrum Stylus (Rust)", "ECDSA ecrecover", "GPT-4o Vision Oracle", "Privy Passkeys"],
          tech: ["Rust WASM", "Arbitrum Stylus", "GPT-4o Vision", "GCP Cloud Run", "Privy SDK", "Viem/Wagmi"],
          links: {
            github: "https://github.com/samuelcampozano/lexius-pay",
          },
        },
        {
          id: "cardjoybday",
          title: "Cardjoybday",
          category: "AI + Web3 Consumer dApp",
          categoryKey: "web3",
          tagline: "Collaborative On-Chain Birthday Cards Powered by Sui, Walrus & FLUX.1",
          event: "Sui Overflow Hackathon 2026 • Entertainment",
          description:
            "Friends sign wishes onto a shared Sui Move 2024.beta object; once finalized, a composite AI card (FLUX.1-schnell) is permanently pinned to Walrus Testnet and sealed to the recipient's address on-chain. Hosted on Google Cloud Run.",
          stats: ["Move 2024.beta", "Walrus Blob Pinning", "FLUX.1-schnell GenAI", "Sui dApp Kit"],
          tech: ["Next.js 14", "TypeScript", "@mysten/sui", "Move", "Walrus", "Cloud Run"],
          links: {
            github: "https://github.com/samuelcampozano/cardjoybday",
          },
        },
        {
          id: "deepurge",
          title: "DeepUrge AutoClean Agent",
          category: "Autonomous Agent & Walrus",
          categoryKey: "web3",
          tagline: "Windows File-Organization Agent with OCR Sorting & Immutable Walrus Audit Logs",
          event: "x OpenClaw / Sui Agent Hackathon 2026",
          description:
            "Autonomous desktop agent monitoring folders via Watchdog, classifying files with OCR/text extraction and image metadata, storing encrypted archives in a Walrus vault, and anchoring integrity logs on Sui Testnet.",
          stats: ["Watchdog + OCR", "Walrus Vault Storage", "Sui Integrity Anchor", "1-Min Demo Live"],
          tech: ["Python", "Walrus", "Sui Testnet", "OCR", "Desktop Automation"],
          links: {
            video: "https://youtu.be/6JnrVI59Hbc",
            github: "https://github.com/samuelcampozano/deepurge-autoclean-agent",
          },
        },
        {
          id: "suiloyal",
          title: "SuiLoyal",
          category: "Decentralized Loyalty Platform",
          categoryKey: "web3",
          tagline: "Dual-Module Sui Move Cross-Merchant Rewards & NFT Vouchers (v1.7.1)",
          description:
            "Cross-merchant loyalty platform leveraging Sui's object model for user-owned points, Bronze-to-Platinum tiers, NFT voucher redemption, P2P transfers, real-time analytics polling, and gas-efficient Move capability patterns deployed on Sui Devnet.",
          stats: ["Dual-Module Move", "Sui Devnet Live", "NFT Vouchers", "Merchant Analytics"],
          tech: ["Sui Move", "TypeScript", "React", "TailwindCSS", "Web3"],
          stars: 2,
          links: {
            github: "https://github.com/samuelcampozano/SuiLoyal-Decentralized-Loyalty-Platform",
          },
        },
        {
          id: "academic-early-warning",
          title: "Academic Early Warning (SAT)",
          category: "ML Capstone / TFG (20/20)",
          categoryKey: "ai",
          tagline: "ULEAM Degree Thesis — Predicting Socioeconomic Barriers to Student Performance",
          event: "ULEAM Thesis Defense • 20/20 Perfect Score",
          description:
            "Full-stack educational data-mining platform analyzing 47 socioeconomic features without data leakage. Built with Python/Flask, React 18, TypeScript, Recharts, and Supabase/PostgreSQL. Capstone prioritized 92.2% Recall alongside interpretable Logistic Regression, XGBoost, and Apriori rules.",
          stats: ["Thesis Score: 20/20", "92.2% Recall (TFG)", "47 Socioeconomic Vars", "Flask + React + Supabase"],
          tech: ["Python", "Flask", "React 18", "TypeScript", "Supabase", "XGBoost", "Apriori"],
          stars: 2,
          links: {
            github: "https://github.com/samuelcampozano/Academic-Early-Warning-System",
          },
        },
        {
          id: "neuro-risk-logic",
          title: "NeuroRiskLogic",
          category: "Clinical AI & MLOps Platform",
          categoryKey: "ai",
          tagline: "Interpretable Risk Assessment API Across 18 Clinical & Sociodemographic Factors",
          description:
            "End-to-end Random Forest clinical risk platform with JWT-protected FastAPI endpoints, PostgreSQL persistence, dynamic retraining, Bandit security scans, multi-stage Docker images, GitHub Actions CI/CD, and Prometheus/Grafana observability.",
          stats: ["18 Clinical Factors", "FastAPI + JWT", "Bandit + CI/CD", "Prometheus & Grafana"],
          tech: ["Python", "FastAPI", "scikit-learn", "PostgreSQL", "Docker", "Prometheus", "Grafana"],
          links: {
            github: "https://github.com/samuelcampozano/neuro-risk-logic",
          },
        },
        {
          id: "mailai",
          title: "mailai",
          category: "Go Library • Email & LLM",
          categoryKey: "backend",
          tagline: "Read-Only IMAP (PEEK) → OpenAI-Compatible LLM Digest & Vision Auto-Switch",
          description:
            "Zero-mutation Go library selecting mailboxes read-only with IMAP PEEK so messages are never marked read. Handles MIME soup, quoted-printable/base64, RFC 2047 headers, PDF attachment text extraction, image vision switching, and multi-turn chat across DeepSeek, OpenAI, Ollama, and vLLM.",
          stats: ["Read-Only PEEK Guarantee", "PDF Text Extraction", "Vision Auto-Switch", "Multi-Turn Chat"],
          tech: ["Go", "IMAP", "OpenAI-Compatible API", "PDF Parsing", "Vision LLMs"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/mailai",
            github: "https://github.com/samuelcampozano/mailai",
          },
        },
        {
          id: "sma-modbus-go",
          title: "sma-modbus-go",
          category: "Industrial IoT • Solar",
          categoryKey: "backend",
          tagline: "Zero-Dependency Go Modbus TCP Client & SSE Daemon for SMA Solar Inverters",
          description:
            "Pure Go standard-library client (~8 MB binary) and standalone HTTP/SSE daemon for SMA Sunny Highpower inverters and Data Manager M (ennexOS) over Port 502. Includes Big-Endian S32/U32/U64 decoding, NaN sentinel filtering, Unit ID gateway routing, and an embedded HTML5 dashboard.",
          stats: ["Zero External Deps", "SSE Live Streaming", "S32/U32/U64 Decoder", "Embedded Dashboard"],
          tech: ["Go", "Modbus TCP", "Solar SCADA", "SSE", "REST API"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sma-modbus-go",
            github: "https://github.com/samuelcampozano/sma-modbus-go",
          },
        },
        {
          id: "go-modbus-softregis",
          title: "go-modbus-softregis",
          category: "Industrial IoT • Cold Storage",
          categoryKey: "backend",
          tagline: "Modbus RTU Function 0x14 Ring-Buffer Recovery & Deadman Watchdog in Go",
          description:
            "Industrial refrigeration telemetry package solving USB-to-RS485 serial driver deadlocks with async deadline-guarded Modbus RTU reads, Function 0x14 (Read File Record) circular buffer sync, CRC-16, two's-complement sub-zero decoding, and deadman liveness callbacks.",
          stats: ["Modbus Func 0x14", "Sub-Zero Decoding", "Anti-Hang Watchdog", "Ring-Buffer Sync"],
          tech: ["Go", "Modbus RTU", "Serial RS485", "CRC-16", "Watchdog"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/go-modbus-softregis",
            github: "https://github.com/samuelcampozano/go-modbus-softregis",
          },
        },
        {
          id: "go-tracksolidpro",
          title: "go-tracksolidpro",
          category: "Go SDK • Fleet Telematics",
          categoryKey: "backend",
          tagline: "Thread-Safe Golang SDK for Jimi IoT / Tracksolid Pro Open API v2.7.14",
          description:
            "Pure stdlib Go SDK for fleet GPS and JC261/JC400 video telematics. Provides thread-safe OAuth2 token caching/refresh, MD5/HMAC alphabetical parameter signing, live RTMP/player streams, geofencing CRUD, mileage reports, and remote engine cutoff/restore commands.",
          stats: ["Pure Go Stdlib", "OAuth2 Token Cache", "JC261/JC400 Video", "Geofencing & Control"],
          tech: ["Go", "OAuth2", "MD5/HMAC", "Video Telematics", "GPS Fleet API"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/go-tracksolidpro",
            github: "https://github.com/samuelcampozano/go-tracksolidpro",
          },
        },
      ],
    },
    skills: {
      sectionTag: "TECHNICAL TOOLKIT",
      title: "Skills & Technical",
      titleHighlight: "Competencies",
      subtitle: "Production-tested stack spanning regulated Agentic AI, Web3 cryptography, Go industrial systems, and cloud-native engineering.",
      categories: [
        {
          title: "Agentic AI, LLMs & Responsible AI",
          icon: "Brain",
          skills: [
            "Microsoft Foundry", "Azure OpenAI", "Azure AI Content Safety", "Function Calling",
            "Prompt Shields & Guardrails", "Human-in-the-Loop", "LOPDP Privacy", "WebMCP",
            "RAG", "GPT-4o Vision", "DeepSeek / Ollama / vLLM", "FLUX.1 GenAI", "MLOps",
          ],
        },
        {
          title: "Blockchain & Web3 Ecosystems",
          icon: "Blocks",
          skills: [
            "Sui Move 2024", "SuiGrpcClient / GraphQL", "Walrus Storage", "Sui dApp Kit",
            "Solana (SIWS, Anchor PDAs)", "Rust (WASM, #![no_std])", "Arbitrum Stylus",
            "zkLogin", "Privy Passkeys", "Viem / Wagmi", "Post-Quantum Alias Checks",
          ],
        },
        {
          title: "Backend, Go & Industrial IoT",
          icon: "Server",
          skills: [
            "Go (Golang)", "Modbus TCP / RTU", "Function 0x14", "SMA Solar & SCADA",
            "Tracksolid Pro SDK", "Server-Sent Events (SSE)", "IMAP (PEEK)",
            "Python (FastAPI, Flask)", "Node.js (Express)", "REST & OpenAPI", "SOAP 1.1", "JWT / OAuth2",
          ],
        },
        {
          title: "Frontend & Modern Web",
          icon: "Layout",
          skills: [
            "React 18/19", "Next.js 14/15/16", "TypeScript", "JavaScript (ES6+)",
            "TailwindCSS", "Framer Motion", "Recharts", "Responsive Design", "i18n (8 Languages)",
          ],
        },
        {
          title: "Data Science, ML & Databases",
          icon: "Database",
          skills: [
            "PostgreSQL", "Supabase (RLS, Realtime)", "MySQL", "MongoDB", "SQLAlchemy / Prisma",
            "pandas & NumPy", "scikit-learn", "XGBoost", "Random Forest", "Apriori Rules",
            "Recall / AUC-ROC", "ETL Pipelines", "Explainable AI (XAI)",
          ],
        },
        {
          title: "DevOps, Cloud & Security",
          icon: "Cloud",
          skills: [
            "Docker & Compose", "GitHub Actions CI/CD", "Azure DevOps", "GCP Cloud Run",
            "GCP Secret Manager", "Microsoft Entra ID", "Prometheus & Grafana", "Bandit",
            "AES-256-GCM", "ECDH P-256", "ECDSA ecrecover", "PKCS#12 / XAdES-BES",
          ],
        },
      ],
    },
    contact: {
      sectionTag: "LET'S COLLABORATE",
      title: "Let's Build Something",
      titleHighlight: "Extraordinary",
      subtitle: "Hiring for AI Engineer, Blockchain Developer, or Software Architect roles — or collaborating on Go/IoT and Web3 systems? Reach out directly.",
      infoTitle: "Direct Channels",
      emailLabel: "Email Address",
      phoneLabel: "Phone / WhatsApp",
      locationLabel: "Location",
      availabilityTitle: "Available for Opportunities",
      availabilityNote: "Open to remote worldwide full-time/part-time roles, AI/Web3 consulting, and high-reliability Go/systems architecture.",
      cvTracksTitle: "Download Role-Specific CV (PDF):",
      cvTracks: [
        { label: "General (EN)", href: "/Samuel_Campozano_Lopez_CV.pdf" },
        { label: "Web3 (EN)", href: "/Samuel_Campozano_Lopez_CV_Frontend_Web3.pdf" },
        { label: "Data & AI (EN)", href: "/Samuel_Campozano_Lopez_CV_Data_Analytics.pdf" },
      ],
      form: {
        nameLabel: "Your Name",
        namePlaceholder: "Jane Doe",
        emailLabel: "Your Email",
        emailPlaceholder: "jane@company.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "AI Engineer / Web3 Protocol / Go Architecture",
        messageLabel: "Message",
        messagePlaceholder: "Describe your role, project, or inquiry...",
        submitBtn: "Open Email Draft",
        submitting: "Preparing Draft...",
        successMessage: "Draft opened in your email client!",
        mailtoNote: "Opens your default email client pre-addressed to samuelco860@gmail.com.",
        nameRequired: "Please enter your name",
        emailRequired: "Please enter your email",
        emailInvalid: "Please enter a valid email address",
        subjectRequired: "Please enter a subject",
        messageRequired: "Please enter your message",
      },
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with Next.js 16, TypeScript, Tailwind CSS v4 & Framer Motion • Sui-Inspired Aesthetic",
      backToTop: "Back to top",
    },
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
      badge: "2.º Lugar • HackIAthon Banco Guayaquil 2026",
      greeting: "Hola, soy",
      name: "Samuel S. Campozano López",
      title: "Ingeniero de IA • Desarrollador Blockchain • Arquitecto de Software",
      roles: [
        "Ingeniero de IA & Sistemas Agénticos",
        "Desarrollador Blockchain (Sui · Solana · Rust)",
        "Lead Software Architect",
        "Ingeniero Go & IoT Industrial",
        "MLOps & IA Clínica",
      ],
      bio: "Ingeniero en Tecnologías de la Información construyendo IA agéntica auditable (Microsoft Foundry / Azure OpenAI), protocolos descentralizados en Sui, Walrus, Solana y Arbitrum, ERPs corporativos en Go y librerías de IoT industrial.",
      viewProjects: "Ver Proyectos",
      downloadCV: "Descargar CV (ES)",
      contactMe: "Contáctame",
      highlights: [
        "Microsoft Foundry · IA Responsable",
        "Sui Move · Walrus · Solana",
        "5 Librerías Go en pkg.go.dev",
        "Máster IA (VIU) · 8,87/10",
      ],
      location: "Manta, Manabí, Ecuador",
      status: "Disponible para remoto global y roles de alto impacto",
      cvUrl: "/Samuel_Campozano_Lopez_CV_Espanol.pdf",
    },
    about: {
      sectionTag: "ARQUITECTO & CONSTRUCTOR",
      title: "Ingeniería de IA Auditable y",
      titleHighlight: "Sistemas Descentralizados",
      photoCaption: "Ingeniero de IA · Blockchain Dev · Arquitecto",
      p1: "Soy Ingeniero en Tecnologías de la Información (ULEAM, 2026; tesis 20/20) y curso la Maestría en Inteligencia Artificial en la Universidad Internacional de Valencia (VIU, media ponderada 8,87/10 en los primeros 18/60 ECTS). En octubre de 2026 obtuve el 2.º Lugar en la Gran Final del HackIAthon 2026 de Banco Guayaquil (48 finalistas de 692 postulantes) como AI Engineer diseñando arquitecturas agénticas para banca regulada.",
      p2: "En Manacripex Cía. Ltda. diseñé e implementé el 95 % del núcleo de un ERP corporativo full-stack (Go, PostgreSQL, React) desde cero, incluyendo consultas con LLM en lenguaje natural e integración con la API oficial de WhatsApp Business. En código abierto mantengo cinco librerías Go activas en pkg.go.dev: criptografía SRI, telemetría Modbus solar/frigorífica, telemática vehicular y resumen de correo IMAP con LLM.",
      p3: "En Web3 construyo sistemas verificables y centrados en privacidad: YetiPure (Sui Move 2024, pruebas Walrus y verificación post-cuántica — CLAY Hackathon III y Supabase Builder Day Manta), Nodus (bóveda zero-custody en Walrus y PDAs de Solana Devnet), Lexius Pay (Arbitrum Stylus Rust WASM + GPT-4o Vision), Cardjoybday, DeepUrge y SuiLoyal.",
      stats: {
        stat1: { value: "2.º", label: "HackIAthon 2026", sub: "Gran Final • 48 de 692 postulantes" },
        stat2: { value: "95%", label: "Núcleo ERP Creado", sub: "Go, PostgreSQL y React desde cero" },
        stat3: { value: "5", label: "Librerías Go Live", sub: "Publicadas e indexadas en pkg.go.dev" },
        stat4: { value: "8,87", label: "Media Máster IA / 10", sub: "VIU • Tesis ULEAM 20/20" },
      },
      competenciesTitle: "Competencias Profesionales Clave",
      competencies: [
        {
          title: "IA Responsable y Auditable",
          description: "Function calling acotado, esquemas JSON estrictos, revisión human-in-the-loop y guardrails alineados a la LOPDP.",
          iconName: "ShieldCheck",
        },
        {
          title: "Propiedad de Producto End-to-End",
          description: "Ciclo completo desde la arquitectura y smart contracts hasta hypercare en planta y capacitación a usuarios.",
          iconName: "Cpu",
        },
        {
          title: "Comunicación Técnica",
          description: "Traducir arquitectura compleja, criptografía y ML en reportes ejecutivos y defensas ante jurados.",
          iconName: "FileText",
        },
        {
          title: "Aprendizaje y Código Abierto",
          description: "Publicación de librerías documentadas, prototipos de hackathon y apps multilingües con pruebas reproducibles.",
          iconName: "Sparkles",
        },
      ],
      languagesTitle: "Idiomas y Comunicación",
      languages: [
        { name: "Español", level: "Nativo", percent: 100 },
        { name: "Inglés", level: "C1 Avanzado (Oxford Institute)", percent: 90 },
        { name: "Portugués", level: "Intermedio", percent: 60 },
        { name: "Francés", level: "Básico (En aprendizaje)", percent: 30 },
      ],
      recommendation: {
        label: "Recomendación en LinkedIn • Tutor de Tesis ULEAM",
        quote:
          "Tuve el privilegio de ser el tutor de tesis de Samuel Campozano en la Universidad Laica Eloy Alfaro de Manabí. Durante el desarrollo de su proyecto, enfocado en modelos de aprendizaje automático para el sector educativo, Samuel demostró un compromiso excepcional y una gran habilidad para la investigación. Su trabajo es meticuloso y responsable, con una sólida proyección profesional. Además de su destreza técnica, destaca por su excelente actitud social y su fluidez en inglés, cualidades que lo convierten en un candidato con un futuro brillante en el mundo de la tecnología.",
        author: "Dr. Jorge Iván Pincay Ponce",
        role: "Doctor en Ciencias Informáticas • Docente ULEAM",
        date: "Sep 2025",
      },
    },
    experience: {
      sectionTag: "TRAYECTORIA PROFESIONAL",
      title: "Experiencia",
      titleHighlight: "Profesional",
      subtitle: "Entregas verificadas en IA agéntica bancaria, ERPs corporativos, ML clínico, protocolos Web3 y sistemas de TI.",
      present: "Actualidad",
      items: [
        {
          id: "hackiathon-2026",
          role: "AI Engineer — Grupo 05",
          company: "Banco Guayaquil — HackIAthon 2026",
          location: "Guayaquil, Ecuador",
          period: "Oct 2026",
          type: "2.º Lugar • Gran Final",
          description:
            "2.º lugar general en la Gran Final tras ser seleccionado entre 48 finalistas de 692 postulantes nacionales (top 6,9 %), junto a Microsoft, VIAMATICA, ESPOL, Kruger y Telconet.",
          highlights: [
            "Diseñé la arquitectura de IA agéntica empresarial sobre Microsoft Foundry (Azure AI Foundry) / Azure OpenAI con hilos con estado, function calling acotado y contratos JSON estrictos.",
            "Implementé guardrails de IA responsable: Azure AI Content Safety (Prompt Shields), control de alucinaciones, validación de salidas, trazabilidad, human-in-the-loop y Microsoft Entra ID.",
            "Alineé el tratamiento y enmascaramiento de datos sensibles con la Ley Orgánica de Protección de Datos Personales (LOPDP) para banca regulada.",
            "Coordiné contratos de API/JSON junto a Arquitectura, Full Stack y DevOps en Azure DevOps y GitHub Copilot Business, defendiendo la propuesta ante el jurado ejecutivo (entorno con NDA).",
          ],
          skills: ["Microsoft Foundry", "Azure OpenAI", "IA Agéntica", "Content Safety", "Function Calling", "LOPDP", "Human-in-the-Loop", "Azure DevOps"],
        },
        {
          id: "manacripex",
          role: "Lead Software Engineer / Arquitecto de Software",
          company: "Manacripex Cía. Ltda.",
          location: "Manta, Manabí, Ecuador",
          period: "Nov 2025 – Actualidad",
          type: "Tiempo Completo",
          description:
            "Lideré la arquitectura e implementé el 95 % del núcleo de un ERP corporativo full-stack (Go, PostgreSQL, React) desde cero, reemplazando software contable y operativo legacy.",
          highlights: [
            "Arquitecturé y desplegué el 95 % del núcleo del ERP en Go, PostgreSQL y React para operaciones industriales y procesos contables.",
            "Integré una solución con LLM para consultas en lenguaje natural y generación automática de gráficos sobre datos corporativos.",
            "Dirigí el lanzamiento, estabilización (Hypercare) y adopción en plantas físicas, asegurando integridad en tiempo real y capacitando a jefes de área.",
            "Colaboré con DevOps en despliegues en producción, túneles seguros, CI/CD y mensajería con la API oficial de Meta / WhatsApp Business; definí el roadmap móvil y de Computer Vision en planta.",
          ],
          skills: ["Go", "PostgreSQL", "React", "LLMs", "Docker", "DevOps", "WhatsApp Business API", "Arquitectura ERP"],
        },
        {
          id: "suiloyal",
          role: "Desarrollador Blockchain",
          company: "SuiLoyal — Plataforma de Lealtad Descentralizada",
          location: "Remoto / Código Abierto",
          period: "Ago 2025 – Dic 2025",
          type: "Proyecto Open Source",
          description:
            "Arquitecturé y desarrollé una plataforma de lealtad multi-comercio sobre Sui usando contratos Move de doble módulo y panel en React + TypeScript.",
          highlights: [
            "Diseñé smart contracts Move orientados a recursos con patrones de capacidades, eficientes en gas y desplegados en Sui Devnet.",
            "Implementé recompensas tokenizadas, cupones NFT, niveles Bronze a Platinum, analítica en tiempo real y patrones zkLogin.",
            "Gestioné versionado semántico (v1.7.1), TypeScript en modo estricto y documentación de integración.",
          ],
          skills: ["Sui Blockchain", "Lenguaje Move", "Smart Contracts", "TypeScript", "React", "Tokenización", "zkLogin"],
        },
        {
          id: "instituto-neurociencias",
          role: "Practicante en Bioinformática y Ciencia de Datos",
          company: "Instituto de Neurociencias — ULEAM",
          location: "Manta, Ecuador",
          period: "Ene 2025 – Ago 2025",
          type: "Pasantía",
          description:
            "Diseñé e implementé NeuroRiskLogic, plataforma de IA para evaluar el riesgo de alteraciones en el neurodesarrollo a partir de 18 factores clínicos y sociodemográficos.",
          highlights: [
            "Construí pipelines ETL automatizados de limpieza y validación sobre datasets clínicos multifactor sin requerir diagnóstico explícito.",
            "Desarrollé una API REST con FastAPI, autenticación JWT, Swagger/OpenAPI, persistencia PostgreSQL y recomendaciones interpretables con Random Forest.",
            "Establecí reentrenamiento automático, escaneo de seguridad con Bandit, builds Docker multi-etapa, CI/CD con GitHub Actions y monitoreo en Prometheus/Grafana.",
          ],
          skills: ["Python", "FastAPI", "Random Forest", "PostgreSQL", "MLOps", "Prometheus", "Grafana", "GitHub Actions", "Docker"],
        },
        {
          id: "kontiki",
          role: "Practicante en TI",
          company: "Kontiki S.A. — Turismo Boutique",
          location: "Ecuador",
          period: "Sep 2024 – Dic 2024",
          type: "Pasantía",
          description:
            "Auditoría de infraestructura tecnológica, optimización de comunicaciones internas y soporte electrónico en embarcaciones turísticas de lujo.",
          highlights: [
            "Levanté y documenté la infraestructura tecnológica y topología de red a bordo.",
            "Configuré, mantuve y optimicé sistemas internos de comunicaciones y telecomunicaciones.",
            "Brindé mantenimiento electrónico preventivo y soporte técnico en entorno operativo real.",
          ],
          skills: ["Infraestructura de Red", "Telecomunicaciones", "Auditoría de Hardware", "Soporte Técnico"],
        },
        {
          id: "juan-montalvo",
          role: "Trabajo de Fin de Grado (TFG) — Nota 20/20",
          company: "Unidad Educativa Fiscomisional Juan Montalvo",
          location: "Manta, Ecuador",
          period: "2024 – Feb 2026",
          type: "Tesis ULEAM",
          description:
            "Sistema de Alerta Temprana Académica (SAT) para detectar barreras socioeconómicas que afectan el rendimiento estudiantil (trabajo escrito 10/10, sustentación oral 10/10).",
          highlights: [
            "Recall de 92,2 % en la evaluación final de titulación — métrica priorizada para maximizar la detección oportuna de estudiantes en riesgo.",
            "Plataforma full-stack en Flask, React 18, TypeScript, TailwindCSS y Supabase/PostgreSQL analizando 47 variables socioeconómicas sin fuga de datos, paneles Recharts, XGBoost, Regresión Logística y reglas Apriori.",
          ],
          skills: ["Python", "Flask", "React", "TypeScript", "Supabase", "XGBoost", "Apriori", "Minería de Datos"],
        },
      ],
    },
    education: {
      sectionTag: "FORMACIÓN ACADÉMICA Y LOGROS",
      title: "Educación y",
      titleHighlight: "Reconocimientos",
      subtitle: "Expedientes universitarios oficiales verificados, premios en banca regulada y hackathons globales en IA y Web3.",
      degreesTitle: "Títulos Académicos",
      certificationsTitle: "Premios, Hackathons y Certificaciones",
      degrees: [
        {
          id: "viu-master",
          degree: "Máster Universitario en Inteligencia Artificial (60 ECTS)",
          institution: "Universidad Internacional de Valencia (VIU)",
          location: "Online",
          period: "Abr 2026 – Actualidad (Previsto 2027)",
          description:
            "Edición oficial 2026-27-ABR — Escuela Superior de Ingeniería, Ciencia y Tecnología. 18/60 ECTS superados; Trabajo Fin de Máster (TFM, 12 ECTS) en curso.",
          tag: "Máster (En Curso)",
          metrics: [
            "Media ponderada: 8,87 / 10",
            "Matemáticas para IA: 9,6 / 10",
            "Algoritmos de Optimización: 9,3 / 10",
            "Razonamiento Aproximado: 7,7 / 10",
          ],
        },
        {
          id: "uleam-bachelor",
          degree: "Ingeniería en Tecnologías de la Información",
          institution: "Universidad Laica Eloy Alfaro de Manabí (ULEAM)",
          location: "Manta, Ecuador",
          period: "2021 – Mar 2026",
          description:
            "Título oficial de Ingeniero en Tecnologías de la Información (estudios finalizados en feb 2026; expedido el 16 mar 2026). Formación en sistemas distribuidos, ingeniería de software, bases de datos, redes e IA.",
          tag: "Título de Grado",
          metrics: [
            "45 / 45 Asignaturas Aprobadas (100%)",
            "Trabajo Escrito: 10 / 10",
            "Sustentación Oral: 10 / 10",
          ],
        },
        {
          id: "manta-highschool",
          degree: "Bachillerato Superior en Informática",
          institution: "Unidad Educativa Fiscal Manta",
          location: "Manta, Ecuador",
          period: "2015 – 2021",
          description:
            "Bases en sistemas informáticos, lógica de programación, administración de bases de datos y mantenimiento de hardware.",
          tag: "Bachillerato",
        },
      ],
      certifications: [
        {
          title: "2.º Lugar — HackIAthon Banco Guayaquil 2026",
          issuer: "Gran Final • Grupo 05 AI Engineer (48 de 692 postulantes) • Microsoft, ESPOL, VIAMATICA, Kruger, Telconet",
          date: "Oct 2026",
          type: "award",
        },
        {
          title: "Supabase Builder Day Manta",
          issuer: "Evento global en 14 ciudades (90 min) • Showcase de YetiPure",
          date: "Dic 2026",
          type: "hackathon",
        },
        {
          title: "CLAY Hackathon III",
          issuer: "YetiPure — Proof of Purity (Sui Move 2024 + Walrus)",
          date: "Dic 2026",
          type: "hackathon",
        },
        {
          title: "Colosseum Hackathon (Solana)",
          issuer: "Nodus — Capa de datos privada zero-custody (Solana Devnet + Walrus)",
          date: "Oct 2026",
          type: "hackathon",
        },
        {
          title: "ETH Lima Hackathon 2026",
          issuer: "Ethereum Lima • Arbitrum Advanced Track (Lexius Pay)",
          date: "Ago 2026",
          type: "hackathon",
        },
        {
          title: "Sui Overflow Hackathon 2026",
          issuer: "Sui Foundation • Track Entretenimiento (Cardjoybday & DeepUrge)",
          date: "May 2026",
          type: "hackathon",
        },
        {
          title: "XGBoost y Reglas de Asociación Apriori",
          issuer: "Great Learning Academy",
          date: "Certificado",
          type: "certification",
        },
        {
          title: "Certificación de Inglés Avanzado C1",
          issuer: "Oxford Institute",
          date: "Fluido C1",
          type: "language",
        },
      ],
    },
    projects: {
      sectionTag: "REPOSITORIOS PÚBLICOS & CÓDIGO ABIERTO",
      title: "Proyectos",
      titleHighlight: "Destacados",
      subtitle: "Proyectos públicos verificados en Web3 (Sui, Walrus, Solana, Arbitrum), IA agéntica y clínica, y 5 librerías Go activas en pkg.go.dev.",
      filterAll: "Todos",
      filterWeb3: "Web3 & Chains",
      filterAI: "IA Agéntica & ML",
      filterBackend: "Go & IoT Industrial",
      viewGithub: "Perfil de GitHub",
      liveDemo: "Ver App",
      showcaseLabel: "Builder Day",
      demoVideo: "Video Demo",
      sourceCode: "Código Fuente",
      packageRegistry: "pkg.go.dev",
      goStripTitle: "Librerías Go Publicadas en pkg.go.dev",
      goStripSubtitle: "5 módulos Go activos con licencia MIT — haz clic para ver documentación",
      goPackages: [
        {
          name: "sri-ec",
          summary: "Facturación electrónica SRI, transcodificación PKCS#12 RC2, XAdES-BES y SOAP",
          tag: "3★ • Criptografía",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/sri-ec",
        },
        {
          name: "sma-modbus-go",
          summary: "Cliente Modbus TCP sin dependencias y demonio SSE para inversores solares SMA",
          tag: "Solar • Puerto 502",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/sma-modbus-go",
        },
        {
          name: "go-modbus-softregis",
          summary: "Modbus RTU Función 0x14 ring-buffer y watchdog deadman para cámaras frías",
          tag: "RTU • Industrial",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/go-modbus-softregis",
        },
        {
          name: "go-tracksolidpro",
          summary: "SDK thread-safe para Tracksolid Pro v2.7.14 GPS y video dashcams JC261/JC400",
          tag: "Flotas • OAuth2",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/go-tracksolidpro",
        },
        {
          name: "mailai",
          summary: "IMAP solo lectura (PEEK) → digest con LLM compatible OpenAI y visión",
          tag: "IMAP • LLM",
          pkgUrl: "https://pkg.go.dev/github.com/samuelcampozano/mailai",
        },
      ],
      items: [
        {
          id: "yetipure",
          title: "YetiPure — Proof of Purity",
          category: "App Sui Move 2024 & Walrus",
          categoryKey: "web3",
          tagline: "Feed Global por el Agua Limpia con Verificación Independiente SHA-256, Sui y Walrus",
          event: "CLAY Hackathon III & Supabase Builder Day Manta (Dic 2026)",
          description:
            "Plataforma comunitaria en 8 idiomas (EN/ES/FR/PT/DE/JA/KO/ZH) con piloto en Manta, Ecuador (10 actos reales, 23 comentarios, 10/10 anclajes en Sui Testnet). Construida con YetiBadge soulbound en Move 2024, SuiGrpcClient + SuiGraphQLClient, verificación de alias, auditoría post-cuántica, pruebas Walrus, Supabase RLS/Realtime y datos abiertos CSV/JSON.",
          stats: ["10/10 Anclajes Sui Testnet", "8 Idiomas Soportados", "Checks Post-Cuánticos", "Supabase RLS + Realtime"],
          tech: ["TypeScript", "Sui Move 2024", "Walrus", "Sui gRPC/GraphQL", "Supabase", "Open Data CSV/JSON"],
          links: {
            demo: "https://samuelcampozano.github.io/THE-YETI-app/",
            showcase: "https://supabase.com/builderday/city/manta/p/yetipure",
            github: "https://github.com/samuelcampozano/THE-YETI-app",
          },
          featured: true,
        },
        {
          id: "nodus",
          title: "Nodus",
          category: "Capa de Datos Privada Zero-Custody",
          categoryKey: "web3",
          tagline: "Bóveda Cifrada en Cliente sobre Walrus Testnet con RBAC Anchor en Solana Devnet",
          event: "Colosseum Hackathon (Solana · Sep–Oct 2026)",
          description:
            "Plano de control y API zero-custody donde el cliente cifra antes de subir y conserva la clave. Walrus guarda solo texto cifrado mientras PDAs de Solana Devnet + SIWS prueban organización y rol. Incluye sobres ECDH P-256, revocación que bloquea lecturas futuras, aislamiento multi-tenant PostgreSQL, API keys con scopes, idempotencia, OpenAPI y nodus-vault/sdk.",
          stats: ["Cifrado Zero-Custody", "Solana Anchor PDAs + SIWS", "Sobres ECDH P-256", "OpenAPI + Docker"],
          tech: ["Solana", "Anchor", "Walrus", "Sui", "PostgreSQL", "OpenAPI", "TypeScript", "Docker"],
          stars: 2,
          links: {
            github: "https://github.com/samuelcampozano/nodus",
          },
          featured: true,
        },
        {
          id: "viernes-gym-erp",
          title: "Viernes Gym ERP",
          category: "ERP Nativo de Agentes WebMCP",
          categoryKey: "ai",
          tagline: "Operaciones Autónomas de Gimnasio y Plano Táctico 2D vía WebMCP",
          event: "OpenAI WebMCP Challenge (Ago–Sep 2026)",
          description:
            "Convierte la gestión de gimnasios en un espacio nativo de agentes mediante document.modelContext.registerTool. Los agentes manipulan directamente el estado tipado en memoria sobre un plano 2D de 5 zonas, agenda de clases, radar de retención y telemetría en vivo.",
          stats: ["WebMCP registerTool", "Plano Táctico 2D", "Agenda & Retención", "Next.js 15 + React 19"],
          tech: ["Next.js 15", "React 19", "TypeScript", "WebMCP", "TailwindCSS"],
          links: {
            demo: "https://viernes-gym-erp.vercel.app",
            github: "https://github.com/samuelcampozano/viernes-gym-erp",
          },
          featured: true,
        },
        {
          id: "sri-ec",
          title: "sri-ec",
          category: "Librería Go de Código Abierto",
          categoryKey: "backend",
          tagline: "Facturación Electrónica SRI Ecuador, Transcodificación PKCS#12 RC2 y Firma XAdES-BES",
          description:
            "Librería Go lista para producción que resuelve incompatibilidades legacy de OpenSSL tras una fachada unificada: transcodificación automática PKCS#12 a RC2 Legacy, firma XAdES-BES para 6 comprobantes (01–07), claves de 49 dígitos Módulo 11 sin asignaciones y cliente SOAP 1.1 nativo.",
          stats: ["PKCS#12 Legacy RC2", "XAdES-BES (01–07)", "Módulo 11 (49 dígitos)", "Cliente SOAP Nativo"],
          tech: ["Go", "Criptografía", "PKCS#12", "XML DSig", "SOAP 1.1", "OpenSSL Legacy"],
          stars: 3,
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sri-ec",
            github: "https://github.com/samuelcampozano/sri-ec",
          },
          featured: true,
        },
        {
          id: "lexius-pay",
          title: "Lexius Pay",
          category: "Custodia P2P & Oráculo IA",
          categoryKey: "web3",
          tagline: "Escrow en Rust WASM sobre Arbitrum Stylus con Veredicto GPT-4o Vision Verificado por ECDSA",
          event: "ETH Lima Hackathon 2026 • Arbitrum Advanced",
          description:
            "Smart contracts de custodia P2P en Rust (#![no_std]) WASM sobre Arbitrum Sepolia con verificación ecrecover ECDSA en cadena para dictámenes de GPT-4o Vision. Integrado con GCP Cloud Run, Secret Manager, Privy Passkeys, Viem/Wagmi y CI/CD en GitHub Actions.",
          stats: ["Arbitrum Stylus (Rust)", "ECDSA ecrecover", "Oráculo GPT-4o Vision", "Privy Passkeys"],
          tech: ["Rust WASM", "Arbitrum Stylus", "GPT-4o Vision", "GCP Cloud Run", "Privy SDK", "Viem/Wagmi"],
          links: {
            github: "https://github.com/samuelcampozano/lexius-pay",
          },
        },
        {
          id: "cardjoybday",
          title: "Cardjoybday",
          category: "dApp Colaborativa IA + Web3",
          categoryKey: "web3",
          tagline: "Tarjetas de Cumpleaños On-Chain con Sui, Walrus y FLUX.1",
          event: "Sui Overflow Hackathon 2026 • Entretenimiento",
          description:
            "Amigos firman dedicatorias en un objeto compartido de Sui Move 2024.beta; al finalizar, se genera una tarjeta compuesta con IA (FLUX.1-schnell) fijada permanentemente en Walrus Testnet y sellada para el destinatario en cadena. Desplegado en Cloud Run.",
          stats: ["Move 2024.beta", "Fijación en Walrus", "GenAI FLUX.1-schnell", "Sui dApp Kit"],
          tech: ["Next.js 14", "TypeScript", "@mysten/sui", "Move", "Walrus", "Cloud Run"],
          links: {
            github: "https://github.com/samuelcampozano/cardjoybday",
          },
        },
        {
          id: "deepurge",
          title: "DeepUrge AutoClean Agent",
          category: "Agente Autónomo & Walrus",
          categoryKey: "web3",
          tagline: "Agente Windows de Organización con OCR y Auditoría Inmutable en Walrus",
          event: "x OpenClaw / Sui Agent Hackathon 2026",
          description:
            "Agente autónomo de escritorio que monitorea carpetas con Watchdog, clasifica archivos por OCR y metadatos, guarda respaldos cifrados en una bóveda Walrus y ancla pruebas de integridad en Sui Testnet.",
          stats: ["Watchdog + OCR", "Bóveda Walrus", "Anclaje en Sui", "Demo de 1 Minuto"],
          tech: ["Python", "Walrus", "Sui Testnet", "OCR", "Automatización Desktop"],
          links: {
            video: "https://youtu.be/6JnrVI59Hbc",
            github: "https://github.com/samuelcampozano/deepurge-autoclean-agent",
          },
        },
        {
          id: "suiloyal",
          title: "SuiLoyal",
          category: "Plataforma de Lealtad Descentralizada",
          categoryKey: "web3",
          tagline: "Contratos Sui Move de Doble Módulo para Recompensas Multi-Comercio (v1.7.1)",
          description:
            "Plataforma de lealtad que aprovecha el modelo de objetos de Sui para puntos propios del usuario, niveles Bronze a Platinum, cupones NFT, transferencias P2P y analítica en tiempo real desplegada en Sui Devnet.",
          stats: ["Move Doble Módulo", "Sui Devnet Live", "Cupones NFT", "Analítica Comercial"],
          tech: ["Sui Move", "TypeScript", "React", "TailwindCSS", "Web3"],
          stars: 2,
          links: {
            github: "https://github.com/samuelcampozano/SuiLoyal-Decentralized-Loyalty-Platform",
          },
        },
        {
          id: "academic-early-warning",
          title: "Academic Early Warning (SAT)",
          category: "Tesis ML / TFG (20/20)",
          categoryKey: "ai",
          tagline: "Trabajo de Fin de Grado ULEAM — Predicción de Barreras Socioeconómicas Estudiantiles",
          event: "Defensa de Tesis ULEAM • Calificación 20/20",
          description:
            "Plataforma full-stack de minería de datos educativa sobre 47 variables socioeconómicas sin fuga de datos. Construida en Python/Flask, React 18, TypeScript, Recharts y Supabase/PostgreSQL. La versión final priorizó un Recall de 92,2 % con Regresión Logística interpretable, XGBoost y Apriori.",
          stats: ["Tesis: 20/20", "Recall 92,2 % (TFG)", "47 Variables Socioec.", "Flask + React + Supabase"],
          tech: ["Python", "Flask", "React 18", "TypeScript", "Supabase", "XGBoost", "Apriori"],
          stars: 2,
          links: {
            github: "https://github.com/samuelcampozano/Academic-Early-Warning-System",
          },
        },
        {
          id: "neuro-risk-logic",
          title: "NeuroRiskLogic",
          category: "IA Clínica & MLOps",
          categoryKey: "ai",
          tagline: "API Interpretable de Evaluación de Riesgo sobre 18 Factores Clínicos",
          description:
            "Plataforma clínica con Random Forest, endpoints FastAPI protegidos con JWT, PostgreSQL, reentrenamiento dinámico, escaneo de seguridad Bandit, Docker multi-etapa, CI/CD en GitHub Actions y observabilidad Prometheus/Grafana.",
          stats: ["18 Factores Clínicos", "FastAPI + JWT", "Bandit + CI/CD", "Prometheus & Grafana"],
          tech: ["Python", "FastAPI", "scikit-learn", "PostgreSQL", "Docker", "Prometheus", "Grafana"],
          links: {
            github: "https://github.com/samuelcampozano/neuro-risk-logic",
          },
        },
        {
          id: "mailai",
          title: "mailai",
          category: "Librería Go • Correo & LLM",
          categoryKey: "backend",
          tagline: "IMAP Solo Lectura (PEEK) → Digest con LLM Compatible OpenAI y Visión",
          description:
            "Librería Go sin escritura que abre buzones en solo lectura con IMAP PEEK para nunca marcar mensajes como leídos. Decodifica MIME, quoted-printable/base64, RFC 2047, extrae texto de PDFs, cambia automáticamente a modelo de visión para imágenes y soporta chat multi-turno con DeepSeek, OpenAI, Ollama y vLLM.",
          stats: ["Garantía PEEK", "Extracción de PDFs", "Cambio a Visión", "Chat Multi-Turno"],
          tech: ["Go", "IMAP", "API Compatible OpenAI", "PDF Parsing", "LLMs Visión"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/mailai",
            github: "https://github.com/samuelcampozano/mailai",
          },
        },
        {
          id: "sma-modbus-go",
          title: "sma-modbus-go",
          category: "IoT Industrial • Energía Solar",
          categoryKey: "backend",
          tagline: "Cliente Modbus TCP sin Dependencias y Demonio SSE para Inversores SMA",
          description:
            "Cliente en librería estándar de Go (~8 MB) y demonio HTTP/SSE para inversores SMA Sunny Highpower y Data Manager M (ennexOS) por puerto 502. Decodifica Big-Endian S32/U32/U64, filtra centinelas NaN, enruta por Unit ID e incluye panel HTML5 embebido.",
          stats: ["Cero Dependencias", "Streaming SSE", "Decodificador 32/64-bit", "Panel Embebido"],
          tech: ["Go", "Modbus TCP", "SCADA Solar", "SSE", "API REST"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/sma-modbus-go",
            github: "https://github.com/samuelcampozano/sma-modbus-go",
          },
        },
        {
          id: "go-modbus-softregis",
          title: "go-modbus-softregis",
          category: "IoT Industrial • Refrigeración",
          categoryKey: "backend",
          tagline: "Recuperación Ring-Buffer Modbus RTU Función 0x14 y Watchdog Deadman en Go",
          description:
            "Paquete de telemetría para refrigeración industrial que evita bloqueos USB-RS485 con lecturas Modbus RTU asíncronas con deadline, Función 0x14 (Read File Record), CRC-16, decodificación de temperaturas bajo cero en complemento a dos y watchdog de vida.",
          stats: ["Modbus Func 0x14", "Temp. Bajo Cero", "Watchdog Anti-Bloqueo", "Sync Ring-Buffer"],
          tech: ["Go", "Modbus RTU", "Serial RS485", "CRC-16", "Watchdog"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/go-modbus-softregis",
            github: "https://github.com/samuelcampozano/go-modbus-softregis",
          },
        },
        {
          id: "go-tracksolidpro",
          title: "go-tracksolidpro",
          category: "SDK Go • Telemática Vehicular",
          categoryKey: "backend",
          tagline: "SDK Go Thread-Safe para Jimi IoT / Tracksolid Pro Open API v2.7.14",
          description:
            "SDK en librería estándar de Go para flotas GPS y video dashcams JC261/JC400. Incluye caché/renovación OAuth2 thread-safe, firma alfabética MD5/HMAC, URLs de streaming RTMP, geocercas CRUD, reportes de kilometraje y comandos remotos de motor.",
          stats: ["Stdlib Pura Go", "Caché OAuth2", "Video JC261/JC400", "Geocercas y Control"],
          tech: ["Go", "OAuth2", "MD5/HMAC", "Video Telemática", "API GPS Flotas"],
          links: {
            pkg: "https://pkg.go.dev/github.com/samuelcampozano/go-tracksolidpro",
            github: "https://github.com/samuelcampozano/go-tracksolidpro",
          },
        },
      ],
    },
    skills: {
      sectionTag: "ARSENAL TÉCNICO",
      title: "Destrezas y",
      titleHighlight: "Habilidades Técnicas",
      subtitle: "Stack probado en producción que abarca IA agéntica regulada, criptografía Web3, sistemas industriales en Go y nube.",
      categories: [
        {
          title: "IA Agéntica, LLMs e IA Responsable",
          icon: "Brain",
          skills: [
            "Microsoft Foundry", "Azure OpenAI", "Azure AI Content Safety", "Function Calling",
            "Prompt Shields & Guardrails", "Human-in-the-Loop", "Privacidad LOPDP", "WebMCP",
            "RAG", "GPT-4o Vision", "DeepSeek / Ollama / vLLM", "FLUX.1 GenAI", "MLOps",
          ],
        },
        {
          title: "Blockchain y Ecosistemas Web3",
          icon: "Blocks",
          skills: [
            "Sui Move 2024", "SuiGrpcClient / GraphQL", "Walrus Storage", "Sui dApp Kit",
            "Solana (SIWS, Anchor PDAs)", "Rust (WASM, #![no_std])", "Arbitrum Stylus",
            "zkLogin", "Privy Passkeys", "Viem / Wagmi", "Checks Post-Cuánticos",
          ],
        },
        {
          title: "Backend, Go e IoT Industrial",
          icon: "Server",
          skills: [
            "Go (Golang)", "Modbus TCP / RTU", "Función 0x14", "SCADA Solar SMA",
            "SDK Tracksolid Pro", "Server-Sent Events (SSE)", "IMAP (PEEK)",
            "Python (FastAPI, Flask)", "Node.js (Express)", "REST & OpenAPI", "SOAP 1.1", "JWT / OAuth2",
          ],
        },
        {
          title: "Frontend y Web Moderna",
          icon: "Layout",
          skills: [
            "React 18/19", "Next.js 14/15/16", "TypeScript", "JavaScript (ES6+)",
            "TailwindCSS", "Framer Motion", "Recharts", "Diseño Responsivo", "i18n (8 Idiomas)",
          ],
        },
        {
          title: "Ciencia de Datos, ML y Bases de Datos",
          icon: "Database",
          skills: [
            "PostgreSQL", "Supabase (RLS, Realtime)", "MySQL", "MongoDB", "SQLAlchemy / Prisma",
            "pandas y NumPy", "scikit-learn", "XGBoost", "Random Forest", "Reglas Apriori",
            "Recall / AUC-ROC", "Pipelines ETL", "IA Explicable (XAI)",
          ],
        },
        {
          title: "DevOps, Nube y Seguridad",
          icon: "Cloud",
          skills: [
            "Docker & Compose", "GitHub Actions CI/CD", "Azure DevOps", "GCP Cloud Run",
            "GCP Secret Manager", "Microsoft Entra ID", "Prometheus & Grafana", "Bandit",
            "AES-256-GCM", "ECDH P-256", "ECDSA ecrecover", "PKCS#12 / XAdES-BES",
          ],
        },
      ],
    },
    contact: {
      sectionTag: "COLABOREMOS",
      title: "Construyamos Algo",
      titleHighlight: "Extraordinario",
      subtitle: "¿Buscas un AI Engineer, Blockchain Developer o Software Architect — o colaborar en sistemas Go/IoT y Web3? Escríbeme directamente.",
      infoTitle: "Canales Directos",
      emailLabel: "Correo Electrónico",
      phoneLabel: "Teléfono / WhatsApp",
      locationLabel: "Ubicación",
      availabilityTitle: "Disponible para Oportunidades",
      availabilityNote: "Abierto a roles remotos globales (tiempo completo o parcial), consultoría IA/Web3 y arquitectura de sistemas en Go.",
      cvTracksTitle: "Descargar CV por Especialidad (PDF):",
      cvTracks: [
        { label: "General (ES)", href: "/Samuel_Campozano_Lopez_CV_Espanol.pdf" },
        { label: "Web3 (ES)", href: "/Samuel_Campozano_Lopez_CV_Web3_Espanol.pdf" },
        { label: "Datos & IA (ES)", href: "/Samuel_Campozano_Lopez_CV_Data_Analytics_Espanol.pdf" },
      ],
      form: {
        nameLabel: "Tu Nombre",
        namePlaceholder: "Ana Pérez",
        emailLabel: "Tu Correo Electrónico",
        emailPlaceholder: "ana@empresa.com",
        subjectLabel: "Asunto",
        subjectPlaceholder: "AI Engineer / Protocolo Web3 / Arquitectura Go",
        messageLabel: "Mensaje",
        messagePlaceholder: "Cuéntame sobre el rol, proyecto o consulta...",
        submitBtn: "Abrir Borrador de Correo",
        submitting: "Preparando Borrador...",
        successMessage: "¡Borrador abierto en tu correo!",
        mailtoNote: "Abre tu cliente de correo predeterminado dirigido a samuelco860@gmail.com.",
        nameRequired: "Por favor ingresa tu nombre",
        emailRequired: "Por favor ingresa tu correo electrónico",
        emailInvalid: "Por favor ingresa un correo válido",
        subjectRequired: "Por favor ingresa un asunto",
        messageRequired: "Por favor ingresa tu mensaje",
      },
    },
    footer: {
      rights: "Todos los derechos reservados.",
      builtWith: "Construido con Next.js 16, TypeScript, Tailwind CSS v4 y Framer Motion • Estética Inspirada en Sui",
      backToTop: "Volver arriba",
    },
  },
};
