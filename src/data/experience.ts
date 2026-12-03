export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  /** Before → after improvements, drawn as paired bars. */
  impact: { label: string; before: number; after: number; beforeText: string; afterText: string; change: string }[];
  /** Headline counts shown as tiles. */
  stats: { value: string; label: string }[];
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
    impact: [
      { label: 'Kafka inference run', before: 42, after: 27, beforeText: '42 min', afterText: '27 min', change: '−36%' },
      { label: 'Per-item latency (C++ rewrite)', before: 48, after: 11, beforeText: '48 ms', afterText: '11 ms', change: '4.4× faster' },
    ],
    stats: [
      { value: '40+', label: 'ML models served via versioned API' },
      { value: '2 → 8', label: 'Kafka workers on Kubernetes' },
      { value: 'F1 0.87', label: 'edge model on unseen farms' },
    ],
    highlights: [
      'Owns the platform backend: **FastAPI**, **PostgreSQL**, **Redis**, **C#/.NET** scheduler.',
      'CI/CD with test + benchmark gates: about **3 fewer broken deploys a month**.',
      'Live **React** dashboard over WebSockets replaced up to an hour of manual review.',
      'Multi-GPU **PyTorch DDP** training on HPC; CNN-LSTM published as first author.',
    ],
    stack: ['Python', 'C++17', 'C#/.NET', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Kafka', 'PyTorch', 'Kubernetes', 'Azure'],
  },
  {
    company: 'Tata Consultancy Services',
    title: 'Software Engineer',
    period: 'Jun 2022 — Jul 2024',
    location: 'India',
    summary: 'Backend and data engineering on production services for a major bank.',
    impact: [
      { label: 'p95 API latency', before: 1100, after: 180, beforeText: '1.1 s', afterText: '180 ms', change: '6× faster' },
      { label: 'Recurring production failures', before: 100, after: 55, beforeText: '100%', afterText: '55%', change: '−45%' },
    ],
    stats: [
      { value: '25M+', label: 'records ingested per day' },
      { value: '~1,200', label: 'requests / min on core APIs' },
      { value: '14', label: 'incidents resolved as primary on-call' },
    ],
    highlights: [
      '**Java / Spring Boot** APIs for KYC, eligibility and transactions.',
      'Monolith → event-driven **Kafka** services with idempotency and outbox: waits went from minutes to seconds.',
      '**Python** data pipelines with validation, dedup and retries for 1,500+ users.',
      'Built a **BFS + Union-Find** alert-correlation tool; mentored junior engineers.',
    ],
    stack: ['Java', 'Spring Boot', 'Python', 'SQL', 'PostgreSQL', 'Kafka', 'Redis', 'AWS', 'Docker', 'React'],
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
