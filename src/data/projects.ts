// -----------------------------------------------------------------------------
// PROJECTS
// -----------------------------------------------------------------------------
// To add a project, append one object to the `projects` array below and give it
// a `group`. It automatically gets a row in the right group on the home index,
// its own detail page at /projects/[slug], and its own generated mark. The
// array order is the render order.
//
// Repo links: several projects are not pushed to GitHub yet. Their `links` array
// is left empty and marked with a TODO. To publish one, drop in:
//   links: [{ label: "GitHub", href: "https://github.com/..." }],
// -----------------------------------------------------------------------------

export type ProjectGroup = "ai" | "frontend";

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: string;
  group: ProjectGroup;
  tagline: string;
  summary: string;
  /** Long-form paragraphs shown on the detail page. */
  overview: string[];
  /** Short bullet highlights shown on the detail page. */
  highlights: string[];
  role: string;
  stack: string[];
  links: { label: string; href: string }[];
  featured: boolean;
};

export const groups: {
  id: ProjectGroup;
  index: string;
  label: string;
  note: string;
}[] = [
  {
    id: "ai",
    index: "A",
    label: "AI, machine learning, and data science",
    note: "Retrieval, agents, training, serving, MLOps, and applied modeling, each built with an evaluation harness rather than a demo script.",
  },
  {
    id: "frontend",
    index: "B",
    label: "Front-end engineering",
    note: "Interface systems built from scratch, with accessibility, virtualization, and measured performance as the starting point.",
  },
];

export const projects: Project[] = [
  // ---------------------------------------------------------------------------
  // AI, MACHINE LEARNING, AND DATA SCIENCE
  // ---------------------------------------------------------------------------
  {
    slug: "veritas",
    title: "Veritas",
    year: "2026",
    category: "LLM Platform",
    group: "ai",
    tagline:
      "An LLM answer-generation and content-quality platform built around evaluation and cost control.",
    summary:
      "Agentic generation pipeline with a prompt registry, RAGAS-style evaluation, statistical A/B experiments, and a cost and latency router.",
    overview: [
      "Veritas is a platform for generating high-quality answers with large language models while keeping quality measurable and cost predictable. Instead of treating a single prompt as fixed, the system runs an agentic pipeline that composes retrieval, generation, and checking steps, then scores each output against explicit quality criteria.",
      "A central prompt registry versions every prompt so changes are tracked and reproducible. A RAGAS-style evaluation layer measures faithfulness, relevance, and answer quality, and an experiment harness runs A/B tests with proper statistics so improvements are supported by evidence rather than intuition.",
      "A cost and latency router selects the appropriate model for each request based on difficulty and budget. In an offline benchmark this router reduced cost by 89 percent compared with routing every request to the most capable model, while holding output quality within the accepted range. The service is packaged with FastAPI and Docker for straightforward deployment.",
    ],
    highlights: [
      "Agentic generation pipeline that composes retrieval, generation, and checking steps.",
      "Versioned prompt registry for reproducible prompt changes.",
      "RAGAS-style evaluation measuring faithfulness, relevance, and answer quality.",
      "A/B experiment harness with statistical testing.",
      "Cost and latency router that cut cost by 89 percent in an offline benchmark.",
      "Packaged with FastAPI and Docker.",
    ],
    role: "Design and implementation of the full pipeline, evaluation, and routing.",
    stack: ["Python", "FastAPI", "Docker", "LLM Evaluation", "RAG", "Agents"],
    links: [],
    featured: true,
  },
  {
    slug: "healthcare-claims-fraud-detection",
    title: "Healthcare Claims Fraud Detection",
    year: "2025",
    category: "Applied ML",
    group: "ai",
    tagline:
      "A fraud-detection pipeline over more than 558,000 Medicare claims with an explainable model.",
    summary:
      "Gradient-boosted model over 558K+ Medicare claims reaching an AUC-ROC of 0.958, with SHAP explanations and a Power BI reporting layer.",
    overview: [
      "This project detects potentially fraudulent healthcare claims across a dataset of more than 558,000 Medicare records. The pipeline moves from raw claims data through feature engineering into a gradient-boosted classification model trained to separate suspicious claims from routine ones.",
      "The final XGBoost model reached an AUC-ROC of 0.958 on held-out data. SHAP was used to explain individual predictions and to surface the features that drove each fraud signal, which matters in a domain where decisions need to be justifiable rather than opaque.",
      "A Power BI reporting layer turns model output into views that a reviewer can act on, connecting the statistical work to a practical review workflow.",
    ],
    highlights: [
      "More than 558,000 Medicare claims processed.",
      "XGBoost model reaching an AUC-ROC of 0.958.",
      "SHAP explanations for individual predictions.",
      "SQL feature preparation and Power BI reporting layer.",
    ],
    role: "End-to-end pipeline, modeling, explainability, and reporting.",
    stack: ["Python", "SQL", "XGBoost", "SHAP", "Power BI"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/RohanAdithyaGarlapati/Healthcare-Claims-Fraud_Detection",
      },
    ],
    featured: true,
  },
  {
    slug: "ml-performance-regression-pipeline",
    title: "ML Performance Regression Pipeline",
    year: "2026",
    category: "MLOps",
    group: "ai",
    tagline:
      "An end-to-end benchmarking pipeline that catches performance regressions before release.",
    summary:
      "Statistical regression detection over 2,800+ benchmark records with rolling baselines and Mann–Whitney U testing, wired into CI with DuckDB, S3, GitHub Actions, and a Streamlit dashboard.",
    overview: [
      "This project is an end-to-end ML benchmarking pipeline that measures latency, throughput, and scalability across distributed workloads. Benchmark results are stored in Amazon S3 through interchangeable local and cloud storage backends, so the same pipeline runs identically on a laptop and in CI.",
      "An automated ETL workflow validates and loads more than 2,800 benchmark records into DuckDB, eliminating duplicate executions and keeping the analytical dataset consistent across distributed CI pipeline reruns.",
      "Regression detection is statistical rather than threshold-based: rolling baselines combined with Mann–Whitney U testing identified 16–19% latency degradations with accurate changepoint localization and minimal false positives. A Streamlit monitoring dashboard integrated with GitHub Actions provides automated regression validation, release-quality verification, and continuous benchmark reporting across multi-worker testing environments.",
    ],
    highlights: [
      "Latency, throughput, and scalability measured across distributed workloads.",
      "2,800+ benchmark records validated and loaded into DuckDB with duplicate elimination.",
      "Interchangeable local and Amazon S3 storage backends via boto3.",
      "Rolling baselines with Mann–Whitney U testing catching 16–19% latency degradations.",
      "Accurate changepoint localization with minimal false positives.",
      "Streamlit dashboard wired into GitHub Actions for CI-time regression validation.",
      "Tested with pytest across multi-worker environments.",
    ],
    role: "Design and implementation of the pipeline, statistical detection, and dashboard.",
    stack: [
      "Python",
      "DuckDB",
      "Amazon S3",
      "boto3",
      "GitHub Actions",
      "pytest",
      "Streamlit",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/RohanAdithyaGarlapati" },
    ],
    featured: true,
  },
  {
    slug: "mini-search-engine",
    title: "Mini Search Engine",
    year: "2026",
    category: "Information Retrieval",
    group: "ai",
    tagline:
      "A full-stack search engine built from first principles, with an inverted index and BM25 ranking.",
    summary:
      "BM25 ranking and inverted indexing implemented from scratch, served through FastAPI with a React front end, containerized with Docker and deployed to the cloud.",
    overview: [
      "Mini Search Engine implements the core of a search system from first principles. Documents are tokenized with NLTK and stored in an inverted index, and queries are ranked with a BM25 scoring function written directly rather than imported from a search library, which makes the retrieval behavior transparent and tunable.",
      "A FastAPI backend supports Boolean, phrase, and keyword searches, while a React front end delivers a responsive search experience with highlighted results and optimized query performance.",
      "The application is containerized with Docker and deployed as cloud-hosted services, creating a portable environment that supports consistent development, testing, and production-ready deployment.",
    ],
    highlights: [
      "Inverted index and BM25 ranking implemented from scratch.",
      "Boolean, phrase, and keyword search modes.",
      "FastAPI backend with a React front end and highlighted results.",
      "NLTK-based tokenization and text processing.",
      "Containerized with Docker and deployed to cloud-hosted services.",
    ],
    role: "Full build from indexing through ranking, API, and interface.",
    stack: ["Python", "FastAPI", "React", "NLTK", "Docker"],
    links: [
      { label: "Live site", href: "https://mini-search-engine-eta.vercel.app" },
      {
        label: "GitHub",
        href: "https://github.com/RohanAdithyaGarlapati/mini-search-engine",
      },
    ],
    featured: true,
  },
  {
    slug: "deep-rl-cartpole",
    title: "Deep RL — CartPole Balancing",
    year: "2025",
    category: "Reinforcement Learning",
    group: "ai",
    tagline:
      "A Deep Q-Network that solves continuous-state CartPole with stable, reproducible training.",
    summary:
      "DQN in PyTorch with experience replay and target network synchronization, evaluated through reward tracking, hyperparameter optimization, and convergence analysis.",
    overview: [
      "This project implements a Deep Q-Network with PyTorch to solve the continuous-state CartPole environment from OpenAI Gymnasium. Experience replay decorrelates training samples and target network synchronization stabilizes learning, the two techniques that turn a naive Q-learner into a stable reinforcement learning agent.",
      "Training performance is evaluated with reward tracking, hyperparameter optimization, and convergence analysis, improving learning stability across runs rather than relying on a single lucky seed.",
      "Experimental findings are documented through reproducible training visualizations, so the learning behavior can be inspected and the results independently verified.",
    ],
    highlights: [
      "Deep Q-Network implemented in PyTorch.",
      "Experience replay and target network synchronization for stable learning.",
      "Continuous-state CartPole environments solved via OpenAI Gymnasium.",
      "Reward tracking, hyperparameter optimization, and convergence analysis.",
      "Reproducible training visualizations documenting experimental findings.",
    ],
    role: "Implementation of the agent, training loop, and evaluation.",
    stack: ["Python", "PyTorch", "OpenAI Gymnasium"],
    links: [
      { label: "GitHub", href: "https://github.com/RohanAdithyaGarlapati" },
    ],
    featured: true,
  },
  {
    slug: "voice-pathology-detection",
    title: "Voice Pathology Detection",
    year: "2025",
    category: "Applied ML",
    group: "ai",
    tagline:
      "Detecting pathological voice from audio biomarkers with classical and deep models.",
    summary:
      "Audio biomarker pipeline separating pathological from healthy voice, combining an explainable XGBoost model with a PyTorch CNN, served through Docker and FastAPI.",
    overview: [
      "This project classifies voice recordings as pathological or healthy using audio biomarkers. Signal features are extracted with librosa, forming the input to two complementary models: a gradient-boosted classifier with SHAP for explainability, and a convolutional neural network in PyTorch that learns directly from the audio representation.",
      "Pairing an explainable classical model with a deep model gives both a transparent baseline and a higher-capacity learner, which is useful when the goal is understanding as well as accuracy.",
      "The system is packaged with a Dockerized FastAPI service so inference can be run behind a simple endpoint.",
    ],
    highlights: [
      "Audio feature extraction with librosa.",
      "Explainable XGBoost model with SHAP.",
      "PyTorch CNN learning from audio representations.",
      "Dockerized FastAPI inference service.",
    ],
    role: "Feature engineering, modeling, and service packaging.",
    stack: ["Python", "librosa", "XGBoost", "SHAP", "PyTorch", "FastAPI", "Docker"],
    links: [],
    featured: true,
  },
  {
    slug: "supply-chain-optimization",
    title: "Supply Chain and Logistics Optimization",
    year: "2024",
    category: "Optimization",
    group: "ai",
    tagline:
      "A multi-echelon optimizer that reduced simulated logistics cost by around 15 percent.",
    summary:
      "Linear programming optimizer across a multi-echelon supply network, built with PuLP and Pandas, cutting simulated logistics cost by about 15 percent.",
    overview: [
      "This project models a multi-echelon supply chain and optimizes the flow of goods across it. Using linear programming with PuLP, the optimizer decides how much to move between tiers of the network to meet demand at the lowest total cost.",
      "Pandas handles the data preparation and the analysis of results, making it possible to compare scenarios and read the effect of different constraints. In simulation, the optimized plan reduced logistics cost by around 15 percent relative to the baseline.",
      "The work connects operations research methods to a concrete, measurable outcome on a realistic network structure.",
    ],
    highlights: [
      "Multi-echelon supply network modeled as a linear program.",
      "Optimization implemented with PuLP.",
      "Data preparation and scenario analysis with Pandas.",
      "Around 15 percent simulated logistics cost reduction.",
    ],
    role: "Modeling, optimization, and analysis.",
    stack: ["Python", "PuLP", "Pandas"],
    links: [
      { label: "GitHub", href: "https://github.com/RohanAdithyaGarlapati/Supply_Chain" },
    ],
    featured: true,
  },
  {
    slug: "production-rag-system",
    title: "Production RAG System",
    year: "2026",
    category: "Retrieval",
    group: "ai",
    tagline:
      "Retrieval-augmented generation with hybrid retrieval and rigorous evaluation.",
    summary:
      "Hybrid BM25 and dense retrieval fused with Reciprocal Rank Fusion, then cross-encoder reranking, reaching context precision of 0.984 and faithfulness of 1.000.",
    overview: [
      "This system treats retrieval-augmented generation as a measurable engineering problem rather than a prompt trick. Sparse BM25 retrieval and dense vector retrieval run in parallel, their result lists are fused with Reciprocal Rank Fusion, and a cross-encoder then reranks the fused candidates so the passages that actually answer the question rise to the top.",
      "Answers are grounded in the retrieved context and carry inline citations back to their source passages. When the retrieved evidence does not support an answer, the system abstains instead of guessing, which is the behavior that makes a retrieval system safe to put in front of real users.",
      "A RAGAS-style evaluation harness measures the pipeline end to end and isolates the contribution of each retrieval stage. Hybrid retrieval with reranking reached a context precision of 0.984, compared with 0.911 for BM25 alone and 0.861 for dense retrieval alone. Answer correctness measured 0.853 and faithfulness measured 1.000, with 28 tests passing. The whole stack runs fully offline with no API key required.",
    ],
    highlights: [
      "Context precision of 0.984 with hybrid retrieval plus reranking.",
      "Compared against 0.911 for BM25 only and 0.861 for dense only.",
      "Answer correctness of 0.853 and faithfulness of 1.000.",
      "Reciprocal Rank Fusion combining sparse and dense result lists.",
      "Cross-encoder reranking over the fused candidate set.",
      "Grounded answers with inline citations and abstention when evidence is insufficient.",
      "RAGAS-style evaluation harness with 28 tests passing.",
      "Runs fully offline with no API key.",
    ],
    role: "Design and implementation of the retrieval pipeline, grounding, and evaluation harness.",
    stack: ["Python", "FastAPI", "Streamlit", "Docker", "RAG"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "maestro-multi-agent-framework",
    title: "Maestro",
    year: "2026",
    category: "Multi-Agent Systems",
    group: "ai",
    tagline:
      "A multi-agent framework of planner, executor, and critic agents with tool calling, memory, and guardrails.",
    summary:
      "Planner, executor, and critic agents that lift task success from 46.2 percent single agent to 100 percent as a full team, with complete recovery from injected tool failures.",
    overview: [
      "Maestro splits agentic work across three roles. A planner decomposes a task, an executor calls tools to carry it out, and a critic reviews the result and sends work back when it falls short. The three run inside a ReAct loop with an explicit step budget, so an agent cannot spin indefinitely.",
      "Tools are declared in a typed registry, which makes tool calls checkable rather than free-form text that happens to parse. Memory is split into short term working context and long term storage, and a ten class failure taxonomy classifies what went wrong when a run fails, turning vague agent failures into categories that can be counted and fixed.",
      "The evaluation isolates what each role contributes. Task success rose from 46.2 percent with a single agent to 100 percent with the full team, and tool call accuracy improved from 69.0 percent to 93.6 percent. Under deliberately injected tool failures the system recovered 100 percent of the time, with 40 tests passing.",
    ],
    highlights: [
      "Task success of 46.2 percent single agent rising to 100 percent with the full team.",
      "Tool call accuracy improving from 69.0 percent to 93.6 percent.",
      "100 percent recovery from injected tool failures.",
      "Planner, executor, and critic roles inside a ReAct loop with a step budget.",
      "Typed tool registry making tool calls checkable.",
      "Short term and long term memory.",
      "Ten class failure taxonomy for diagnosing failed runs.",
      "40 tests passing.",
    ],
    role: "Design and implementation of the agent roles, tool registry, memory, and failure taxonomy.",
    stack: ["Python", "FastAPI", "Docker", "Agents"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "forge-lora-fine-tuning",
    title: "Forge",
    year: "2026",
    category: "Model Training",
    group: "ai",
    tagline:
      "A LoRA fine-tuning and evaluation pipeline built on a transformer and autograd engine written from scratch.",
    summary:
      "Parameter-efficient fine-tuning lifting accuracy from 16.7 percent to 78.6 percent while training only 6,144 parameters, with statistical significance established.",
    overview: [
      "Forge is a fine-tuning pipeline built from the ground up. The transformer and its reverse-mode automatic differentiation engine are written from scratch, as is a real AdamW optimizer, so every gradient that flows through the model is code in the repository rather than a framework call.",
      "On top of that sits a genuine LoRA adapter with the base weights frozen. Only the low-rank adapter matrices train, which is what makes the approach parameter efficient: just 6,144 parameters are trainable, amounting to 9.5 percent of the model.",
      "The evaluation is built to survive scrutiny. Accuracy rose from 16.7 percent at the base to 78.6 percent after fine-tuning, with a macro F1 of 0.785. The improvement carries a 95 percent confidence interval of 0.452 to 0.786 and a McNemar test p-value below 1e-6, so the gain is statistically significant rather than a favorable run. A rank sweep traces the capacity and performance tradeoff from 0.48 at rank 2 up to 0.79 at rank 16, with 16 tests passing.",
    ],
    highlights: [
      "Accuracy of 16.7 percent at base rising to 78.6 percent fine-tuned.",
      "Macro F1 of 0.785.",
      "Improvement with a 95 percent confidence interval of 0.452 to 0.786.",
      "McNemar test p-value below 1e-6.",
      "Only 6,144 trainable parameters, 9.5 percent of the model.",
      "Rank sweep from 0.48 at rank 2 to 0.79 at rank 16.",
      "Transformer and reverse-mode autograd engine written from scratch.",
      "Real AdamW optimizer and a real LoRA adapter with the base frozen.",
      "16 tests passing.",
    ],
    role: "Implementation of the autograd engine, transformer, optimizer, LoRA adapter, and evaluation.",
    stack: ["Python", "NumPy", "LoRA", "Transformers"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "relay-inference-serving",
    title: "Relay",
    year: "2026",
    category: "Inference Serving",
    group: "ai",
    tagline:
      "An inference serving layer that measures the impact of each classic optimization.",
    summary:
      "KV caching, continuous batching, quantization, and caching combining for 17.2x throughput and a 76 percent cost reduction.",
    overview: [
      "Relay is a serving layer built to answer a specific question: how much does each well-known inference optimization actually contribute? Rather than adopting a stack of techniques on faith, each one is implemented and measured on its own and in combination.",
      "The layer includes a KV cache, continuous batching, int8 and int4 quantization, exact and semantic response caching, and cost-aware routing. Responses stream over server-sent events and Prometheus metrics expose what the system is doing under load.",
      "Across the full stack, throughput rose 17.2 times, from 2.9 to 49.9 requests per second, with a 76 percent cost reduction. The KV cache alone accounts for a 1.9 times speedup at 16 tokens, widening to 6.1 times at 128 tokens, since the savings grow with sequence length. Int8 quantization delivers 2.5 times compression for a 1.1 percent drift in output, a tradeoff worth stating explicitly rather than hiding. 21 tests pass.",
    ],
    highlights: [
      "Throughput of 17.2x, from 2.9 to 49.9 requests per second.",
      "76 percent cost reduction across the full stack.",
      "KV cache speedup of 1.9x at 16 tokens growing to 6.1x at 128 tokens.",
      "Int8 quantization giving 2.5x compression at 1.1 percent output drift.",
      "Continuous batching and int4 quantization.",
      "Exact and semantic response caching with cost-aware routing.",
      "Server-sent event streaming and Prometheus metrics.",
      "21 tests passing.",
    ],
    role: "Implementation of the serving layer, each optimization, and the benchmark harness.",
    stack: ["Python", "NumPy", "FastAPI", "Docker", "Prometheus"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "prism-document-understanding",
    title: "Prism",
    year: "2026",
    category: "Multimodal AI",
    group: "ai",
    tagline:
      "Layout-aware multimodal document understanding with grounded, cited answers.",
    summary:
      "OCR to layout analysis to grounded question answering, where layout awareness lifts exact match from 0.554 to 0.980.",
    overview: [
      "Prism reads documents the way a person does, by paying attention to where things sit on the page. OCR produces word boxes, layout analysis groups them into regions, and downstream extraction works over that structure rather than over a flat string of text.",
      "From there the system extracts key value pairs with a confidence score, reconstructs tables, and answers questions about the document. Every answer is grounded to an evidence bounding box, so a claim can be traced to the exact region of the page it came from. Arithmetic in the document is validated rather than trusted.",
      "Layout awareness is where the gains are. Question answering exact match measured 0.554 using text alone and 0.980 once layout was taken into account. Field extraction reached a micro F1 of 0.990 and table cell accuracy reached 0.972. The guardrails ran at 1.00 precision and 0.92 recall, meaning the system did not raise false alarms while still catching the large majority of genuine problems. 29 tests pass.",
    ],
    highlights: [
      "Question answering exact match of 0.554 text-only versus 0.980 layout-aware.",
      "Field extraction micro F1 of 0.990.",
      "Table cell accuracy of 0.972.",
      "Guardrail precision of 1.00 and recall of 0.92.",
      "OCR to word boxes followed by layout region analysis.",
      "Key value extraction with confidence scores and table reconstruction.",
      "Answers grounded to an evidence bounding box.",
      "Arithmetic validation over extracted values.",
      "29 tests passing.",
    ],
    role: "Implementation of the OCR and layout pipeline, extraction, question answering, and guardrails.",
    stack: ["Python", "Tesseract OCR", "Pillow", "FastAPI", "Streamlit"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },

  // ---------------------------------------------------------------------------
  // FRONT-END ENGINEERING
  // ---------------------------------------------------------------------------
  {
    slug: "aperture-design-system",
    title: "Aperture",
    year: "2026",
    category: "Design Systems",
    group: "frontend",
    tagline:
      "An accessible component library and its documentation site, built from scratch.",
    summary:
      "22 components implementing WAI-ARIA patterns with full keyboard support, verified by 118 tests including 21 axe zero-violation assertions.",
    overview: [
      "Aperture is a component library where accessibility is the specification rather than an audit at the end. All 22 components are built from scratch against the WAI-ARIA authoring patterns, with full keyboard support, focus trapping inside overlays, and focus restoration when they close.",
      "Theming runs on design tokens exposed as CSS variables, which lets the same components render in light, dark, and a second brand theme without forking any component code. The library ships with its own documentation site.",
      "Accessibility is asserted, not assumed. The suite runs 118 tests including 21 axe assertions that require zero violations, so a regression in keyboard behavior or ARIA semantics fails the build. The documentation site prerenders 29 static routes and ships 87.1 kB of shared JavaScript.",
    ],
    highlights: [
      "22 components built from scratch on WAI-ARIA patterns.",
      "118 tests passing, including 21 axe zero-violation assertions.",
      "29 statically prerendered routes.",
      "87.1 kB shared JavaScript.",
      "Full keyboard support with focus trapping and restoration.",
      "Design tokens as CSS variables driving light, dark, and a second brand theme.",
    ],
    role: "Component architecture, accessibility implementation, theming, and documentation site.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Vitest", "axe-core"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "hypergrid-data-grid",
    title: "Hypergrid",
    year: "2026",
    category: "Data Grid",
    group: "frontend",
    tagline:
      "A 100,000 row data grid with row and column virtualization written from scratch.",
    summary:
      "Virtualization holding the DOM to 444 nodes against 1,600,000 naive, a 3,604x reduction, with sorting at 173 ms across 100,000 rows.",
    overview: [
      "Hypergrid renders a hundred thousand rows without asking the browser to do the impossible. Row and column virtualization are written from scratch, so only the cells actually in view exist in the DOM at any moment.",
      "The result is the difference between a grid that works and one that locks the tab. A naive render of the same dataset would produce roughly 1,600,000 DOM nodes. Hypergrid holds it to 444, a reduction of 3,604 times. Sorting 100,000 rows takes 173 ms and a global search across all 16 columns takes 46.9 ms.",
      "On top of the rendering core sits the feature set a real grid needs: multi-column sorting, per-column and global filtering, column resize, reorder, pin and hide, inline editing with undo, grouping with aggregates, and CSV export. The full ARIA grid keyboard model is implemented, so the grid is navigable without a mouse. 139 tests pass.",
    ],
    highlights: [
      "444 DOM nodes versus 1,600,000 naive, a 3,604x reduction.",
      "Sort of 173 ms across 100,000 rows.",
      "Global search across 16 columns in 46.9 ms.",
      "Row and column virtualization written from scratch.",
      "Multi-column sorting with per-column and global filtering.",
      "Column resize, reorder, pin, and hide.",
      "Inline editing with undo, grouping with aggregates, and CSV export.",
      "Full ARIA grid keyboard model.",
      "139 tests passing.",
    ],
    role: "Virtualization engine, grid feature set, and keyboard accessibility model.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "realtime-collaborative-kanban",
    title: "Realtime Collaborative Kanban",
    year: "2026",
    category: "Realtime Collaboration",
    group: "frontend",
    tagline:
      "A multiplayer board with conflict resolution, optimistic updates, and offline support.",
    summary:
      "CRDT-style field merging with vector clocks, optimistic apply with rollback, and offline queueing, verified by 117 tests at 113 kB first load.",
    overview: [
      "This is a Kanban board built for more than one person at a time, which means the hard problems are concurrency and trust in the interface. Edits apply optimistically so the board responds immediately, and roll back cleanly if the write does not hold.",
      "Conflicts are resolved with CRDT-style field merging using vector clocks, so two people editing the same card converge on a consistent result rather than overwriting each other. Work performed offline is queued and replayed on reconnect. Presence cursors show who is where, and undo and redo work across the whole board.",
      "Drag and drop is written from scratch, with a keyboard-accessible alternative so the board is fully usable without a pointer, alongside a command palette. Collaboration runs across browser tabs over BroadcastChannel with simulated remote peers, so the concurrency behavior can be exercised without a backend. 117 tests pass, the app is fully static, and first load JavaScript is 113 kB.",
    ],
    highlights: [
      "CRDT-style field merging with vector clocks for conflict resolution.",
      "Optimistic apply with rollback on failure.",
      "Offline queueing with replay on reconnect.",
      "Drag and drop written from scratch with a keyboard-accessible alternative.",
      "Presence cursors, undo and redo, and a command palette.",
      "Cross-tab collaboration over BroadcastChannel with simulated remote peers.",
      "117 tests passing.",
      "113 kB first load JavaScript, fully static.",
    ],
    role: "Concurrency model, optimistic update layer, drag and drop, and accessibility.",
    stack: ["Next.js", "TypeScript", "Tailwind", "CRDT"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "streamscape-media-experience",
    title: "Streamscape",
    year: "2026",
    category: "Media Experience",
    group: "frontend",
    tagline:
      "A cinematic browse and playback interface with a custom video player.",
    summary:
      "200 statically generated pages where a typed card projection cut the home payload roughly in half, from 1,016,684 to 516,434 bytes.",
    overview: [
      "Streamscape is a streaming interface built the way the real ones are: shelves and carousels, hover-expand previews, detail modals that deep link, and a player that responds to the keyboard. The shelves are written from scratch with a roving tabindex and vertical navigation between rows, so browsing works properly with a keyboard rather than trapping focus in a horizontal list.",
      "Detail views use intercepted routes, so opening a title from a shelf presents a modal while the URL updates to a shareable address that renders as a full page when visited directly. Search is instant, and the custom video player implements the full set of keyboard shortcuts a viewer expects.",
      "The catalogue holds 96 titles with 768 procedurally generated images and a generated video source, so nothing depends on a third party service. A specific performance lesson came out of it: introducing a typed card projection, sending only the fields a card actually renders, cut the home route React Server Component payload from 1,016,684 bytes to 516,434 bytes. The build produces 200 statically generated pages, 130 tests pass, and the home route first load is 154 kB.",
    ],
    highlights: [
      "200 statically generated pages.",
      "Typed card projection cutting the home RSC payload from 1,016,684 to 516,434 bytes.",
      "154 kB first load on the home route.",
      "Shelves and carousels written from scratch with roving tabindex and vertical navigation.",
      "Hover-expand previews and intercepted-route detail modals with deep linking.",
      "Instant search and a custom video player with full keyboard shortcuts.",
      "96 titles with 768 procedurally generated images and a generated video source.",
      "130 tests passing.",
    ],
    role: "Interface architecture, navigation and accessibility model, custom player, and payload optimization.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
  {
    slug: "pulse-analytics-dashboard",
    title: "Pulse",
    year: "2026",
    category: "Analytics",
    group: "frontend",
    tagline:
      "A command-palette-driven analytics workspace with charts hand-drawn in SVG.",
    summary:
      "A Web Worker query engine aggregating 373,760 rows in 9.3 ms over 7 days and 52.9 ms worst case, with 135 tests passing.",
    overview: [
      "Pulse is an analytics workspace designed around keyboard-first operation. A Cmd+K palette with fuzzy ranking and contextual modes drives navigation and actions, so the interface can be worked without reaching for a mouse.",
      "The charts are hand-drawn in SVG rather than pulled from a charting library, which makes it possible to share a crosshair across charts, support brushing, and provide an accessible data-table fallback for every visualization. Filters compose and sync to the URL, so any view is a shareable address, and views can be saved.",
      "Query work runs in a Web Worker so aggregation never blocks the interface. Over 373,760 rows, aggregation takes 9.3 ms for a 7 day window, 19.6 ms for 90 days, and 52.9 ms in the worst case. A service worker provides offline support. 135 tests pass, first load is 132 kB, and the query worker is isolated in an 8.2 kB chunk.",
    ],
    highlights: [
      "Aggregation over 373,760 rows in 9.3 ms for 7 days.",
      "19.6 ms for 90 days and 52.9 ms worst case.",
      "132 kB first load with the query worker isolated in an 8.2 kB chunk.",
      "Charts hand-drawn in SVG with a shared crosshair and brushing.",
      "Accessible data-table fallbacks for every chart.",
      "Cmd+K palette with fuzzy ranking and contextual modes.",
      "Composable URL-synced filters and saved views.",
      "Web Worker query engine and service worker offline support.",
      "135 tests passing.",
    ],
    role: "Workspace architecture, SVG charting, command palette, and the worker query engine.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Web Workers"],
    links: [], // TODO: add GitHub link once the repo is pushed.
    featured: true,
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const projectSlugs = () => projects.map((p) => ({ slug: p.slug }));

export const projectsByGroup = (group: ProjectGroup) =>
  projects.filter((p) => p.group === group);
