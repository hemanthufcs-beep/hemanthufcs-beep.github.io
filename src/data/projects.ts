export type Tag = 'backend' | 'ai' | 'systems' | 'security' | 'quant';

export const tagLabels: Record<Tag, string> = {
  backend: 'Backend & distributed',
  ai: 'AI / ML',
  systems: 'Systems & performance',
  security: 'Security',
  quant: 'Quant',
};

export interface Chart {
  title: string;
  note?: string;
  kind?: 'bars' | 'columns';
  max?: number;
  rows: { label: string; value: number; display: string; highlight?: boolean }[];
}

export interface Project {
  slug: string;
  /** One short line shown on the card. */
  tagline: string;
  tags: Tag[];
  chart?: Chart;
  name: string;
  kind: string;
  summary: string;
  problem: string;
  /** Request / data path, rendered as a left-to-right flow. */
  flow: string[];
  decisions: string[];
  results: { value: string; label: string }[];
  /** Short qualifier for where the numbers come from. */
  resultsNote?: string;
  stack: string[];
  /** Repository name under github.com/Hemanth-UF-CS. */
  repo?: string;
  demo?: string;
}

export const githubUser = 'Hemanth-UF-CS';
export const repoUrl = (repo: string) => `https://github.com/${githubUser}/${repo}`;

export const projects: Project[] = [
  {
    slug: 'titan-exchange',
    tagline: 'Exchange simulator + NASDAQ ITCH 5.0 feed in C++20. Fast, deterministic, crash-safe.',
    tags: ['systems', 'quant'],
    chart: { title: 'Throughput, M ops/s', note: 'higher is better', rows: [ { label: 'Commands · std::map', value: 10.8, display: '10.8' }, { label: 'Commands · flat book', value: 41.9, display: '41.9', highlight: true }, { label: 'ITCH rebuild · std::map', value: 10.4, display: '10.4' }, { label: 'ITCH rebuild · flat book', value: 33.2, display: '33.2', highlight: true } ] },
    name: 'TitanExchange',
    kind: 'Trading systems',
    summary: 'An exchange simulator and NASDAQ ITCH 5.0 book-reconstruction engine with deterministic matching, journaled crash recovery and a wait-free SPSC pipeline.',
    problem:
      'Order books are easy to write and hard to trust: does the fast book do exactly what the simple one does, does an acknowledged order survive a crash, and does a benchmark number mean what it appears to mean?',
    flow: ['TCP gateway', 'SPSC ring', 'Engine: sequence · journal · match', 'SPSC ring', 'UDP market data'],
    decisions: [
      'Two books: a std::map reference used as an oracle and a pooled, indexed book with zero allocation after construction, compared event by event over millions of random commands.',
      'All 23 ITCH 5.0 message types, streamed and cross-checked against real Nasdaq data with an independent Python implementation.',
      'Checksummed command journal and snapshots; recovery tested by SIGKILLing the process mid-write.',
      'Found a p99 thirty times the median caused by the order-id hash and fixed it with Robin Hood ordering; the performance report also documents the experiments that failed.',
    ],
    results: [
      { value: '14.6 ns', label: 'per order insert' },
      { value: '33.2 M/s', label: 'real ITCH book rebuild' },
      { value: '178 M/s', label: 'wait-free SPSC ring' },
    ],
    resultsNote: 'Apple M3',
    stack: ['C++20', 'CMake', 'TCP / UDP', 'Lock-free SPSC', 'ITCH 5.0', 'Python'],
    repo: 'TitanExchange',
  },
  {
    slug: 'alphaforge',
    tagline: 'Do order-book signals survive latency and trading costs? A leakage-free answer.',
    tags: ['quant', 'ai'],
    chart: { title: 'Predictive signal (IC) vs. latency', note: 'decays fast', kind: 'columns', rows: [ { label: '0 ms', value: 0.36, display: '0.36' }, { label: '1 ms', value: 0.24, display: '0.24' }, { label: '100 ms', value: 0.14, display: '0.14' }, { label: '1 s', value: 0.02, display: '0.02' } ] },
    name: 'AlphaForge',
    kind: 'Quant research',
    summary: 'A research engine testing whether order-book signals survive costs, latency and adverse selection, with leakage-free validation and a locked test day.',
    problem:
      'Most backtests leak the future or ignore latency and fees. The honest question is how much sub-second predictability remains once you account for both.',
    flow: ['ITCH / LOBSTER', 'C++ causal features', 'Purged walk-forward', 'Models', 'L3 execution sim'],
    decisions: [
      '64 causal microstructure features in streaming C++, checked bit for bit against Python and NumPy.',
      'Purged walk-forward CV, time-block bootstrap, multiple-testing corrections and executable leakage checks; the test day was evaluated exactly once.',
      'Deterministic replay with latency and exact L3 queue position, with a Python twin that must produce identical fills.',
      'Reported the negative result: signal is strong at 1 s but no trading policy was profitable after costs.',
    ],
    results: [
      { value: '0.36', label: 'signal IC at 1 s' },
      { value: '0.54', label: 'order-flow R² (replicated)' },
      { value: '167×', label: 'faster features in C++' },
    ],
    resultsNote: 'Nasdaq BX data',
    stack: ['Python', 'C++20', 'pybind11', 'PyTorch', 'scikit-learn', 'Parquet'],
    repo: 'AlphaForge',
  },
  {
    slug: 'nanoserve',
    tagline: 'A GPT built from scratch, grown into a training + serving platform on real GPUs.',
    tags: ['ai', 'systems'],
    chart: { title: 'Decode throughput, tokens/s', note: 'RTX 4090 · 128 slots', rows: [ { label: 'Eager PyTorch', value: 32713, display: '32.7k' }, { label: 'CUDA-graph decode', value: 61584, display: '61.6k', highlight: true } ] },
    name: 'nanoserve',
    kind: 'LLM platform',
    summary: 'A GPT built from scratch and grown into a serving platform: slot KV cache, continuous batching, CUDA-graph decode, multi-LoRA, DPO, int8 and a failover gateway.',
    problem:
      'Serving frameworks hide where LLM latency and cost actually go. Building every layer, from the model to the gateway, makes each trade-off measurable on real GPUs.',
    flow: ['Gateway: auth · routing · breaker', 'Model servers', 'Continuous batcher', 'Slot KV cache + LoRA', 'RTX 3090 / 4090'],
    decisions: [
      'CUDA graphs removed kernel-launch overhead in decode: 5.4× at one slot and 61.6k tok/s at 128 slots.',
      'Gateway with least-inflight routing, per-backend circuit breakers, per-tenant rate limits and cost attribution.',
      'LoRA SFT took subtraction from 0.2% to 100%; DPO results reported with an NLL-only control, which showed the preference term added only ~1.6 points.',
      'Documented the negatives too: int8 is 22% slower without a fused GEMM, and heterogeneous DDP is slower than the 4090 alone.',
    ],
    results: [
      { value: '61.6k', label: 'tokens / sec decode' },
      { value: '1,479', label: 'req / sec, p99 82 ms' },
      { value: '0', label: 'failed requests when a GPU server died' },
    ],
    resultsNote: 'RTX 3090 + 4090',
    stack: ['Python', 'PyTorch', 'CUDA graphs', 'FastAPI', 'LoRA / DPO', 'Prometheus', 'Kubernetes'],
    repo: 'nanoserve',
  },
  {
    slug: 'agent-shield',
    tagline: 'Security gateway for AI agents: blocks prompt injection and redacts secrets in-line.',
    tags: ['security', 'ai', 'backend'],
    chart: { title: 'Detection quality, 8,065 held-out samples', max: 1, rows: [ { label: 'Precision', value: 0.98, display: '0.980', highlight: true }, { label: 'F1', value: 0.952, display: '0.952', highlight: true }, { label: 'Recall', value: 0.925, display: '0.925', highlight: true } ] },
    name: 'AgentShield',
    kind: 'AI security gateway',
    summary: 'A security gateway for AI agents: prompt-injection detection, streaming secret redaction, MCP tool authorization and fail-closed multi-tenant policy.',
    problem:
      'Agents pass untrusted text from users, tools and retrieved documents straight to models and tools. Injection and credential leaks have to be caught in-line, including in streamed responses, without adding much latency.',
    flow: ['Agents / apps', 'Go gateway', 'Detector (MiniLM)', 'Policy merge', 'Model APIs · MCP servers'],
    decisions: [
      'Fine-tuned MiniLM classifier plus high-precision heuristics, including indirect injection hidden in tool output; threshold chosen on validation only.',
      'Streaming guard holds back the last 160 bytes so a key split across SSE chunks is redacted before any of it is sent.',
      'Per-tenant MCP tool authorization (default deny, argument constraints) and Postgres row-level security on the audit trail.',
      'Fails closed when inspection is unavailable; distributed GCRA rate limiting in a single Redis Lua call.',
    ],
    results: [
      { value: '0.952', label: 'F1 score' },
      { value: '0.69%', label: 'false-positive rate' },
      { value: '19–36 ms', label: 'p95 overhead' },
    ],
    resultsNote: 'CPU inference',
    stack: ['Go', 'Python', 'PyTorch', 'FastAPI', 'PostgreSQL', 'Redis', 'React', 'Kubernetes'],
    repo: 'agent-shield',
  },
  {
    slug: 'threat-stream',
    tagline: 'Streaming threat detection: Kafka → Go detectors → ClickHouse, crash-tested.',
    tags: ['security', 'backend'],
    chart: { title: 'Detection latency, ingest → alert (ms)', note: '1M events', rows: [ { label: 'p50', value: 12, display: '12 ms', highlight: true }, { label: 'p95', value: 56, display: '56 ms', highlight: true } ] },
    name: 'ThreatStream',
    kind: 'Distributed threat detection',
    summary: 'A streaming SIEM pipeline: Kafka to Go workers running Sigma rules, sliding-window correlation and anomaly ML, stored in ClickHouse, with evidence-cited LLM investigation.',
    problem:
      'Detection pipelines must keep up with telemetry, survive worker crashes without losing or duplicating alerts, and give analysts summaries they can verify.',
    flow: ['Sysmon · Okta · Zeek · CloudTrail', 'Kafka', 'Go detectors + Redis windows', 'ClickHouse', 'SOC dashboard'],
    decisions: [
      'At-least-once delivery with idempotent effects: content-hash event ids, deterministic alert ids and ReplacingMergeTree storage.',
      'Compiled Sigma matcher (~1 µs per event) plus correlation windows in Redis via atomic Lua scripts.',
      'Isolation Forest trained in scikit-learn and scored natively in Go; every alert is mapped to MITRE ATT&CK.',
      'LLM incident summaries must cite evidence ids; uncited claims are dropped, with a deterministic fallback.',
    ],
    results: [
      { value: '~9,970', label: 'events / sec end to end' },
      { value: '0', label: 'events lost in crash test' },
      { value: '18 / 18', label: 'attack scenarios detected' },
    ],
    resultsNote: '1M events, one machine',
    stack: ['Go', 'Kafka', 'ClickHouse', 'Redis', 'scikit-learn', 'React', 'Terraform'],
    repo: 'threat-stream',
  },
  {
    slug: 'hostname-agent',
    tagline: 'LLM agent that diagnoses and onboards custom hostnames. Deployed on Cloudflare.',
    tags: ['ai', 'backend'],
    chart: { title: 'Live model eval pass rate', max: 1, rows: [ { label: 'First version', value: 0.833, display: '10 / 12' }, { label: 'With tool policy', value: 1, display: '20 / 20', highlight: true } ] },
    name: 'Cloudflare Hostname Agent',
    kind: 'AI agent on the edge',
    summary: 'An AI agent that onboards, diagnoses and safely removes Cloudflare for SaaS custom hostnames, built on the Agents SDK, Durable Objects, Workflows and Workers AI.',
    problem:
      'Custom hostnames fail for subtle DNS reasons (CAA, DNSSEC, dangling CNAMEs), and deleting one while DNS still points at you leaves a name someone else can claim.',
    flow: ['WebSocket chat', 'Durable Object agent', 'Llama 3.3 + tools', 'DNS-over-HTTPS rule engine', 'Durable Workflows'],
    decisions: [
      'The model explains; a deterministic rule engine decides health. The model can open requests but has no tool to approve them.',
      'Lifecycle as a state table with idempotency keys and workflow fencing for exactly-once effects across retries.',
      'Removal checks DNS, waits a grace period and checks again; unreadable DNS never allows a delete.',
      'Eval of 20 prompts against the real model; tightened tool policy took it from 10/12 to 20/20 across 4 runs.',
    ],
    results: [
      { value: '20 / 20', label: 'live model eval, 4 runs' },
      { value: '109', label: 'automated tests' },
    ],
    resultsNote: 'Deployed on Workers',
    stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'Workflows', 'Workers AI'],
    repo: 'cf_ai_hostname_agent',
    demo: 'https://cf-ai-hostname-agent.hemanthufcs.workers.dev',
  },
  {
    slug: 'quick-chat',
    tagline: 'Real-time chat that scales across servers with Redis Pub/Sub.',
    tags: ['backend'],
    name: 'QuickChat',
    kind: 'Real-time messaging backend',
    summary: 'Horizontally scalable WebSocket messaging in Go, with Redis Pub/Sub as the cross-instance bus.',
    problem:
      'One WebSocket server is easy. With several, a message accepted by instance A must reach clients connected to instance B, without making servers stateful or putting the database on the hot path.',
    flow: ['Clients', 'Go WS servers', 'Redis Pub/Sub', 'Local fan-out', 'Redis history'],
    decisions: [
      'A hub goroutine owns client registration and broadcast in a single select loop: channel ownership instead of a lock around the client map.',
      'Redis Pub/Sub is the fan-out layer, so any server can accept any client and instances scale out independently.',
      'Recent history is served from Redis on connect, keeping PostgreSQL off the connection-setup path.',
      'Handles framing, backpressure and reconnection; concurrency verified data-race-free with Go’s race detector.',
    ],
    results: [
      { value: '5,000', label: 'concurrent connections' },
      { value: '8,500', label: 'messages / sec' },
      { value: '42 ms', label: 'p99 latency' },
    ],
    resultsNote: 'Load test',
    stack: ['Go', 'WebSockets', 'Redis Pub/Sub', 'PostgreSQL', 'React'],
    repo: 'Quick_Chat',
  },
  {
    slug: 'gpu-kernels',
    tagline: 'Hand-written Triton and CUDA kernels, measured against PyTorch.',
    tags: ['ai', 'systems'],
    chart: { title: 'Softmax bandwidth vs. PyTorch', note: 'RTX 3090 · 8192×4096', max: 1, rows: [ { label: 'PyTorch', value: 1, display: '1.00×' }, { label: 'My fused kernel', value: 0.88, display: '0.88×', highlight: true } ] },
    name: 'GPU Kernels for DL',
    kind: 'Performance engineering',
    summary: 'Tiled matmul, fused softmax and parallel reduction in Triton and CUDA C++, benchmarked against cuBLAS and PyTorch.',
    problem:
      'What do vendor libraries do that a clean kernel doesn’t? The answer only shows up when you write the kernel and measure the gap.',
    flow: ['Global mem', 'Shared-mem tiles', 'Warp shuffles', 'Fused epilogue', 'CUDA events'],
    decisions: [
      'GEMM uses shared-memory tiling and L2-swizzled program order to raise cache hit rate on B tiles.',
      'Single-pass fused softmax with warp __shfl_xor_sync reductions: one read and one write instead of three and two.',
      'Two-phase reduction accumulates in fp32 regardless of input dtype to avoid fp16 overflow.',
      'Every kernel is validated against PyTorch, and the missing cuBLAS techniques are named: cp.async double-buffering, mma.sync, epilogue fusion.',
    ],
    results: [
      { value: '0.88×', label: 'of PyTorch softmax bandwidth at 8192×4096' },
      { value: '406 GB/s', label: 'effective bandwidth' },
    ],
    resultsNote: 'RTX 3090',
    stack: ['Triton', 'CUDA C++', 'PyTorch'],
    repo: 'gpu-kernels-dl',
  },
];

export const moreProjects: { name: string; description: string; stack: string[]; repo?: string }[] = [
  {
    name: 'feed-engine',
    description: 'Reddit-style feed backend: Kafka fan-out-on-write into per-user Redis sorted sets with idempotent consumers; 3,200 events/s sustained.',
    stack: ['Go', 'Kafka', 'Redis', 'PostgreSQL'],
    repo: 'feed-engine',
  },
  {
    name: 'LLM Inference Runtime',
    description: 'From-scratch serving runtime with an LRU KV-cache pool and asyncio continuous batching; 4.5× aggregate tokens/s from batch 1 to 8.',
    stack: ['Python', 'PyTorch', 'FastAPI'],
    repo: 'llm-inference-runtime',
  },
  {
    name: 'Agents from First Principles',
    description: 'Hand-rolled ReAct agent with schema-validated tool calls, extended into a LangGraph planner with specialist sub-agents and an eval harness.',
    stack: ['Python', 'LangGraph', 'Pydantic'],
    repo: 'multi-agent-orchestrator',
  },
  {
    name: 'Mitigating Gender Bias in AI Hiring',
    description: 'Fairness metrics, counterfactual augmentation and LIME explanations for LLM candidate screening; >10% smaller demographic-parity gap. Team of 6.',
    stack: ['Python', 'LLMs', 'LIME', 'React'],
    repo: 'Bias-Detection-Mitigation',
  },
  {
    name: 'VoiceCoder',
    description: 'Voice-driven coding for VS Code and Chrome: speech to intent to reviewable diffs at the cursor across Monaco, CodeMirror and Ace.',
    stack: ['TypeScript', 'VS Code API', 'Chrome MV3', 'LLM APIs'],
    repo: 'VoiceCoder',
  },
  {
    name: 'Inbox Triage',
    description: 'Sorts a nonprofit’s shared inbox and drafts replies with an LLM; the OAuth scope guarantees it can never send mail.',
    stack: ['Python', 'Claude API', 'Gmail API'],
    repo: 'inbox-triage',
  },
  {
    name: 'LeetDuel',
    description: 'Two-player daily LeetCode competition with offline-safe merged sync over Firebase.',
    stack: ['TypeScript', 'React', 'Firebase'],
    repo: 'leetduel',
  },
  {
    name: 'File Transfer System',
    description: 'Multithreaded C++17 client/server over raw TCP with a fixed-header wire protocol, chunked I/O and path sanitization.',
    stack: ['C++17', 'POSIX sockets', 'std::thread'],
    repo: 'File-Transfer-System',
  },
  {
    name: 'Banking Server',
    description: 'Multithreaded C++ banking server over TCP with mutex-protected accounts and file-backed persistence.',
    stack: ['C++', 'TCP', 'Multithreading'],
    repo: 'BANKING-SYSTEMS',
  },
];
