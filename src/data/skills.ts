/** Grouped by how they are used. Only tools with real usage in roles or projects. */
export const skills = [
  { group: 'Languages', items: ['Python', 'C++20', 'Go', 'Java', 'TypeScript', 'C#', 'SQL'] },
  { group: 'Backend & distributed systems', items: ['Spring Boot', '.NET', 'FastAPI', 'Kafka', 'gRPC', 'REST', 'WebSockets', 'Microservices', 'Event-driven design', 'Idempotency & transactional outbox'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'WebSockets', 'Dashboards & data visualization'] },
  { group: 'Low-latency systems', items: ['Lock-free SPSC queues', 'Zero-allocation data structures', 'TCP / UDP networking', 'NASDAQ ITCH 5.0', 'Crash-safe journaling', 'Latency benchmarking'] },
  { group: 'AI / ML', items: ['PyTorch', 'Transformers', 'LoRA / DPO fine-tuning', 'LLM serving (KV cache, continuous batching)', 'CUDA graphs', 'Triton', 'CUDA', 'Multi-GPU DDP', 'Hugging Face', 'LLM agents & tool calling', 'MCP', 'LLM evaluation', 'RAG', 'LangGraph', 'MLflow', 'scikit-learn', 'Computer vision'] },
  { group: 'Security', items: ['Prompt-injection detection', 'Secret / PII redaction', 'MCP tool authorization', 'Sigma rules', 'MITRE ATT&CK', 'Row-level security'] },
  { group: 'Quant research', items: ['Market microstructure', 'Order-flow features', 'Purged walk-forward validation', 'Execution simulation'] },
  { group: 'Cloud & infrastructure', items: ['AWS', 'Azure', 'Cloudflare Workers', 'Kubernetes', 'Docker', 'Terraform', 'Prometheus', 'Grafana', 'GitHub Actions', 'Linux'] },
  { group: 'Data', items: ['PostgreSQL', 'ClickHouse', 'Redis', 'MySQL', 'MongoDB', 'DynamoDB', 'Parquet'] },
  { group: 'Practices', items: ['Profiling (perf, GDB)', 'Fuzzing & sanitizers', 'Benchmarking in CI', 'Canary releases', 'On-call & incident response', 'Code review'] },
] as const;
