export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experience: Role[] = [
  {
    company: 'University of Florida',
    title: 'Software Engineer',
    period: 'Jan 2025 — Nov 2026',
    location: 'Gainesville, FL',
    summary: 'Backend, data and ML infrastructure for a research platform used in the field.',
    highlights: [
      'Owned the backend and data layer: a versioned **FastAPI / PostgreSQL** REST API and registry serving **40+ ML models**, with Redis caching, structured logs and metrics.',
      'Scaled a **Kafka**-fed multi-camera inference pipeline on **Kubernetes** from 2 to 8 workers and overlapped I/O with compute: each run **42 → 27 min (−36%)**.',
      'Profiled with perf and GDB and rewrote the slowest stage as a **C++17** hot path (buffered I/O, cache-friendly layouts, vectorized transforms): **48 → 11 ms per item (4.4×)**.',
      'Built **GitHub Actions CI/CD** gating every release on tests plus latency and throughput benchmarks, ending about **3 broken deploys a month**; a **C#/.NET** scheduler service automates recurring runs on Kubernetes and Azure.',
      'Shipped a **React + TypeScript** dashboard streaming live data feeds over **WebSockets**, replacing up to an hour of manual review per run.',
      'Trained and deployed a **CNN-LSTM** to edge devices at 5 field sites (**F1 0.87, AUC 0.91** on unseen sites, first-author paper); trained models with **multi-GPU PyTorch DDP** on the HiPerGator HPC cluster.',
    ],
    stack: ['Python', 'C++17', 'C#/.NET', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Kafka', 'PyTorch', 'Docker', 'Kubernetes', 'Azure'],
  },
  {
    company: 'Tata Consultancy Services',
    title: 'Software Engineer',
    period: 'Jun 2022 — Jul 2024',
    location: 'India',
    summary: 'Backend and data engineering on production services for a major bank.',
    highlights: [
      'Built **Java / Spring Boot** REST APIs for eligibility, KYC and transaction flows at **~1,200 req/min**, and cut **p95 latency 6× (1.1 s → 180 ms)** with query-plan tuning, a composite index, removing 7 N+1 queries and Redis caching.',
      'Moved long-running work from a monolith onto event-driven **Kafka** services with idempotent consumers, a transactional outbox and circuit breakers: user waits went **from minutes to seconds**.',
      'Built **Python** data pipelines ingesting **25M+ records a day** from SAP, PostgreSQL, REST and streaming sources with schema validation, deduplication and retries, serving **1,500+ users**.',
      'Cut recurring production failures **45%** with structured logging, metrics, automated validation and deployment checks, shipped through canary releases and feature flags.',
      'Primary on-call for **14 production incidents**; built a dependency-graph alert-correlation tool (**BFS + Union-Find**) that pointed triage to the failing service.',
      'Reviewed code and mentored junior engineers; built React dashboards for service throughput, latency and error rates.',
    ],
    stack: ['Java', 'Spring Boot', 'Python', 'SQL', 'PostgreSQL', 'Kafka', 'Redis', 'AWS', 'Docker', 'React', 'JUnit'],
  },
];

export const education = [
  {
    school: 'University of Florida',
    degree: 'M.S. Computer Science (CISE)',
    period: 'Aug 2024 — May 2026',
    location: 'Gainesville, FL',
    detail: 'GPA 3.80 / 4.0',
    notes: [
      'Research in the UF/IFAS Precision Agriculture Laboratory: vision systems for crop disease risk and single-image 3D measurement.',
    ],
  },
  {
    school: 'Osmania University',
    degree: 'B.E. Computer Science and Engineering',
    location: 'Hyderabad, India',
    detail: 'CGPA 8.50 / 10',
    notes: [
      'Coursework: Data Structures & Algorithms, Analysis of Algorithms, Distributed Systems, Database Systems, Operating Systems.',
    ],
  },
] as const;
