/**
 * Recursively freezes an object graph to preserve single-source-of-truth integrity.
 * @template T
 * @param {T} obj
 * @returns {T}
 */
function deepFreeze(obj) {
    if (obj && typeof obj === 'object' && !Object.isFrozen(obj)) {
        Object.freeze(obj);
        Object.values(obj).forEach(deepFreeze);
    }
    return obj;
}

const ASCII_ART = `
         888                                          888               888      
         888                                          888               888      
         888                                          888               888      
.d8888b  88888b.   8888b.  888  888 88888b.   8888b.  888  888 .d8888b  88888b.  
88K      888 "88b     "88b 888  888 888 "88b     "88b 888 .88P 88K      888 "88b 
"Y8888b. 888  888 .d888888 888  888 888  888 .d888888 888888K  "Y8888b. 888  888 
     X88 888  888 888  888 Y88b 888 888  888 888  888 888 "88b      X88 888 d88P 
 88888P' 888  888 "Y888888  "Y88888 888  888 "Y888888 888  888  88888P' 88888P"

                       AI / ML & Backend Systems Engineer                       

`;

/**
 * Canonical portfolio data shared across Terminal and GUI views.
 */
export const portfolioData = deepFreeze({
    profile: {
        username: 'Shaunaksb',
        promptUser: 'shaunaksb@portfolio',
        name: 'Shaunak Balkundi',
        role: 'AI / ML & Backend Systems Engineer',
        about: 'Graduate CS engineer building applied AI systems, high-throughput telemetry/data pipelines, and concurrent systems in Python, Rust, and Go. Experienced in Hybrid RAG & automated LLM evaluation, PyTorch time-series/edge ML, columnar analytics (DuckDB/Parquet), and cloud-native backend infrastructure.',
        avatar: './images/img.webp',
        repoUrl: 'https://github.com/Shaunaksb/shaunaksb.github.io',
        asciiArt: ASCII_ART,
        os: 'PortfolioOS, Made by Shaunak Balkundi',
        terminalName: 'Web'
    },
    focusAreas: [
        { name: 'AI / ML & Hybrid RAG Systems', percentage: 92 },
        { name: 'Backend & Data Engineering', percentage: 95 },
        { name: 'Concurrent & Storage Systems', percentage: 88 },
        { name: 'Cloud-Native & Kubernetes DevOps', percentage: 85 }
    ],
    skills: [
        { name: 'Rust', icon: 'devicon-rust-original', category: 'Languages' },
        { name: 'Go', icon: 'devicon-go-plain', category: 'Languages' },
        { name: 'Python', icon: 'devicon-python-plain', category: 'Languages' },
        { name: 'C / C++', icon: 'devicon-cplusplus-plain', category: 'Languages' },
        { name: 'TypeScript', icon: 'devicon-typescript-plain', category: 'Languages' },
        { name: 'SQL', icon: 'devicon-azuresqldatabase-plain', category: 'Languages' },
        { name: 'Shell', icon: 'devicon-bash-plain', category: 'Languages' },
        { name: 'PyTorch', icon: 'devicon-pytorch-original', category: 'AI / ML' },
        { name: 'Scikit-Learn', icon: 'devicon-scikitlearn-plain', category: 'AI / ML' },
        { name: 'Pandas', icon: 'devicon-pandas-plain', category: 'AI / ML' },
        { name: 'NumPy', icon: 'devicon-numpy-plain', category: 'AI / ML' },
        { name: 'Django REST', icon: 'devicon-django-plain', category: 'Backend & Data' },
        { name: 'FastAPI', icon: 'devicon-fastapi-plain', category: 'Backend & Data' },
        { name: 'Node.js', icon: 'devicon-nodejs-plain', category: 'Backend & Data' },
        { name: 'React', icon: 'devicon-react-original', category: 'Backend & Data' },
        { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', category: 'Backend & Data' },
        { name: 'MongoDB', icon: 'devicon-mongodb-plain', category: 'Backend & Data' },
        { name: 'Redis', icon: 'devicon-redis-plain', category: 'Backend & Data' },
        { name: 'Docker', icon: 'devicon-docker-plain', category: 'Cloud & DevOps' },
        { name: 'Kubernetes', icon: 'devicon-kubernetes-plain', category: 'Cloud & DevOps' },
        { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark', category: 'Cloud & DevOps' },
        { name: 'Cloudflare', icon: 'devicon-cloudflare-plain', category: 'Cloud & DevOps' },
        { name: 'GitHub Actions', icon: 'devicon-githubactions-plain', category: 'Cloud & DevOps' },
        { name: 'Linux', icon: 'devicon-linux-plain', category: 'Cloud & DevOps' },
        { name: 'Git', icon: 'devicon-git-plain', category: 'Cloud & DevOps' }
    ],
    systemSkills: {
        Languages: 'Rust, Go, Python, C/C++, TypeScript, SQL, Shell',
        'AI / ML': 'PyTorch, XGBoost, Scikit-Learn, Hybrid RAG (Qdrant, BM25/RRF), ONNX, Kalman Filtering',
        'Backend & Data': 'Django REST, DuckDB, Parquet, PostgreSQL (Neon), MongoDB, Redis Streams, Node.js/Express, React',
        Systems: 'Epoch-Based Reclamation (EBR), Lock-Free CAS SkipLists, Cache-Line Alignment, Goroutines',
        'Cloud & DevOps': 'Docker, Kubernetes (k3s), AWS (EC2, S3), Cloudflare R2, Vercel, GitHub Actions, Trivy, Linux'
    },
    experience: [
        {
            role: 'Back End Developer Intern',
            company: 'Assystant (Remote)',
            period: 'May 2025 - Oct 2025',
            highlights: [
                'Owned architectural migration of a legacy Django MVT Applicant Tracking System (ATS) to modular Django REST Framework APIs, designing versioned serializer schemas and queryset optimizations.',
                'Containerized multi-service backend and database workflows with Docker / Docker Compose, standardizing local-to-staging parity and cutting developer onboarding overhead by 40%.',
                'Built and integrated authenticated REST APIs (token auth, request validation, pagination) with the ReactJS frontend alongside the product team, enabling parallel frontend/backend iteration.'
            ]
        }
    ],
    education: [
        {
            degree: 'Master of Science, Computer Science',
            institution: 'Fergusson College, Pune',
            period: '2025 - 2027 (Expected)'
        },
        {
            degree: 'Bachelor of Science, Computer Science, Electronics and Mathematics',
            institution: 'RTM Nagpur University, Nagpur',
            period: '2020 - 2024'
        }
    ],
    projects: [
        {
            title: 'Formula Dashboard — F1 Telemetry, ML Strategy & Hybrid RAG Copilot',
            subtitle: 'Django 6, DuckDB, Apache Parquet, Qdrant, Cloudflare R2, React & TypeScript',
            highlights: [
                'Engineered a resumable FastF1 + OpenF1 telemetry pipeline and Option-4 Parquet compaction workflow cutting session storage by 95.6% (SQLite -> Parquet) plus an additional 68.3% via shared circuits.parquet and zstd-12.',
                'Built 9 local CPU analytics models (fuel-corrected BayesianRidge tyre degradation, 1,000-run Monte Carlo pit strategy, XGBoost overtake probability, Cox SC/VSC hazards, and anomaly detection).',
                'Shipped a citation-grounded Hybrid RAG Pit-Wall Copilot hitting 0.960 Recall@5 (Hybrid RRF) and 1.000 Recall@5 (2.7 ms Low-RAM BM25 cloud mode) over Cloudflare R2 + Neon Postgres, backed by 88 passing backend tests.'
            ],
            links: [
                {
                    label: 'Read Deep Dive',
                    url: '/blog/formula-dashboard-telemetry-rag-architecture/'
                }
            ]
        },
        {
            title: 'High-Concurrency Proctored Examination Platform',
            subtitle: 'Go Microservices, Redis Streams, PostgreSQL, MongoDB, AWS S3 & React',
            highlights: [
                'Architected 4 decoupled Go binaries (API Gateway, Core, Question, Telemetry) across PostgreSQL for ACID grades/allotments, MongoDB for polymorphic exam sheets, and S3/MinIO for evidence frames.',
                'Mitigated 5,000-candidate launch spikes via 15-minute pre-exam Redis difficulty-pool warmup and buffered burst autosaves (500 req/s design target) through XREADGROUP write-behind coalescing workers.',
                'Enforced constant-time HMAC-SHA256 request signing, AES-256-GCM exam encryption, dynamic OIDC JWKS verification, and a <2% CPU adaptive proctoring telemetry state machine.'
            ],
            links: [
                {
                    label: 'Read Deep Dive',
                    url: '/blog/high-concurrency-go-proctored-exam-platform/'
                }
            ]
        },
        {
            title: 'Real-Time Causal Tactile Gripper Controller',
            subtitle: 'Embedded C (Arduino Mega), Spike-Gated Kalman Filter & PyTorch Causal 1D CNN',
            highlights: [
                'Replaced 8-sample non-causal offline filters on three 3x3 piezoresistive arrays (27 channels) with an exact zero-lookahead Spike-Gated 2-State Kalman Filter running in 540 bytes of Arduino Mega SRAM.',
                'Trained a 38,850-parameter dilated Causal 1D CNN (1.71 ms 3-array CPU inference) evaluated via 5-fold trial-grouped cross-validation (85.42% accuracy / 82.97% Macro-F1 across 45 clean dynamic trials).',
                'Validated SmoothDualPhasePolicy in closed-loop replay across 2x-4.4x baseline resistance drift, achieving 0/45 missed contacts, 84.8% calm deadband hold, and bounded mean step adjustments.'
            ],
            links: [
                {
                    label: 'Read Deep Dive',
                    url: '/blog/real-time-causal-tactile-gripper-controller/'
                }
            ]
        },
        {
            title: 'Cache-Conscious Rust LSM-Tree Storage Engine',
            subtitle: 'Rust, Lock-Free SkipList, Epoch-Based Reclamation, 64-Byte Aligned SSTables & LZ4/Zstd',
            highlights: [
                'Implemented a lock-free concurrent CAS SkipList MemTable using Harris pointer tagging and Epoch-Based Reclamation, sustaining 1M operations across 16 threads in 0.84 s with 0-byte memory leak diff.',
                'Designed prefix-compressed SSTables with #[repr(align(64))] L1/L2 cache-line aligned restart arrays, LZ4/Zstd block codecs, CRC32 trailers, and Kirsch-Mitzenmacher Bloom filters (<2% FPR at 10 bits/key).',
                'Built self-healing WAL truncation recovery, binary CRC32 manifests, range-delete tombstones, and cooperative work-stealing L0-L6 compaction verified across 33 tests (WAF ~ 1.0, random SAF < 2.0).'
            ],
            links: [
                {
                    label: 'Read Deep Dive',
                    url: '/blog/cache-conscious-rust-lsm-storage-engine/'
                },
                {
                    label: 'GitHub',
                    url: 'https://github.com/Shaunaksb/LSMEngine',
                    external: true
                }
            ]
        },
        {
            title: 'CloudForge — Self-Service Git-to-Kubernetes CI/CD Console',
            subtitle: 'Node.js, Express 5, React 19, Docker, Trivy, Kubernetes (k3s), PostgreSQL & AWS EC2',
            highlights: [
                'Built a 7-stage Git-to-Kubernetes pipeline state machine (QUEUED through RUNNING) powered by non-blocking child_process.spawn execution and real-time Server-Sent Events (SSE) log streaming.',
                'Integrated automated Aqua Trivy vulnerability JSON parsing into structured severity dashboards alongside zero-YAML Deployment + Service synthesis, rollout health checks, and one-click rollbacks.',
                'Deployed the control plane on AWS EC2 (Ubuntu 24.04 + Nginx + k3s) with Kubernetes Metrics Server telemetry streaming live pod CPU and memory charts to the React 19 UI.'
            ],
            links: [
                {
                    label: 'Read Deep Dive',
                    url: '/blog/cloudforge-git-to-kubernetes-cicd-console/'
                },
                {
                    label: 'Frontend Repo',
                    url: 'https://github.com/Shaunaksb/TheBox',
                    external: true
                },
                {
                    label: 'Backend Repo',
                    url: 'https://github.com/Shaunaksb/TheBoxBackend',
                    external: true
                }
            ]
        },
        {
            title: 'Online Banking & HR Management System',
            subtitle: 'Full Stack Application Written in React and Spring',
            highlights: [
                'Successfully executed a two-phase project, delivering both an Online Banking System and a Human Resource Management System.',
                'Phase 1 focused on creating an intuitive Online Banking Platform with fundamental transaction features, along with additional functionalities like Credit Card, Gift Card, Loan, and Locker Management.',
                'Phase 2 centered on the development of a comprehensive HR Management System, incorporating modules for Employee Roster Tracking, Attendance, Leave, Payroll Management, Internal Job Portal, and Customer Support Portal, resulting in enhanced organizational efficiency and streamlined HR processes.'
            ]
        },
        {
            title: 'Detection and Recognition of Illegally Parked Vehicles',
            subtitle: 'Image Recognition Application Written in Python',
            highlights: [
                'Developed a real-time object detection system using OpenCV and YOLOv3.',
                'Integrated the object detection system with a camera to capture images and detect vehicles parked in no parking zones.',
                'Contributed to the open-source community by releasing the code and documenting the project on GitHub.'
            ]
        }
    ],
    socials: [
        {
            id: 'email',
            label: 'Email',
            value: 'shaunak.balkundi@gmail.com',
            url: 'mailto:shaunak.balkundi@gmail.com',
            ionIcon: 'mail-outline',
            description: 'Email me'
        },
        {
            id: 'github',
            label: 'GitHub',
            value: 'https://github.com/shaunaksb',
            url: 'https://github.com/shaunaksb',
            ionIcon: 'logo-github',
            description: 'Open GitHub profile'
        },
        {
            id: 'linkedin',
            label: 'LinkedIn',
            value: 'https://linkedin.com/in/shaunakbalkundi',
            url: 'https://linkedin.com/in/shaunakbalkundi',
            ionIcon: 'logo-linkedin',
            description: 'Open LinkedIn profile'
        },
        {
            id: 'instagram',
            label: 'Instagram',
            value: 'https://instagram.com/shaunakbalkundi',
            url: 'https://instagram.com/shaunakbalkundi',
            ionIcon: 'logo-instagram',
            description: 'Open Instagram profile'
        },
        {
            id: 'twitter',
            label: 'Twitter',
            value: 'https://twitter.com/ShaunakBalkundi',
            url: 'https://twitter.com/ShaunakBalkundi',
            ionIcon: 'logo-twitter',
            description: 'Open Twitter/X profile'
        }
    ]
});

/**
 * Derives portofetch system summary fields from canonical portfolio data.
 * @param {typeof portfolioData} [data]
 * @returns {Record<string, string>}
 */
export function getSystemInfo(data = portfolioData) {
    if (data.systemSkills) {
        return {
            OS: data.profile.os,
            Role: data.profile.role,
            Terminal: data.profile.terminalName,
            ...data.systemSkills,
            'For more information': "type 'help'",
            'For weather information': "type 'weather [station icao code]'"
        };
    }

    const groupedSkills = data.skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill.name);
        return acc;
    }, {});

    return {
        OS: data.profile.os,
        Role: data.profile.role,
        Terminal: data.profile.terminalName,
        ...Object.fromEntries(Object.entries(groupedSkills).map(([cat, list]) => [cat, list.join(', ')])),
        'For more information': "type 'help'",
        'For weather information': "type 'weather [station icao code]'"
    };
}
