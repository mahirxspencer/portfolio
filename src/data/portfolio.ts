export interface ProofPill {
  metric: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  type: string;
  show: boolean; // toggle visibility cleanly
  summary?: string;
  bullets: string[];
  technologies: string[];
  badge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: "AI & Data" | "Full-Stack" | "Systems";
  categories: ("AI & Data" | "Full-Stack" | "Systems")[];
  date: string;
  status: "Completed" | "Production" | "Active" | "In Development";
  summary: string;
  highlights: string[];
  techStack: string[];
  // Links: replace '#' with your actual repository and live URLs when ready
  githubUrl: string; // TODO: Replace '#' with repository URL (e.g., https://github.com/mahirxspencer/repo-name)
  liveUrl?: string; // TODO: Replace '#' with live deployment URL (e.g., https://demo.mahirhossain.com)
  architectureDetails?: {
    systemDesign: string;
    keyChallenge: string;
    engineeringDecisions: string[];
    metricsOrBenchmarks: string[];
  };
}

export interface InProgressProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  techStack: string[];
  description: string;
  show: boolean; // Set to true once pushed to GitHub to display in Engineering Lab
  githubUrl: string; // TODO: Add repository URL when public
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  specialization?: string;
  period: string;
  gpa?: string;
  honors?: string;
  highlights: string[];
  coursework?: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; tag?: string }[];
}

export interface PortfolioData {
  personal: {
    fullName: string;
    shortName: string;
    title: string;
    location: string;
    availableLocations: string[];
    email: string;
    linkedIn: string;
    github: string;
    resumeUrl: string;
    openToRoles: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    proofPills: ProofPill[];
  };
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  inProgressProjects: InProgressProjectItem[];
  skills: SkillCategory[];
  education: EducationItem[];
  terminal: {
    welcomeMessage: string;
    commands: Record<string, string>;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    // CRITICAL: NEVER put a period/dot after "Md"
    fullName: "Md Mahir Hossain",
    shortName: "Mahir Hossain",
    title: "Software Engineer & Applied AI Developer",
    // Easily toggle between primary locations: "Denver, CO" or "New York, NY"
    location: "Denver, CO",
    availableLocations: ["Denver, CO", "New York, NY (Relocation/Remote)"],
    email: "mahirusa03@gmail.com",
    linkedIn: "https://linkedin.com/in/mahirhossain",
    github: "https://github.com/mahirxspencer",
    // Prefixed with the GitHub Pages subpath at build time when NEXT_PUBLIC_BASE_PATH is set
    resumeUrl: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume.pdf`,
    openToRoles: "Open to Full-Time SWE, Applied AI, and Data Engineering roles",
  },

  hero: {
    badge: "Available for High-Impact Engineering Roles",
    headline: "Software Engineer & Applied AI Developer",
    subheadline:
      "Computer Science & Applied Mathematics graduate (Magna Cum Laude, 3.78 GPA) building across the stack—from multi-threaded C network servers and 2.5M-record ETL pipelines to rapid-deployment AI systems and QLoRA fine-tuned LLMs.",
    proofPills: [
      {
        metric: "3.78 GPA",
        label: "Magna Cum Laude",
        context: "8/8 Dean's List Semesters at Stony Brook University",
      },
      {
        metric: "75% VRAM Reduction",
        label: "7B LLaMA-2 Fine-Tuning",
        context: "4-bit QLoRA with zero semantic degradation",
      },
      {
        metric: "2.5M+ Records",
        label: "Election & Geospatial ETL",
        context: "3,000+ jurisdictions processed across multi-year data",
      },
      {
        metric: "Google Code2Career",
        label: "Systems & DSA Mentorship",
        context: "10-week 1:1 engineering mentorship with Google SWE",
      },
    ],
  },

  experiences: [
    {
      id: "kpmg",
      company: "KPMG LLP",
      // CRITICAL TITLE/COMPLIANCE RULE: Official HR job profile is Engineer, Development. NEVER use "Founding Engineer".
      role: "Software Development Engineer (Engineer, Development)",
      location: "Denver, CO",
      period: "Oct 2026 – Present",
      type: "Full-Time",
      show: true, // Easily toggleable in portfolio.ts
      summary:
        "Founding member of a specialized rapid-deployment AI engineering pod within Tax Transformation & Technology, shipping production AI workflows and scalable internal developer tooling.",
      bullets: [
        "Founding engineer in a specialized rapid-deployment AI engineering pod (<1-week sprint cycles) within Tax Transformation & Technology, shipping production AI workflows and scalable internal developer tooling.",
        "Architecting resilient automation workflows, LLM orchestration layers, and internal service utilities adhering strictly to enterprise-grade compliance, security, and scalability benchmarks.",
      ],
      technologies: ["Python", "Applied AI", "FastAPI", "Docker", "Enterprise Architecture", "CI/CD"],
      badge: "Current Role",
    },
    {
      id: "coop-nyu",
      company: "COOP Careers & NYU SPS",
      role: "Data & Analytics Fellow",
      location: "New York, NY",
      period: "Aug 2026 – Dec 2026",
      type: "Fellowship",
      show: true,
      summary:
        "Intensive 200+ hour advanced analytics fellowship executing complex SQL database querying, exploratory data analysis, and predictive business intelligence modeling.",
      bullets: [
        "Execute complex SQL queries (multi-table joins, window functions, CTEs, subqueries, aggregations) and exploratory data analysis (EDA) across structured business databases using SQL and Python (200+ hours of advanced analytics).",
        "Build dynamic KPI dashboards, statistical models, and executive presentations for industry mentors, transforming raw relational datasets into actionable quantitative decisions.",
      ],
      technologies: ["SQL (PostgreSQL/MySQL)", "Python", "pandas", "NumPy", "Data Modeling", "Tableau/BI"],
    },
    {
      id: "queens-college-incubator",
      company: "Tech Incubator at Queens College",
      role: "Web & App Development Intern",
      location: "Queens, NY",
      period: "Jul 2025 – Aug 2025",
      type: "Internship",
      show: true,
      summary:
        "Architected automated OSINT data pipelines and reporting engines while optimizing customer-facing web platforms for high conversion.",
      bullets: [
        "Architected a modular Python OSINT data pipeline integrating Sherlock, EmailRep, and GitHub APIs to automate ingestion and feature extraction.",
        "Built automated HTML and PDF analytical reporting workflows, reducing manual data compilation and research time by 40%.",
        "Enhanced responsive client-facing websites using React, JavaScript, and WordPress, contributing to a 15% increase in online user conversions.",
      ],
      technologies: ["Python", "REST APIs", "React", "JavaScript", "HTML/CSS", "WordPress"],
    },
    {
      id: "sbu-robotics",
      company: "Stony Brook University Robotics Team",
      role: "AI & LLM Developer",
      location: "Stony Brook, NY",
      period: "Jan 2024 – Jun 2024",
      type: "Engineering Lead / Team",
      show: true,
      summary:
        "Engineered domain-specific knowledge ingestion pipelines and quantized open-weights LLMs for low-latency autonomous team support.",
      bullets: [
        "Scraped and parsed 500+ unstructured FAQ records using Python (BeautifulSoup, Requests) into normalized JSON knowledge bases.",
        "Fine-tuned an open-source 7B-parameter LLaMA-2 model using 4-bit QLoRA, cutting GPU VRAM memory footprint by 75% while preserving semantic response accuracy.",
        "Delivered backend inference components and technical documentation projected to resolve 10% of recurring support inquiries autonomously.",
      ],
      technologies: ["Python", "LLaMA-2", "QLoRA", "PyTorch", "Hugging Face", "BeautifulSoup", "JSON ETL"],
    },
    {
      id: "sbu-tutoring",
      company: "Stony Brook Computing Society & Private Tutoring",
      role: "Academic Mentor & CS/Math Tutor",
      location: "Stony Brook, NY",
      period: "Sep 2021 – May 2026",
      type: "Academic & Mentorship",
      show: true,
      summary:
        "Mentored undergraduate peers and students in core computer science systems, algorithms, and advanced collegiate mathematics.",
      bullets: [
        "Mentored 6+ undergraduate peers on algorithms, data structures, OOP principles, and systems debugging.",
        "Tutored high school and college students across Calculus, Linear Algebra, Probability Theory, and Programming in Python and Java.",
      ],
      technologies: ["Algorithms", "Data Structures", "Linear Algebra", "Calculus", "Python", "Java", "C"],
    },
  ],

  projects: [
    {
      id: "eavs-voter-pipeline",
      title: "Political Voter Analysis & ETL Platform",
      tagline: "High-volume data engineering pipeline & geospatial analytics platform processing multi-year election records",
      category: "AI & Data",
      categories: ["AI & Data", "Full-Stack"],
      date: "Sep 2025 – Jan 2026",
      status: "Completed",
      summary:
        "Enterprise-grade geospatial data engineering pipeline and interactive analytics dashboard processing 2.5M+ public Election Administration and Voting Survey (EAVS) records across 3,000+ jurisdictions.",
      highlights: [
        "Built resilient Python ETL pipelines to clean, normalize, and validate 2.5M+ public election records across 3,000+ geographic jurisdictions.",
        "Integrated U.S. Census geospatial datasets via the Census Batch Geocoder API to map demographic metrics to regional FIPS codes.",
        "Designed optimized, indexed MongoDB schemas to accelerate multi-year aggregation queries for voter turnout and ballot rejection metrics.",
        "Collaborated on a React + D3.js dashboard visualizing trends through interactive choropleth maps and responsive time-series charts.",
      ],
      techStack: ["Python", "MongoDB", "React", "D3.js", "Census Geocoder API", "ETL Pipelines", "Pandas"],
      // TODO: Replace '#' with your public repository link (e.g., https://github.com/mahirxspencer/eavs-voter-pipeline)
      githubUrl: "#",
      // TODO: Replace '#' with live demo link if deployed
      liveUrl: "#",
      architectureDetails: {
        systemDesign:
          "Multi-stage pipeline: Raw CSV ingestion -> Schema validation & normalization -> Census Batch Geocoding -> MongoDB Aggregation Layer -> Next.js / D3.js visualization engine.",
        keyChallenge:
          "Handling schema drift, missing geographic keys, and disparate county-level reporting across multi-year federal election surveys without data loss.",
        engineeringDecisions: [
          "Implemented automated anomaly detection on county turnout ratios to catch reporting errors pre-database ingestion.",
          "Utilized compound indexing on (state_fips, year, metric_id) in MongoDB, cutting query latency from ~1.8s down to <65ms.",
          "Engineered client-side TopoJSON rendering in D3.js with SVG zoom/pan controls to maintain 60 FPS interactions on dense geographic maps.",
        ],
        metricsOrBenchmarks: [
          "2,500,000+ validated records",
          "3,000+ U.S. county jurisdictions indexed",
          "<65ms MongoDB query response time with compound indices",
        ],
      },
    },
    {
      id: "financial-ml-pipeline",
      title: "Market Trend & Financial Time-Series ML Pipeline",
      tagline: "Leak-free directional movement classification engine and containerized quantitative dashboard",
      category: "AI & Data",
      categories: ["AI & Data"],
      date: "May 2025 – Jun 2025",
      status: "Completed",
      summary:
        "Production-grade, leak-free machine learning classification pipeline predicting next-day equity directional movements with rigorous expanding-window cross-validation and Dockerized Streamlit deployment.",
      highlights: [
        "Analyzed 5+ years of historical OHLCV market data and engineered 10+ quantitative indicators (RSI, MACD, moving averages, momentum signals, rolling volatility).",
        "Enforced strict chronological train/test splits and expanding-window cross-validation to eliminate look-ahead bias and data leakage.",
        "Tuned and benchmarked Logistic Regression, Random Forest, and Gradient Boosting models via ROC-AUC, F1-score, and precision/recall trade-offs.",
        "Containerized the inference workflow in Docker and deployed an interactive Streamlit dashboard for real-time model evaluation.",
      ],
      techStack: ["Python", "scikit-learn", "pandas", "NumPy", "Docker", "Streamlit", "Quantitative Finance"],
      // TODO: Replace '#' with your public repository link (e.g., https://github.com/mahirxspencer/financial-ml-pipeline)
      githubUrl: "#",
      liveUrl: "#",
      architectureDetails: {
        systemDesign:
          "Time-series ingestion -> Chronological feature store -> Rolling window transformer -> Ensemble classifier -> Dockerized inference microservice.",
        keyChallenge:
          "Preventing subtle look-ahead bias and survivorship bias common in financial feature engineering (e.g., standardizing across the entire dataset instead of strictly historical windows).",
        engineeringDecisions: [
          "Built custom scikit-learn TimeSeriesSplit pipelines where feature normalization parameters (mean/std) were fit exclusively on train windows.",
          "Engineered volatility-adjusted momentum indicators that prevent false positives during high-kurtosis market regimes.",
          "Packaged runtime into a lightweight 180MB alpine-based Docker image for isolated, reproducible backtesting.",
        ],
        metricsOrBenchmarks: [
          "5+ years of daily OHLCV equity bars",
          "10+ engineered quantitative alpha signals",
          "Strict 0% look-ahead bias verified by temporal isolation unit tests",
        ],
      },
    },
    {
      id: "tcp-game-server",
      title: "Multi-Threaded TCP Game Server",
      tagline: "High-performance POSIX C network server with custom binary packet protocol and zero-leak memory audit",
      category: "Systems",
      categories: ["Systems"],
      date: "May 2025 – Jun 2025",
      status: "Completed",
      summary:
        "Low-level concurrent network engine engineered from scratch in ANSI C, featuring custom framed binary protocol, thread-per-client POSIX architecture, and strict Valgrind memory leak verification.",
      highlights: [
        "Built a real-time TCP game server in C implementing a custom binary/packet protocol for low-latency client-server communication.",
        "Engineered a thread-per-client concurrency architecture using POSIX Threads (pthreads) and synchronized shared game state via fine-grained mutex locks.",
        "Stress-tested concurrent connections and audited with Valgrind and GDB to verify zero memory leaks and zero file descriptor leaks.",
        "Designed clean shutdown signal handlers (SIGINT/SIGTERM) ensuring graceful socket closures, pthread joining, and resource reclamation.",
      ],
      techStack: ["C", "POSIX Threads", "TCP/IP Sockets", "Linux (Ubuntu)", "Valgrind", "GDB", "Make"],
      // TODO: Replace '#' with your public repository link (e.g., https://github.com/mahirxspencer/tcp-game-server)
      githubUrl: "#",
      architectureDetails: {
        systemDesign:
          "Master listener thread -> Accept socket loop -> Worker thread pool / thread-per-client with pthread_create -> Thread-safe state synchronization -> Non-blocking I/O.",
        keyChallenge:
          "Preventing race conditions on global game state (player coordinates, scoreboard, session state) while avoiding mutex lock contention under high concurrent client packet rates.",
        engineeringDecisions: [
          "Separated global read-heavy state from per-client write state using read-write locks (`pthread_rwlock_t`), minimizing lock blocking during client broadcasts.",
          "Implemented deterministic packet framing with length-prefixed headers and CRC checksums to prevent TCP stream fragmentation errors.",
          "Rigorous Valgrind Memcheck and Helgrind test suites executed under 100+ simulated concurrent client bots to guarantee zero memory leaks and zero race conditions.",
        ],
        metricsOrBenchmarks: [
          "0 Valgrind memory leaks detected (clean heap block check)",
          "0 file descriptor leaks on client disconnects",
          "Sub-millisecond packet round-trip dispatch latency in C",
        ],
      },
    },
    {
      id: "reddit-style-forum",
      title: "Reddit-Style Forum Web Platform",
      tagline: "Full-stack community discussion system with linear-time nested comment threading and Jest test suite",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      date: "Sep 2024 – Jan 2025",
      status: "Completed",
      summary:
        "Scalable social discussion web platform engineered with React, Node.js, Express, and MongoDB, featuring an optimized linear-time comment-tree recursion algorithm and comprehensive integration testing.",
      highlights: [
        "Engineered REST API endpoints and structured MongoDB document schemas for communities, posts, votes, and nested comment trees.",
        "Designed an optimized linear-time comment-threading and pagination algorithm, eliminating nested database query bottlenecks for deep discussion trees.",
        "Wrote comprehensive unit and integration tests using Jest and React Testing Library, reducing code regressions by 30%.",
        "Implemented secure JWT authentication, session handling, upvoting algorithms, and sub-community routing.",
      ],
      techStack: ["React", "Node.js", "Express", "MongoDB", "Jest", "React Testing Library", "REST APIs", "Tailwind CSS"],
      // TODO: Replace '#' with your public repository link (e.g., https://github.com/mahirxspencer/reddit-style-forum)
      githubUrl: "#",
      liveUrl: "#",
      architectureDetails: {
        systemDesign:
          "React Single Page Application -> Express REST API -> MongoDB Atlas -> JWT Session Validation -> Linear tree builder algorithm.",
        keyChallenge:
          "Naively fetching nested comments via recursive database queries produces an O(N) database round-trip disaster. The system needed flat retrieval with in-memory graph reconstruction.",
        engineeringDecisions: [
          "Stored comment records with parentId references; queried all post comments in a single indexed query and reconstructed the tree in O(C) memory using a hash map.",
          "Utilized optimistic UI updates for upvoting and bookmarking, delivering instant client feedback while queueing backend sync.",
          "Integrated 45+ Jest unit and end-to-end integration tests covering edge cases: orphaned comments, circular mentions, and auth token expiration.",
        ],
        metricsOrBenchmarks: [
          "O(N) single-pass comment tree reconstruction",
          "30% reduction in regression incidents through Jest/RTL coverage",
          "<100ms API response time across community feeds",
        ],
      },
    },
  ],

  // Optional "Upcoming / Engineering Lab" Projects (hidden by default until show: true is set)
  inProgressProjects: [
    {
      id: "soccer-spatial-xt",
      title: "Soccer Spatial Analytics / Expected Threat (xT) Engine",
      tagline: "Spatial pitch-value modeling quantifying ball progression and off-ball passing threat",
      category: "AI & Data / Quant",
      techStack: ["Python", "Markov Chains", "StatsBomb Data", "NumPy", "Matplotlib"],
      description:
        "Bilinear spatial grid discretization of soccer pitches to calculate transition probability matrices and Expected Threat (xT) values from open-play event streams.",
      show: false, // Set to true to display in the Engineering Lab section
      githubUrl: "#",
    },
    {
      id: "nyc-real-estate-monte-carlo",
      title: "NYC Real Estate Monte Carlo Simulator",
      tagline: "Stochastic rent-vs-buy and multi-family cash-flow simulation engine",
      category: "Quant & Simulation",
      techStack: ["Python", "TypeScript", "Stochastic Simulation", "NumPy"],
      description:
        "Simulates multi-decade wealth paths comparing NYC co-ops/condos vs. Long Island single-family homes under SALT deduction caps, property tax variance, and stochastic interest-rate paths.",
      show: false, // Set to true to display in the Engineering Lab section
      githubUrl: "#",
    },
    {
      id: "hybrid-search-bm25-hnsw",
      title: "From-Scratch Hybrid Search Engine (BM25 + HNSW)",
      tagline: "Custom retrieval engine combining sparse lexical scoring with dense vector approximate nearest neighbors",
      category: "Systems & Information Retrieval",
      techStack: ["C++ / Python", "BM25", "HNSW", "Vector Embeddings", "Reciprocal Rank Fusion"],
      description:
        "Implements inverted index lexical scoring with Hierarchical Navigable Small World (HNSW) graph indexing and reciprocal rank fusion for sub-10ms hybrid search.",
      show: false, // Set to true to display in the Engineering Lab section
      githubUrl: "#",
    },
  ],

  skills: [
    {
      title: "Languages",
      skills: [
        { name: "Python", tag: "Primary" },
        { name: "Java", tag: "Core" },
        { name: "JavaScript", tag: "Web" },
        { name: "TypeScript", tag: "Web" },
        { name: "C", tag: "Systems" },
        { name: "SQL (PostgreSQL, MySQL)", tag: "Data" },
        { name: "R", tag: "Stats" },
        { name: "MATLAB", tag: "Math" },
        { name: "HTML / CSS", tag: "UI" },
        { name: "Bash", tag: "DevOps" },
      ],
    },
    {
      title: "AI, ML & Data Engineering",
      skills: [
        { name: "LLaMA-2 / LLM Fine-Tuning", tag: "GenAI" },
        { name: "4-bit QLoRA", tag: "Applied AI" },
        { name: "scikit-learn", tag: "ML" },
        { name: "pandas", tag: "Data" },
        { name: "NumPy", tag: "Compute" },
        { name: "SciPy", tag: "Scientific" },
        { name: "ETL Pipelines", tag: "Data Eng" },
        { name: "Feature Engineering", tag: "ML" },
        { name: "Time-Series Classification", tag: "ML" },
        { name: "BeautifulSoup", tag: "Ingestion" },
      ],
    },
    {
      title: "Web, Backend & Databases",
      skills: [
        { name: "React", tag: "Frontend" },
        { name: "Next.js", tag: "Full-Stack" },
        { name: "Node.js", tag: "Backend" },
        { name: "Express", tag: "Backend" },
        { name: "Spring Boot", tag: "Backend" },
        { name: "REST APIs", tag: "Architecture" },
        { name: "MongoDB", tag: "NoSQL" },
        { name: "D3.js", tag: "Visualization" },
        { name: "Streamlit", tag: "Dashboarding" },
      ],
    },
    {
      title: "Systems, DevOps & Testing",
      skills: [
        { name: "Linux (Ubuntu/Debian CLI)", tag: "OS" },
        { name: "Docker", tag: "Containers" },
        { name: "POSIX Threads (pthreads)", tag: "Concurrency" },
        { name: "TCP/IP Sockets", tag: "Networking" },
        { name: "Valgrind", tag: "Memory Audit" },
        { name: "GDB", tag: "Debugging" },
        { name: "Git / GitHub", tag: "VCS" },
        { name: "Jest", tag: "Testing" },
        { name: "React Testing Library", tag: "Testing" },
      ],
    },
  ],

  education: [
    {
      institution: "Stony Brook University",
      location: "Stony Brook, NY",
      degree: "B.S. in Computer Science & Applied Mathematics and Statistics",
      specialization: "Specialization in Artificial Intelligence and Data Science",
      period: "Graduated May 2026",
      gpa: "3.78 / 4.00",
      honors: "Magna Cum Laude • Dean's List (8 out of 8 Semesters)",
      highlights: [
        "Rigorous dual-major curriculum spanning foundational computer science theory, systems architecture, mathematical modeling, and probability theory.",
        "Graduated Magna Cum Laude with a 3.78 cumulative GPA across 8 consecutive Dean's List semesters.",
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Systems Fundamentals",
        "Computer Networks",
        "Software Engineering",
        "Data Science",
        "Statistics for Data Science",
        "Applied Linear Algebra",
        "Probability Theory",
        "Numerical Analysis",
        "Computer Vision",
      ],
    },
    {
      institution: "BASTA Google Code2Career Program",
      location: "Remote / New York, NY",
      degree: "Google Software Engineering Mentee (Participant)",
      period: "Oct 2025 – Dec 2025",
      highlights: [
        "Selected for a competitive 10-week technical mentorship program paired 1:1 with a Google Software Engineer.",
        "Focused on advanced data structures, algorithmic efficiency (Big-O time and space optimization), technical problem decomposition, and scalable system design fundamentals.",
      ],
    },
    {
      institution: "NYU School of Professional Studies & COOP Careers",
      location: "New York, NY",
      degree: "Certificate in Data Analytics Fellowship",
      period: "Expected Dec 2026",
      highlights: [
        "Completed 200+ hours of hands-on data analytics, advanced relational SQL database design, multi-table aggregation, and executive business intelligence storytelling.",
      ],
    },
  ],

  terminal: {
    welcomeMessage: "Md Mahir Hossain — Systems & AI Portfolio v1.0.0 (Type 'help' for available commands)",
    commands: {
      help: "Available commands: bio, stack, metrics, contact, projects, gpa, clear",
      bio: "Md Mahir Hossain | SDE, Applied AI & Data Engineer | Magna Cum Laude BS CS & Applied Math (3.78 GPA) | Denver, CO & NYC",
      stack: "C, Python, TypeScript, React, Next.js, Node, MongoDB, SQL, Docker, LLaMA-2 QLoRA, POSIX Threads, Valgrind",
      metrics: "3.78 GPA • 8/8 Dean's List • 75% VRAM Reduction (QLoRA) • 2.5M+ Record ETL • 0 Valgrind Leaks in C Server",
      contact: "Email: mahirusa03@gmail.com | LinkedIn: linkedin.com/in/mahirhossain | GitHub: github.com/mahirxspencer",
      projects: "1) Voter Analysis ETL (2.5M records) 2) Financial Time-Series ML 3) Multi-Threaded TCP C Server 4) Reddit Forum",
      gpa: "3.78 / 4.00 | Magna Cum Laude | Dean's List 8/8 semesters | Stony Brook University",
    },
  },
};
