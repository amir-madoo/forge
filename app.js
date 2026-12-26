(() => {
  "use strict";

  const STORAGE_KEY = "forgeAI_v1_state";
  const BACKUP_KEY = "forgeAI_v1_backup";
  const SCHEMA_VERSION = 1;

  const MODULES = [{"id": 1, "phase": 1, "phaseName": "Phase 1 · Python, Git, Linux & SQL", "title": "Python Core: Variables, Flow, Functions & Data Structures", "concepts": "Types, loops, dicts, sets, list comprehensions, clean functions, exceptions, reading tracebacks.", "build": "Build a CLI expense & habit CSV parser in pure Python with clean functions and error handling.", "resourceName": "Harvard CS50P (Free)", "resourceUrl": "https://cs50.harvard.edu/python/"}, {"id": 2, "phase": 1, "phaseName": "Phase 1 · Python, Git, Linux & SQL", "title": "Modern Python: OOP, Type Hints, Async & Pytest", "concepts": "Classes, dataclasses, type annotations, async/await for concurrent API calls, uv/venv environments, pytest unit tests.", "build": "Refactor your CLI tool into typed classes, add an async HTTP fetcher (`httpx`), and write 8 passing pytest tests.", "resourceName": "Official Python Docs + Real Python", "resourceUrl": "https://docs.python.org/3/tutorial/"}, {"id": 3, "phase": 1, "phaseName": "Phase 1 · Python, Git, Linux & SQL", "title": "Git, GitHub & Professional Engineering Workflow", "concepts": "Branching, pull requests, clean commits, resolving merge conflicts, `.gitignore`, SSH keys, writing sharp READMEs.", "build": "Publish a clean repo with feature branches, PR history, badges, and reproducible setup instructions.", "resourceName": "MIT Missing Semester (Git & Shell)", "resourceUrl": "https://missing.csail.mit.edu/"}, {"id": 4, "phase": 1, "phaseName": "Phase 1 · Python, Git, Linux & SQL", "title": "Linux CLI, Networking & Shell Scripting", "concepts": "File permissions, pipes, `grep/awk/jq`, `curl`, SSH, environment variables, processes, ports, HTTP status codes.", "build": "Write a bash automation script that pulls a public JSON API with `curl`, filters via `jq`, and logs daily metrics.", "resourceName": "MIT Missing Semester — Shell Tools", "resourceUrl": "https://missing.csail.mit.edu/2020/shell-tools/"}, {"id": 5, "phase": 1, "phaseName": "Phase 1 · Python, Git, Linux & SQL", "title": "SQL Foundations: Joins, Aggregations & Filtering", "concepts": "Relational modeling, PRIMARY/FOREIGN keys, INNER/LEFT/FULL joins, GROUP BY, HAVING, NULL pitfalls.", "build": "Solve all core join & aggregation challenges and design a normalized 4-table e-commerce schema in PostgreSQL.", "resourceName": "SQLBolt + PostgreSQL Exercises", "resourceUrl": "https://pgexercises.com/"}, {"id": 6, "phase": 1, "phaseName": "Phase 1 · Python, Git, Linux & SQL", "title": "Advanced SQL: CTEs, Window Functions & Query Plans", "concepts": "`ROW_NUMBER()`, `RANK()`, `LAG/LEAD`, running totals, deduplicating versioned records, indexes, `EXPLAIN ANALYZE`.", "build": "Write an idempotent SQL query that deduplicates multi-version order feeds and explain its `EXPLAIN ANALYZE` plan.", "resourceName": "PostgreSQL Exercises (Advanced)", "resourceUrl": "https://pgexercises.com/questions/aggregates/"}, {"id": 7, "phase": 2, "phaseName": "Phase 2 · Backend & Modern Data Stack", "title": "Backend APIs with FastAPI & Pydantic Contracts", "concepts": "REST design, request/response schemas with Pydantic v2, dependency injection, OpenAPI docs, background tasks.", "build": "Build a FastAPI service with validated endpoints, structured JSON errors, and automated API tests via `TestClient`.", "resourceName": "FastAPI Official Tutorial", "resourceUrl": "https://fastapi.tiangolo.com/tutorial/"}, {"id": 8, "phase": 2, "phaseName": "Phase 2 · Backend & Modern Data Stack", "title": "PostgreSQL in Production: Auth, Transactions & Redis", "concepts": "ACID transactions, SQLAlchemy/psycopg, JWT authentication, rate limiting, Redis caching for hot API/LLM responses.", "build": "Connect your FastAPI app to PostgreSQL + Redis cache with JWT login and measure latency drop on cached calls.", "resourceName": "PostgreSQL Docs & FastAPI Security", "resourceUrl": "https://fastapi.tiangolo.com/tutorial/security/"}, {"id": 9, "phase": 2, "phaseName": "Phase 2 · Backend & Modern Data Stack", "title": "Data Modeling: Warehouses, Lakehouses & Star Schemas", "concepts": "OLTP vs. OLAP, Fact & Dimension tables, Kimball Star Schema, Slowly Changing Dimensions (SCD Type 2), Grain.", "build": "Model a multi-source sales & user activity dataset into a clean Star Schema with documented grain and SCD Type 2.", "resourceName": "DataTalks.Club Data Engineering Zoomcamp", "resourceUrl": "https://github.com/DataTalksClub/data-engineering-zoomcamp"}, {"id": 10, "phase": 2, "phaseName": "Phase 2 · Backend & Modern Data Stack", "title": "High-Speed Local Analytics: DuckDB, Polars & Parquet", "concepts": "Columnar storage (Parquet), Apache Iceberg/Delta Lake open table formats, DuckDB & Polars for multi-GB local jobs.", "build": "Write a DuckDB + Polars Python pipeline that ingests >1M rows of public CSVs, cleans bad rows into a reject table, and writes partitioned Parquet.", "resourceName": "DuckDB Docs & Polars User Guide", "resourceUrl": "https://duckdb.org/docs/"}, {"id": 11, "phase": 2, "phaseName": "Phase 2 · Backend & Modern Data Stack", "title": "Analytics Engineering: dbt Transformations & Data Quality", "concepts": "Staging/intermediate/mart layers, incremental SQL models, schema tests (`unique`, `not_null`, `relationships`), lineage & Data Contracts.", "build": "Build a dbt Core project over DuckDB or Postgres with 10+ automated quality tests that fail loudly on corrupt data.", "resourceName": "dbt Learn (Free Fundamentals)", "resourceUrl": "https://learn.getdbt.com/"}, {"id": 12, "phase": 2, "phaseName": "Phase 2 · Backend & Modern Data Stack", "title": "Pipeline Orchestration: Apache Airflow & Idempotency", "concepts": "DAGs, retries, backfills, sensors, idempotent reruns (running twice gives identical state), failure alerting.", "build": "Schedule your ETL + dbt pipeline in Apache Airflow (via Docker Compose) and prove safe backfills without duplicates.", "resourceName": "Apache Airflow Official Docs", "resourceUrl": "https://airflow.apache.org/docs/"}, {"id": 13, "phase": 2, "phaseName": "Phase 2 · Backend & Modern Data Stack", "title": "Real-Time Streaming & Big Data Basics (Kafka & PySpark)", "concepts": "Event-driven topics, partitions, consumer groups, offsets, dead-letter queues, PySpark distributed transformations & shuffles.", "build": "Build a local Kafka producer/consumer stream that deduplicates real-time events into DuckDB/Postgres.", "resourceName": "Data Engineering Zoomcamp — Streaming", "resourceUrl": "https://github.com/DataTalksClub/data-engineering-zoomcamp"}, {"id": 14, "phase": 3, "phaseName": "Phase 3 · Practical ML & Deep Learning", "title": "Data Science Core: NumPy, Pandas & Exploratory Analysis", "concepts": "Vectorized operations, missing-data bias, distributions, leakage prevention, inspecting messy real-world inputs before modeling.", "build": "Perform a crisp EDA notebook on a real business dataset documenting 5 data traps and cleaning rules.", "resourceName": "Kaggle Learn (Pandas & Data Cleaning)", "resourceUrl": "https://www.kaggle.com/learn"}, {"id": 15, "phase": 3, "phaseName": "Phase 3 · Practical ML & Deep Learning", "title": "Supervised ML Baseline: scikit-learn & Gradient Boosting", "concepts": "Train/val/test splits, cross-validation, linear/tree models, XGBoost/LightGBM, feature pipelines, avoiding overfitting.", "build": "Train a baseline churn or price predictor in scikit-learn + LightGBM packaged as a clean Python inference script (not just a notebook).", "resourceName": "Google Machine Learning Crash Course", "resourceUrl": "https://developers.google.com/machine-learning/crash-course"}, {"id": 16, "phase": 3, "phaseName": "Phase 3 · Practical ML & Deep Learning", "title": "Evaluation Science: Metrics, Calibration & Error Analysis", "concepts": "Precision, Recall, F1, PR-AUC vs ROC-AUC, why accuracy lies on imbalanced data, slicing errors by failure category.", "build": "Write a 1-page Error Analysis report on your ML baseline showing the top 3 failure modes and one measurable fix.", "resourceName": "Kaggle Intro to ML & Scikit-Learn Metrics", "resourceUrl": "https://scikit-learn.org/stable/modules/model_evaluation.html"}, {"id": 17, "phase": 3, "phaseName": "Phase 3 · Practical ML & Deep Learning", "title": "How Neural Networks & Transformers Actually Work", "concepts": "Tokenization (BPE), embeddings, self-attention, residual streams, KV cache, temperature/top-p sampling, context limits.", "build": "Follow Karpathy's micrograd/minGPT build once so Transformers are concrete engineering, never black-box magic.", "resourceName": "Andrej Karpathy — Zero to Hero + 3Blue1Brown", "resourceUrl": "https://karpathy.ai/zero-to-hero.html"}, {"id": 18, "phase": 3, "phaseName": "Phase 3 · Practical ML & Deep Learning", "title": "Embeddings & Multimodal Vision-Language Models (VLMs)", "concepts": "Dense vector representations, cosine similarity, CLIP, Qwen-VL / Gemini Vision, document OCR & invoice/PDF extraction.", "build": "Build a multimodal script that extracts structured JSON tables from messy receipt/PDF images with confidence flags.", "resourceName": "OpenCV VLM Bootcamp / Hugging Face Learn", "resourceUrl": "https://huggingface.co/learn"}, {"id": 19, "phase": 4, "phaseName": "Phase 4 · Production LLMs & RAG", "title": "LLM API Contracts: Structured JSON & Deterministic Reliability", "concepts": "System vs. developer prompts, strict JSON schema outputs, retries with exponential backoff, streaming SSE, token budgeting.", "build": "Build a FastAPI endpoint wrapping an LLM with strict Pydantic structured outputs, schema validation, and fallback handling.", "resourceName": "Anthropic Academy — Building with APIs", "resourceUrl": "https://anthropic.skilljar.com/"}, {"id": 20, "phase": 4, "phaseName": "Phase 4 · Production LLMs & RAG", "title": "AI Data Pipelines: Document Parsing & Smart Chunking", "concepts": "PDF/HTML layout extraction, semantic vs. recursive chunking, metadata tagging, keeping vector indexes fresh via incremental pipelines.", "build": "Build a repeatable ingestion pipeline that parses PDFs/Markdown into chunked metadata records and handles document updates/deletes.", "resourceName": "DataTalks.Club LLM Zoomcamp (2026)", "resourceUrl": "https://github.com/DataTalksClub/llm-zoomcamp"}, {"id": 21, "phase": 4, "phaseName": "Phase 4 · Production LLMs & RAG", "title": "Vector Databases: pgvector & Qdrant Architecture", "concepts": "HNSW & IVF indexes, recall vs. latency tradeoffs, metadata pre-filtering, why pgvector inside Postgres often beats standalone DBs.", "build": "Index 5,000+ document chunks in PostgreSQL (`pgvector`) or Qdrant with metadata filters and benchmark query latency.", "resourceName": "pgvector & Qdrant Documentation", "resourceUrl": "https://qdrant.tech/documentation/"}, {"id": 22, "phase": 4, "phaseName": "Phase 4 · Production LLMs & RAG", "title": "Hybrid Search (BM25 + Vector) & Cross-Encoder Reranking", "concepts": "Why pure vector search misses exact IDs/acronyms, Reciprocal Rank Fusion (RRF), cross-encoder rerankers, grounded inline citations.", "build": "Upgrade your RAG pipeline to Hybrid Search + Reranking and measure Hit-Rate@5 improvement over naive vector search.", "resourceName": "LLM Zoomcamp — Retrieval & Reranking", "resourceUrl": "https://github.com/DataTalksClub/llm-zoomcamp"}, {"id": 23, "phase": 4, "phaseName": "Phase 4 · Production LLMs & RAG", "title": "RAG Evaluation: Measuring Retrieval & Faithfulness", "concepts": "Golden test datasets (50+ queries), Recall@K, MRR, faithfulness/groundedness checks, catching hallucinations before users do.", "build": "Create a 50-question golden eval suite for Capstone 2 and log exact Recall@5 and groundedness scores before & after tuning.", "resourceName": "Microsoft Generative AI for Beginners", "resourceUrl": "https://github.com/microsoft/generative-ai-for-beginners"}, {"id": 24, "phase": 4, "phaseName": "Phase 4 · Production LLMs & RAG", "title": "Local & Open-Weight LLMs: Ollama, llama.cpp & Quantization", "concepts": "GGUF formats, 4-bit/8-bit quantization, VRAM math, OpenAI-compatible local endpoints, privacy-first on-prem deployments.", "build": "Run an open-weight model locally via Ollama and switch your RAG backend between cloud API and local LLM via a single env var.", "resourceName": "Ollama & Hugging Face LLM Course", "resourceUrl": "https://huggingface.co/learn/llm-course"}, {"id": 25, "phase": 5, "phaseName": "Phase 5 · Agents, MCP, A2A & Evals", "title": "Tool Calling & Stateful Agent Loops (LangGraph / Agents SDK)", "concepts": "Function calling schemas, ReAct loops, explicit state graphs, human-in-the-loop approvals, max-step & budget circuit breakers.", "build": "Build a stateful agent with 3 real tools (SQL query, RAG search, ticket creation) with step caps and human confirmation on writes.", "resourceName": "Hugging Face AI Agents Course (Free)", "resourceUrl": "https://huggingface.co/learn/agents-course"}, {"id": 26, "phase": 5, "phaseName": "Phase 5 · Agents, MCP, A2A & Evals", "title": "Context Engineering: Designing the Model's Working Memory", "concepts": "Dynamic context assembly, prompt caching, compaction/summarization, episodic vs. semantic memory, avoiding context rot.", "build": "Implement automatic conversation compaction + prompt caching in your agent and prove >40% token cost reduction.", "resourceName": "Hugging Face — The Context Course", "resourceUrl": "https://huggingface.co/learn"}, {"id": 27, "phase": 5, "phaseName": "Phase 5 · Agents, MCP, A2A & Evals", "title": "Model Context Protocol (MCP): Universal Agent-to-Tool Standard", "concepts": "Linux Foundation MCP spec: Hosts, Clients, Servers, Tools, Resources, Prompts, stdio vs. Streamable HTTP transport, auth.", "build": "Write and deploy a custom Python MCP server exposing your PostgreSQL database + internal docs to any MCP-compatible client.", "resourceName": "Anthropic Academy — MCP Courses & Spec", "resourceUrl": "https://modelcontextprotocol.io/"}, {"id": 28, "phase": 5, "phaseName": "Phase 5 · Agents, MCP, A2A & Evals", "title": "Multi-Agent Patterns & Agent2Agent (A2A) Protocol", "concepts": "Sequential, Parallel, Supervisor, Handoff & Critic patterns; A2A 1.0 (agent-to-agent discovery/tasks vs MCP agent-to-tools); when a single agent wins.", "build": "Build a 2-agent Researcher + Verifier workflow and benchmark its accuracy vs. token cost against a single strong agent.", "resourceName": "Google 5-Day AI Agents Intensive (Kaggle)", "resourceUrl": "https://www.kaggle.com/learn"}, {"id": 29, "phase": 5, "phaseName": "Phase 5 · Agents, MCP, A2A & Evals", "title": "Harness Engineering: Reliability Around Autonomous Agents", "concepts": "Execution sandboxes, lifecycle hooks, deterministic verifiers, persistent task state, error recovery, long-running workflows.", "build": "Wrap your agent in a production harness with automated self-verification checks, structured retry logic, and full execution logs.", "resourceName": "Learn Harness Engineering (Open Source)", "resourceUrl": "https://github.com/walkinglabs"}, {"id": 30, "phase": 5, "phaseName": "Phase 5 · Agents, MCP, A2A & Evals", "title": "Agent Evaluations, Guardrails & AI Security", "concepts": "Deterministic assertions + LLM-as-a-Judge rubrics, trajectory evals, prompt injection defense, PII redaction, least-privilege tool access.", "build": "Build an automated eval pipeline testing 30 normal + 10 adversarial prompt-injection cases in CI before every deploy.", "resourceName": "Anthropic — Building Effective Agents", "resourceUrl": "https://www.anthropic.com/research/building-effective-agents"}, {"id": 31, "phase": 6, "phaseName": "Phase 6 · LLMOps, Cloud & Job-Ready", "title": "Fine-Tuning & Alignment: SFT, LoRA, DPO & Synthetic Data", "concepts": "When to prompt/RAG vs. fine-tune, dataset curation, QLoRA parameter-efficient tuning, Direct Preference Optimization (DPO), vLLM serving.", "build": "Fine-tune a small open model (1B–7B) via LoRA on a curated JSON-extraction dataset on free Colab/Kaggle GPU and benchmark vs. base model.", "resourceName": "Hugging Face — A Smol Course", "resourceUrl": "https://github.com/huggingface/smol-course"}, {"id": 32, "phase": 6, "phaseName": "Phase 6 · LLMOps, Cloud & Job-Ready", "title": "Docker, Containers & CI/CD (GitHub Actions)", "concepts": "Multi-stage Dockerfiles, Docker Compose (API + Postgres + Redis), secrets management, automated lint/test/eval pipelines on push.", "build": "Containerize your full AI service so `docker compose up` boots API, database, and tests cleanly on any machine.", "resourceName": "Docker Official Getting Started", "resourceUrl": "https://docs.docker.com/get-started/"}, {"id": 33, "phase": 6, "phaseName": "Phase 6 · LLMOps, Cloud & Job-Ready", "title": "Cloud Deployment & Infrastructure Basics (GCP / AWS)", "concepts": "Cloud Run / ECS serverless containers, managed Postgres, object storage (S3/GCS), IAM least privilege, HTTPS, budget alerts.", "build": "Deploy Capstone 4 to a live public HTTPS URL with zero hardcoded keys and automated GitHub Actions deployment.", "resourceName": "Google Cloud Run / AWS Free Tier Docs", "resourceUrl": "https://cloud.google.com/run/docs"}, {"id": 34, "phase": 6, "phaseName": "Phase 6 · LLMOps, Cloud & Job-Ready", "title": "LLMOps: Observability, Tracing & Cost/Latency Control", "concepts": "OpenTelemetry / Langfuse trace trees, p95 latency tracking, token-per-request cost alerts, semantic caching, model routing (small vs. frontier).", "build": "Wire Langfuse tracing + a small-vs-large model router into your live app and document real p95 latency and cost per 1,000 queries.", "resourceName": "Langfuse Docs (Open Source LLMOps)", "resourceUrl": "https://langfuse.com/docs"}, {"id": 35, "phase": 6, "phaseName": "Phase 6 · LLMOps, Cloud & Job-Ready", "title": "Interview Mastery: High-Frequency Python DSA & SQL Patterns", "concepts": "Arrays/Hashing, Two Pointers, Sliding Window, Stacks, Trees/BFS/DFS, Heaps, Graphs — focusing on clean code & complexity explanation.", "build": "Master the Blind 75 / NeetCode 150 core patterns in Python + 25 medium/hard SQL window-function problems.", "resourceName": "NeetCode 150 (Free Roadmap)", "resourceUrl": "https://neetcode.io/roadmap"}, {"id": 36, "phase": 6, "phaseName": "Phase 6 · LLMOps, Cloud & Job-Ready", "title": "AI System Design, Portfolio Case Studies & Hiring Execution", "concepts": "Whiteboarding RAG/Agent/Data architectures under constraints, writing engineering case studies (before/after metrics), Gulf & India MNC outreach.", "build": "Publish 3 crisp architecture case studies with live demos + 5-min Loom walkthroughs and begin targeted applications.", "resourceName": "System Design Primer & Roadmap.sh AI Engineer", "resourceUrl": "https://roadmap.sh/ai-engineer"}];
  const CAPSTONES = [{"id": "cap_data", "title": "Capstone 1 · Idempotent Medallion Data Pipeline", "stack": "Python · DuckDB / PostgreSQL · dbt Core · Apache Airflow · Docker", "desc": "Ingests multi-source raw feeds into Bronze/Silver/Gold Star Schema tables, quarantines bad rows, runs 15+ dbt data quality tests, and supports safe backfills.", "stages": ["Schema & Star Model", "DuckDB/SQL ETL", "dbt Quality Tests", "Airflow DAG + Docker", "GitHub Case Study"]}, {"id": "cap_rag", "title": "Capstone 2 · Enterprise Hybrid-Search RAG Engine", "stack": "FastAPI · PostgreSQL (pgvector) · BM25 + Reranker · Structured JSON · Evals", "desc": "Document ingestion pipeline with incremental updates, hybrid dense+keyword retrieval, cross-encoder reranking, strict inline citations, and a 50-query golden eval benchmark.", "stages": ["Chunk & Ingest Pipeline", "Hybrid Search + Rerank", "FastAPI + Citations", "50-Query Eval Suite", "Live Demo & Metrics"]}, {"id": "cap_agent", "title": "Capstone 3 · Multi-Tool MCP Agent & Reliability Harness", "stack": "Python MCP Server · LangGraph / Agents SDK · Context Compaction · Guardrails", "desc": "Autonomous support/ops agent connected to real SQL and docs via MCP, protected by human-in-the-loop write approvals, prompt-injection tests, and LLM-as-a-Judge evals.", "stages": ["Custom MCP Server", "Stateful Tool Graph", "Context & Budget Control", "Security & Judge Evals", "Architecture Write-up"]}, {"id": "cap_prod", "title": "Capstone 4 · Full-Stack Deployed AI Production Service", "stack": "Docker · Cloud Run / AWS · GitHub Actions CI/CD · Redis · Langfuse Tracing", "desc": "Live public HTTPS AI product combining data freshness, semantic caching, model routing (small vs. frontier), and a real latency & cost observability dashboard.", "stages": ["End-to-End MVP", "Docker + CI/CD", "Live Cloud HTTPS", "Langfuse Cost/Latency", "5-Min Walkthrough Video"]}];
  const INTERVIEW_QA = [{"cat": "Data & SQL", "q": "How do you prove a batch data pipeline is idempotent (safe to rerun)?", "a": "Design loads around deterministic primary keys and overwrite/UPSERT logic (e.g., `INSERT ... ON CONFLICT DO UPDATE` or partition replacement by execution date). Use `ROW_NUMBER() OVER (PARTITION BY id ORDER BY version DESC)` to keep only the latest version, write malformed rows to a dead-letter table instead of dropping silently, and test by replaying the same batch twice to confirm identical row counts and aggregates."}, {"cat": "Data & SQL", "q": "When should you use dbt vs. PySpark / Python transformations?", "a": "Use dbt for SQL-expressible transformations already inside a warehouse/lakehouse (Star Schemas, incremental models, schema tests, automatic lineage). Use Python/Polars/PySpark when processing unstructured data (PDFs, logs, JSON), calling external APIs/embeddings, or handling massive distributed compute before loading."}, {"cat": "Data & SQL", "q": "Why use Parquet + Apache Iceberg instead of raw CSVs in a Data Lake?", "a": "Parquet is columnar and compressed, letting engines read only required columns (10–50× faster & cheaper). Iceberg adds ACID transactions, schema evolution, partition pruning, and time-travel rollbacks on top of cheap object storage (S3/GCS)."}, {"cat": "RAG & Search", "q": "Why does pure vector search fail in production, and how do you fix it?", "a": "Dense embeddings blur exact identifiers (SKU codes, error IDs, legal clauses, names). Fix it with Hybrid Search combining sparse keyword matching (BM25) + dense vectors merged via Reciprocal Rank Fusion (RRF), followed by a fast cross-encoder reranker on the top 20–50 candidates."}, {"cat": "RAG & Search", "q": "How do you keep a RAG vector database fresh without re-embedding everything?", "a": "Track a content hash and `updated_at` timestamp per source document/chunk in Postgres. Run an incremental ingestion job (Airflow/cron) that diffs hashes, deletes orphaned chunks for removed docs, and embeds only newly added or changed chunks."}, {"cat": "RAG & Search", "q": "How do you systematically reduce hallucinations in a production RAG system?", "a": "Separate retrieval failures from generation failures first via evals. Improve chunk boundaries & metadata filtering, require strict JSON outputs with verbatim source quote IDs, instruct explicit 'I do not have enough evidence' abstention when context score is below threshold, and verify answers with an automated faithfulness judge."}, {"cat": "Agents & Protocols", "q": "What is the exact difference between MCP and A2A protocols?", "a": "MCP (Model Context Protocol, Linux Foundation) standardizes how an agent connects vertically to external tools, databases, and resources (like USB-C for tools). A2A (Agent2Agent) standardizes how autonomous agents discover and delegate tasks horizontally to other agents across systems."}, {"cat": "Agents & Protocols", "q": "What is Context Engineering, and how is it different from Prompt Engineering?", "a": "Prompt engineering tunes static instructions. Context engineering is the systems discipline of dynamically selecting, structuring, compacting, caching, and pruning everything entering the model's context window across every turn — system rules, tool schemas, retrieved facts, memory, and prior observations — to maximize accuracy while preventing context rot and cost blowups."}, {"cat": "Agents & Protocols", "q": "When should you NOT build a multi-agent system?", "a": "Multi-agent workflows can multiply token costs (up to 5–15×) and compound latency and failure surfaces. Start with a single strong model + clean tools + deterministic workflow code. Split into specialized sub-agents only when context windows collide, permissions must be isolated, or independent tasks genuinely benefit from parallel execution."}, {"cat": "Agents & Protocols", "q": "How do you defend an AI agent against indirect prompt injection?", "a": "Never trust retrieved documents or web pages as instructions. Apply strict least-privilege tool scopes, require deterministic human-in-the-loop approval for state-changing actions (payments, deletes, emails), validate tool arguments with strict Pydantic schemas, isolate execution in sandboxes, and run adversarial red-team suites in CI."}, {"cat": "Evals & LLMOps", "q": "How do you evaluate a non-deterministic AI system before deploying a prompt or model change?", "a": "Build a versioned golden dataset of 50–200 real production edge cases. Run layered checks: (1) fast deterministic assertions (valid JSON, latency, cost, tool-call match), (2) retrieval metrics (Recall@K, MRR), and (3) calibrated LLM-as-a-Judge rubrics validated against human-labeled examples. Never ship a change that regresses key slices."}, {"cat": "Evals & LLMOps", "q": "How do you cut an LLM application's API bill by 60–80% without losing quality?", "a": "1) Route simple classification/extraction queries to fast small models and reserve frontier models for hard reasoning; 2) Enable prefix prompt caching on static system instructions/tools; 3) Add Redis semantic caching for frequent queries; 4) Compact tool outputs and conversation history aggressively; 5) Enforce strict max-token and max-step caps."}, {"cat": "Evals & LLMOps", "q": "When should you fine-tune an open model vs. stick to RAG + Prompting?", "a": "Use RAG for changing knowledge and facts (fine-tuning doesn't reliably update facts and adds hallucination risk). Fine-tune (SFT/LoRA/DPO) when you need a strict output style, domain-specific tone, ultra-low latency/cost at massive volume, or specialized tool-calling behavior on a smaller self-hosted model."}, {"cat": "Backend & System Design", "q": "Design a scalable Document Q&A & Agent API for 10,000 enterprise users.", "a": "Decouple ingestion from query serving: async worker queue (Celery/Airflow) parses & embeds docs into tenant-isolated Postgres+pgvector (row-level security). Query path: FastAPI async gateway -> JWT auth & rate limit (Redis) -> semantic cache check -> hybrid search + rerank -> streaming SSE LLM response -> async Langfuse telemetry & cost logging."}, {"cat": "Backend & System Design", "q": "Why does `async/await` matter in Python AI backends?", "a": "LLM API calls and database queries are heavily I/O-bound (waiting 1–10 seconds for network tokens). Synchronous workers block threads while waiting; async FastAPI + `httpx` handles hundreds of concurrent streaming LLM requests cleanly on minimal RAM."}, {"cat": "ML Foundations", "q": "Why is raw Accuracy misleading on imbalanced datasets (like fraud or churn)?", "a": "If 99% of transactions are legitimate, a dumb model predicting 'not fraud' every time gets 99% accuracy while catching 0% of actual fraud. Track Precision (how many flagged are truly positive), Recall (how many actual positives were caught), F1, and PR-AUC tied directly to business cost of false positives vs. false negatives."}];

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function buildDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      activeModuleId: 1,
      completed: {},      // moduleId -> { date, note }
      capstones: {},      // capId -> { stages: [bool...], url: "" }
      masteredQA: [],       // indices
      draftNote: ""
    };
  }

  function sanitizeState(raw) {
    const base = buildDefaultState();
    if (!raw || typeof raw !== "object") return base;
    const clean = { ...base };
    if (Number.isInteger(raw.activeModuleId) && raw.activeModuleId >= 1 && raw.activeModuleId <= MODULES.length) {
      clean.activeModuleId = raw.activeModuleId;
    }
    if (raw.completed && typeof raw.completed === "object") clean.completed = raw.completed;
    if (raw.capstones && typeof raw.capstones === "object") clean.capstones = raw.capstones;
    if (Array.isArray(raw.masteredQA)) clean.masteredQA = raw.masteredQA.filter((i) => Number.isInteger(i) && i >= 0 && i < INTERVIEW_QA.length);
    if (typeof raw.draftNote === "string") clean.draftNote = raw.draftNote;
    return clean;
  }

  let storageOk = true;
  function loadState() {
    try {
      const p = localStorage.getItem(STORAGE_KEY);
      if (p) return sanitizeState(JSON.parse(p));
      const b = localStorage.getItem(BACKUP_KEY);
      if (b) return sanitizeState(JSON.parse(b));
    } catch (_) {
      try {
        const b = localStorage.getItem(BACKUP_KEY);
        if (b) return sanitizeState(JSON.parse(b));
      } catch (__) {
        storageOk = false;
      }
    }
    return buildDefaultState();
  }

  function saveState() {
    if (!storageOk) return;
    try {
      const payload = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, payload);
      if (localStorage.getItem(STORAGE_KEY) === payload) localStorage.setItem(BACKUP_KEY, payload);
    } catch (_) {
      storageOk = false;
      document.getElementById("storage-warning")?.classList.remove("hidden");
    }
  }

  let state = loadState();
  let selectedPhaseFilter = 0;
  let selectedQAFilter = "All";
  let revealedQA = new Set();
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function getNextUnfinishedId(afterId = 0) {
    for (let i = afterId; i < MODULES.length; i++) {
      if (!state.completed[MODULES[i].id]) return MODULES[i].id;
    }
    for (let i = 0; i < MODULES.length; i++) {
      if (!state.completed[MODULES[i].id]) return MODULES[i].id;
    }
    return MODULES[MODULES.length - 1].id;
  }

  function escapeHTML(str) {
    return String(str || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function renderHeader() {
    const doneCount = Object.keys(state.completed).length;
    const pct = Math.round((doneCount / MODULES.length) * 100);
    document.getElementById("header-pct").textContent = `${pct}%`;
    document.getElementById("header-count").textContent = `${doneCount} / ${MODULES.length}`;
    document.getElementById("overall-progress-fill").style.width = `${pct}%`;
  }

  function renderQueueTab() {
    renderHeader();
    const mod = MODULES.find((m) => m.id === state.activeModuleId) || MODULES[0];
    const isDone = Boolean(state.completed[mod.id]);

    document.getElementById("mod-phase-pill").textContent = mod.phaseName;
    document.getElementById("mod-num-label").textContent = `Module ${mod.id} of ${MODULES.length}${isDone ? " · Shipped" : ""}`;
    document.getElementById("mod-title").textContent = mod.title;
    document.getElementById("mod-concepts").textContent = `Core Skills: ${mod.concepts}`;
    document.getElementById("mod-build").textContent = mod.build;

    const rLink = document.getElementById("mod-resource-link");
    rLink.href = mod.resourceUrl;
    rLink.textContent = `Open: ${mod.resourceName}`;

    const inp = document.getElementById("input-proof-note");
    inp.value = isDone ? (state.completed[mod.id].note || "") : (state.draftNote || "");

    const shipBtn = document.getElementById("btn-ship-module");
    shipBtn.textContent = isDone ? "Update Proof & Jump to Next Unfinished" : `Ship Module ${mod.id} & Advance Queue`;

    // Recent shipped proof
    const shippedEntries = Object.entries(state.completed)
      .map(([id, info]) => ({ id: Number(id), ...info }))
      .sort((a, b) => (b.ts || 0) - (a.ts || 0));

    const recent7 = shippedEntries.filter((e) => (Date.now() - (e.ts || 0)) <= 7 * 86400000).length;
    document.getElementById("shipped-week-badge").textContent = `${recent7} shipped last 7d`;

    const listEl = document.getElementById("recent-proofs");
    if (shippedEntries.length === 0) {
      listEl.innerHTML = `<p class="muted">No shipped modules yet. Build Module 1's small Python CLI, paste a short note or GitHub link above, and ship it.</p>`;
    } else {
      listEl.innerHTML = shippedEntries.slice(0, 6).map((e) => {
        const m = MODULES.find((x) => x.id === e.id);
        return `
          <div class="proof-item">
            <div class="proof-item-top">
              <span>#${e.id} · ${escapeHTML(m ? m.title : "")}</span>
              <span class="muted-inline">${escapeHTML(e.date)}</span>
            </div>
            <div class="proof-item-note">${escapeHTML(e.note || "Shipped & verified.")}</div>
          </div>
        `;
      }).join("");
    }
  }

  function renderCapstonesTab() {
    const el = document.getElementById("capstone-list");
    el.innerHTML = CAPSTONES.map((cap) => {
      const saved = state.capstones[cap.id] || { stages: cap.stages.map(() => false), url: "" };
      const doneStages = saved.stages.filter(Boolean).length;
      return `
        <article class="card cap-card">
          <div class="card-head">
            <h3 class="card-title">${cap.title}</h3>
            <span class="pill ${doneStages === cap.stages.length ? "pill-green" : "pill-cyan"}">${doneStages} / ${cap.stages.length}</span>
          </div>
          <p class="cap-stack">${cap.stack}</p>
          <p class="cap-desc">${cap.desc}</p>
          <div class="stage-grid">
            ${cap.stages.map((st, idx) => `
              <button type="button" class="stage-btn ${saved.stages[idx] ? "done" : ""}" data-cap="${cap.id}" data-stage="${idx}">
                ${saved.stages[idx] ? "✓ " : ""}${st}
              </button>
            `).join("")}
          </div>
          <div class="cap-url-row">
            <input type="url" data-cap-url="${cap.id}" value="${escapeHTML(saved.url || "")}" placeholder="GitHub Repo or Live Demo URL..." />
          </div>
        </article>
      `;
    }).join("");
  }

  function renderInterviewTab() {
    document.getElementById("qa-mastered-count").textContent = `${state.masteredQA.length} / ${INTERVIEW_QA.length} Mastered`;
    const cats = ["All", ...new Set(INTERVIEW_QA.map((q) => q.cat))];
    document.getElementById("qa-filters").innerHTML = cats.map((c) => `
      <button type="button" class="chip-btn ${selectedQAFilter === c ? "active" : ""}" data-qacat="${c}">${c}</button>
    `).join("");

    const listEl = document.getElementById("qa-list");
    listEl.innerHTML = INTERVIEW_QA.map((item, idx) => {
      if (selectedQAFilter !== "All" && item.cat !== selectedQAFilter) return "";
      const isMastered = state.masteredQA.includes(idx);
      const isRevealed = revealedQA.has(idx);
      return `
        <article class="qa-card ${isMastered ? "mastered" : ""}">
          <span class="qa-cat">${item.cat}</span>
          <h3 class="qa-q">${item.q}</h3>
          ${isRevealed ? `<div class="qa-ans">${item.a}</div>` : ""}
          <div class="qa-actions">
            <button type="button" class="btn btn-secondary" data-reveal-qa="${idx}">${isRevealed ? "Hide Answer" : "Reveal Answer"}</button>
            <button type="button" class="btn ${isMastered ? "btn-primary" : "btn-ghost-inline"}" data-master-qa="${idx}">${isMastered ? "Mastered ✓" : "Mark Mastered"}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderRoadmapTab() {
    const phases = [
      [0, "All (36)"],
      [1, "P1: Core"],
      [2, "P2: Data"],
      [3, "P3: ML"],
      [4, "P4: RAG"],
      [5, "P5: Agents"],
      [6, "P6: Ops"]
    ];
    document.getElementById("phase-filters").innerHTML = phases.map(([p, label]) => `
      <button type="button" class="chip-btn ${selectedPhaseFilter === p ? "active" : ""}" data-pfilter="${p}">${label}</button>
    `).join("");

    const filtered = selectedPhaseFilter === 0 ? MODULES : MODULES.filter((m) => m.phase === selectedPhaseFilter);
    document.getElementById("syllabus-list").innerHTML = filtered.map((m) => {
      const isDone = Boolean(state.completed[m.id]);
      const isActive = m.id === state.activeModuleId;
      return `
        <div class="syl-row ${isDone ? "is-done" : ""} ${isActive ? "is-active" : ""}">
          <div class="syl-left">
            <span class="syl-title">#${m.id} · ${m.title}</span>
            <span class="syl-sub">${m.phaseName} · ${m.resourceName}</span>
          </div>
          <button type="button" class="btn-mini" data-jump-mod="${m.id}">
            ${isDone ? "Done ✓" : (isActive ? "Active" : "Open")}
          </button>
        </div>
      `;
    }).join("");
  }

  function switchTab(tab) {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${tab}`));
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("input-proof-note").addEventListener("input", (e) => {
      state.draftNote = e.target.value;
      saveState();
    });

    document.getElementById("btn-skip-peek").addEventListener("click", () => {
      state.activeModuleId = (state.activeModuleId % MODULES.length) + 1;
      saveState();
      renderQueueTab();
      renderRoadmapTab();
    });

    document.getElementById("btn-ship-module").addEventListener("click", () => {
      const mod = MODULES.find((m) => m.id === state.activeModuleId) || MODULES[0];
      const note = document.getElementById("input-proof-note").value.trim();
      state.completed[mod.id] = {
        date: todayISO(),
        ts: Date.now(),
        note: note || `Completed: ${mod.build}`
      };
      state.draftNote = "";
      state.activeModuleId = getNextUnfinishedId(mod.id);
      saveState();
      renderAll();
      if (navigator.vibrate) navigator.vibrate(35);
      showToast(`Shipped Module #${mod.id}! Queue moved to #${state.activeModuleId}.`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Capstones delegation
    document.getElementById("capstone-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cap]");
      if (!btn) return;
      const capId = btn.dataset.cap;
      const stageIdx = Number(btn.dataset.stage);
      const cap = CAPSTONES.find((c) => c.id === capId);
      if (!cap) return;
      if (!state.capstones[capId]) state.capstones[capId] = { stages: cap.stages.map(() => false), url: "" };
      state.capstones[capId].stages[stageIdx] = !state.capstones[capId].stages[stageIdx];
      saveState();
      renderCapstonesTab();
    });

    document.getElementById("capstone-list").addEventListener("input", (e) => {
      const inp = e.target.closest("[data-cap-url]");
      if (!inp) return;
      const capId = inp.dataset.capUrl;
      const cap = CAPSTONES.find((c) => c.id === capId);
      if (!state.capstones[capId]) state.capstones[capId] = { stages: cap.stages.map(() => false), url: "" };
      state.capstones[capId].url = inp.value;
      saveState();
    });

    // Interview delegation
    document.getElementById("qa-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qacat]");
      if (!btn) return;
      selectedQAFilter = btn.dataset.qacat;
      renderInterviewTab();
    });

    document.getElementById("qa-list").addEventListener("click", (e) => {
      const rev = e.target.closest("[data-reveal-qa]");
      if (rev) {
        const idx = Number(rev.dataset.revealQa);
        if (revealedQA.has(idx)) revealedQA.delete(idx);
        else revealedQA.add(idx);
        renderInterviewTab();
        return;
      }
      const mast = e.target.closest("[data-master-qa]");
      if (mast) {
        const idx = Number(mast.dataset.masterQa);
        if (state.masteredQA.includes(idx)) state.masteredQA = state.masteredQA.filter((x) => x !== idx);
        else state.masteredQA.push(idx);
        saveState();
        renderInterviewTab();
      }
    });

    // Syllabus delegation
    document.getElementById("phase-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pfilter]");
      if (!btn) return;
      selectedPhaseFilter = Number(btn.dataset.pfilter);
      renderRoadmapTab();
    });

    document.getElementById("syllabus-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-mod]");
      if (!btn) return;
      state.activeModuleId = Number(btn.dataset.jumpMod);
      saveState();
      renderQueueTab();
      renderRoadmapTab();
      switchTab("queue");
    });

    // Export / Import JSON
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `forge-ai-backup-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("JSON backup downloaded.");
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.schemaVersion === SCHEMA_VERSION) {
            state = sanitizeState(parsed);
            saveState();
            renderAll();
            showToast("Backup restored safely!");
          } else {
            showToast("Unrecognized ForgeAI backup file.");
          }
        } catch (_) {
          showToast("Invalid JSON file.");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });
  }

  function renderAll() {
    renderQueueTab();
    renderCapstonesTab();
    renderInterviewTab();
    renderRoadmapTab();
  }

  bindEvents();
  renderAll();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
