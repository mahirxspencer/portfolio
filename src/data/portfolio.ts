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
  githubUrl: string; // Public repository URL
  liveUrl?: string; // Optional live deployment URL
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
  githubUrl: string; // Not rendered on the lab cards yet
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
      "Computer Science & Applied Mathematics graduate (Magna Cum Laude, 3.78 GPA) building across the stack—from durable backend services and measured systems work to applied AI systems and QLoRA fine-tuned LLMs.",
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
        metric: "1,318/s",
        label: "Queue Throughput",
        context: "Median claim + ack with two workers, measured on SQLite",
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
      id: "relay",
      title: "Relay — Durable Webhook Delivery Engine",
      tagline:
        "At-least-once webhook delivery on one SQLite file: leased claims, HMAC signing, and a throughput ceiling measured rather than claimed",
      category: "Systems",
      categories: ["Systems"],
      date: "Jul 2026 – Present",
      status: "Active",
      summary:
        "A single-node delivery queue between an application and somebody else's HTTP endpoint: idempotent enqueue, fenced leases, full-jitter retries, a dead-letter queue, HMAC-SHA256 signing, and bounded backpressure — backed by 79 tests and a green CI matrix on Python 3.11–3.14.",
      highlights: [
        "Enqueue is exactly once per idempotency key: the check and the insert share one BEGIN IMMEDIATE transaction, a unique partial index is the backstop, and a repeat with a different body returns 409 instead of silently discarding it.",
        "Claims are leased, not locked: two partial indexes keep the pending and expired-lease branches index-ordered with no temp B-tree sort, so two workers cannot claim the same row.",
        "Crash safety is proved with a real killed process: the worker is terminated mid-request, its lease lapses, another worker reclaims the delivery as attempt 2, and nothing is lost.",
        "Every request carries an HMAC-SHA256 signature over timestamp.body, and redirects are refused so a signed payload cannot be forwarded to an unregistered host.",
        "The throughput ceiling is measured, not assumed: two to four workers peak near 1,320–1,340 deliveries/s claim + ack, while fifty workers fall to 156/s because SQLite serializes writers.",
      ],
      techStack: [
        "Python",
        "FastAPI",
        "SQLite (WAL)",
        "HMAC-SHA256",
        "pytest",
        "Prometheus",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/mahirxspencer/relay",
      architectureDetails: {
        systemDesign:
          "Producer -> POST /v1/events (FastAPI) -> event plus one delivery row per subscriber in a single transaction -> worker claims a leased batch -> signed HTTP POST -> ack/nack -> delivered, retried with backoff, or parked in the dead-letter queue.",
        keyChallenge:
          "SQLite has one writer, so every claim and ack is a serialized write transaction, and the first single-statement claim query sorted its entire candidate set with a temp B-tree on every poll — concurrency made the queue slower, not faster.",
        engineeringDecisions: [
          "Split claiming into two statements inside one BEGIN IMMEDIATE, each matching a partial index whose column order follows its WHERE prefix and ORDER BY; an EXPLAIN QUERY PLAN test fails if a later edit restores the sort.",
          "Count attempts at claim time, not on failure, so a worker that dies mid-request cannot hand out an infinite retry budget.",
          "Fence renew, ack and nack on (lease_owner, generation, attempt_count), so a worker that returns after its lease was stolen cannot overwrite the new owner's outcome.",
          "Classify failures instead of retrying everything: 408, 425, 429, 5xx and network errors back off with full jitter, other 4xx go straight to the dead-letter queue, and 3xx redirects are refused.",
          "Denormalise endpoint_active onto deliveries, so a paused subscriber neither needs a join in the claim query nor lets its backlog fill the backpressure ceiling.",
        ],
        metricsOrBenchmarks: [
          "~1,318 deliveries/s median claim + ack with 2 workers, 1,338/s with 4 (2,000-event bursts, Windows 11, 8 vCPU)",
          "224 deliveries/s end to end over loopback HTTP, p95 4–17 ms, 1,000/1,000 delivered with exactly 1,000 attempts",
          "79 tests green on Python 3.11–3.14 in CI",
        ],
      },
    },
    {
      id: "disk-ivfpq",
      title: "disk-ivfpq — Disk-Backed Vector Search",
      tagline:
        "IVF-PQ approximate nearest-neighbour search in C++20 inside a fixed memory budget",
      category: "Systems",
      categories: ["Systems"],
      date: "Nov 2026",
      status: "Completed",
      summary:
        "A C++20 vector index that searches a million 128-dimension embeddings from disk inside a fixed memory budget: a cluster-major packed index, pread and mmap backends over one cache, AVX2 kernels, and a numpy oracle that checks the arithmetic bit for bit.",
      highlights: [
        "Packs a 1M x 128 corpus (488 MB of FP32) into a 35.4 MB index, then searches it inside a 20 MiB budget where the cache is smaller than the index, so eviction is required rather than avoided.",
        "Two out-of-core backends, pread with an LRU cache and mmap, share one entry table and one eviction loop, and stay bit-identical to the resident path on all six search identity keys.",
        "A numpy oracle recomputes ADC with the same FP32 accumulation order and (distance, id) tie-break, so the C++ recall must match at every swept nprobe, not just at the endpoints.",
        "AVX2 kernels are bit-identical to scalar on every backend and thread count; four query workers finish under 0.75x of one worker's wall time.",
        "The exact FP32 baseline peaks at 494 MB, which shows what the 20 MiB budget protects against.",
      ],
      techStack: [
        "C++20",
        "AVX2 / SIMD",
        "CMake",
        "POSIX pread / mmap",
        "IVF-PQ",
        "numpy oracle",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/mahirxspencer/disk-ivfpq",
      architectureDetails: {
        systemDesign:
          "FP32 corpus -> deterministic IVF and PQ trainer -> cluster-major packed index with page-aligned posting lists -> query LUT and asymmetric distance scan through a cache-backed reader -> top-k by (distance, id).",
        keyChallenge:
          "Search millions of vectors without loading the corpus: every posting list lives on disk, the cache is smaller than the index, and the working set must be decided before any payload is read.",
        engineeringDecisions: [
          "Validate the structure, decide the budget from the headers, then read the payload once; an impossible budget is refused before a single posting list is touched.",
          "Give both backends one cache with a shared pin set and eviction loop, while pread copies into a slot and mmap maps a block extent.",
          "Keep the kernels identical by construction: each lane keeps one vector's sequential FP32 sum, and per-lane top-k leaves merge in (distance, id) order.",
          "Check recall against a numpy oracle at every nprobe, so a wrong value at one operating point cannot hide behind correct endpoints.",
        ],
        metricsOrBenchmarks: [
          "35.4 MB index for 1M x 128 vectors, 14.5x smaller than the 488 MB FP32 corpus",
          "20 MiB budget at 1M with a 35.37 MB index, so the cache must evict",
          "20,249 QPS at nprobe 1 with 0.617 Recall@10 on the 100k corpus, against 104 QPS for the exact scan",
          "494 MB peak for the exact FP32 baseline",
        ],
      },
    },
    {
      id: "election-access-visualizer",
      title: "Election Access Visualizer",
      tagline:
        "Full-stack election administration dashboard over 2,076,913 voter records and 105,676 census-block bubbles",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      date: "Sep 2025 – Jan 2026",
      status: "Completed",
      summary:
        "A Spring Boot and MongoDB API with a React/Vite frontend for EAVS election administration data: equipment quality, mail and provisional rejections, voter registration by county, CVAP comparisons, felony policy, and a state choropleth with a census-block bubble overlay. It runs against a local database; there is no public instance.",
      highlights: [
        "Serves a 2,076,913-voter extract: the county view is warmed at startup and answered in about 5 ms, down from 3.8 s on every request, and the bubble series is warmed at the same time and bounded by its 2.1 MB payload.",
        "Three MongoDB indexes carry the hot endpoints: counting one county's voters falls from 2,412 ms to 15 ms, and the 105,676-key bubble grouping becomes a covered distinct scan instead of a 3.6 s collection scan.",
        "Sends the bubble overlay as three parallel arrays (2.1 MB, 0.7 MB gzipped) instead of one object per point (10.9 MB).",
        "Ships a two-stage Docker image that runs as an unprivileged user, with a health probe that reports the database state instead of only liveness.",
        "28 backend tests and 16 frontend tests run without a MongoDB instance.",
      ],
      techStack: [
        "Java 21",
        "Spring Boot",
        "MongoDB",
        "React",
        "Vite",
        "Leaflet",
        "D3.js",
        "Docker",
      ],
      githubUrl: "https://github.com/mahirxspencer/election-access-visualizer",
      architectureDetails: {
        systemDesign:
          "React/Vite SPA -> Spring Boot REST API -> MongoDB collections (EAVS, voters, felony policy, CVAP) -> in-process warmed views (county aggregates, census-block bubble series) -> Leaflet and D3 maps, tables and filters.",
        keyChallenge:
          "The voter extract is static but large: grouping those voters per request cost about 3.8 s, and unindexed county lookups took 2.4 s, while a state page needs both on first paint.",
        engineeringDecisions: [
          "Warm both expensive views once per process on a daemon thread, each behind its own lock, so the first visitor does not pay for the scans and startup is not delayed.",
          "Add a county_party compound index, cutting a county count from 2,412 ms to 15 ms and the paged name list from 725 ms to about 16 ms.",
          "Send bubble points as three parallel typed arrays with five-decimal coordinates, cutting the payload from 10.9 MB to 2.1 MB.",
          "Report database state in the health endpoint and set a 2 s server-selection timeout, so an unreachable MongoDB fails fast instead of hanging every endpoint.",
        ],
        metricsOrBenchmarks: [
          "2,076,913 voter records, 105,676 census-block bubbles and 3,221 county boundaries",
          "County view about 5 ms after warm-up, down from 3.8 s per request",
          "County voter count 2,412 ms -> 15 ms with the county_party index",
          "28 backend tests and 16 frontend tests",
        ],
      },
    },
    {
      id: "pixel-volume-mixer",
      title: "PixelVolumeMixer — Rootless Android Mixer",
      tagline:
        "Per-app media volume control and a non-pausing floating mixer on Android, without root",
      category: "Systems",
      categories: ["Systems"],
      date: "Oct 2026 – Present",
      status: "Active",
      summary:
        "A Kotlin and Jetpack Compose app for Pixel that mixes per-app playback volume through Shizuku: a shell-UID service owns the hidden audio API, a versioned AIDL contract carries the calls, and a WindowManager overlay gives a quick mixer that never pauses the app underneath.",
      highlights: [
        "Controls per-app playback by calling PlayerProxy.setVolume() from a shell-UID Shizuku service, instead of changing stream volumes: unprivileged playback configs come back with uid -1.",
        "Exposes the privileged service through an AIDL contract with 11 transactions and a callback list, and re-applies saved presets when a player starts or restarts.",
        "Hosts an edge pill and quick-mixer card as WindowManager windows with FLAG_NOT_FOCUSABLE, so Chrome and YouTube stay RESUMED while the overlay is open.",
        "Bypasses audio focus per app with cmd appops; turning overlap off restores allow, not default, because Android 16 treats a stored default as a denied focus request.",
        "Keeps the mixer alive in a specialUse foreground service and stores presets in DataStore.",
      ],
      techStack: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Shizuku",
        "AIDL / Binder",
        "DataStore",
        "Gradle",
      ],
      githubUrl: "https://github.com/mahirxspencer/PixelVolumeMixer",
      architectureDetails: {
        systemDesign:
          "Compose UI -> VolumeMixerManager -> Shizuku bindUserService -> VolumeUserService (shell UID 2000) -> AudioPlaybackConfiguration and PlayerProxy reflection -> per-app volume. A foreground service hosts the overlay and keeps the binder alive.",
        keyChallenge:
          "Android has no public per-app volume API: unprivileged playback configs are anonymised, and the first overlay design, a translucent Activity, paused the app underneath and stopped video playback.",
        engineeringDecisions: [
          "Keep every hidden-API call inside the shell-UID service and pass only plain data over AIDL, so the app process never needs the exemption.",
          "Build the overlay from WindowManager windows with FLAG_NOT_FOCUSABLE and FLAG_NOT_TOUCH_MODAL, after the Activity approach was measured to pause Chrome.",
          "Guard the master slider with a generation counter, so a slow binder read cannot overwrite a value the user just dragged.",
          "Remember every focus-bypass request in DataStore, so an app removed while the service was down is repaired on the next connect.",
        ],
        metricsOrBenchmarks: [
          "11 AIDL transactions plus a RemoteCallbackList",
          "assembleDebug and lintDebug pass; the overlay pill is verified on a Pixel 9",
          "minSdk 29, targetSdk 35, Kotlin 2.2 with Compose and Material 3",
        ],
      },
    },
  ],

  // Optional "Upcoming / Engineering Lab" Projects (shown while show is true)
  inProgressProjects: [
    {
      id: "soccer-spatial-xt",
      title: "Soccer Spatial Analytics / Expected Threat (xT) Engine",
      tagline: "Spatial pitch-value modeling quantifying ball progression and off-ball passing threat",
      category: "AI & Data / Quant",
      techStack: ["Python", "Markov Chains", "StatsBomb Data", "NumPy", "Matplotlib"],
      description:
        "Bilinear spatial grid discretization of soccer pitches to calculate transition probability matrices and Expected Threat (xT) values from open-play event streams.",
      show: true,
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
      show: true,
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
      show: true,
      githubUrl: "#",
    },
  ],

  skills: [
    {
      title: "Languages",
      skills: [
        { name: "Python", tag: "Primary" },
        { name: "Java", tag: "Core" },
        { name: "Kotlin", tag: "Android" },
        { name: "C++20", tag: "Systems" },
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
        { name: "FastAPI", tag: "Backend" },
        { name: "Spring Boot", tag: "Backend" },
        { name: "REST APIs", tag: "Architecture" },
        { name: "SQLite (WAL)", tag: "Database" },
        { name: "HMAC-SHA256", tag: "Security" },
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
        { name: "AVX2 / SIMD", tag: "Performance" },
        { name: "CMake", tag: "Build" },
        { name: "AIDL / Binder", tag: "Android" },
        { name: "Git / GitHub", tag: "VCS" },
        { name: "Jest", tag: "Testing" },
        { name: "React Testing Library", tag: "Testing" },
        { name: "pytest", tag: "Testing" },
        { name: "Prometheus", tag: "Observability" },
        { name: "GitHub Actions", tag: "CI/CD" },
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
      stack: "Python, C, TypeScript, React, Next.js, FastAPI, SQLite, PostgreSQL, Docker, HMAC-SHA256, pytest, LLaMA-2 QLoRA, POSIX Threads",
      metrics: "3.78 GPA • 8/8 Dean's List • 75% VRAM Reduction (QLoRA) • 1,318/s Queue Throughput • 79 Tests Passing",
      contact: "Email: mahirusa03@gmail.com | LinkedIn: linkedin.com/in/mahirhossain | GitHub: github.com/mahirxspencer",
      projects: "1) Relay — durable webhook delivery 2) disk-ivfpq — disk-backed vector search 3) Election Access Visualizer 4) PixelVolumeMixer — Android per-app mixer",
      gpa: "3.78 / 4.00 | Magna Cum Laude | Dean's List 8/8 semesters | Stony Brook University",
    },
  },
};
