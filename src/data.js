export const profile = {
  name: 'Bhrugu Bhatt',
  firstName: 'Bhrugu',
  lastName: 'Bhatt',
  location: 'Ashburn, VA',
  email: 'bhrugu.bhatt@gmail.com',
  phone: '(703) 936-1641',
  linkedin: 'https://linkedin.com/in/bhrugu-bhatt-058041206',
  github: 'https://github.com/bbhatt03',
  roles: [
    'Generative & Agentic AI',
    'AI/ML & Platform Engineering',
    'AIOps & MLOps',
    'Software Engineering',
  ],
  statement:
    'I architect autonomous multi-agent systems, air-gapped AI platforms, and production ML pipelines — turning frontier research into hardened, deployed engineering.',
}

export const stats = [
  { value: 5, suffix: '+', label: 'Years building AI/ML' },
  { value: 97, suffix: '%', label: 'Malware detection accuracy — patent filed' },
  { value: 75, suffix: '%', label: 'Cluster-insight latency cut with K8s RAG' },
  { value: 150, suffix: '+', label: 'DSP batch jobs orchestrated on Kubernetes' },
]

export const experience = [
  {
    company: 'Lockheed Martin',
    sub: 'Zeta Associates',
    role: 'Software Engineering Intern',
    period: 'May 2025 — Present',
    location: 'Fairfax, VA',
    points: [
      'Built an air-gapped, autonomous multi-agent AI coding system with Mastra — an orchestrator agent decomposes projects into sprints and dynamically spawns disposable worker sub-agents that write, test, and execute code in Open WebUI sandboxes, checkpointing state to ChromaDB for seamless context handoff and zero context drift.',
      'Hardened it with Langfuse + Mastra tracing, observational/working memory, semantic recall, real-time guardrail scorers that auto-correct agent errors, and RBAC-secured authentication.',
      'Architected an Agno A2A multi-agent system for air-gapped Kubernetes — specialized sub-agents (cluster ops, summarization, GitLab RAG) behind a FastMCP server exposing LangChain, LangGraph & LlamaIndex tools; autonomously investigates and resolves cluster issues from natural language, instrumented with OpenTelemetry, MLflow, and HITL checkpoints on local LLMs via vLLM.',
      'Spearheaded an air-gapped Kubernetes RAG agent (Ollama, Elasticsearch, Fluent Bit, gpt-oss) for direct cluster-log queries — cutting real-time workload-insight latency by ~75%.',
      'Engineered an Apache YuniKorn + Argo Workflows + Prometheus/Grafana scheduler for 150 DSP batch jobs — cutting CPU 15% and RAM 35% versus the default scheduler.',
    ],
    tags: ['Mastra', 'Agno', 'A2A Orchestration', 'RAG', 'LLMs', 'LangChain', 'LangGraph', 'LlamaIndex', 'MCP / FastMCP', 'vLLM', 'Ollama', 'Open WebUI', 'ChromaDB', 'Hugging Face', 'Guardrails & Evals', 'HITL', 'RBAC', 'Langfuse', 'OpenTelemetry', 'MLflow', 'Kubernetes', 'Docker', 'Helm', 'Harbor', 'Argo Workflows', 'Apache YuniKorn', 'Prometheus', 'Grafana', 'Elasticsearch', 'Fluent Bit', 'GitLab', 'Python'],
  },
  {
    company: 'UMBC Earth & Science Institute',
    sub: 'University of Maryland Baltimore Campus',
    role: 'Software Development Intern',
    period: 'Sept 2024 — Feb 2025',
    location: 'Baltimore, MD',
    points: [
      'Optimized cloud segmentation with a U-Net pipeline, raising F1-score 21% on ~10,500 MODIS satellite scenes.',
      'Streamlined K-Means point-of-interest detection, cutting geolocation latency 40% and enabling edge deployment.',
      'Automated data ingest via Earthaccess + Cartopy with normalization checks, improving training stability ~35%.',
      'Led a model trade study (ResNet, VGG-16, U-Net) reaching 93% precision that influenced grant-renewal funding.',
    ],
    tags: ['U-Net', 'ResNet', 'VGG-16', 'K-Means', 'Computer Vision', 'Deep Learning', 'Scikit-learn', 'NumPy', 'Pandas', 'Earthaccess', 'Cartopy', 'MODIS', 'Edge Deployment', 'Python'],
  },
  {
    company: 'UT Dallas — PDML Lab',
    sub: 'Pattern Discovery & Machine Learning Lab',
    role: 'AI Research Intern',
    period: 'June 2022 — Aug 2022',
    location: 'Dallas, TX',
    points: [
      'Pioneered semantic-segmentation methods for BEV transformation, lifting detection accuracy ~8% on nuScenes.',
      'Scripted batch occlusion simulations in CARLA, accelerating dataset generation by ~20%.',
      'Delivered a gap-prediction CNN that raised robustness 22% in edge-case scenes.',
    ],
    tags: ['Semantic Segmentation', 'BEV Transformation', 'CNNs', 'Deep Learning', 'Computer Vision', 'nuScenes', 'CARLA', 'Python'],
  },
  {
    company: 'VOLANSYS',
    sub: 'Ahmedabad, India',
    role: 'Data Science Intern',
    period: 'June 2021 — Aug 2021',
    location: 'Ahmedabad, India',
    points: [
      'Devised a serverless OCR & NLP pipeline (AWS Lambda, S3, SageMaker) for ~10k PDFs, trimming manual review 85%.',
      'Unified PyPDF2, Pdf2image, Pytesseract & NLTK workflows, raising legal-document search precision ~30%.',
      'Shipped a Django + MySQL web app serving 1.4s average query latency — a 65% reduction.',
    ],
    tags: ['AWS Lambda', 'S3', 'SageMaker', 'OCR', 'NLP', 'NLTK', 'PyPDF2', 'Pdf2image', 'Pytesseract', 'Django', 'MySQL', 'REST APIs', 'Python'],
  },
]

export const projects = [
  {
    index: '01',
    title: 'Droid Guard',
    subtitle: 'Patent-filed Android malware detection',
    period: 'Dec 2022 — June 2023',
    description:
      'A TabNet neural network for static Android malware detection using APK permissions — 97% accuracy, a 7% improvement over existing models. Filed a patent for the first tabular deep-learning approach in the domain; beat CNN baselines with 12% higher F1 and 8% faster inference.',
    tags: ['Python', 'TensorFlow', 'TabNet', 'Scikit-learn'],
    highlight: '97% accuracy · Patent filed',
  },
  {
    index: '02',
    title: 'Leukemia Lens',
    subtitle: 'Published few-shot medical imaging AI',
    period: 'Sept 2021 — May 2022',
    description:
      'Transfer learning and Siamese networks for leukemia diagnosis from single-cell medical imaging — up to 96% accuracy. Introduced a few-shot learning framework to minimize data requirements in medical AI; published in the Journal of Student Research with ~5 citations.',
    tags: ['GoogLeNet', 'VGG16', 'ResNet', 'Few-shot Learning'],
    highlight: '96% accuracy · Published in JSR',
  },
]

export const skills = [
  {
    group: 'Generative & Agentic AI',
    items: ['LLMs', 'RAG', 'A2A Multi-Agent Orchestration', 'Mastra', 'Agno', 'LangChain', 'LangGraph', 'LlamaIndex', 'MCP / FastMCP', 'vLLM', 'Ollama', 'Open WebUI', 'ChromaDB', 'Guardrails & Evals', 'HITL', 'RBAC'],
  },
  {
    group: 'ML Frameworks',
    items: ['PyTorch', 'TensorFlow', 'YOLO', 'Transfer Learning & Fine-Tuning', 'NLTK', 'Hugging Face', 'Apache Spark', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    group: 'Languages',
    items: ['Python (PCAP)', 'Java', 'C', 'JavaScript', 'TypeScript', 'HTML/CSS', 'SQL', 'R', 'MATLAB', 'Bash/YAML'],
  },
  {
    group: 'Platform & DevOps',
    items: ['Docker', 'Kubernetes', 'Helm', 'Harbor', 'Argo Workflows', 'Apache Airflow', 'Apache YuniKorn', 'MLflow', 'Prometheus', 'Grafana', 'Elasticsearch', 'Fluent Bit', 'OpenTelemetry', 'Langfuse', 'AWS (CCP Certified)', 'Git', 'Linux/UNIX', 'REST APIs'],
  },
]

export const education = {
  school: 'University of Maryland — College Park',
  degree: 'B.S. Computer Science',
  minor: 'Minor in Entrepreneurial Leadership',
  grad: 'Expected Dec 2026',
  honors: ['Presidential Scholar', "Dean's List", 'Perplexity AI Campus Strategist'],
  courses: ['Data Science', 'Web Development', 'Algorithms', 'Org. of Programming Languages', 'Computer Systems', 'Machine Learning for Genomics', 'OOP', 'Linear Algebra', 'Applied Stats & Probability'],
}

export const marqueeItems = [
  'Agentic AI', 'Multi-Agent Systems', 'RAG', 'Kubernetes', 'MLOps', 'LLM Orchestration',
  'Computer Vision', 'Air-Gapped AI', 'Deep Learning', 'Platform Engineering',
]
