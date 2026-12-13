import { LanguageCode } from "./languages";

export type TranslationSchema = {
  nav: {
    skipToContent: string;
    toggleTheme: string;
    selectLanguage: string;
    home: string;
    views: string;
    notFound: string;
  };
  hero: {
    availableForWork: string;
    role: string;
    bioP1: string;
    bioP2: string;
  };
  experience: {
    sectionTitle: string;
    viewProof: string;
    visitLewi: string;
    items: {
      role: string;
      company: string;
      locationOrType: string;
      duration: string;
      description: string;
    }[];
  };
  events: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      title: string;
      subtitle: string;
      role: string;
      description: string;
    }[];
  };
  skills: {
    sectionTitle: string;
    sectionSubtitle: string;
    categories: {
      programmingLanguages: string;
      frontend: string;
      backendApis: string;
      deployment: string;
      dataInfrastructure: string;
      spokenLanguages: string;
    };
    spokenAmharic: {
      name: string;
      proficiency: string;
      subtitle: string;
    };
    spokenEnglish: {
      name: string;
      proficiency: string;
      subtitle: string;
    };
  };
  projects: {
    sectionTitle: string;
    visitProject: string;
    moreProjects: string;
    viewDetails: string;
    allTitle: string;
    allSubtitle: string;
    overview: string;
    keyFeatures: string;
    techStack: string;
    role: string;
    liveSite: string;
    sourceCode: string;
    moreOnGithub: string;
    backToProjects: string;
    deployed: string;
    notDeployed: string;
    openSource: string;
    nda: string;
    items: {
      title: string;
      tag: string;
      description: string;
    }[];
  };
  education: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      period: string;
      program: string;
      description: string;
    }[];
  };
  certificates: {
    sectionTitle: string;
    sectionSubtitle: string;
    prev: string;
    next: string;
    items: {
      title: string;
      subtitle: string;
    }[];
  };
  faq: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  connect: {
    sectionTitle: string;
    heading: string;
    description: string;
    getInTouch: string;
    telegram: string;
    linkedin: string;
  };
  footer: {
    rights: string;
    craftedWith: string;
  };
};

export const translations: Record<LanguageCode, TranslationSchema> = {
  en: {
    nav: {
      skipToContent: "Skip to content",
      toggleTheme: "Toggle theme",
      selectLanguage: "Change language",
      home: "Home",
      views: "views",
      notFound: "This page does not exist.",
    },
    hero: {
      availableForWork: "Available for work",
      role: "Software Engineer & Full-Stack Developer",
      bioP1: "Hello, I’m Nathenael Tamirat. I’m passionate about creating software that turns ideas into practical solutions. My journey into development began in 2018 when I was introduced to HTML, CSS, and JavaScript at school. What started as curiosity about how websites work gradually grew into a deeper interest in software engineering.",
      bioP2: "Today, I’m focused on building my skills, developing real-world projects, and exploring ways technology can solve everyday problems. I’m currently working toward founding my own software company while working on products, collaborating with others, and continuously improving as a developer.",
    },
    experience: {
      sectionTitle: "Experience",
      viewProof: "View Work Proof",
      visitLewi: "Visit Lewi Dental System",
      items: [
        {
          role: "Freelance Software Developer",
          company: "Self-employed",
          locationOrType: "Hybrid",
          duration: "Aug 2026 — Present · 3 mos",
          description: "Developed a comprehensive dental clinic management system for Lewi Speciality Dental Clinic, digitizing clinical, administrative, and operational workflows in a centralized web-based platform tailored to streamline daily operations and patient-care processes.",
        },
        {
          role: "Software Engineer",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "Internship · Addis Ababa, Ethiopia · Hybrid",
          duration: "Jul 2026 — Present · 4 mos",
          description: "Contributing to software engineering solutions and developing production web applications, collaborating across agile teams to implement robust digital solutions.",
        },
        {
          role: "Teaching Assistant",
          company: "Object-Oriented Programming (OOP) Lab",
          locationOrType: "Lab Instruction · On-site",
          duration: "Mar 2026 — Jul 2026 · 5 mos",
          description: "Taught Object-Oriented Programming (OOP) laboratory sessions, guiding students through core OOP concepts, hands-on coding exercises, debugging, and practical problem-solving.",
        },
        {
          role: "Technical Lead",
          company: "GDG on Campus - BITS College",
          locationOrType: "Addis Ababa, Ethiopia · On-site",
          duration: "Sep 2025 — Sep 2026 · 1 yr 1 mo",
          description: "Collaborated with peers, organized technical workshops and events, and led software development initiatives and student developer programs as part of Google Developer Groups on Campus.",
        },
        {
          role: "Frontend Developer",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "Addis Ababa, Ethiopia",
          duration: "Jan 2025 — May 2025 · 5 mos",
          description: "Built and maintained more than 5 portfolio websites for lawyers using React, Tailwind CSS, and TypeScript, delivering responsive, modern, and accessible client-facing platforms.",
        },
      ],
    },
    events: {
      sectionTitle: "Events Prepared & Led",
      sectionSubtitle: "Developer conferences, technical workshops, and community events I organized, hosted, and led as Technical Lead at GDG on Campus - BITS College and community initiatives.",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "Launch & Welcome Event",
          role: "Technical Lead & Organizer",
          description: "Organized and hosted the official launch and welcome event for GDG on Campus at BITS College under the mission to Connect, Learn, and Develop.",
        },
        {
          title: "Break The Pattern — Joint Tech Summit",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "Lead Co-Organizer",
          description: "Co-organized a multi-campus developer summit uniting university chapters and tech companies for keynotes, panels, and developer networking.",
        },
        {
          title: "Hands-On Developer Workshops & Lab Mentorship",
          subtitle: "BITS College Computer Lab",
          role: "Speaker & Technical Mentor",
          description: "Conducted practical coding workshops, system development walkthroughs, and peer mentoring sessions for aspiring student engineers.",
        },
        {
          title: "Cursor AI Hackathon Ethiopia",
          subtitle: "Innobiz-K × Telebirr × AAU",
          role: "Participant & Collaborator",
          description: "Collaborated with engineers at the premier Cursor AI Hackathon in Addis Ababa, building and testing AI-assisted full-stack workflows.",
        },
        {
          title: "Virtual Tech Talks & Industry Webinars",
          subtitle: "GDG on Campus Online Series",
          role: "Host & Moderator",
          description: "Hosted live virtual webinars with industry engineering leaders (featuring guest speaker Abel Hubena), providing career and technical mentorship.",
        },
      ],
    },
    skills: {
      sectionTitle: "Skills & Tech Stack",
      sectionSubtitle: "A breakdown of programming languages, frameworks, cloud services, and production deployment environments I work with.",
      categories: {
        programmingLanguages: "Programming Languages",
        frontend: "Frontend",
        backendApis: "Backend & APIs",
        deployment: "Deployment",
        dataInfrastructure: "Data & Infrastructure",
        spokenLanguages: "Spoken Languages",
      },
      spokenAmharic: {
        name: "Amharic",
        proficiency: "Native",
        subtitle: "Mother tongue · Full native fluency in spoken & written",
      },
      spokenEnglish: {
        name: "English",
        proficiency: "Professional Working Proficiency",
        subtitle: "Professional fluency in technical writing & international collaboration",
      },
    },
    projects: {
      sectionTitle: "Featured Projects",
      visitProject: "Visit Project",
      moreProjects: "More projects",
      viewDetails: "View details",
      allTitle: "All Projects",
      allSubtitle: "Client systems, team products, and personal builds, with what each one does and what it is built with.",
      overview: "Overview",
      keyFeatures: "Key features",
      techStack: "Tech stack",
      role: "Role",
      liveSite: "Live site",
      sourceCode: "Source code",
      moreOnGithub: "More on GitHub",
      backToProjects: "All projects",
      deployed: "Deployed",
      notDeployed: "Not deployed",
      openSource: "Open source",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "Web App",
          description: "Company website for a software engineering firm — showcases services, solutions, technologies, and a modern approach to building digital products for real-world problems.",
        },
        {
          title: "Lewi Dental Clinic Management",
          tag: "Healthcare System",
          description: "A comprehensive web-based management system for Lewi Speciality Dental Clinic, designed to digitize and streamline the day-to-day operations of a full-service dental clinic. The platform brings essential clinical, administrative, and operational workflows together in one centralized system, supporting efficient clinic management and a more organized patient-care experience.",
        },
        {
          title: "BITS College",
          tag: "Website",
          description: "Official website for the School of Systems and Technology, presenting software engineering and IT management programs, admissions, and academic information.",
        },
        {
          title: "Sheba Extensionz",
          tag: "E-commerce",
          description: "Digital storefront for premium luxury hair extensions, showcasing products and connecting clients to the brand.",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "Web App",
          description: "Luxury modern dentistry platform with an online appointment and contact experience for patients to reach the clinic easily.",
        },
        {
          title: "Issue Management System",
          tag: "Web App",
          description: "A system for tracking, managing, and resolving issues efficiently across engineering teams and internal operational workflows.",
        },
        {
          title: "BITS Exam Bank Bot",
          tag: "Telegram Bot",
          description: "A Telegram bot I built so BITS College students can share past exams and help each other study. It collects each exam and posts it to one organized channel.",
        },
      ],
    },
    education: {
      sectionTitle: "Education",
      sectionSubtitle: "Where I have studied, from grade school to my software engineering degree.",
      items: [
        {
          period: "2024 — Nov 2029 (Expected)",
          program: "Software Engineering",
          description: "I am currently studying software engineering here. Alongside my courses I have led GDG on Campus as Technical Lead and taught Object-Oriented Programming labs as a teaching assistant.",
        },
        {
          period: "Grade 11 – 12",
          program: "High School",
          description: "I completed grades 11 and 12 here before starting college.",
        },
        {
          period: "Grade 3 – 10",
          program: "Primary & Secondary School",
          description: "I studied here from grade 3 through grade 10.",
        },
      ],
    },
    certificates: {
      sectionTitle: "Awards & Certifications",
      sectionSubtitle: "A selection of verified certifications and academic programs completed.",
      prev: "Previous certificates",
      next: "Next certificates",
      items: [
        { title: "GDG on Campus Core Team 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Android Developer Fundamentals", subtitle: "Udacity" },
        { title: "Artificial Intelligence", subtitle: "Udacity" },
        { title: "Data Analysis Fundamentals", subtitle: "Udacity" },
        { title: "Programming Fundamentals", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "Stanford" },
        { title: "ALX - Professional Foundation", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "Frequently Asked Questions",
      sectionSubtitle: "Direct answers to common questions about my technical background, core competencies, production systems, and availability.",
      items: [
        {
          question: "Who is Nathenael Tamirat and what is his engineering background?",
          answer: "Nathenael Tamirat is a full-stack software engineer based in Addis Ababa, Ethiopia. Beginning in 2018, he transitioned from building responsive web foundations to architecting production web platforms, healthcare management software, and modern cloud applications.",
        },
        {
          question: "What enterprise and client systems has Nathenael built?",
          answer: "Nathenael engineered the end-to-end clinical management system for Lewi Speciality Dental Clinic, developed production web solutions at Mentor Knowledge Solutions, built the institutional web portal for BITS College, and delivered responsive web platforms for corporate and legal clients.",
        },
        {
          question: "What technologies and production environments does Nathenael specialize in?",
          answer: "His core stack encompasses TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel, and CI/CD automated deployment pipelines.",
        },
        {
          question: "What community leadership experience does Nathenael have?",
          answer: "Nathenael served as Technical Lead at Google Developer Groups on Campus BITS College, co-organized the Break The Pattern Tech Summit, mentored students in campus developer labs, and participated actively in the Cursor AI Hackathon Ethiopia.",
        },
        {
          question: "Is Nathenael available for contract work or engineering roles?",
          answer: "Yes, Nathenael is actively open to full-stack software engineering positions, freelance client projects, and technical partnerships. You can reach out directly via email, Telegram, or LinkedIn.",
        },
      ],
    },
    connect: {
      sectionTitle: "Let’s Connect",
      heading: "Have a project in mind or want to collaborate?",
      description: "I’m always open to discussing new opportunities, full-stack product development, or technical partnerships. Feel free to reach out directly.",
      getInTouch: "Get In Touch",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "All rights reserved.",
      craftedWith: "Crafted with",
    },
  },

  zh: {
    nav: {
      skipToContent: "跳转至主要内容",
      toggleTheme: "切换主题",
      selectLanguage: "选择语言",
      home: "首页",
      views: "次浏览",
      notFound: "页面不存在。",
    },
    hero: {
      availableForWork: "可承接项目 / 接受工作",
      role: "软件工程师 · 全栈开发工程师",
      bioP1: "你好，我是 Nathenael Tamirat。我热衷于构建能将创新想法转化为实际解决方案的优质软件。我的编程之旅始于 2018 年，当时我在学校接触了 HTML、CSS 和 JavaScript。从最初对网站运作原理的好奇，逐渐演变为对现代软件工程的深厚追求与热爱。",
      bioP2: "如今，我专注于精进技术、打造高质量落地项目，并积极探索前沿技术如何解决日常生活与商业运作中的核心难题。在不断打磨自主产品、开展跨团队技术协作的同时，我也正稳步推进创立属于自己的软件科技公司。",
    },
    experience: {
      sectionTitle: "工作与实践经历",
      viewProof: "查看成果证明",
      visitLewi: "访问 Lewi 齿科管理系统",
      items: [
        {
          role: "自由职业软件开发者",
          company: "独立承接",
          locationOrType: "混合办公",
          duration: "2026年8月 — 至今 · 3 个月",
          description: "为 Lewi 专科口腔诊所主导开发了全流程综合管理系统，将临床诊疗、行政审批与日常运营流程深度数字化，构建起一体化云端平台，显著优化日常运作效率与患者就医体验。",
        },
        {
          role: "软件工程师",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "实习 · 埃塞俄比亚 亚的斯亚贝巴 · 混合办公",
          duration: "2026年7月 — 至今 · 4 个月",
          description: "参与核心软件工程方案设计，研发高可用生产级 Web 应用，与敏捷团队紧密协作交付稳健可靠的数字化解决方案。",
        },
        {
          role: "助教 (Teaching Assistant)",
          company: "面向对象编程 (OOP) 实验课",
          locationOrType: "实验教学 · 线下",
          duration: "2026年3月 — 2026年7月 · 5 个月",
          description: "担任面向对象编程（OOP）实验课助教，指导学生掌握核心面向对象概念、开展编程实操练习、代码调试与实际问题求解。",
        },
        {
          role: "技术主管 (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "埃塞俄比亚 亚的斯亚贝巴 · 线下",
          duration: "2025年9月 — 2026年9月 · 1 年 1 个月",
          description: "作为 Google 开发者校园学生社团的核心技术主管，带领团队开展软件研发实践，组织高水准技术讲座与实操工作坊，赋能青年开发者成长。",
        },
        {
          role: "前端工程师",
          company: "Tamirat Bizuneh 法律事务所",
          locationOrType: "埃塞俄比亚 亚的斯亚贝巴",
          duration: "2025年1月 — 2025年5月 · 5 个月",
          description: "使用 React、Tailwind CSS 与 TypeScript 为执业律师团队量身打造并维护了 5+ 个专业法律服务门户，呈现响应灵敏、界面现代且无障碍友好的客户平台。",
        },
      ],
    },
    events: {
      sectionTitle: "组织策划与技术演讲活动",
      sectionSubtitle: "作为 GDG on Campus - BITS College 技术主管及社区发起人，我组织、主持并主讲的开发者大会、实操工作坊与技术峰会。",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "官方启动与迎新盛典",
          role: "技术主管与活动总策划",
          description: "秉持“连接、学习、成长”的社团使命，成功统筹并主持了 BITS College GDG 开发者社团官方发布仪式与迎新大会。",
        },
        {
          title: "Break The Pattern — 联合技术峰会",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio 联合举办",
          role: "联合主策划",
          description: "携手多所顶尖高校社团与知名科技企业，联合统筹跨校开发者大会，开展主旨演讲、圆桌研讨与专业人脉拓展。",
        },
        {
          title: "开发者动手实验工坊与机房实训辅导",
          subtitle: "BITS College 计算机实验中心",
          role: "演讲主讲人与技术导师",
          description: "开展实战代码教学、系统架构解析演示与点对点答疑，悉心指导青年学生工程师掌握实际工程能力。",
        },
        {
          title: "Cursor AI 黑客松 · 埃塞俄比亚站",
          subtitle: "Innobiz-K × Telebirr × 亚的斯亚贝巴大学",
          role: "参赛选手与技术合作者",
          description: "与顶尖工程师同台竞技，共同构建并验证基于 Cursor AI 工具链的新一代全栈自动化开发工作流。",
        },
        {
          title: "线上技术研讨会与行业先锋访谈",
          subtitle: "GDG 校园线上系列研讨",
          role: "会议主持人与主理人",
          description: "主持高规格线上直播研讨会，特邀行业资深工程专家 Abel Hubena 畅谈技术演进与职业成长路径。",
        },
      ],
    },
    skills: {
      sectionTitle: "技术栈与核心专长",
      sectionSubtitle: "我在实际工程开发中熟练运用的编程语言、前后端框架、云基础设施与应用部署环境概览。",
      categories: {
        programmingLanguages: "编程语言",
        frontend: "前端技术",
        backendApis: "后端与 API",
        deployment: "应用交付与部署",
        dataInfrastructure: "数据与云基础设施",
        spokenLanguages: "精通语种",
      },
      spokenAmharic: {
        name: "阿姆哈拉语 (Amharic)",
        proficiency: "母语",
        subtitle: "母语 · 听说读写母语级纯熟表达",
      },
      spokenEnglish: {
        name: "英语 (English)",
        proficiency: "专业工作熟练",
        subtitle: "具备专业技术写作、跨国协作与流畅工作沟通能力",
      },
    },
    projects: {
      sectionTitle: "精选项目作品",
      visitProject: "访问项目",
      moreProjects: "更多项目",
      viewDetails: "查看详情",
      allTitle: "全部项目",
      allSubtitle: "客户系统、团队产品与个人作品：介绍每个项目的功能与所用技术。",
      overview: "概述",
      keyFeatures: "主要功能",
      techStack: "技术栈",
      role: "角色",
      liveSite: "在线访问",
      sourceCode: "源代码",
      moreOnGithub: "在 GitHub 查看更多",
      backToProjects: "全部项目",
      deployed: "已上线",
      notDeployed: "未上线",
      openSource: "开源",
      nda: "保密协议",
      items: [
        {
          title: "YOM Technology",
          tag: "Web 应用",
          description: "软件工程咨询与解决方案企业官方网站 —— 全面展示数字化服务、核心技术架构以及应对商业痛点的敏捷落地实践。",
        },
        {
          title: "Lewi 专科齿科诊所管理系统",
          tag: "医疗健康系统",
          description: "为 Lewi 专科齿科诊所打造的综合 Web 管理平台，将临床挂号、电子病历、处方流转与财务结算全链路打通，实现无纸化高效协同管理。",
        },
        {
          title: "BITS College 学院门户",
          tag: "机构门户",
          description: "系统与技术学院官方学术网站，全面呈现软件工程与 IT 管理学位项目、招生指南与前沿教研成果。",
        },
        {
          title: "Sheba Extensionz",
          tag: "电子商务",
          description: "高端奢华假发与接发定制电商展厅，以极简优雅的视觉设计连接高端客户群与品牌价值。",
        },
        {
          title: "Nahom 齿科现代门诊",
          tag: "Web 应用",
          description: "现代化高端牙科诊疗平台，配备在线智能预约、服务方案速查与就医指引，大幅提升患者沟通便利度。",
        },
        {
          title: "研发缺陷与工单管理系统",
          tag: "Web 应用",
          description: "面向工程产研团队的缺陷追踪与工单系统，支撑团队高效排期、透明流转并加速关键技术问题的闭环解决。",
        },
        {
          title: "BITS 试题库机器人",
          tag: "Telegram 机器人",
          description: "我为 BITS College 学生开发的 Telegram 机器人，方便大家分享往年试题、互相帮助学习。它会收集每份试题，并统一发布到一个分类清晰的频道。",
        },
      ],
    },
    education: {
      sectionTitle: "教育经历",
      sectionSubtitle: "从小学到软件工程专业的求学历程。",
      items: [
        {
          period: "2024 — 2029年11月（预计）",
          program: "软件工程",
          description: "目前在此攻读软件工程。学习之余，我曾担任 GDG on Campus 技术负责人，并作为助教讲授面向对象编程实验课。",
        },
        {
          period: "11 – 12 年级",
          program: "高中",
          description: "在进入大学之前，我在这里完成了 11 和 12 年级的学业。",
        },
        {
          period: "3 – 10 年级",
          program: "小学与中学",
          description: "我在这里从 3 年级读到 10 年级。",
        },
      ],
    },
    certificates: {
      sectionTitle: "荣誉与专业认证",
      sectionSubtitle: "已顺利完成并获得官方验证的专业认证与学术研修课程。",
      prev: "上一张证书",
      next: "下一张证书",
      items: [
        { title: "GDG on Campus 核心团队 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Android 开发者核心基石", subtitle: "Udacity" },
        { title: "人工智能专业认证", subtitle: "Udacity" },
        { title: "数据分析核心技术", subtitle: "Udacity" },
        { title: "现代编程基础认证", subtitle: "Udacity" },
        { title: "Code in Place 编程研修", subtitle: "斯坦福大学 (Stanford)" },
        { title: "ALX 职业基石卓越认证", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "常见问题解答",
      sectionSubtitle: "关于我的技术背景、核心专业能力、生产级项目经验及合作意向的直接解答。",
      items: [
        {
          question: "Nathenael Tamirat 是谁？他的技术背景如何？",
          answer: "Nathenael Tamirat 是一名常驻埃塞俄比亚亚的斯亚贝巴的全栈软件工程师。自 2018 年开启编程之路以来，他专注于架构高可用 Web 应用、医疗管理系统以及现代云端应用。",
        },
        {
          question: "Nathenael 主导或参与过哪些核心生产级系统？",
          answer: "Nathenael 为 Lewi 专科口腔诊所研发了端到端全流程综合管理系统，在 Mentor Knowledge Solutions 参与核心生产软件研发，打造了 BITS College 官方学术门户，并为多家律所与商业机构交付了现代化数字平台。",
        },
        {
          question: "Nathenael 擅长哪些技术栈与部署环境？",
          answer: "其核心技术栈包括 TypeScript、JavaScript、Rust、SQL、React、Next.js、React Native、Tailwind CSS、Node.js、Express、Hono、NestJS、PostgreSQL、MongoDB、Redis、Supabase、Docker、AWS、GCP、Vercel 及 CI/CD 自动化流水线。",
        },
        {
          question: "Nathenael 拥有哪些技术社群领导力经验？",
          answer: "Nathenael 曾担任 Google Developer Groups 校园技术主管 (Technical Lead)，联合组织了大型 Break The Pattern 科技峰会，主持计算机实验室实操工作坊，并在埃塞俄比亚 Cursor AI 黑客松中协作研发。",
        },
        {
          question: "Nathenael 目前是否接受工作邀请或项目合作？",
          answer: "是的，Nathenael 目前积极寻求全栈工程师职位、自由职业独立承接项目及技术合作，欢迎随时通过邮件、Telegram 或 LinkedIn 取得联系。",
        },
      ],
    },
    connect: {
      sectionTitle: "保持联系 · 开启合作",
      heading: "您有新项目构想或寻求技术合作吗？",
      description: "我随时欢迎就全新职业机遇、全栈产品研发或深度技术伙伴关系展开交流。欢迎随时直接与我取得联系。",
      getInTouch: "发信联络",
      telegram: "Telegram 沟通",
      linkedin: "领英 (LinkedIn)",
    },
    footer: {
      rights: "保留所有权利。",
      craftedWith: "精心构建于",
    },
  },

  hi: {
    nav: {
      skipToContent: "मुख्य सामग्री पर जाएं",
      toggleTheme: "थीम बदलें",
      selectLanguage: "भाषा चुनें",
      home: "होम",
      views: "बार देखा गया",
      notFound: "यह पेज मौजूद नहीं है।",
    },
    hero: {
      availableForWork: "काम के लिए उपलब्ध",
      role: "सॉफ्टवेयर इंजीनियर और फुल-स्टैक डेवलपर",
      bioP1: "नमस्ते, मैं नथनेल तमीरात हूँ। मैं ऐसे सॉफ़्टवेयर बनाने के प्रति उत्साही हूँ जो विचारों को व्यावहारिक समाधानों में बदलते हैं। विकास में मेरी यात्रा 2018 में शुरू हुई जब मुझे स्कूल में HTML, CSS और JavaScript से परिचित कराया गया। वेबसाइटें कैसे काम करती हैं, इस जिज्ञासा से शुरू हुआ यह सफर धीरे-धीरे सॉफ़्टवेयर इंजीनियरिंग में गहरी रुचि में बदल गया।",
      bioP2: "आज, मैं अपने कौशल को निखारने, वास्तविक दुनिया की परियोजनाओं को विकसित करने और प्रौद्योगिकी रोजमर्रा की समस्याओं को कैसे हल कर सकती है, यह तलाशने पर केंद्रित हूँ। मैं वर्तमान में अपने स्वयं के सॉफ्टवेयर उद्यम की स्थापना की दिशा में काम कर रहा हूँ, साथ ही उत्कृष्ट उत्पादों पर काम कर रहा हूँ और एक डेवलपर के रूप में निरंतर सीख रहा हूँ।",
    },
    experience: {
      sectionTitle: "कार्य अनुभव",
      viewProof: "कार्य प्रमाण देखें",
      visitLewi: "Lewi डेंटल सिस्टम देखें",
      items: [
        {
          role: "फ्रीलांस सॉफ्टवेयर डेवलपर",
          company: "स्व-नियोजित",
          locationOrType: "हाइब्रिड",
          duration: "अगस्त 2026 — वर्तमान · 3 माह",
          description: "Lewi स्पेशल डेंटल क्लिनिक के लिए एक व्यापक डेंटल क्लिनिक प्रबंधन प्रणाली विकसित की, जिसमें दैनिक कार्यों और रोगी-देखभाल प्रक्रियाओं को सुव्यवस्थित करने के लिए एक केंद्रीकृत वेब-आधारित प्लेटफ़ॉर्म में नैदानिक, प्रशासनिक और परिचालन वर्कफ़्लो को डिजिटल बनाया गया।",
        },
        {
          role: "सॉफ्टवेयर इंजीनियर",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "इंटर्नशिप · अदीस अबाबा, इथियोपिया · हाइब्रिड",
          duration: "जुलाई 2026 — वर्तमान · 4 माह",
          description: "सॉफ्टवेयर इंजीनियरिंग समाधानों में योगदान देना और मजबूत डिजिटल समाधानों को लागू करने के लिए चुस्त टीमों के साथ सहयोग करते हुए उत्पादन वेब एप्लिकेशन विकसित करना।",
        },
        {
          role: "शिक्षण सहायक (Teaching Assistant)",
          company: "ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग (OOP) लैब",
          locationOrType: "लैब शिक्षण · ऑन-साइट",
          duration: "मार्च 2026 — जुलाई 2026 · 5 माह",
          description: "ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग (OOP) प्रयोगशाला सत्रों का शिक्षण किया, तथा विद्यार्थियों को मुख्य OOP सिद्धांतों, व्यावहारिक कोडिंग अभ्यास और डिबगिंग में मार्गदर्शन प्रदान किया।",
        },
        {
          role: "तकनीकी प्रमुख (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "अदीस अबाबा, इथियोपिया · ऑन-साइट",
          duration: "सितंबर 2025 — सितंबर 2026 · 1 वर्ष 1 माह",
          description: "गूगल डेवलपर ग्रुप्स ऑन कैंपस के हिस्से के रूप में साथियों के साथ सहयोग किया, तकनीकी कार्यशालाओं और कार्यक्रमों का आयोजन किया, और सॉफ्टवेयर विकास पहलों का नेतृत्व किया।",
        },
        {
          role: "फ्रंटएंड डेवलपर",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "अदीस अबाबा, इथियोपिया",
          duration: "जनवरी 2025 — मई 2025 · 5 माह",
          description: "प्रतिक्रियाशील, आधुनिक और सुलभ क्लाइंट-सामना करने वाले प्लेटफ़ॉर्म प्रदान करते हुए React, Tailwind CSS और TypeScript का उपयोग करके वकीलों के लिए 5 से अधिक पोर्टफोलियो वेबसाइटें बनाईं और उनका रखरखाव किया।",
        },
      ],
    },
    events: {
      sectionTitle: "आयोजित और नेतृत्व किए गए कार्यक्रम",
      sectionSubtitle: "डेवलपर सम्मेलन, तकनीकी कार्यशालाएं और सामुदायिक कार्यक्रम जिन्हें मैंने GDG on Campus - BITS College में तकनीकी प्रमुख के रूप में आयोजित, होस्ट और नेतृत्व किया।",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "लॉन्च और स्वागत कार्यक्रम",
          role: "तकनीकी प्रमुख और आयोजक",
          description: "कनेक्ट, लर्न और डेवलप के मिशन के तहत BITS कॉलेज में GDG ऑन कैंपस के लिए आधिकारिक लॉन्च और स्वागत कार्यक्रम का आयोजन और संचालन किया।",
        },
        {
          title: "Break The Pattern — संयुक्त टेक शिखर सम्मेलन",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "प्रमुख सह-आयोजक",
          description: "मुख्य भाषणों, पैनलों और डेवलपर नेटवर्किंग के लिए विश्वविद्यालय के अध्यायों और तकनीकी कंपनियों को एकजुट करने वाले एक बहु-परिसर डेवलपर शिखर सम्मेलन का सह-आयोजन किया।",
        },
        {
          title: "हैंड्स-ऑन डेवलपर कार्यशालाएं और लैब मेंटरशिप",
          subtitle: "BITS कॉलेज कंप्यूटर लैब",
          role: "वक्ता और तकनीकी संरक्षक",
          description: "इच्छुक छात्र इंजीनियरों के लिए व्यावहारिक कोडिंग कार्यशालाओं, सिस्टम विकास वॉकथ्रू और सहकर्मी सलाह सत्रों का आयोजन किया।",
        },
        {
          title: "Cursor AI हैकाथॉन इथियोपिया",
          subtitle: "Innobiz-K × Telebirr × AAU",
          role: "प्रतिभागी और सहयोगी",
          description: "अदीस अबाबा में प्रमुख कर्सर एआई हैकाथॉन में इंजीनियरों के साथ सहयोग किया, एआई-सहायता प्राप्त फुल-स्टैक वर्कफ़्लो का निर्माण और परीक्षण किया।",
        },
        {
          title: "वर्चुअल टेक वार्ता और उद्योग वेबिनार",
          subtitle: "GDG ऑन कैंपस ऑनलाइन श्रृंखला",
          role: "होस्ट और मॉडरेटर",
          description: "उद्योग इंजीनियरिंग नेताओं (अतिथि वक्ता हाबेल हुबेना की विशेषता) के साथ लाइव वर्चुअल वेबिनार की मेजबानी की, करियर और तकनीकी सलाह प्रदान की।",
        },
      ],
    },
    skills: {
      sectionTitle: "कौशल और तकनीकी स्टैक",
      sectionSubtitle: "प्रोग्रामिंग भाषाओं, रूपरेखाओं, क्लाउड सेवाओं और उत्पादन परिनियोजन वातावरण का विस्तृत विवरण जिनके साथ मैं काम करता हूँ।",
      categories: {
        programmingLanguages: "प्रोग्रामिंग भाषाएँ",
        frontend: "फ्रंटएंड",
        backendApis: "बैकएंड और एपीआई",
        deployment: "परिनियोजन",
        dataInfrastructure: "डेटा और बुनियादी ढाँचा",
        spokenLanguages: "बोली जाने वाली भाषाएँ",
      },
      spokenAmharic: {
        name: "अम्हारिक (Amharic)",
        proficiency: "मातृभाषा",
        subtitle: "मातृभाषा · बोलने और लिखने में पूर्ण स्वाभाविक प्रवाह",
      },
      spokenEnglish: {
        name: "अंग्रेजी (English)",
        proficiency: "व्यावसायिक कार्य कुशलता",
        subtitle: "तकनीकी लेखन और अंतर्राष्ट्रीय सहयोग में धाराप्रवाह दक्षता",
      },
    },
    projects: {
      sectionTitle: "प्रमुख परियोजनाएं",
      visitProject: "परियोजना देखें",
      moreProjects: "और प्रोजेक्ट",
      viewDetails: "विवरण देखें",
      allTitle: "सभी प्रोजेक्ट",
      allSubtitle: "क्लाइंट सिस्टम, टीम उत्पाद और निजी प्रोजेक्ट: हर एक क्या करता है और किससे बना है।",
      overview: "परिचय",
      keyFeatures: "मुख्य विशेषताएँ",
      techStack: "तकनीकी स्टैक",
      role: "भूमिका",
      liveSite: "लाइव साइट",
      sourceCode: "सोर्स कोड",
      moreOnGithub: "GitHub पर और देखें",
      backToProjects: "सभी प्रोजेक्ट",
      deployed: "लाइव",
      notDeployed: "लाइव नहीं",
      openSource: "ओपन सोर्स",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "वेब ऐप",
          description: "सॉफ्टवेयर इंजीनियरिंग फर्म की कॉर्पोरेट वेबसाइट — वास्तविक दुनिया की समस्याओं के लिए डिजिटल समाधान और आधुनिक दृष्टिकोण प्रदर्शित करती है।",
        },
        {
          title: "Lewi डेंटल क्लिनिक प्रबंधन",
          tag: "स्वास्थ्य सेवा प्रणाली",
          description: "दैनिक क्लिनिकल और प्रशासनिक प्रक्रियाओं को सुव्यवस्थित करने के लिए बनाया गया एक व्यापक वेब-आधारित प्रबंधन प्लेटफ़ॉर्म।",
        },
        {
          title: "BITS College",
          tag: "वेबसाइट",
          description: "सिस्टम और प्रौद्योगिकी स्कूल की आधिकारिक वेबसाइट, सॉफ्टवेयर इंजीनियरिंग और आईटी प्रबंधन कार्यक्रमों की जानकारी प्रदान करती है।",
        },
        {
          title: "Sheba Extensionz",
          tag: "ई-कॉमर्स",
          description: "प्रीमियम लक्जरी हेयर एक्सटेंशन के लिए आधुनिक डिजिटल स्टोर, उत्पादों को प्रदर्शित करता है।",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "वेब ऐप",
          description: "ऑनलाइन अपॉइंटमेंट और संपर्क अनुभव के साथ आधुनिक लक्जरी दंत चिकित्सा मंच।",
        },
        {
          title: "समस्या प्रबंधन प्रणाली",
          tag: "वेब ऐप",
          description: "इंजीनियरिंग टीमों और आंतरिक वर्कफ़्लो में समस्याओं को कुशलतापूर्वक ट्रैक और हल करने की प्रणाली।",
        },
        {
          title: "BITS परीक्षा बैंक बॉट",
          tag: "Telegram बॉट",
          description: "BITS College के छात्रों के लिए मेरा बनाया Telegram बॉट, जिससे वे पिछली परीक्षाएँ साझा कर एक-दूसरे की पढ़ाई में मदद कर सकें। यह हर परीक्षा को एक व्यवस्थित चैनल पर पोस्ट करता है।",
        },
      ],
    },
    education: {
      sectionTitle: "शिक्षा",
      sectionSubtitle: "स्कूल से लेकर सॉफ्टवेयर इंजीनियरिंग की डिग्री तक मेरी पढ़ाई।",
      items: [
        {
          period: "2024 — नवंबर 2029 (अपेक्षित)",
          program: "सॉफ्टवेयर इंजीनियरिंग",
          description: "मैं अभी यहाँ सॉफ्टवेयर इंजीनियरिंग पढ़ रहा हूँ। पढ़ाई के साथ मैंने GDG on Campus में टेक्निकल लीड की भूमिका निभाई और टीचिंग असिस्टेंट के रूप में ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग लैब पढ़ाई।",
        },
        {
          period: "कक्षा 11 – 12",
          program: "हाई स्कूल",
          description: "कॉलेज शुरू करने से पहले मैंने यहाँ कक्षा 11 और 12 पूरी की।",
        },
        {
          period: "कक्षा 3 – 10",
          program: "प्राथमिक और माध्यमिक विद्यालय",
          description: "मैंने यहाँ कक्षा 3 से कक्षा 10 तक पढ़ाई की।",
        },
      ],
    },
    certificates: {
      sectionTitle: "पुरस्कार और प्रमाण पत्र",
      sectionSubtitle: "सत्यापित प्रमाणपत्रों और पूर्ण किए गए शैक्षणिक कार्यक्रमों का चयन।",
      prev: "पिछला प्रमाणपत्र",
      next: "अगला प्रमाणपत्र",
      items: [
        { title: "GDG on Campus कोर टीम 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "एंड्रॉइड डेवलपर फंडामेंटल्स", subtitle: "Udacity" },
        { title: "आर्टिफिशियल इंटेलिजेंस", subtitle: "Udacity" },
        { title: "डेटा विश्लेषण फंडामेंटल्स", subtitle: "Udacity" },
        { title: "प्रोग्रामिंग फंडामेंटल्स", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "स्टैनफोर्ड यूनिवर्सिटी" },
        { title: "ALX - प्रोफेशनल फाउंडेशन", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "अक्सर पूछे जाने वाले प्रश्न",
      sectionSubtitle: "मेरी तकनीकी पृष्ठभूमि, मुख्य दक्षताओं, वास्तविक परियोजनाओं और उपलब्धता के सीधे उत्तर।",
      items: [
        {
          question: "Nathenael Tamirat कौन हैं और उनकी इंजीनियरिंग पृष्ठभूमि क्या है?",
          answer: "Nathenael Tamirat अदीस अबाबा, इथियोपिया में स्थित एक फुल-स्टैक सॉफ्टवेयर इंजीनियर हैं। 2018 से कोडिंग शुरू करके, वह आधुनिक वेब एप्लिकेशन, हेल्थकेयर मैनेजमेंट सिस्टम और क्लाउड सॉल्यूशंस बनाने में माहिर हैं।",
        },
        {
          question: "Nathenael ने कौन से प्रमुख सिस्टम और प्रोजेक्ट विकसित किए हैं?",
          answer: "Nathenael ने Lewi Speciality Dental Clinic के लिए क्लिनिकल मैनेजमेंट सिस्टम तैयार किया, Mentor Knowledge Solutions में सॉफ्टवेयर समाधान विकसित किए, BITS College का आधिकारिक पोर्टल बनाया और कानूनी संस्थाओं के लिए आधुनिक प्लेटफॉर्म विकसित किए।",
        },
        {
          question: "Nathenael किन तकनीकों और टूल्स में विशेषज्ञता रखते हैं?",
          answer: "उनके तकनीकी स्टैक में TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel और CI/CD शामिल हैं।",
        },
        {
          question: "Nathenael के पास तकनीकी समुदाय नेतृत्व का क्या अनुभव है?",
          answer: "Nathenael ने Google Developer Groups ऑन कैंपस BITS College में टेक्निकल लीड के रूप में कार्य किया, Break The Pattern टेक समिट का सह-आयोजन किया और व्यावहारिक कोडिंग कार्यशालाओं का नेतृत्व किया।",
        },
        {
          question: "क्या Nathenael नए प्रोजेक्ट्स या नौकरियों के लिए उपलब्ध हैं?",
          answer: "हाँ, Nathenael फुल-स्टैक इंजीनियरिंग भूमिकाओं, फ्रीलांस अनुबंधों और तकनीकी साझेदारी के लिए सक्रिय रूप से उपलब्ध हैं। आप ईमेल, टेलीग्राम या लिंक्डइन के माध्यम से संपर्क कर सकते हैं।",
        },
      ],
    },
    connect: {
      sectionTitle: "आइए जुड़ें",
      heading: "क्या आपके मन में कोई परियोजना है या आप सहयोग करना चाहते हैं?",
      description: "मैं हमेशा नए अवसरों, फुल-स्टैक उत्पाद विकास, या तकनीकी साझेदारी पर चर्चा करने के लिए तैयार हूँ। बेझिझक सीधे संपर्क करें।",
      getInTouch: "संपर्क करें",
      telegram: "टेलीग्राम",
      linkedin: "लिंक्डइन",
    },
    footer: {
      rights: "सर्वाधिकार सुरक्षित।",
      craftedWith: "के साथ निर्मित",
    },
  },

  es: {
    nav: {
      skipToContent: "Saltar al contenido",
      toggleTheme: "Cambiar tema",
      selectLanguage: "Seleccionar idioma",
      home: "Inicio",
      views: "visitas",
      notFound: "Esta página no existe.",
    },
    hero: {
      availableForWork: "Disponible para trabajar",
      role: "Ingeniero de Software y Desarrollador Full-Stack",
      bioP1: "Hola, soy Nathenael Tamirat. Me apasiona crear software que transforme ideas en soluciones prácticas y eficientes. Mi trayectoria en el desarrollo comenzó en 2018 cuando descubrí HTML, CSS y JavaScript en la escuela. Lo que comenzó como curiosidad por el funcionamiento de la web creció hasta convertirse en una sólida vocación por la ingeniería de software.",
      bioP2: "Hoy en día, me dedico a potenciar mis habilidades técnicas, construir aplicaciones de nivel productivo y explorar cómo la tecnología puede resolver problemas cotidianos. Actualmente trabajo hacia la fundación de mi propia empresa de software mientras desarrollo productos, colaboro con equipos talentosos y evoluciono constantemente como ingeniero.",
    },
    experience: {
      sectionTitle: "Experiencia laboral",
      viewProof: "Ver comprobante",
      visitLewi: "Visitar Sistema Lewi Dental",
      items: [
        {
          role: "Desarrollador de Software Freelance",
          company: "Independiente",
          locationOrType: "Híbrido",
          duration: "Ago 2026 — Presente · 3 meses",
          description: "Desarrollé un sistema integral de gestión clínica para Lewi Specialty Dental Clinic, digitalizando flujos de trabajo clínicos, administrativos y operativos en una plataforma web centralizada para optimizar las operaciones diarias y la atención al paciente.",
        },
        {
          role: "Ingeniero de Software",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "Pasantía · Adís Abeba, Etiopía · Híbrido",
          duration: "Jul 2026 — Presente · 4 meses",
          description: "Contribución al desarrollo de soluciones de ingeniería de software y aplicaciones web para producción, colaborando en equipos ágiles para implementar productos digitales de alto rendimiento.",
        },
        {
          role: "Asistente de Docencia (Teaching Assistant)",
          company: "Laboratorio de Programación Orientada a Objetos (OOP)",
          locationOrType: "Instrucción de laboratorio · Presencial",
          duration: "Mar 2026 — Jul 2026 · 5 meses",
          description: "Impartí sesiones prácticas de laboratorio de Programación Orientada a Objetos (OOP), guiando a los estudiantes en los principios fundamentales de OOP, ejercicios prácticos, depuración y resolución de problemas.",
        },
        {
          role: "Director Técnico (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "Adís Abeba, Etiopía · Presencial",
          duration: "Sep 2025 — Sep 2026 · 1 año 1 mes",
          description: "Colaboración con colegas, organización de talleres y conferencias técnicas, y liderazgo de iniciativas de desarrollo de software como parte de Google Developer Groups on Campus.",
        },
        {
          role: "Desarrollador Frontend",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "Adís Abeba, Etiopía",
          duration: "Ene 2025 — May 2025 · 5 meses",
          description: "Construcción y mantenimiento de más de 5 sitios web de portafolio para abogados usando React, Tailwind CSS y TypeScript, ofreciendo plataformas modernas, responsivas y accesibles.",
        },
      ],
    },
    events: {
      sectionTitle: "Eventos organizados y liderazgo técnico",
      sectionSubtitle: "Conferencias para desarrolladores, talleres prácticos y eventos comunitarios que organicé, presenté y lideré como Director Técnico en GDG on Campus - BITS College.",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "Evento Oficial de Lanzamiento y Bienvenida",
          role: "Líder Técnico y Organizador",
          description: "Organización y presentación del evento oficial de lanzamiento y bienvenida para GDG on Campus en BITS College bajo la misión de Conectar, Aprender y Desarrollar.",
        },
        {
          title: "Break The Pattern — Cumbre Tecnológica Conjunta",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "Coorganizador Principal",
          description: "Coorganización de una cumbre interuniversitaria reuniendo capítulos estudiantiles y empresas tecnológicas para conferencias magistrales, paneles y networking.",
        },
        {
          title: "Talleres Prácticos de Programación y Mentoría en Laboratorio",
          subtitle: "Laboratorio de Computación de BITS College",
          role: "Ponente y Mentor Técnico",
          description: "Realización de talleres prácticos de código, explicaciones arquitectónicas y sesiones de mentoría personalizada para futuros ingenieros.",
        },
        {
          title: "Cursor AI Hackathon Etiopía",
          subtitle: "Innobiz-K × Telebirr × AAU",
          role: "Participante y Colaborador",
          description: "Colaboración con ingenieros en el principal Hackathon de Cursor AI en Adís Abeba, creando y testeando flujos full-stack asistidos por IA.",
        },
        {
          title: "Charlas Tecnológicas Virtuales y Webinars con la Industria",
          subtitle: "Serie Online GDG on Campus",
          role: "Anfitrión y Moderador",
          description: "Presentación de webinars virtuales en vivo con líderes de ingeniería de la industria (con el ponente invitado Abel Hubena), brindando mentoría técnica.",
        },
      ],
    },
    skills: {
      sectionTitle: "Habilidades y Stack Tecnológico",
      sectionSubtitle: "Un desglose detallado de lenguajes de programación, frameworks, infraestructura en la nube y plataformas de despliegue con las que trabajo.",
      categories: {
        programmingLanguages: "Lenguajes de Programación",
        frontend: "Frontend",
        backendApis: "Backend y APIs",
        deployment: "Despliegue y Distribución",
        dataInfrastructure: "Datos e Infraestructura",
        spokenLanguages: "Idiomas Hablados",
      },
      spokenAmharic: {
        name: "Amhárico (Amharic)",
        proficiency: "Nativo",
        subtitle: "Lengua materna · Fluidez nativa absoluta oral y escrita",
      },
      spokenEnglish: {
        name: "Inglés (English)",
        proficiency: "Competencia Profesional Completa",
        subtitle: "Fluidez profesional en redacción técnica y colaboración internacional",
      },
    },
    projects: {
      sectionTitle: "Proyectos Destacados",
      visitProject: "Visitar Proyecto",
      moreProjects: "Más proyectos",
      viewDetails: "Ver detalles",
      allTitle: "Todos los proyectos",
      allSubtitle: "Sistemas para clientes, productos en equipo y proyectos personales: qué hace cada uno y con qué está construido.",
      overview: "Descripción general",
      keyFeatures: "Funciones principales",
      techStack: "Tecnologías",
      role: "Rol",
      liveSite: "Sitio en vivo",
      sourceCode: "Código fuente",
      moreOnGithub: "Más en GitHub",
      backToProjects: "Todos los proyectos",
      deployed: "Desplegado",
      notDeployed: "No desplegado",
      openSource: "Código abierto",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "Aplicación Web",
          description: "Sitio corporativo para una firma de ingeniería de software — muestra servicios, soluciones tecnológicas y un enfoque moderno para resolver problemas reales.",
        },
        {
          title: "Gestión Clínica Lewi Dental",
          tag: "Sistema de Salud",
          description: "Sistema web integral para digitalizar y optimizar la administración diaria, historiales y citas de una clínica dental de alta especialidad.",
        },
        {
          title: "BITS College",
          tag: "Portal Institucional",
          description: "Sitio oficial de la Escuela de Sistemas y Tecnología con información académica, admisiones y programas en ingeniería de software.",
        },
        {
          title: "Sheba Extensionz",
          tag: "Comercio Electrónico",
          description: "Tienda digital para extensiones de cabello de lujo, conectando clientes con la elegancia de la marca.",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "Aplicación Web",
          description: "Plataforma odontológica moderna con sistema de citas online e información accesible para pacientes.",
        },
        {
          title: "Sistema de Gestión de Incidencias",
          tag: "Aplicación Web",
          description: "Plataforma para registrar, gestionar y resolver incidencias de manera ágil entre equipos de ingeniería y operaciones.",
        },
        {
          title: "Bot del banco de exámenes de BITS",
          tag: "Bot de Telegram",
          description: "Un bot de Telegram que creé para que los estudiantes de BITS College compartan exámenes anteriores y se ayuden a estudiar. Recopila cada examen y lo publica en un canal organizado.",
        },
      ],
    },
    education: {
      sectionTitle: "Educación",
      sectionSubtitle: "Dónde he estudiado, desde la escuela hasta mi carrera de ingeniería de software.",
      items: [
        {
          period: "2024 — Nov 2029 (previsto)",
          program: "Ingeniería de Software",
          description: "Actualmente estudio ingeniería de software aquí. Además de mis cursos, he sido líder técnico de GDG on Campus y he impartido laboratorios de programación orientada a objetos como asistente de enseñanza.",
        },
        {
          period: "Grados 11 – 12",
          program: "Secundaria superior",
          description: "Completé aquí los grados 11 y 12 antes de empezar la universidad.",
        },
        {
          period: "Grados 3 – 10",
          program: "Primaria y secundaria",
          description: "Estudié aquí desde el grado 3 hasta el grado 10.",
        },
      ],
    },
    certificates: {
      sectionTitle: "Premios y Certificaciones",
      sectionSubtitle: "Una selección de certificaciones verificadas y programas académicos completados con éxito.",
      prev: "Certificados anteriores",
      next: "Certificados siguientes",
      items: [
        { title: "Equipo central de GDG on Campus 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Fundamentos de Desarrollo Android", subtitle: "Udacity" },
        { title: "Inteligencia Artificial", subtitle: "Udacity" },
        { title: "Fundamentos de Análisis de Datos", subtitle: "Udacity" },
        { title: "Fundamentos de Programación", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "Universidad de Stanford" },
        { title: "ALX - Professional Foundation", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "Preguntas Frecuentes",
      sectionSubtitle: "Respuestas directas sobre mi trayectoria técnica, competencias clave, sistemas en producción y disponibilidad.",
      items: [
        {
          question: "¿Quién es Nathenael Tamirat y cuál es su formación técnica?",
          answer: "Nathenael Tamirat es un ingeniero de software full-stack radicado en Addis Abeba, Etiopía. Con experiencia desde 2018, se especializa en arquitecturas web de alto rendimiento, sistemas clínicos de salud y aplicaciones en la nube con TypeScript, React y Node.js.",
        },
        {
          question: "¿Qué sistemas y proyectos empresariales ha construido?",
          answer: "Nathenael diseñó el sistema de gestión integral para Lewi Speciality Dental Clinic, desarrolló soluciones en Mentor Knowledge Solutions, construyó el portal institucional de BITS College y creó múltiples plataformas web profesionales.",
        },
        {
          question: "¿En qué tecnologías y entornos se especializa?",
          answer: "Su stack comprende TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel y CI/CD.",
        },
        {
          question: "¿Qué experiencia de liderazgo comunitario posee?",
          answer: "Se desempeñó como Technical Lead en Google Developer Groups en BITS College, coorganizó la cumbre tecnológica Break The Pattern, impartió talleres de código y participó en el Cursor AI Hackathon Ethiopia.",
        },
        {
          question: "¿Está Nathenael disponible para roles de ingeniería o proyectos freelance?",
          answer: "Sí, Nathenael está disponible activamente para roles full-stack, desarrollo de productos por contrato y colaboraciones técnicas internacionales. Puede contactarlo vía correo, Telegram o LinkedIn.",
        },
      ],
    },
    connect: {
      sectionTitle: "Conectemos",
      heading: "¿Tienes un proyecto en mente o quieres colaborar?",
      description: "Siempre estoy abierto a discutir nuevas oportunidades, desarrollo de productos full-stack o alianzas técnicas. No dudes en contactarme directamente.",
      getInTouch: "Contactar",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "Todos los derechos reservados.",
      craftedWith: "Creado con",
    },
  },

  de: {
    nav: {
      skipToContent: "Zum Inhalt springen",
      toggleTheme: "Design wechseln",
      selectLanguage: "Sprache wählen",
      home: "Start",
      views: "Aufrufe",
      notFound: "Diese Seite existiert nicht.",
    },
    hero: {
      availableForWork: "Verfügbar für Projekte",
      role: "Software Engineer & Full-Stack-Entwickler",
      bioP1: "Hallo, ich bin Nathenael Tamirat. Meine Leidenschaft ist es, Software zu entwickeln, die innovative Ideen in praxistaugliche Lösungen verwandelt. Mein Weg in die Softwareentwicklung begann 2018 mit HTML, CSS und JavaScript in der Schule. Was als Neugier begann, wuchs zu einer tiefen Begeisterung für moderne Softwaretechnik heran.",
      bioP2: "Heute konzentriere ich mich darauf, meine Fähigkeiten zu vertiefen, praxisorientierte Produktionsprojekte zu realisieren und Technologien zur Lösung realer Herausforderungen einzusetzen. Derzeit arbeite ich an der Gründung meines eigenen Softwareunternehmens, entwickle innovative Produkte und verbessere mich kontinuierlich als Ingenieur.",
    },
    experience: {
      sectionTitle: "Berufserfahrung",
      viewProof: "Nachweis ansehen",
      visitLewi: "Lewi Dental System ansehen",
      items: [
        {
          role: "Freiberuflicher Softwareentwickler",
          company: "Selbstständig",
          locationOrType: "Hybrid",
          duration: "Aug 2026 — Heute · 3 Monate",
          description: "Entwicklung eines umfassenden Klinikmanagementsystems für die Lewi Speciality Dental Clinic zur Digitalisierung klinischer und administrativer Arbeitsabläufe in einer zentralen Webplattform.",
        },
        {
          role: "Software Engineer",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "Praktikum · Addis Abeba, Äthiopien · Hybrid",
          duration: "Jul 2026 — Heute · 4 Monate",
          description: "Mitarbeit an Software-Engineering-Lösungen und Entwicklung produktionsreifer Webanwendungen in agilen Teams.",
        },
        {
          role: "Teaching Assistant",
          company: "Labor für Objektorientierte Programmierung (OOP)",
          locationOrType: "Laborunterricht · Vor Ort",
          duration: "Mär 2026 — Jul 2026 · 5 Monate",
          description: "Leitung von Laborsitzungen für objektorientierte Programmierung (OOP) sowie Unterstützung der Studierenden bei zentralen OOP-Konzepten, praktischen Programmierübungen und Fehlersuche.",
        },
        {
          role: "Technical Lead",
          company: "GDG on Campus - BITS College",
          locationOrType: "Addis Abeba, Äthiopien · Vor Ort",
          duration: "Sep 2025 — Sep 2026 · 1 Jahr 1 Monat",
          description: "Leitung von Softwareentwicklungsinitiativen, Organisation technischer Workshops und Veranstaltungen im Rahmen von Google Developer Groups on Campus.",
        },
        {
          role: "Frontend-Entwickler",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "Addis Abeba, Äthiopien",
          duration: "Jan 2025 — Mai 2025 · 5 Monate",
          description: "Erstellung und Pflege von mehr als 5 Portfolio-Websites für Anwälte mit React, Tailwind CSS und TypeScript.",
        },
      ],
    },
    events: {
      sectionTitle: "Organisierte Events & Führung",
      sectionSubtitle: "Entwicklerkonferenzen, Workshops und Community-Events, die ich als Technical Lead bei GDG on Campus - BITS College organisiert und moderiert habe.",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "Offizielles Launch- & Willkommensevent",
          role: "Technischer Leiter & Organisator",
          description: "Organisation und Leitung des Launch-Events für GDG on Campus am BITS College unter dem Motto Vernetzen, Lernen und Entwickeln.",
        },
        {
          title: "Break The Pattern — Joint Tech Summit",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "Leitender Mitorganisator",
          description: "Organisation eines campusübergreifenden Entwicklergipfels mit Keynotes, Podiumsdiskussionen und Networking.",
        },
        {
          title: "Praxis-Workshops & Lab-Mentoring",
          subtitle: "BITS College Computer-Labor",
          role: "Referent & Technischer Mentor",
          description: "Durchführung praktischer Programmierworkshops und Mentoring-Sessions für angehende Entwickler.",
        },
        {
          title: "Cursor AI Hackathon Äthiopien",
          subtitle: "Innobiz-K × Telebirr × AAU",
          role: "Teilnehmer & Mitwirkender",
          description: "Zusammenarbeit mit Ingenieuren beim führenden Cursor AI Hackathon in Addis Abeba zur Erprobung KI-gestützter Workflows.",
        },
        {
          title: "Virtuelle Tech-Talks & Branchen-Webinare",
          subtitle: "GDG on Campus Online-Serie",
          role: "Moderator & Gastgeber",
          description: "Moderation von Live-Webinaren mit führenden Branchenexperten zur beruflichen und technischen Förderung.",
        },
      ],
    },
    skills: {
      sectionTitle: "Fähigkeiten & Tech-Stack",
      sectionSubtitle: "Eine Übersicht der Programmiersprachen, Frameworks, Cloud-Services und Bereitstellungsumgebungen, mit denen ich entwickle.",
      categories: {
        programmingLanguages: "Programmiersprachen",
        frontend: "Frontend",
        backendApis: "Backend & APIs",
        deployment: "Deployment & Verteilung",
        dataInfrastructure: "Daten & Infrastruktur",
        spokenLanguages: "Sprachkenntnisse",
      },
      spokenAmharic: {
        name: "Amharisch (Amharic)",
        proficiency: "Muttersprache",
        subtitle: "Muttersprache · Verhandlungssicher in Wort und Schrift",
      },
      spokenEnglish: {
        name: "Englisch (English)",
        proficiency: "Fließend in Wort & Schrift",
        subtitle: "Professionelle Kompetenz für technische Kommunikation und weltweite Zusammenarbeit",
      },
    },
    projects: {
      sectionTitle: "Ausgewählte Projekte",
      visitProject: "Projekt ansehen",
      moreProjects: "Weitere Projekte",
      viewDetails: "Details ansehen",
      allTitle: "Alle Projekte",
      allSubtitle: "Kundensysteme, Teamprodukte und eigene Projekte: was sie leisten und womit sie gebaut sind.",
      overview: "Überblick",
      keyFeatures: "Hauptfunktionen",
      techStack: "Technologien",
      role: "Rolle",
      liveSite: "Live-Seite",
      sourceCode: "Quellcode",
      moreOnGithub: "Mehr auf GitHub",
      backToProjects: "Alle Projekte",
      deployed: "Online",
      notDeployed: "Nicht online",
      openSource: "Open Source",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "Web-App",
          description: "Unternehmenswebsite für ein Software-Engineering-Unternehmen zur Präsentation von Dienstleistungen und digitalen Produkten.",
        },
        {
          title: "Lewi Zahnklinik-Managementsystem",
          tag: "Gesundheitssystem",
          description: "Zentralisierte Webplattform zur Digitalisierung klinischer und organisatorischer Abläufe einer Zahnklinik.",
        },
        {
          title: "BITS College",
          tag: "Webportal",
          description: "Offizielle Website der School of Systems and Technology für Studiengänge und akademische Informationen.",
        },
        {
          title: "Sheba Extensionz",
          tag: "E-Commerce",
          description: "Eleganter Online-Store für Premium-Haarverlängerungen mit moderner Markenpräsentation.",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "Web-App",
          description: "Moderne Zahnarzt-Plattform mit komfortablem Online-Terminsystem für Patienten.",
        },
        {
          title: "Issue Management System",
          tag: "Web-App",
          description: "Effizientes System zur Nachverfolgung und Lösung technischer Aufgaben und Team-Workflows.",
        },
        {
          title: "BITS Prüfungsarchiv-Bot",
          tag: "Telegram-Bot",
          description: "Ein Telegram-Bot, den ich entwickelt habe, damit Studierende am BITS College alte Prüfungen teilen und sich beim Lernen helfen können. Er sammelt jede Prüfung und stellt sie in einen geordneten Kanal.",
        },
      ],
    },
    education: {
      sectionTitle: "Ausbildung",
      sectionSubtitle: "Mein Bildungsweg von der Schule bis zum Softwaretechnik-Studium.",
      items: [
        {
          period: "2024 — Nov 2029 (voraussichtlich)",
          program: "Softwaretechnik",
          description: "Ich studiere hier derzeit Softwaretechnik. Neben dem Studium war ich Technical Lead bei GDG on Campus und habe als Lehrassistent Übungen zur objektorientierten Programmierung geleitet.",
        },
        {
          period: "Klasse 11 – 12",
          program: "Oberstufe",
          description: "Hier habe ich vor dem Studium die Klassen 11 und 12 abgeschlossen.",
        },
        {
          period: "Klasse 3 – 10",
          program: "Grund- und Sekundarschule",
          description: "Hier bin ich von der 3. bis zur 10. Klasse zur Schule gegangen.",
        },
      ],
    },
    certificates: {
      sectionTitle: "Auszeichnungen & Zertifikate",
      sectionSubtitle: "Eine Auswahl verifizierter Zertifikate und erfolgreich abgeschlossener akademischer Programme.",
      prev: "Vorherige Zertifikate",
      next: "Nächste Zertifikate",
      items: [
        { title: "GDG on Campus Core Team 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Android Developer Fundamentals", subtitle: "Udacity" },
        { title: "Artificial Intelligence", subtitle: "Udacity" },
        { title: "Data Analysis Fundamentals", subtitle: "Udacity" },
        { title: "Programming Fundamentals", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "Stanford Universität" },
        { title: "ALX - Professional Foundation", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "Häufig Gestellte Fragen",
      sectionSubtitle: "Direkte Antworten zu meinem technischen Werdegang, Kernkompetenzen, produktiven Systemen und Verfügbarkeit.",
      items: [
        {
          question: "Wer ist Nathenael Tamirat und was ist sein technischer Hintergrund?",
          answer: "Nathenael Tamirat ist ein Full-Stack Software-Ingenieur aus Addis Abeba, Äthiopien. Seit 2018 entwickelt er leistungsstarke Webanwendungen, klinische Gesundheitssysteme und moderne Cloud-Lösungen mit TypeScript, React, Next.js und Node.js.",
        },
        {
          question: "Welche produktiven Unternehmenssysteme hat Nathenael entwickelt?",
          answer: "Nathenael konzipierte das umfassende Managementsystem für die Lewi Speciality Dental Clinic, entwickelte Produktionssoftware bei Mentor Knowledge Solutions, baute das Hochschulportal des BITS College und lieferte Webplattformen für Kunden.",
        },
        {
          question: "Auf welche Technologien und Produktionsumgebungen ist er spezialisiert?",
          answer: "Sein Stack umfasst TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel und CI/CD-Pipelines.",
        },
        {
          question: "Welche Führungserfahrung in der Entwickler-Community bringt er mit?",
          answer: "Er war Technical Lead bei Google Developer Groups on Campus BITS College, Mitorganisator des Break The Pattern Tech Summits, leitete Praxislabore und wirkte am Cursor AI Hackathon Ethiopia mit.",
        },
        {
          question: "Ist Nathenael für Vollzeitstellen oder freiberufliche Projekte verfügbar?",
          answer: "Ja, Nathenael steht für Full-Stack-Software-Positionen, freiberufliche Entwicklungsprojekte und technische Partnerschaften zur Verfügung. Kontaktaufnahme ist per E-Mail, Telegram oder LinkedIn möglich.",
        },
      ],
    },
    connect: {
      sectionTitle: "Lass uns vernetzen",
      heading: "Haben Sie ein Projekt vor Augen oder möchten zusammenarbeiten?",
      description: "Ich bin jederzeit offen für neue Möglichkeiten, Full-Stack-Produktentwicklungen oder technische Partnerschaften. Schreiben Sie mir gerne direkt.",
      getInTouch: "Kontaktieren",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "Alle Rechte vorbehalten.",
      craftedWith: "Entwickelt mit",
    },
  },

  fr: {
    nav: {
      skipToContent: "Passer au contenu",
      toggleTheme: "Changer de thème",
      selectLanguage: "Choisir la langue",
      home: "Accueil",
      views: "vues",
      notFound: "Cette page n’existe pas.",
    },
    hero: {
      availableForWork: "Disponible pour travailler",
      role: "Ingénieur Logiciel & Développeur Full-Stack",
      bioP1: "Bonjour, je m'appelle Nathenael Tamirat. Je suis passionné par la création de logiciels qui transforment les idées en solutions concrètes et performantes. Mon parcours dans le développement a débuté en 2018 à l'école avec HTML, CSS et JavaScript. Ce qui n'était au départ qu'une simple curiosité est devenu une véritable vocation pour l'ingénierie logicielle.",
      bioP2: "Aujourd'hui, je me consacre au perfectionnement de mes compétences, au développement de projets concrets et à l'exploration des façons dont la technologie peut résoudre des problèmes du quotidien. Je travaille actuellement à la création de ma propre entreprise de logiciels tout en concevant des produits innovants, en collaborant en équipe et en progressant sans cesse.",
    },
    experience: {
      sectionTitle: "Expérience professionnelle",
      viewProof: "Voir la preuve",
      visitLewi: "Visiter le système Lewi Dental",
      items: [
        {
          role: "Développeur Logiciel Indépendant",
          company: "Indépendant",
          locationOrType: "Hybride",
          duration: "Août 2026 — Présent · 3 mois",
          description: "Conception et développement d'un système complet de gestion clinique pour Lewi Speciality Dental Clinic, numérisant les flux cliniques et administratifs sur une plateforme web centralisée.",
        },
        {
          role: "Ingénieur Logiciel",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "Stage · Addis-Abeba, Éthiopie · Hybride",
          duration: "Juil 2026 — Présent · 4 mois",
          description: "Contribution au développement d'applications web de production et collaboration au sein d'équipes agiles pour implémenter des solutions numériques robustes.",
        },
        {
          role: "Assistant d'Enseignement (Teaching Assistant)",
          company: "Laboratoire de Programmation Orientée Objet (OOP)",
          locationOrType: "Encadrement de laboratoire · Sur site",
          duration: "Mars 2026 — Juil 2026 · 5 mois",
          description: "Animation de séances de laboratoire de programmation orientée objet (OOP), accompagnant les étudiants dans les principes fondamentaux de l'OOP, les exercices pratiques et le débogage.",
        },
        {
          role: "Responsable Technique (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "Addis-Abeba, Éthiopie · Sur site",
          duration: "Sept 2025 — Sept 2026 · 1 an 1 mois",
          description: "Organisation d'ateliers techniques et d'événements, encadrement d'initiatives étudiantes au sein des Google Developer Groups on Campus.",
        },
        {
          role: "Développeur Frontend",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "Addis-Abeba, Éthiopie",
          duration: "Janv 2025 — Mai 2025 · 5 mois",
          description: "Création et maintenance de plus de 5 sites web vitrines pour avocats avec React, Tailwind CSS et TypeScript, offrant des interfaces réactives et modernes.",
        },
      ],
    },
    events: {
      sectionTitle: "Événements organisés & Leadership",
      sectionSubtitle: "Conférences pour développeurs, ateliers pratiques et événements communautaires que j'ai organisés, animés et dirigés en tant que responsable technique au GDG on Campus - BITS College.",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "Événement de lancement et d'accueil",
          role: "Responsable Technique & Organisateur",
          description: "Organisation et animation de la soirée officielle de lancement du club GDG on Campus au BITS College sous la devise Connecter, Apprendre et Développer.",
        },
        {
          title: "Break The Pattern — Sommet Technologique Conjoint",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "Co-organisateur Principal",
          description: "Co-organisation d'un sommet réunissant plusieurs universités et entreprises technologiques pour des conférences, panels et séances de networking.",
        },
        {
          title: "Ateliers Pratiques de Programmation & Mentorat",
          subtitle: "Laboratoire Informatique du BITS College",
          role: "Conférencier & Mentor Technique",
          description: "Animation d'ateliers de code pratiques, présentations d'architectures système et accompagnement technique d'étudiants en ingénierie.",
        },
        {
          title: "Hackathon Cursor AI Éthiopie",
          subtitle: "Innobiz-K × Telebirr × AAU",
          role: "Participant & Collaborateur",
          description: "Collaboration avec des ingénieurs lors du grand hackathon Cursor AI à Addis-Abeba, développant et testant des flux de travail full-stack assistés par l'IA.",
        },
        {
          title: "Conférences Virtuelles & Webinaires d'Entreprise",
          subtitle: "Série en ligne GDG on Campus",
          role: "Hôte & Modérateur",
          description: "Animation de webinaires en direct avec des leaders de l'ingénierie logicielle (avec l'invité Abel Hubena), offrant mentorat et partage d'expérience.",
        },
      ],
    },
    skills: {
      sectionTitle: "Compétences & Stack Technique",
      sectionSubtitle: "Un aperçu des langages de programmation, frameworks, services cloud et environnements de déploiement en production que je maîtrise.",
      categories: {
        programmingLanguages: "Langages de Programmation",
        frontend: "Frontend",
        backendApis: "Backend & APIs",
        deployment: "Déploiement & Distribution",
        dataInfrastructure: "Données & Infrastructure",
        spokenLanguages: "Langues Parlées",
      },
      spokenAmharic: {
        name: "Amharique (Amharic)",
        proficiency: "Langue maternelle",
        subtitle: "Langue maternelle · Maîtrise absolue à l'oral et à l'écrit",
      },
      spokenEnglish: {
        name: "Anglais (English)",
        proficiency: "Capacité Professionnelle Complète",
        subtitle: "Aisance professionnelle pour la rédaction technique et la collaboration internationale",
      },
    },
    projects: {
      sectionTitle: "Projets à la Une",
      visitProject: "Voir le projet",
      moreProjects: "Plus de projets",
      viewDetails: "Voir les détails",
      allTitle: "Tous les projets",
      allSubtitle: "Systèmes clients, produits d’équipe et projets personnels : ce que fait chacun et avec quoi il est construit.",
      overview: "Présentation",
      keyFeatures: "Fonctionnalités clés",
      techStack: "Technologies",
      role: "Rôle",
      liveSite: "Site en ligne",
      sourceCode: "Code source",
      moreOnGithub: "Plus sur GitHub",
      backToProjects: "Tous les projets",
      deployed: "Déployé",
      notDeployed: "Non déployé",
      openSource: "Open source",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "Application Web",
          description: "Site vitrine d'une société d'ingénierie logicielle présentant ses services, expertises technologiques et approches novatrices.",
        },
        {
          title: "Gestion Clinique Lewi Dental",
          tag: "Système de Santé",
          description: "Plateforme web complète conçue pour numériser et fluidifier la gestion quotidienne et le suivi des patients en cabinet dentaire.",
        },
        {
          title: "BITS College",
          tag: "Portail Web",
          description: "Site officiel de l'École des Systèmes et de la Technologie présentant les filières d'ingénierie et d'admission.",
        },
        {
          title: "Sheba Extensionz",
          tag: "Commerce Électronique",
          description: "Boutique en ligne élégante pour extensions capillaires haut de gamme, valorisant l'image de marque auprès des clients.",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "Application Web",
          description: "Plateforme dentaire moderne intégrant prise de rendez-vous en ligne et informations pratiques pour les patients.",
        },
        {
          title: "Système de Gestion des Incidents",
          tag: "Application Web",
          description: "Outil de suivi et de résolution efficace des anomalies au sein des équipes d'ingénierie logicielle.",
        },
        {
          title: "Bot de la banque d’examens BITS",
          tag: "Bot Telegram",
          description: "Un bot Telegram que j’ai créé pour que les étudiants de BITS College partagent d’anciens examens et s’entraident. Il recueille chaque examen et le publie dans un canal organisé.",
        },
      ],
    },
    education: {
      sectionTitle: "Formation",
      sectionSubtitle: "Mon parcours scolaire, de l’école à mes études en génie logiciel.",
      items: [
        {
          period: "2024 — Nov 2029 (prévu)",
          program: "Génie logiciel",
          description: "J’y étudie actuellement le génie logiciel. En parallèle, j’ai été responsable technique de GDG on Campus et j’ai animé des travaux pratiques de programmation orientée objet comme assistant d’enseignement.",
        },
        {
          period: "11e – 12e année",
          program: "Lycée",
          description: "J’y ai terminé les 11e et 12e années avant d’entrer à l’université.",
        },
        {
          period: "3e – 10e année",
          program: "École primaire et secondaire",
          description: "J’y ai étudié de la 3e à la 10e année.",
        },
      ],
    },
    certificates: {
      sectionTitle: "Prix et Certifications",
      sectionSubtitle: "Une sélection de certifications vérifiées et de formations académiques accomplies.",
      prev: "Certificats précédents",
      next: "Certificats suivants",
      items: [
        { title: "Équipe principale GDG on Campus 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Fondamentaux du Développement Android", subtitle: "Udacity" },
        { title: "Intelligence Artificielle", subtitle: "Udacity" },
        { title: "Fondamentaux de l'Analyse de Données", subtitle: "Udacity" },
        { title: "Fondamentaux de la Programmation", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "Université de Stanford" },
        { title: "ALX - Fondations Professionnelles", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "Foire Aux Questions",
      sectionSubtitle: "Réponses directes concernant mon parcours technique, mes compétences fondamentales, mes projets en production et ma disponibilité.",
      items: [
        {
          question: "Qui est Nathenael Tamirat et quel est son parcours d'ingénieur ?",
          answer: "Nathenael Tamirat est un ingénieur logiciel full-stack basé à Addis-Abeba, en Éthiopie. Actif depuis 2018, il conçoit des applications web performantes, des systèmes de santé clinique et des infrastructures cloud modernes avec TypeScript, React et Node.js.",
        },
        {
          question: "Quels systèmes en production et projets majeurs a-t-il réalisés ?",
          answer: "Nathenael a conçu le système complet de gestion pour Lewi Speciality Dental Clinic, contribué aux solutions de Mentor Knowledge Solutions, développé le portail officiel de BITS College et déployé diverses plateformes web pour cabinets juridiques et entreprises.",
        },
        {
          question: "Quelles sont ses technologies de prédilection et environnements de déploiement ?",
          answer: "Son expertise couvre TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel et CI/CD.",
        },
        {
          question: "Quelle expérience de leadership communautaire possède-t-il ?",
          answer: "Il a été Technical Lead pour Google Developer Groups on Campus à BITS College, coorganisateur du sommet technologique Break The Pattern, mentor en laboratoire informatique et participant au Cursor AI Hackathon Ethiopia.",
        },
        {
          question: "Nathenael est-il disponible pour des missions ou opportunités professionnelles ?",
          answer: "Oui, Nathenael est disponible pour des postes en ingénierie logicielle full-stack, des missions freelance et des partenariats technologiques. Contactez-le par e-mail, Telegram ou LinkedIn.",
        },
      ],
    },
    connect: {
      sectionTitle: "Prenons contact",
      heading: "Vous avez un projet en tête ou souhaitez collaborer ?",
      description: "Je suis toujours disponible pour discuter de nouvelles opportunités, de développement de produits full-stack ou de partenariats techniques. N'hésitez pas à me contacter directement.",
      getInTouch: "Me Contacter",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "Tous droits réservés.",
      craftedWith: "Conçu avec",
    },
  },

  ja: {
    nav: {
      skipToContent: "コンテンツへスキップ",
      toggleTheme: "テーマ切り替え",
      selectLanguage: "言語を選択",
      home: "ホーム",
      views: "回表示",
      notFound: "このページは存在しません。",
    },
    hero: {
      availableForWork: "案件・就職対応可能",
      role: "ソフトウェアエンジニア & フルスタック開発者",
      bioP1: "こんにちは、ナサナエル・タミラト（Nathenael Tamirat）です。アイデアを実用的で価値あるソリューションに変えるソフトウェア開発に情熱を注いでいます。2018年に学校でHTML、CSS、JavaScriptに触れたことから開発の歩みを始めました。Webの仕組みに対する好奇心から始まった探究心は、ソフトウェアエンジニアリングへの深い情熱へと成長しました。",
      bioP2: "現在は、技術力の向上、本番環境を見据えた実践的なプロダクト開発、そして日々の課題をテクノロジーで解決することに注力しています。自身のソフトウェア企業の創設を視野に入れながら、プロダクトの開発、他者との協業、そしてエンジニアとしての継続的な成長に取り組んでいます。",
    },
    experience: {
      sectionTitle: "実務経験・経歴",
      viewProof: "実績を見る",
      visitLewi: "Lewi Dentalシステムを見る",
      items: [
        {
          role: "フリーランス ソフトウェア開発者",
          company: "個人事業",
          locationOrType: "ハイブリッド",
          duration: "2026年8月 — 現在 · 3ヶ月",
          description: "Lewi専門歯科クリニック向けに包括的なクリニック管理システムを開発。臨床、管理、日常業務のワークフローを統合型Webプラットフォームに集約し、診療運営を効率化しました。",
        },
        {
          role: "ソフトウェアエンジニア",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "インターン · エチオピア アディスアベバ · ハイブリッド",
          duration: "2026年7月 — 現在 · 4ヶ月",
          description: "アジャイル開発チームにおいて商用Webアプリケーションの開発とソフトウェア設計に貢献し、堅牢なデジタルソリューションの実装を担当。",
        },
        {
          role: "ティーチングアシスタント (Teaching Assistant)",
          company: "オブジェクト指向プログラミング (OOP) 演習",
          locationOrType: "ラボ指導 · オンサイト",
          duration: "2026年3月 — 2026年7月 · 5ヶ月",
          description: "オブジェクト指向プログラミング（OOP）の実習授業を担当し、OOPの基本概念、実践的なコーディング演習、デバッグ、問題解決を指導しました。",
        },
        {
          role: "テクニカルリード",
          company: "GDG on Campus - BITS College",
          locationOrType: "エチオピア アディスアベバ · オンサイト",
          duration: "2025年9月 — 2026年9月 · 1年1ヶ月",
          description: "Google Developer Groups on Campusにて技術ワークショップや開発者イベントの企画・運営を行い、学生エンジニア向け開発プログラムを牽引しました。",
        },
        {
          role: "フロントエンド開発者",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "エチオピア アディスアベバ",
          duration: "2025年1月 — 2025年5月 · 5ヶ月",
          description: "React、Tailwind CSS、TypeScriptを用いて弁護士向けに5件以上のポートフォリオサイトを構築・保守し、アクセシブルで洗練されたWeb体験を提供しました。",
        },
      ],
    },
    events: {
      sectionTitle: "主催・登壇イベントとコミュニティ活動",
      sectionSubtitle: "GDG on Campus - BITS Collegeのテクニカルリードとして主催・司会・主導した開発者カンファレンス、実践ワークショップ、コミュニティ活動の実績です。",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "発足 & ウェルカムキックオフイベント",
          role: "テクニカルリード & 主催者",
          description: "「繋がり、学び、成長する」をミッションに掲げ、BITS CollegeにおけるGDG on Campusの公式ローンチイベントを企画・開催しました。",
        },
        {
          title: "Break The Pattern — 合同テックサミット",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "共同リードオーガナイザー",
          description: "複数大学の開発者チャプターとテクノロジー企業を結ぶ合同サミットを共同主催し、基調講演やパネル討論会を統括しました。",
        },
        {
          title: "実践的コーディングワークショップ & ラボ指導",
          subtitle: "BITS College コンピュータ研究室",
          role: "登壇講師 & 技術メンター",
          description: "実践的なコード解説やシステム設計のデモ、後輩学生エンジニアに向けた技術メンタリングセッションを実施しました。",
        },
        {
          title: "Cursor AI ハッカソン エチオピア",
          subtitle: "Innobiz-K × Telebirr × アディスアベバ大学",
          role: "参加者 & 共同開発者",
          description: "アディスアベバで開催されたCursor AIハッカソンに参加し、AIツールを活用した迅速なフルスタック開発フローを検証しました。",
        },
        {
          title: "バーチャル技術講演 & 業界ウェビナー",
          subtitle: "GDG on Campus オンラインシリーズ",
          role: "司会 & モデレーター",
          description: "業界のトップエンジニア（ゲスト講師 Abel Hubena氏）を迎えたオンラインウェビナーを主宰し、キャリア開発支援を行いました。",
        },
      ],
    },
    skills: {
      sectionTitle: "スキル & 技術スタック",
      sectionSubtitle: "私が開発で使用しているプログラミング言語、フレームワーク、クラウドインフラ、本番デプロイ環境の概要です。",
      categories: {
        programmingLanguages: "プログラミング言語",
        frontend: "フロントエンド",
        backendApis: "バックエンド & API",
        deployment: "デプロイ & 配信環境",
        dataInfrastructure: "データ & クラウドインフラ",
        spokenLanguages: "言語能力",
      },
      spokenAmharic: {
        name: "アムハラ語 (Amharic)",
        proficiency: "ネイティブ",
        subtitle: "母国語 · 読み書き・会話ともに完全なネイティブレベル",
      },
      spokenEnglish: {
        name: "英語 (English)",
        proficiency: "ビジネス実務レベル",
        subtitle: "技術文書の作成およびグローバル協業における高い実務運用能力",
      },
    },
    projects: {
      sectionTitle: "注目のプロジェクト",
      visitProject: "プロジェクトを見る",
      moreProjects: "その他のプロジェクト",
      viewDetails: "詳細を見る",
      allTitle: "すべてのプロジェクト",
      allSubtitle: "クライアント向けシステム、チーム開発、個人制作について、機能と使用技術を紹介します。",
      overview: "概要",
      keyFeatures: "主な機能",
      techStack: "技術スタック",
      role: "役割",
      liveSite: "公開サイト",
      sourceCode: "ソースコード",
      moreOnGithub: "GitHub でもっと見る",
      backToProjects: "すべてのプロジェクト",
      deployed: "公開中",
      notDeployed: "未公開",
      openSource: "オープンソース",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "Webアプリ",
          description: "ソフトウェアエンジニアリング企業の公式Webサイト。技術サービス、デジタルソリューション、実用的な開発アプローチを紹介。",
        },
        {
          title: "Lewi 歯科クリニック管理システム",
          tag: "医療・ヘルスケア",
          description: "専門歯科クリニックの日常業務、予約、患者記録を一元化し、ペーパーレスかつ高効率な診療オペレーションを実現するWebシステム。",
        },
        {
          title: "BITS College",
          tag: "教育機関ポータル",
          description: "システム＆テクノロジースクールの公式サイト。ソフトウェア工学プログラム、入学案内、学術情報を発信。",
        },
        {
          title: "Sheba Extensionz",
          tag: "Eコマース",
          description: "高級ヘアエクステンションブランドのデジタルストアフロント。上質な世界観と商品カタログを提供。",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "Webアプリ",
          description: "オンライン予約とスムーズな問い合わせ機能を備えた、洗練されたモダン歯科医院向けプラットフォーム。",
        },
        {
          title: "課題・障害管理システム",
          tag: "Webアプリ",
          description: "開発チームと運用チーム間の課題追跡、進捗管理、迅速な問題解決を支援するワークフローシステム。",
        },
        {
          title: "BITS 過去問バンクボット",
          tag: "Telegram ボット",
          description: "BITS College の学生が過去の試験問題を共有し、助け合って学べるように開発した Telegram ボットです。集めた試験問題を整理された一つのチャンネルに投稿します。",
        },
      ],
    },
    education: {
      sectionTitle: "学歴",
      sectionSubtitle: "小学校からソフトウェア工学の学位課程までの学びの歩みです。",
      items: [
        {
          period: "2024 — 2029年11月（予定）",
          program: "ソフトウェア工学",
          description: "現在、ソフトウェア工学を学んでいます。学業と並行して GDG on Campus のテクニカルリードを務め、ティーチングアシスタントとしてオブジェクト指向プログラミングの実習を担当しました。",
        },
        {
          period: "11 – 12年生",
          program: "高等学校",
          description: "大学入学前に、ここで11年生と12年生を修了しました。",
        },
        {
          period: "3 – 10年生",
          program: "初等・中等教育",
          description: "3年生から10年生までここで学びました。",
        },
      ],
    },
    certificates: {
      sectionTitle: "受賞歴 & 認定資格",
      sectionSubtitle: "修了した公式認定資格および専門アカデミックプログラムの一覧です。",
      prev: "前の認定証",
      next: "次の認定証",
      items: [
        { title: "GDG on Campus コアチーム 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Android デベロッパー基礎", subtitle: "Udacity" },
        { title: "人工知能 (AI) 認定", subtitle: "Udacity" },
        { title: "データ分析ファンダメンタルズ", subtitle: "Udacity" },
        { title: "プログラミング基礎", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "スタンフォード大学" },
        { title: "ALX プロフェッショナル基盤認定", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "よくあるご質問 (FAQ)",
      sectionSubtitle: "技術的バックグラウンド、主要スキル、本番導入実績、稼働状況に関する直接的な回答です。",
      items: [
        {
          question: "Nathenael Tamirat はどのようなエンジニアですか？",
          answer: "エチオピア・アディスアベバを拠点とするフルスタック・ソフトウェアエンジニアです。2018年より開発を始め、TypeScript、React、Next.js、Node.jsを駆使した高性能Webアプリや医療機関向け業務システムを構築しています。",
        },
        {
          question: "これまでに開発・納品した主要なシステムはどのようなものですか？",
          answer: "Lewi 歯科専門クリニック向けの包括的業務管理システム、Mentor Knowledge Solutions での商用Webソリューション開発、BITS College 公式ポータルサイト、法律事務所向けWebサイトなどを手がけてきました。",
        },
        {
          question: "得意とする技術スタックやインフラ環境は何ですか？",
          answer: "TypeScript、JavaScript、Rust、SQL、React、Next.js、React Native、Tailwind CSS、Node.js、Express、Hono、NestJS、PostgreSQL、MongoDB、Redis、Supabase、Docker、AWS、GCP、Vercel、CI/CD などに対応しています。",
        },
        {
          question: "技術コミュニティでのリーダーシップ経験はありますか？",
          answer: "Google Developer Groups (GDG) on Campus BITS College でテクニカルリードを務め、Break The Pattern テックサミットの共同主催、技術ハンズオンの講師、Cursor AI ハッカソンでの共同開発を行いました。",
        },
        {
          question: "新規案件やエンジニア採用の相談は可能ですか？",
          answer: "はい、フルスタック開発の案件、フリーランス契約、技術提携などのご相談を歓迎しております。メール、Telegram、LinkedIn からお気軽にご連絡ください。",
        },
      ],
    },
    connect: {
      sectionTitle: "お問い合わせ・協業のご相談",
      heading: "新しいプロジェクトのご相談や技術提携をお考えですか？",
      description: "新たな機会、フルスタック製品開発、技術的なパートナーシップについていつでもお気軽にご相談ください。",
      getInTouch: "お問い合わせ",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "All rights reserved.",
      craftedWith: "制作環境:",
    },
  },

  ru: {
    nav: {
      skipToContent: "Перейти к содержанию",
      toggleTheme: "Переключить тему",
      selectLanguage: "Выбрать язык",
      home: "Главная",
      views: "просмотров",
      notFound: "Такой страницы нет.",
    },
    hero: {
      availableForWork: "Открыт для предложений",
      role: "Инженер-программист и Full-Stack разработчик",
      bioP1: "Здравствуйте, я Нафанаил Тамират (Nathenael Tamirat). Я увлечен созданием программного обеспечения, которое превращает смелые идеи в практичные решения. Мой путь в разработку начался в 2018 году со знакомства с HTML, CSS и JavaScript в школе. Простое любопытство к устройству веб-сайтов со временем переросло в глубокую преданность инженерному делу.",
      bioP2: "Сегодня я сосредоточен на развитии своих инженерных навыков, создании реальных масштабируемых систем и поиске технологических решений для повседневных задач. В настоящее время я работаю над созданием собственной софтверной компании, проектирую продукты, сотрудничаю с командами и постоянно совершенствую мастерство.",
    },
    experience: {
      sectionTitle: "Опыт работы",
      viewProof: "Подтверждение работы",
      visitLewi: "Открыть систему Lewi Dental",
      items: [
        {
          role: "Фриланс-разработчик ПО",
          company: "Частная практика",
          locationOrType: "Гибридный формат",
          duration: "Авг 2026 — Настоящее время · 3 мес",
          description: "Разработал комплексную систему управления стоматологической клиникой для Lewi Speciality Dental Clinic, оцифровав медицинские, административные и операционные процессы на единой веб-платформе.",
        },
        {
          role: "Инженер-программист",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "Стажировка · Аддис-Абеба, Эфиопия · Гибрид",
          duration: "Июл 2026 — Настоящее время · 4 мес",
          description: "Участие в проектировании программных решений и создании масштабируемых веб-приложений, работа в agile-командах над реализацией цифровых продуктов.",
        },
        {
          role: "Ассистент преподавателя (Teaching Assistant)",
          company: "Лаборатория объектно-ориентированного программирования (OOP)",
          locationOrType: "Лабораторные занятия · Очно",
          duration: "Мар 2026 — Июл 2026 · 5 мес",
          description: "Проведение лабораторных занятий по объектно-ориентированному программированию (OOP), помощь студентам в освоении ключевых концепций ООП, практическом кодировании и отладке.",
        },
        {
          role: "Технический руководитель (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "Аддис-Абеба, Эфиопия · Очно",
          duration: "Сен 2025 — Сен 2026 · 1 год 1 мес",
          description: "Организация технических семинаров и конференций, руководство студенческими программами разработки ПО в рамках Google Developer Groups on Campus.",
        },
        {
          role: "Frontend-разработчик",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "Аддис-Абеба, Эфиопия",
          duration: "Янв 2025 — Май 2025 · 5 мес",
          description: "Создание и поддержка более 5 веб-сайтов портфолио для юристов на React, Tailwind CSS и TypeScript с современным и отзывчивым интерфейсом.",
        },
      ],
    },
    events: {
      sectionTitle: "Организованные мероприятия и лидерство",
      sectionSubtitle: "Конференции для разработчиков, практические воркшопы и мероприятия сообщества, которые я организовал и провел в качестве технического руководителя GDG on Campus - BITS College.",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "Официальное открытие и приветственное мероприятие",
          role: "Технический лидер и организатор",
          description: "Организовал и провел официальное открытие клуба GDG on Campus в BITS College в соответствии с миссией Объединять, Обучать и Развивать.",
        },
        {
          title: "Break The Pattern — Объединенный технологический саммит",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "Ведущий соорганизатор",
          description: "Соорганизатор межвузовского саммита разработчиков, объединившего университетские сообщества и IT-компании для докладов и нетворкинга.",
        },
        {
          title: "Практические воркшопы по кодингу и наставничество",
          subtitle: "Компьютерная лаборатория BITS College",
          role: "Спикер и технический наставник",
          description: "Проведение практических занятий по разработке, разбору системной архитектуры и менторство для студентов инженерных специальностей.",
        },
        {
          title: "Хакатон Cursor AI в Эфиопии",
          subtitle: "Innobiz-K × Telebirr × AAU",
          role: "Участник и разработчик",
          description: "Совместная разработка с инженерами на первом хакатоне Cursor AI в Аддис-Абебе, тестирование AI-ассистированных full-stack процессов.",
        },
        {
          title: "Виртуальные лекции и индустриальные вебинары",
          subtitle: "Онлайн-серия GDG on Campus",
          role: "Ведущий и модератор",
          description: "Проведение живых вебинаров с ведущими инженерами отрасли (при участии приглашенного спикера Абеля Хубены).",
        },
      ],
    },
    skills: {
      sectionTitle: "Навыки и стек технологий",
      sectionSubtitle: "Обзор языков программирования, фреймворков, облачных сервисов и сред развертывания, которые я использую в работе.",
      categories: {
        programmingLanguages: "Языки программирования",
        frontend: "Frontend",
        backendApis: "Backend и API",
        deployment: "Развертывание и доставка",
        dataInfrastructure: "Данные и инфраструктура",
        spokenLanguages: "Языки общения",
      },
      spokenAmharic: {
        name: "Амхарский (Amharic)",
        proficiency: "Родной язык",
        subtitle: "Родной язык · Свободное владение устной и письменной речью",
      },
      spokenEnglish: {
        name: "Английский (English)",
        proficiency: "Профессиональный рабочий уровень",
        subtitle: "Профессиональная беглость для технической документации и международного сотрудничества",
      },
    },
    projects: {
      sectionTitle: "Избранные проекты",
      visitProject: "Перейти к проекту",
      moreProjects: "Другие проекты",
      viewDetails: "Подробнее",
      allTitle: "Все проекты",
      allSubtitle: "Клиентские системы, командные продукты и личные разработки: что делает каждый проект и на чём он построен.",
      overview: "Обзор",
      keyFeatures: "Основные возможности",
      techStack: "Технологии",
      role: "Роль",
      liveSite: "Открыть сайт",
      sourceCode: "Исходный код",
      moreOnGithub: "Больше на GitHub",
      backToProjects: "Все проекты",
      deployed: "Запущен",
      notDeployed: "Не запущен",
      openSource: "Открытый код",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "Веб-приложение",
          description: "Корпоративный сайт компании по разработке ПО — демонстрация услуг, решений, технологий и практического подхода к решению бизнес-задач.",
        },
        {
          title: "Управление стоматологией Lewi",
          tag: "Медицинская система",
          description: "Медицинская система для Lewi Speciality Dental Clinic, объединяющая клинические и организационные процессы в централизованной платформе.",
        },
        {
          title: "BITS College",
          tag: "Официальный сайт",
          description: "Официальный сайт Школы систем и технологий с программами по программной инженерии и условиями поступления.",
        },
        {
          title: "Sheba Extensionz",
          tag: "Электронная коммерция",
          description: "Премиальная цифровая витрина для роскошных наращиваний волос, связывающая клиентов с брендом.",
        },
        {
          title: "Стоматология Nahom Dental Clinic",
          tag: "Веб-приложение",
          description: "Современная платформа стоматологической клиники с системой онлайн-записи на прием для пациентов.",
        },
        {
          title: "Система управления инцидентами",
          tag: "Веб-приложение",
          description: "Система отслеживания и оперативного решения задач и инцидентов для команд разработки и операций.",
        },
        {
          title: "Бот банка экзаменов BITS",
          tag: "Telegram-бот",
          description: "Telegram-бот, который я создал, чтобы студенты BITS College делились прошлыми экзаменами и помогали друг другу учиться. Он собирает экзамены и публикует их в одном упорядоченном канале.",
        },
      ],
    },
    education: {
      sectionTitle: "Образование",
      sectionSubtitle: "Где я учился: от школы до программной инженерии в колледже.",
      items: [
        {
          period: "2024 — Ноя 2029 (ожидается)",
          program: "Программная инженерия",
          description: "Сейчас я изучаю здесь программную инженерию. Параллельно с учёбой я был техническим лидером GDG on Campus и вёл лабораторные по объектно-ориентированному программированию как ассистент преподавателя.",
        },
        {
          period: "11 – 12 классы",
          program: "Старшая школа",
          description: "Здесь я окончил 11 и 12 классы перед поступлением в колледж.",
        },
        {
          period: "3 – 10 классы",
          program: "Начальная и средняя школа",
          description: "Я учился здесь с 3 по 10 класс.",
        },
      ],
    },
    certificates: {
      sectionTitle: "Награды и сертификаты",
      sectionSubtitle: "Подборка подтвержденных сертификатов и завершенных академических программ.",
      prev: "Предыдущие сертификаты",
      next: "Следующие сертификаты",
      items: [
        { title: "Основная команда GDG on Campus 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Android Developer Fundamentals", subtitle: "Udacity" },
        { title: "Искусственный интеллект", subtitle: "Udacity" },
        { title: "Основы анализа данных", subtitle: "Udacity" },
        { title: "Основы программирования", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "Стэнфордский университет" },
        { title: "ALX - Профессиональный фундамент", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "Часто Задаваемые Вопросы",
      sectionSubtitle: "Прямые ответы о моем техническом опыте, ключевых компетенциях, реализованных системах и доступности.",
      items: [
        {
          question: "Кто такой Nathenael Tamirat и каков его инженерный опыт?",
          answer: "Nathenael Tamirat — full-stack инженер-программист из Аддис-Абебы, Эфиопия. Начав свой путь в 2018 году, он специализируется на высокопроизводительных веб-приложениях, медицинских системах и облачных сервисах на TypeScript, React и Node.js.",
        },
        {
          question: "Какие корпоративные системы и проекты разработал Nathenael?",
          answer: "Nathenael разработал комплексную систему управления для Lewi Speciality Dental Clinic, участвовал в создании решений в Mentor Knowledge Solutions, построил академический портал BITS College и платформы для юридических компаний.",
        },
        {
          question: "Каковы основные технологии и стек развертывания?",
          answer: "Стек включает TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel и CI/CD.",
        },
        {
          question: "Какой опыт лидерства в сообществе имеет Nathenael?",
          answer: "Он был техническим руководителем (Technical Lead) в Google Developer Groups в BITS College, соорганизатором саммита Break The Pattern, вел практические мастер-классы и участвовал в Cursor AI Hackathon Ethiopia.",
        },
        {
          question: "Доступен ли Nathenael для работы над проектами и предложений о работе?",
          answer: "Да, Nathenael открыт к предложениям о full-stack разработке, проектной работе и техническому сотрудничеству. Вы можете связаться по почте, в Telegram или LinkedIn.",
        },
      ],
    },
    connect: {
      sectionTitle: "Давайте общаться",
      heading: "Есть проект или хотите сотрудничать?",
      description: "Я всегда открыт для обсуждения новых возможностей, full-stack разработки продуктов или технического партнерства. Не стесняйтесь обращаться напрямую.",
      getInTouch: "Связаться",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "Все права защищены.",
      craftedWith: "Разработано на",
    },
  },

  pt: {
    nav: {
      skipToContent: "Pular para o conteúdo",
      toggleTheme: "Alternar tema",
      selectLanguage: "Mudar idioma",
      home: "Início",
      views: "visualizações",
      notFound: "Esta página não existe.",
    },
    hero: {
      availableForWork: "Disponível para trabalho",
      role: "Engenheiro de Software e Desenvolvedor Full-Stack",
      bioP1: "Olá, sou Nathenael Tamirat. Sou apaixonado por criar softwares que transformam ideias em soluções práticas e de alto impacto. Minha jornada no desenvolvimento começou em 2018 ao aprender HTML, CSS e JavaScript na escola. O que começou como curiosidade evoluiu para um profundo compromisso com a engenharia de software.",
      bioP2: "Hoje, estou focado em aprimorar minhas habilidades técnicas, desenvolver projetos de produção e explorar maneiras de aplicar tecnologia na resolução de desafios diários. Atualmente, trabalho rumo à fundação da minha própria empresa de software, enquanto desenvolvo produtos, colaboro com outros talentos e evoluo continuamente como desenvolvedor.",
    },
    experience: {
      sectionTitle: "Experiência profissional",
      viewProof: "Ver Prova de Trabalho",
      visitLewi: "Acessar Sistema Lewi Dental",
      items: [
        {
          role: "Desenvolvedor de Software Freelancer",
          company: "Autônomo",
          locationOrType: "Híbrido",
          duration: "Ago 2026 — Presente · 3 meses",
          description: "Desenvolvi um sistema abrangente de gestão clínica para a Lewi Speciality Dental Clinic, digitalizando fluxos clínicos, administrativos e operacionais em uma plataforma web centralizada para otimizar o atendimento ao paciente.",
        },
        {
          role: "Engenheiro de Software",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "Estágio · Adis Abeba, Etiópia · Híbrido",
          duration: "Jul 2026 — Presente · 4 meses",
          description: "Contribuição no desenvolvimento de aplicações web de produção e soluções de engenharia de software, colaborando em equipes ágeis.",
        },
        {
          role: "Assistente de Ensino (Teaching Assistant)",
          company: "Laboratório de Programação Orientada a Objetos (OOP)",
          locationOrType: "Instrução de laboratório · Presencial",
          duration: "Mar 2026 — Jul 2026 · 5 meses",
          description: "Ministrei aulas práticas de laboratório de Programação Orientada a Objetos (OOP), orientando estudantes nos princípios fundamentais de OOP, exercícios práticos e depuração.",
        },
        {
          role: "Líder Técnico (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "Adis Abeba, Etiópia · Presencial",
          duration: "Set 2025 — Set 2026 · 1 ano 1 mês",
          description: "Organização de workshops e palestras técnicas, liderança de programas estudantis de desenvolvimento de software no Google Developer Groups on Campus.",
        },
        {
          role: "Desenvolvedor Frontend",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "Adis Abeba, Etiópia",
          duration: "Jan 2025 — Mai 2025 · 5 meses",
          description: "Construção e suporte de mais de 5 sites de portfólio para advogados com React, Tailwind CSS e TypeScript, com alto padrão de acessibilidade.",
        },
      ],
    },
    events: {
      sectionTitle: "Eventos organizados e liderança técnica",
      sectionSubtitle: "Conferências de desenvolvedores, workshops técnicos e eventos comunitários que organizei, apresentei e liderei como Líder Técnico no GDG on Campus - BITS College.",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "Evento Oficial de Lançamento e Boas-Vindas",
          role: "Líder Técnico e Organizador",
          description: "Organização e apresentação do evento de lançamento do GDG on Campus no BITS College com a missão de Conectar, Aprender e Desenvolver.",
        },
        {
          title: "Break The Pattern — Cúpula Tecnológica Conjunta",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "Co-organizador Líder",
          description: "Co-organização de cúpula intercampi reunindo núcleos universitários e empresas de tecnologia para palestras e networking.",
        },
        {
          title: "Workshops Práticos de Programação e Mentoria",
          subtitle: "Laboratório de Computação BITS College",
          role: "Palestrante e Mentor Técnico",
          description: "Condução de oficinas práticas de código e sessões de mentoria técnica para estudantes de engenharia.",
        },
        {
          title: "Hackathon Cursor AI Etiópia",
          subtitle: "Innobiz-K × Telebirr × AAU",
          role: "Participante e Colaborador",
          description: "Colaboração com engenheiros no primeiro Hackathon Cursor AI em Adis Abeba, testando fluxos full-stack potencializados por inteligência artificial.",
        },
        {
          title: "Webinars Técnicos e Painéis com a Indústria",
          subtitle: "Série Online GDG on Campus",
          role: "Apresentador e Moderador",
          description: "Apresentação de webinars ao vivo com líderes de engenharia (com o convidado especial Abel Hubena).",
        },
      ],
    },
    skills: {
      sectionTitle: "Habilidades e Stack Tecnológica",
      sectionSubtitle: "Um panorama das linguagens de programação, frameworks, serviços em nuvem e ambientes de implantação em produção com os quais trabalho.",
      categories: {
        programmingLanguages: "Linguagens de Programação",
        frontend: "Frontend",
        backendApis: "Backend e APIs",
        deployment: "Implantação e Distribuição",
        dataInfrastructure: "Dados e Infraestrutura",
        spokenLanguages: "Idiomas Falados",
      },
      spokenAmharic: {
        name: "Amárico (Amharic)",
        proficiency: "Nativo",
        subtitle: "Língua materna · Fluência nativa completa falada e escrita",
      },
      spokenEnglish: {
        name: "Inglês (English)",
        proficiency: "Proficiência Profissional Plena",
        subtitle: "Fluência profissional para escrita técnica e colaboração internacional",
      },
    },
    projects: {
      sectionTitle: "Projetos em Destaque",
      visitProject: "Ver Projeto",
      moreProjects: "Mais projetos",
      viewDetails: "Ver detalhes",
      allTitle: "Todos os projetos",
      allSubtitle: "Sistemas para clientes, produtos em equipe e projetos pessoais: o que cada um faz e com o que foi construído.",
      overview: "Visão geral",
      keyFeatures: "Principais recursos",
      techStack: "Tecnologias",
      role: "Função",
      liveSite: "Site no ar",
      sourceCode: "Código-fonte",
      moreOnGithub: "Mais no GitHub",
      backToProjects: "Todos os projetos",
      deployed: "No ar",
      notDeployed: "Fora do ar",
      openSource: "Código aberto",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "Web App",
          description: "Website institucional para empresa de engenharia de software — apresentando serviços, arquiteturas e soluções digitais inovadoras.",
        },
        {
          title: "Gestão Clínica Lewi Dental",
          tag: "Sistema de Saúde",
          description: "Sistema web abrangente para digitalização operacional e otimização dos processos clínicos e de atendimento odontológico.",
        },
        {
          title: "BITS College",
          tag: "Portal Web",
          description: "Website oficial da Escola de Sistemas e Tecnologia com informações acadêmicas e cursos de engenharia de software.",
        },
        {
          title: "Sheba Extensionz",
          tag: "E-commerce",
          description: "Loja virtual moderna para extensões capilares de luxo, conectando clientes a um design sofisticado.",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "Web App",
          description: "Plataforma odontológica moderna com agendamento online e atendimento ágil aos pacientes.",
        },
        {
          title: "Sistema de Gestão de Chamados",
          tag: "Web App",
          description: "Sistema para monitoramento e resolução eficiente de incidentes entre equipes de engenharia e operações.",
        },
        {
          title: "Bot do banco de provas do BITS",
          tag: "Bot do Telegram",
          description: "Um bot do Telegram que criei para os estudantes do BITS College compartilharem provas anteriores e se ajudarem nos estudos. Ele reúne cada prova e a publica em um canal organizado.",
        },
      ],
    },
    education: {
      sectionTitle: "Formação",
      sectionSubtitle: "Onde estudei, da escola até o curso de engenharia de software.",
      items: [
        {
          period: "2024 — Nov 2029 (previsto)",
          program: "Engenharia de Software",
          description: "Atualmente estudo engenharia de software aqui. Além das aulas, fui líder técnico do GDG on Campus e ministrei laboratórios de programação orientada a objetos como assistente de ensino.",
        },
        {
          period: "11º – 12º ano",
          program: "Ensino médio",
          description: "Concluí aqui o 11º e o 12º ano antes de entrar na faculdade.",
        },
        {
          period: "3º – 10º ano",
          program: "Ensino fundamental e médio",
          description: "Estudei aqui do 3º ao 10º ano.",
        },
      ],
    },
    certificates: {
      sectionTitle: "Prêmios e Certificações",
      sectionSubtitle: "Uma seleção de certificações verificadas e programas acadêmicos concluídos com sucesso.",
      prev: "Certificados anteriores",
      next: "Certificados seguintes",
      items: [
        { title: "Equipe principal do GDG on Campus 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "Fundamentos de Desenvolvimento Android", subtitle: "Udacity" },
        { title: "Inteligência Artificial", subtitle: "Udacity" },
        { title: "Fundamentos de Análise de Dados", subtitle: "Udacity" },
        { title: "Fundamentos de Programação", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "Universidade de Stanford" },
        { title: "ALX - Fundações Profissionais", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "Perguntas Frequentes",
      sectionSubtitle: "Respostas diretas sobre minha trajetória técnica, competências principais, sistemas em produção e disponibilidade.",
      items: [
        {
          question: "Quem é Nathenael Tamirat e qual é seu histórico em engenharia?",
          answer: "Nathenael Tamirat é um engenheiro de software full-stack baseado em Adis Abeba, Etiópia. Ativo desde 2018, é especialista em arquitetar aplicações web de alta performance, sistemas clínicos de saúde e plataformas em nuvem com TypeScript, React e Node.js.",
        },
        {
          question: "Quais sistemas corporativos e em produção Nathenael construiu?",
          answer: "Desenvolveu o sistema completo de gestão para a Lewi Speciality Dental Clinic, colaborou em soluções na Mentor Knowledge Solutions, construiu o portal acadêmico do BITS College e entregou plataformas digitais para escritórios jurídicos.",
        },
        {
          question: "Em quais tecnologias e ferramentas Nathenael é especialista?",
          answer: "Seu domínio técnico inclui TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel e CI/CD.",
        },
        {
          question: "Qual é a sua experiência em liderança comunitária?",
          answer: "Atuou como Technical Lead no Google Developer Groups on Campus BITS College, foi coorganizador do Break The Pattern Tech Summit, conduziu workshops práticos de código e participou do Cursor AI Hackathon Ethiopia.",
        },
        {
          question: "Nathenael está disponível para contratos freelance ou vagas de engenharia?",
          answer: "Sim, Nathenael está ativamente disponível para oportunidades full-stack, projetos freelance e parcerias técnicas internacionais. Entre em contato via e-mail, Telegram ou LinkedIn.",
        },
      ],
    },
    connect: {
      sectionTitle: "Vamos Conversar",
      heading: "Tem um projeto em mente ou deseja colaborar?",
      description: "Estou sempre aberto a novas oportunidades, desenvolvimento de produtos full-stack ou parcerias técnicas. Sinta-se à vontade para entrar em contato.",
      getInTouch: "Fale Comigo",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "Todos os direitos reservados.",
      craftedWith: "Desenvolvido com",
    },
  },

  ko: {
    nav: {
      skipToContent: "본문 바로가기",
      toggleTheme: "테마 전환",
      selectLanguage: "언어 변경",
      home: "홈",
      views: "회 조회",
      notFound: "존재하지 않는 페이지입니다.",
    },
    hero: {
      availableForWork: "프로젝트 및 협업 가능",
      role: "소프트웨어 엔지니어 & 풀스택 개발자",
      bioP1: "안녕하세요, 나타나엘 타미라트(Nathenael Tamirat)입니다. 혁신적인 아이디어를 실용적인 디지털 솔루션으로 구현하는 소프트웨어 엔지니어링에 열정을 쏟고 있습니다. 2018년 학교에서 HTML, CSS, JavaScript를 접하며 개발에 입문하였으며, 웹의 작동 원리에 대한 호기심으로 시작된 여정은 견고한 소프트웨어 개발에 대한 깊은 열정으로 성장했습니다.",
      bioP2: "현재 저는 기술 역량을 강화하고 실사용자 중심의 실전 프로젝트를 구축하며, 기술을 통해 현실 세계의 문제를 해결하는 데 집중하고 있습니다. 자체 소프트웨어 기업 창업을 목표로 다양한 프로덕트를 개발하고 동료들과 협업하며 지속적으로 성장해 나가고 있습니다.",
    },
    experience: {
      sectionTitle: "경력 및 실무 경험",
      viewProof: "작업 증빙 보기",
      visitLewi: "Lewi 치과 시스템 방문",
      items: [
        {
          role: "프리랜서 소프트웨어 개발자",
          company: "개인 사업",
          locationOrType: "하이브리드",
          duration: "2026년 8월 — 현재 · 3개월",
          description: "Lewi 전문 치과 클리닉을 위한 통합 치과 관리 시스템을 개발하여, 일상 진료 운영 및 환자 케어 프로세스를 간소화하도록 맞춤 제작된 중앙 집중식 웹 플랫폼에 임상, 행정 및 운영 워크플로우를 디지털화했습니다.",
        },
        {
          role: "소프트웨어 엔지니어",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "인턴십 · 에티오피아 아디스아바바 · 하이브리드",
          duration: "2026년 7월 — 현재 · 4개월",
          description: "애자일 개발 팀과 협업하여 엔터프라이즈급 프로덕션 웹 애플리케이션을 구축하고 안정적인 디지털 소프트웨어 솔루션을 구현했습니다.",
        },
        {
          role: "교육 조교 (Teaching Assistant)",
          company: "객체지향 프로그래밍 (OOP) 실습실",
          locationOrType: "실습 지도 · 온사이트",
          duration: "2026년 3월 — 2026년 7월 · 5개월",
          description: "객체지향 프로그래밍(OOP) 실습 수업을 진행하며 학생들에게 핵심 OOP 개념, 실습 코딩, 디버깅 및 문제 해결 방법을 지도했습니다.",
        },
        {
          role: "테크니컬 리드 (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "에티오피아 아디스아바바 · 온사이트",
          duration: "2025년 9월 — 2026년 9월 · 1년 1개월",
          description: "Google Developer Groups on Campus의 리더로서 기술 워크숍 및 세미나를 기획·주최하고 학생 개발자 커뮤니티 육성을 주도했습니다.",
        },
        {
          role: "프론트엔드 개발자",
          company: "Tamirat Bizuneh Legal Service",
          locationOrType: "에티오피아 아디스아바바",
          duration: "2025년 1월 — 2025년 5월 · 5개월",
          description: "React, Tailwind CSS, TypeScript를 사용하여 변호사들을 위한 5개 이상의 전문 웹사이트를 제작 및 유지보수하여 접근성과 반응성이 뛰어난 인터페이스를 제공했습니다.",
        },
      ],
    },
    events: {
      sectionTitle: "주최 및 주도한 기술 행사",
      sectionSubtitle: "GDG on Campus - BITS College의 테크니컬 리드 및 커뮤니티 이니셔티브로서 기획, 주최, 진행한 개발자 컨퍼런스, 기술 워크숍 및 멘토링 세션입니다.",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "공식 출범 및 웰컴 이벤트",
          role: "테크니컬 리드 & 총괄 기획자",
          description: "BITS College 내 GDG on Campus 개발자 커뮤니티의 공식 출범식과 웰컴 행사를 주최하고 진행했습니다.",
        },
        {
          title: "Break The Pattern — 연합 테크 서밋",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "공동 총괄 주최자",
          description: "대학 개발자 챕터와 기술 기업들이 모여 기조연설, 패널 토론, 네트워킹을 진행한 다각적 테크 서밋을 공동 기획했습니다.",
        },
        {
          title: "실전 코딩 워크숍 & 연구실 멘토링",
          subtitle: "BITS College 컴퓨터 실습실",
          role: "강연자 & 기술 멘토",
          description: "후배 공학도들을 위해 실전 코딩 워크숍, 아키텍처 분석 및 1:1 기술 멘토링 세션을 진행했습니다.",
        },
        {
          title: "Cursor AI 해커톤 에티오피아",
          subtitle: "Innobiz-K × Telebirr × 아디스아바바 대학교",
          role: "참가자 & 협력 개발자",
          description: "아디스아바바에서 개최된 Cursor AI 해커톤에 참가하여 최신 AI 지원 풀스택 개발 워크플로우를 테스트 및 구현했습니다.",
        },
        {
          title: "온라인 기술 세미나 & 산업 웨비나",
          subtitle: "GDG on Campus 온라인 시리즈",
          role: "진행자 & 모더레이터",
          description: "업계 엔지니어링 리더(초청 연사 Abel Hubena)와 함께 실시간 웨비나를 진행하여 진로 및 기술 멘토링을 제공했습니다.",
        },
      ],
    },
    skills: {
      sectionTitle: "보유 기술 및 기술 스택",
      sectionSubtitle: "실제 프로덕션 환경에서 활용하는 프로그래밍 언어, 프레임워크, 클라우드 인프라 및 배포 플랫폼의 상세 개요입니다.",
      categories: {
        programmingLanguages: "프로그래밍 언어",
        frontend: "프론트엔드",
        backendApis: "백엔드 & API",
        deployment: "배포 & 릴리즈 플랫폼",
        dataInfrastructure: "데이터 & 인프라",
        spokenLanguages: "구사 가능 언어",
      },
      spokenAmharic: {
        name: "암하라어 (Amharic)",
        proficiency: "원어민 수준",
        subtitle: "모국어 · 읽기, 쓰기 및 회화 완벽 구사",
      },
      spokenEnglish: {
        name: "영어 (English)",
        proficiency: "비즈니스 실무 영어",
        subtitle: "기술 문서 작성 및 글로벌 팀 협업에 능통한 전문 실무 회화",
      },
    },
    projects: {
      sectionTitle: "주요 프로젝트",
      visitProject: "프로젝트 방문",
      moreProjects: "더 많은 프로젝트",
      viewDetails: "자세히 보기",
      allTitle: "전체 프로젝트",
      allSubtitle: "고객 시스템, 팀 제품, 개인 프로젝트의 기능과 사용 기술을 소개합니다.",
      overview: "개요",
      keyFeatures: "주요 기능",
      techStack: "기술 스택",
      role: "역할",
      liveSite: "라이브 사이트",
      sourceCode: "소스 코드",
      moreOnGithub: "GitHub에서 더 보기",
      backToProjects: "전체 프로젝트",
      deployed: "배포됨",
      notDeployed: "미배포",
      openSource: "오픈 소스",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "웹 애플리케이션",
          description: "소프트웨어 엔지니어링 기업 공식 웹사이트 — 서비스, 아키텍처 및 실전 비즈니스 문제를 해결하는 디지털 솔루션을 소개.",
        },
        {
          title: "Lewi 치과 클리닉 관리 시스템",
          tag: "헬스케어 시스템",
          description: "치과 전문 병원의 예약, 임상 차트, 행정 업무를 디지털화하여 효율적인 진료 운영을 지원하는 종합 플랫폼.",
        },
        {
          title: "BITS College",
          tag: "공식 포털",
          description: "시스템 및 기술 대학 공식 웹사이트로, 소프트웨어 엔지니어링 프로그램 및 입학 정보를 제공.",
        },
        {
          title: "Sheba Extensionz",
          tag: "이커머스",
          description: "프리미엄 럭셔리 헤어 익스텐션 브랜드의 디지털 스토어로 우아한 쇼핑 경험을 선사.",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "웹 애플리케이션",
          description: "환자가 쉽게 접근할 수 있는 온라인 예약 및 안내 기능을 갖춘 모던 덴탈 케어 웹 플랫폼.",
        },
        {
          title: "이슈 및 결함 관리 시스템",
          tag: "웹 애플리케이션",
          description: "엔지니어링 팀 전반의 버그 추적, 업무 처리 및 생산성 최적화를 지원하는 시스템.",
        },
        {
          title: "BITS 기출문제 은행 봇",
          tag: "Telegram 봇",
          description: "BITS College 학생들이 기출문제를 공유하며 서로의 공부를 도울 수 있도록 만든 Telegram 봇입니다. 수집한 시험 자료를 정리된 하나의 채널에 게시합니다.",
        },
      ],
    },
    education: {
      sectionTitle: "학력",
      sectionSubtitle: "초등학교부터 소프트웨어 공학 전공까지의 학업 과정입니다.",
      items: [
        {
          period: "2024 — 2029년 11월 (예정)",
          program: "소프트웨어 공학",
          description: "현재 이곳에서 소프트웨어 공학을 공부하고 있습니다. 학업과 함께 GDG on Campus 테크니컬 리드를 맡았고, 조교로서 객체 지향 프로그래밍 실습을 가르쳤습니다.",
        },
        {
          period: "11 – 12학년",
          program: "고등학교",
          description: "대학 입학 전 이곳에서 11학년과 12학년을 마쳤습니다.",
        },
        {
          period: "3 – 10학년",
          program: "초등 및 중등학교",
          description: "이곳에서 3학년부터 10학년까지 공부했습니다.",
        },
      ],
    },
    certificates: {
      sectionTitle: "수상 내역 및 공인 인증",
      sectionSubtitle: "이수한 공인 전문 인증 및 학술 교육 프로그램 모음입니다.",
      prev: "이전 인증서",
      next: "다음 인증서",
      items: [
        { title: "GDG on Campus 코어 팀 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "안드로이드 개발자 핵심 기초", subtitle: "Udacity" },
        { title: "인공지능 (AI) 전문가 인증", subtitle: "Udacity" },
        { title: "데이터 분석 기초 과정", subtitle: "Udacity" },
        { title: "프로그래밍 기초", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "스탠퍼드 대학교" },
        { title: "ALX - 프로페셔널 파운데이션", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "자주 묻는 질문 (FAQ)",
      sectionSubtitle: "기술적 배경, 핵심 역량, 프로덕션 시스템 구축 경험 및 협업 가능 여부에 대한 답변입니다.",
      items: [
        {
          question: "Nathenael Tamirat은 어떤 소프트웨어 엔지니어인가요?",
          answer: "에티오피아 아디스아바바 기반의 풀스택 소프트웨어 엔지니어입니다. 2018년 개발을 시작하여 TypeScript, React, Next.js, Node.js를 기반으로 고성능 웹 애플리케이션, 의료 클리닉 관리 시스템, 클라우드 서비스를 설계·구축하고 있습니다.",
        },
        {
          question: "주요 개발 및 프로덕션 프로젝트 이력은 무엇인가요?",
          answer: "Lewi 치과 전문 클리닉의 종합 통합 관리 시스템을 설계 및 런칭하였고, Mentor Knowledge Solutions의 엔지니어링 솔루션 개발, BITS College 공식 포털 구축, 법률 법인 웹 플랫폼 등을 성공적으로 완수했습니다.",
        },
        {
          question: "주로 사용하는 기술 스택과 인프라는 무엇인가요?",
          answer: "TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Hono, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Docker, AWS, GCP, Vercel, CI/CD 자동화 파이프라인 등을 전문적으로 다룹니다.",
        },
        {
          question: "기술 커뮤니티 리더십 경험은 어떠한가요?",
          answer: "Google Developer Groups on Campus BITS College에서 테크니컬 리드(Technical Lead)를 역임하였으며, Break The Pattern 테크 서밋 공동 주최, 실습 워크숍 진행, Cursor AI Hackathon Ethiopia 참가 등의 활동을 이어왔습니다.",
        },
        {
          question: "새로운 프로젝트 의뢰나 채용 포지션 제안이 가능한가요?",
          answer: "네, 풀스택 엔지니어 포지션, 프리랜서 프로젝트, 기술 파트너십 제안을 적극 환영합니다. 이메일, Telegram, LinkedIn을 통해 직접 문의하실 수 있습니다.",
        },
      ],
    },
    connect: {
      sectionTitle: "함께 협업하기",
      heading: "새로운 프로젝트 아이디어가 있거나 기술 협업을 원하시나요?",
      description: "새로운 기회, 풀스택 제품 개발 및 기술 파트너십에 대해 언제든 열려 있습니다. 편하게 연락해 주세요.",
      getInTouch: "문의하기",
      telegram: "Telegram",
      linkedin: "LinkedIn",
    },
    footer: {
      rights: "All rights reserved.",
      craftedWith: "제작 기술:",
    },
  },

  am: {
    nav: {
      skipToContent: "ወደ ዋናው ይዘት ይለፉ",
      toggleTheme: "ገጽታ ይቀይሩ",
      selectLanguage: "ቋንቋ ይምረጡ",
      home: "መነሻ",
      views: "እይታዎች",
      notFound: "ይህ ገጽ የለም።",
    },
    hero: {
      availableForWork: "ለስራ ክፍት",
      role: "የሶፍትዌር መሃንዲስ እና የሙሉ-ስታክ አልሚ",
      bioP1: "ሰላም፣ ናትናኤል ታምራት እባላለሁ። ሃሳቦችን ወደ ተግባራዊ መፍትሄዎች የሚቀይሩ ሶፍትዌሮችን በመገንባት ከፍተኛ ፍላጎት አለኝ። ወደ ሶፍትዌር አልሚነት የጀመርኩት ጉዞ በ2018 ዓ.ም በትምህርት ቤት ውስጥ HTML፣ CSS እና JavaScript ከተዋወቅኩበት ጊዜ ጀምሮ ነው። ድረ-ገጾች እንዴት እንደሚሰሩ በመጠየቅ የተጀመረው ጉጉት ቀስ በቀስ ወደ ጥልቅ የሶፍትዌር ምህንድስና ፍቅር አድጓል።",
      bioP2: "ዛሬ ላይ ችሎታዬን በማዳበር፣ በእውነተኛው ዓለም ላይ ተጨባጭ ለውጥ የሚያመጡ ፕሮጀክቶችን በመገንባት እና ቴክኖሎጂ የዕለት ተዕለት ችግሮችን እንዴት መፍታት እንደሚችል በመመርመር ላይ አተኩራለሁ። ምርቶችን በማበልፀግ፣ ከሌሎች ጋር በመተባበር እና በየጊዜው ራሴን በማሻሻል የራሴን የሶፍትዌር ኩባንያ ለማቋቋም እየሰራሁ እገኛለሁ።",
    },
    experience: {
      sectionTitle: "የስራ ልምድ",
      viewProof: "የስራ ማስረጃ ይመልከቱ",
      visitLewi: "የሌዊ የጥርስ ሲስተም ይጎብኙ",
      items: [
        {
          role: "የግል ነፃ የሶፍትዌር አልሚ",
          company: "በግል ተቀጣሪ",
          locationOrType: "ድብልቅ (Hybrid)",
          duration: "ነሐሴ 2026 — አሁን · 3 ወራት",
          description: "ለሌዊ የጥርስ ህክምና ክሊኒክ የተሟላ የክሊኒክ አስተዳደር ስርዓት በማበልፀግ፣ ክሊኒካዊ፣ አስተዳደራዊ እና ዕለታዊ የስራ ሂደቶችን በአንድ ማዕከላዊ የድረ-ገጽ መድረክ ላይ በማካተት ታካሚዎችን በተሻለ ሁኔታ ማስተናገድ የሚያስችል ሲስተም ገንብቻለሁ።",
        },
        {
          role: "የሶፍትዌር መሃንዲስ",
          company: "Mentor Knowledge Solutions PLC",
          locationOrType: "ልምምድ · አዲስ አበባ፣ ኢትዮጵያ · ድብልቅ",
          duration: "ሐምሌ 2026 — አሁን · 4 ወራት",
          description: "በተግባራዊ የሶፍትዌር ምህንድስና መፍትሄዎች ላይ በመሳተፍ፣ ዘመናዊ የድር መተግበሪያዎችን በማዘጋጀት እና በአጃይል ቡድኖች ውስጥ በመተባበር አስተማማኝ ዲጂታል መፍትሄዎችን መገንባት።",
        },
        {
          role: "ረዳት መምህር (Teaching Assistant)",
          company: "የኦብጀክት-ኦሪየንትድ ፕሮግራሚንግ (OOP) ላብራቶሪ",
          locationOrType: "የላብራቶሪ ማስተማር · በቦታው",
          duration: "መጋቢት 2026 — ሐምሌ 2026 · 5 ወራት",
          description: "የኦብጀክት-ኦሪየንትድ ፕሮግራሚንግ (OOP) የላብራቶሪ ክፍለ ጊዜዎችን በማስተማር፣ ተማሪዎችን በዋና የOOP መርሆዎች፣ በተግባራዊ ኮዲንግ እና በችግር አፈታት ላይ መምራት።",
        },
        {
          role: "ቴክኒካል መሪ (Technical Lead)",
          company: "GDG on Campus - BITS College",
          locationOrType: "አዲስ አበባ፣ ኢትዮጵያ · በቦታው",
          duration: "መስከረም 2025 — መስከረም 2026 · 1 ዓመት ከ1 ወር",
          description: "ከባልደረቦች ጋር በመተባበር የቴክኒክ አውደ ጥናቶችን እና ዝግጅቶችን በማዘጋጀት እንዲሁም የሶፍትዌር ልማት ተነሳሽነቶችን በመምራት የተማሪዎችን አቅም ማጎልበት።",
        },
        {
          role: "የፊት-ለፊት አልሚ (Frontend Developer)",
          company: "ታምራት ብዙነህ የህግ አገልግሎት",
          locationOrType: "አዲስ አበባ፣ ኢትዮጵያ",
          duration: "ጥር 2025 — ግንቦት 2025 · 5 ወራት",
          description: "React፣ Tailwind CSS እና TypeScript በመጠቀም ለህግ ባለሙያዎች ከ5 በላይ ዘመናዊ እና ምቹ የሆኑ የፖርትፎሊዮ ድረ-ገጾችን በመገንባትና በማስተዳደር ሰርቻለሁ።",
        },
      ],
    },
    events: {
      sectionTitle: "ያዘጋጀኋቸው እና የመራኋቸው ዝግጅቶች",
      sectionSubtitle: "በGDG on Campus - BITS College እና በማህበረሰብ ተነሳሽነቶች ውስጥ እንደ ቴክኒካል መሪ ያዘጋጀኋቸው፣ ያስተናገድኳቸው እና የመራኋቸው የገንቢዎች ኮንፈረንሶች፣ የኮዲንግ አውደ ጥናቶች እና ዝግጅቶች።",
      items: [
        {
          title: "Google Developer Groups on Campus — BITS College",
          subtitle: "ይፋዊ የማስጀመሪያ እና አቀባበል ፕሮግራም",
          role: "ቴክኒካል መሪ እና አዘጋጅ",
          description: "በBITS College ውስጥ የGDG on Campus ክለብን 'መገናኘት፣ መማር እና ማበልፀግ' በሚል መሪ ቃል ይፋዊ የማስጀመሪያ እና የአቀባበል ዝግጅትን ማዘጋጀት እና ማስተናገድ።",
        },
        {
          title: "Break The Pattern — የጋራ የቴክኖሎጂ ጉባኤ",
          subtitle: "BITS × HiLCoE × Notion × Dala Studio",
          role: "ዋና አስተባባሪ",
          description: "የዩኒቨርሲቲ ክለቦችን እና የቴክኖሎጂ ኩባንያዎችን በማሰባሰብ የገንቢዎች ጉባኤን፣ የፓናል ውይይቶችን እና የኔትወርክ መድረኮችን በጋራ ማዘጋጀት።",
        },
        {
          title: "ተግባራዊ የኮዲንግ አውደ ጥናት እና የላብራቶሪ ስልጠና",
          subtitle: "የBITS College ኮምፒውተር ላብራቶሪ",
          role: "አቅራቢ እና ቴክኒካል አማካሪ",
          description: "ለጀማሪ መሃንዲስ ተማሪዎች ተግባራዊ የኮዲንግ ስልጠናዎችን፣ የስርዓት ግንባታ ማሳያዎችን እና የልምድ ልውውጥ ክፍለ-ጊዜዎችን መስጠት።",
        },
        {
          title: "የCursor AI ሀካቶን ኢትዮጵያ",
          subtitle: "Innobiz-K × ቴሌብር × አዲስ አበባ ዩኒቨርሲቲ",
          role: "ተሳታፊ እና አልሚ",
          description: "በአዲስ አበባ በተካሄደው የቀዳሚው የCursor AI ሀካቶን ላይ ከሌሎች መሃንዲሶች ጋር በመተባበር በAI የሚታገዙ የሙሉ-ስታክ አሰራሮችን መገንባት እና መሞከር።",
        },
        {
          title: "የኦንላይን የቴክኖሎጂ ውይይቶች እና ዌቢናሮች",
          subtitle: "የGDG on Campus የኦንላይን ተከታታይ ዝግጅቶች",
          role: "አወያይ እና አዘጋጅ",
          description: "ከኢንዱስትሪው አንጋፋ መሃንዲሶች (ከእንግዳ አቅራቢ አቤል ሁበና ጋር) የቀጥታ ዌቢናሮችን በማዘጋጀት የሙያ እና የቴክኒክ ምክሮችን ማጋራት።",
        },
      ],
    },
    skills: {
      sectionTitle: "ክህሎቶች እና ቴክኖሎጂዎች",
      sectionSubtitle: "ስራዎችን ለማከናወን የምጠቀምባቸው የፕሮግራሚንግ ቋንቋዎች፣ ፍሬምዎርኮች፣ የክላውድ አገልግሎቶች እና የማሰማሪያ መድረኮች ዝርዝር።",
      categories: {
        programmingLanguages: "የፕሮግራሚንግ ቋንቋዎች",
        frontend: "የፊት-ለፊት ቴክኖሎጂዎች (Frontend)",
        backendApis: "የጀርባ ቴክኖሎጂዎች እና APIs",
        deployment: "ማሰማሪያ እና ማሰራጫ",
        dataInfrastructure: "መረጃ እና የመሰረተ-ልማት አውታር",
        spokenLanguages: "የመግባቢያ ቋንቋዎች",
      },
      spokenAmharic: {
        name: "አማርኛ (Amharic)",
        proficiency: "አፍ መፍቻ ቋንቋ (Native)",
        subtitle: "የእናት ቋንቋ · በመናገር እና በመጻፍ የተሟላ የተፈጥሮ ክህሎት",
      },
      spokenEnglish: {
        name: "እንግሊዝኛ (English)",
        proficiency: "ከፍተኛ የሙያ ብቃት",
        subtitle: "ለቴክኒካዊ ጽሁፎች እና ለአለም አቀፍ ትብብር ሙሉ የስራ ብቃት",
      },
    },
    projects: {
      sectionTitle: "ተለይተው የቀረቡ ፕሮጀክቶች",
      visitProject: "ፕሮጀክቱን ይመልከቱ",
      moreProjects: "ተጨማሪ ፕሮጀክቶች",
      viewDetails: "ዝርዝሩን ይመልከቱ",
      allTitle: "ሁሉም ፕሮጀክቶች",
      allSubtitle: "የደንበኛ ሲስተሞች፣ የቡድን ምርቶች እና የግል ፕሮጀክቶች፦ እያንዳንዱ ምን እንደሚሰራ እና በምን እንደተገነባ።",
      overview: "አጠቃላይ እይታ",
      keyFeatures: "ዋና ዋና ባህሪያት",
      techStack: "የተጠቀምኩባቸው ቴክኖሎጂዎች",
      role: "ሚና",
      liveSite: "ድረ-ገጹን ይክፈቱ",
      sourceCode: "ምንጭ ኮድ",
      moreOnGithub: "ተጨማሪ በ GitHub",
      backToProjects: "ሁሉም ፕሮጀክቶች",
      deployed: "ስራ ላይ የዋለ",
      notDeployed: "ስራ ላይ ያልዋለ",
      openSource: "ክፍት ምንጭ",
      nda: "NDA",
      items: [
        {
          title: "YOM Technology",
          tag: "የድር መተግበሪያ",
          description: "ለሶፍትዌር ምህንድስና ድርጅት የተሰራ የኩባንያ ድረ-ገጽ — አገልግሎቶችን፣ መፍትሄዎችን እና ዘመናዊ ዲጂታል አሰራሮችን ያሳያል።",
        },
        {
          title: "የሌዊ የጥርስ ክሊኒክ አስተዳደር ስርዓት",
          tag: "የጤና አጠባበቅ ስርዓት",
          description: "የታካሚ ቀጠሮዎችን፣ የህክምና መዛግብትን እና አስተዳደራዊ ስራዎችን በአንድ ላይ የሚያስተዳድር ዘመናዊ የድር መድረክ።",
        },
        {
          title: "BITS College",
          tag: "የትምህርት ተቋም ድረ-ገጽ",
          description: "የሲስተምስ እና ቴክኖሎጂ ኮሌጅ ይፋዊ ድረ-ገጽ፣ የሶፍትዌር ምህንድስና እና የአይቲ ትምህርት መረጃዎችን ያቀርባል።",
        },
        {
          title: "Sheba Extensionz",
          tag: "የኤሌክትሮኒክስ ንግድ (E-commerce)",
          description: "ለከፍተኛ ጥራት የጸጉር ውጤቶች የተዘጋጀ የኦንላይን መደብር፣ ደንበኞችን ከብራንዱ ጋር የሚያገናኝ ማራኪ መድረክ።",
        },
        {
          title: "Nahom Dental Clinic",
          tag: "የድር መተግበሪያ",
          description: "የታካሚዎችን የኦንላይን ቀጠሮ እና ግንኙነት የሚያቀላጥፍ ዘመናዊ የጥርስ ህክምና መድረክ።",
        },
        {
          title: "የጉዳዮች አስተዳደር ስርዓት",
          tag: "የድር መተግበሪያ",
          description: "በምህንድስና ቡድኖች ውስጥ ቴክኒካዊ ችግሮችን ለመከታተል፣ ለማስተዳደር እና በፍጥነት ለመፍታት የሚያስችል ስርዓት።",
        },
        {
          title: "የ BITS ፈተና ባንክ ቦት",
          tag: "የቴሌግራም ቦት",
          description: "የ BITS College ተማሪዎች ያለፉ ፈተናዎችን እንዲያጋሩ እና በጥናት እንዲረዳዱ የሰራሁት የቴሌግራም ቦት ነው። እያንዳንዱን ፈተና ሰብስቦ በአንድ የተደራጀ ቻናል ላይ ይለጥፋል።",
        },
      ],
    },
    education: {
      sectionTitle: "ትምህርት",
      sectionSubtitle: "ከአንደኛ ደረጃ ትምህርት ቤት እስከ ሶፍትዌር ምህንድስና ድረስ የተማርኩባቸው ቦታዎች።",
      items: [
        {
          period: "2024 — ኅዳር 2029 (የሚጠበቅ)",
          program: "ሶፍትዌር ምህንድስና",
          description: "በአሁኑ ጊዜ እዚህ ሶፍትዌር ምህንድስና እየተማርኩ ነው። ከትምህርቴ ጎን ለጎን የ GDG on Campus ቴክኒካል መሪ ሆኜ ሰርቻለሁ፤ እንዲሁም በረዳት መምህርነት የ Object-Oriented Programming ላብራቶሪ አስተምሬያለሁ።",
        },
        {
          period: "11ኛ – 12ኛ ክፍል",
          program: "ሁለተኛ ደረጃ ትምህርት ቤት",
          description: "ኮሌጅ ከመግባቴ በፊት 11ኛ እና 12ኛ ክፍልን እዚህ አጠናቅቄያለሁ።",
        },
        {
          period: "3ኛ – 10ኛ ክፍል",
          program: "አንደኛና ሁለተኛ ደረጃ ትምህርት ቤት",
          description: "ከ3ኛ እስከ 10ኛ ክፍል እዚህ ተምሬያለሁ።",
        },
      ],
    },
    certificates: {
      sectionTitle: "ሽልማቶች እና ሰርተፊኬቶች",
      sectionSubtitle: "የተረጋገጡ ሰርተፊኬቶች እና የተጠናቀቁ የትምህርት ፕሮግራሞች ስብስብ።",
      prev: "ቀደም ሲል ያሉ ሰርተፊኬቶች",
      next: "ቀጣይ ሰርተፊኬቶች",
      items: [
        { title: "የ GDG on Campus ዋና ቡድን 2025–2026", subtitle: "Google Developer Group · BITS College" },
        { title: "የአንድሮይድ ልማት መሰረታዊያን", subtitle: "Udacity" },
        { title: "አርቴፊሻል ኢንተለጀንስ (AI)", subtitle: "Udacity" },
        { title: "የመረጃ ትንተና መሰረታዊያን", subtitle: "Udacity" },
        { title: "የፕሮግራሚንግ መሰረታዊያን", subtitle: "Udacity" },
        { title: "Code in Place", subtitle: "ስታንፎርድ ዩኒቨርሲቲ" },
        { title: "ALX - ሙያዊ ፋውንዴሽን", subtitle: "ALX" },
      ],
    },
    faq: {
      sectionTitle: "ተደጋግመው የሚጠየቁ ጥያቄዎች",
      sectionSubtitle: "ስለ ቴክኒካል ልምዴ፣ ዋና ዋና የሙያ ብቃቶቼ፣ የገነባኋቸው ሲስተሞች እና ለስራ ዝግጁነቴ የቀረቡ ቀጥተኛ ምላሾች።",
      items: [
        {
          question: "ናጠናኤል ታምራት ማነው? የሙያ ልምዱስ ምን ይመስላል?",
          answer: "ናጠናኤል ታምራት አዲስ አበባ ውስጥ የሚሰራ የሙሉ-ስታክ (Full-Stack) የሶፍትዌር መሃንዲስ ነው። ከ2018 ጀምሮ የኮዲንግ ጉዞውን የጀመረ ሲሆን፣ በTypeScript፣ React፣ Next.js እና Node.js ፈጣን እና አስተማማኝ የድር መተግበሪያዎችን እና የህክምና አስተዳደር ሲስተሞችን በመገንባት ላይ ያተኩራል።",
        },
        {
          question: "ናጠናኤል የገነባቸው ዋና ዋና ፕሮጀክቶች እና ሲስተሞች የትኞቹ ናቸው?",
          answer: "ናጠናኤል ለሌዊ ስፔሻሊቲ የጥርስ ክሊኒክ አጠቃላይ የክሊኒክ አስተዳደር ድር ሲስተም ንድፎ የሰራ ሲሆን፣ በMentor Knowledge Solutions ፕሮዳክሽን ሶፍትዌሮችን ሰርቷል፣ የBITS College ይፋዊ የድር ፖርታልን እና ለህግ አገልግሎት ድርጅቶች ዘመናዊ መድረኮችን ገንብቷል።",
        },
        {
          question: "ናጠናኤል በዋናነት የሚጠቀምባቸው የቴክኖሎጂ መሳሪያዎች የትኞቹ ናቸው?",
          answer: "ዋና ቴክኖሎጂዎቹ TypeScript፣ JavaScript፣ Rust፣ SQL፣ React፣ Next.js፣ React Native፣ Tailwind CSS፣ Node.js፣ Express፣ Hono፣ NestJS፣ PostgreSQL፣ MongoDB፣ Redis፣ Supabase፣ Docker፣ AWS፣ GCP፣ Vercel እና CI/CD ያካትታሉ።",
        },
        {
          question: "ናጠናኤል በቴክኖሎጂ ማህበረሰብ ውስጥ ምን አይነት የአመራር ልምድ አለው?",
          answer: "በGoogle Developer Groups on Campus BITS College ውስጥ የቴክኒካል መሪ (Technical Lead) በመሆን አገልግሏል፤ የBreak The Pattern የቴክኖሎጂ ጉባኤን በጋራ አዘጋጅቷል፤ በኮምፒውተር ላብራቶሪ ተግባራዊ ስልጠናዎችን ሰጥቷል፤ እንዲሁም በCursor AI ሃካቶን ተሳትፏል።",
        },
        {
          question: "ናጠናኤል ለአዳዲስ የስራ እድሎች ወይም ፍሪላንስ ስራዎች ዝግጁ ነው?",
          answer: "አዎ፣ ናጠናኤል ለሙሉ-ስታክ ሶፍትዌር ኢንጂነሪንግ ስራዎች፣ ለፍሪላንስ ኮንትራቶች እና ለቴክኒካል አጋርነቶች ሙሉ በሙሉ ዝግጁ ነው። በኢሜይል፣ በቴሌግራም ወይም በLinkedIn በቀጥታ ማግኘት ይችላሉ።",
        },
      ],
    },
    connect: {
      sectionTitle: "እንገናኝ",
      heading: "በአእምሮዎ የያዙት ፕሮጀክት አለ ወይስ አብረን መስራት ይፈልጋሉ?",
      description: "ለአዳዲስ የስራ እድሎች፣ ለሙሉ-ስታክ ምርት ልማት ወይም ለቴክኒካል አጋርነት ለመወያየት ሁልጊዜ ዝግጁ ነኝ። በቀጥታ ሊያገኙኝ ይችላሉ።",
      getInTouch: "ያግኙኝ",
      telegram: "ቴሌግራም",
      linkedin: "ሊንክድኢን",
    },
    footer: {
      rights: "መብቱ በህግ የተጠበቀ ነው።",
      craftedWith: "የተሰራው በ",
    },
  },
};
