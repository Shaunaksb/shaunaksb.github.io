/**
 * Canonical blog post index metadata used by /blog/index.html.
 */
export const blogPosts = Object.freeze([
    {
        slug: 'formula-dashboard-telemetry-rag-architecture',
        url: '/blog/formula-dashboard-telemetry-rag-architecture/',
        title: 'Formula Dashboard: Compressing 8 Seasons of F1 Telemetry, 9 Local ML Models, and a Grounded Hybrid RAG Pit-Wall Copilot',
        summary:
            'How Formula Dashboard combines DuckDB, Option-4 Apache Parquet compaction (95.6% + 68.3% cuts), 9 local race-strategy ML models, and a 1.000 R@5 BM25/RRF Pit-Wall Copilot over Cloudflare R2 and Neon Postgres.',
        publishedAt: '2026-12-07',
        readingTime: '12 min read',
        tags: ['Data Engineering', 'DuckDB', 'Hybrid RAG', 'Machine Learning', 'Django', 'Cloudflare R2']
    },
    {
        slug: 'high-concurrency-go-proctored-exam-platform',
        url: '/blog/high-concurrency-go-proctored-exam-platform/',
        title: 'Architecting a 5,000-Candidate Proctored Exam Platform in Go, Redis Streams, and Polyglot Storage',
        summary:
            'Eliminating launch thundering herds and 500 req/s autosave contention with modular Go microservices, pre-exam Redis difficulty pool warmups, XREADGROUP write-behind coalescing, and HMAC/AES-GCM transit security.',
        publishedAt: '2026-12-07',
        readingTime: '11 min read',
        tags: ['Go', 'Distributed Systems', 'Redis Streams', 'PostgreSQL', 'MongoDB', 'Security']
    },
    {
        slug: 'real-time-causal-tactile-gripper-controller',
        url: '/blog/real-time-causal-tactile-gripper-controller/',
        title: 'Zero-Lookahead Tactile Control: Spike-Gated Kalman Filtering and Causal 1D CNNs for Adaptive Robotic Grasping',
        summary:
            'Replacing 8-sample lookahead filters with a 540-byte Arduino Mega Spike-Gated Kalman Filter and a 1.71 ms PyTorch Causal 1D CNN delivering 85.42% 5-fold trial-grouped accuracy and 0/45 missed contacts in replay.',
        publishedAt: '2026-12-07',
        readingTime: '11 min read',
        tags: ['Robotics', 'Embedded C', 'PyTorch', 'Kalman Filter', 'Causal 1D CNN', 'Signal Processing']
    },
    {
        slug: 'cache-conscious-rust-lsm-storage-engine',
        url: '/blog/cache-conscious-rust-lsm-storage-engine/',
        title: 'Building a Cache-Conscious LSM-Tree Storage Engine in Rust: Epoch Reclamation, Lock-Free SkipLists, and 64-Byte Aligned SSTables',
        summary:
            'Inside LSMEngine: a Rust storage engine with CAS SkipLists, Epoch-Based Reclamation, 64-byte cache-aligned SSTable restarts, MurmurHash3 Bloom filters (<2% FPR), and work-stealing compaction hitting 1M ops in 0.84s.',
        publishedAt: '2026-12-07',
        readingTime: '12 min read',
        tags: ['Rust', 'Storage Engines', 'LSM-Tree', 'Concurrency', 'Systems Engineering', 'Lock-Free']
    },
    {
        slug: 'cloudforge-git-to-kubernetes-cicd-console',
        url: '/blog/cloudforge-git-to-kubernetes-cicd-console/',
        title: 'CloudForge: Designing a Zero-YAML Git-to-Kubernetes CI/CD Console with Trivy DevSecOps and Real-Time SSE Streaming',
        summary:
            'How CloudForge automates Git cloning, Docker builds, Trivy CVE scans, Docker Hub pushes, and declarative Kubernetes provisioning on AWS EC2 k3s behind live Server-Sent Events build logs.',
        publishedAt: '2026-12-07',
        readingTime: '10 min read',
        tags: ['Kubernetes', 'DevOps', 'Docker', 'Trivy', 'Node.js', 'React', 'AWS EC2']
    },
    {
        slug: 'orbital-edge-intelligence',
        url: '/blog/orbital-edge-intelligence/',
        title: 'Orbital Edge Intelligence: TinyML on Sub-Watt Space Microcontrollers',
        summary:
            'How AstroTinyML uses SNR-weighted Quantization-Aware Training, mixed INT4/INT8/FP16 execution, and deterministic 73.4 KB static SRAM scheduling to detect faint astrophysical and Earth-observation transients in orbit.',
        publishedAt: '2026-11-17',
        readingTime: '8 min read',
        tags: ['TinyML', 'Orbital Edge Computing', 'Quantization', 'Embedded C++', 'Astrophysics']
    }
]);
