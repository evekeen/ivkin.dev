export type StopStatus = 'done' | 'acquired' | 'closed' | 'current';

export interface Role {
  period: string;
  company: string;
  role: string;
  description: string;
  achievements: readonly string[];
  current: boolean;
}

export interface CareerStop {
  name: string;
  years: string;
  status: StopStatus;
}

export const ROLES: readonly Role[] = [
  {
    period: "January 2026 – Present",
    company: "Fairmarkit",
    role: "Head of AI Labs",
    description: "I lead AI Labs and AI transformation at Fairmarkit. We build agents for procurement teams and help engineers use AI throughout product development.",
    achievements: [
      "Bid Pulse: built end-to-end agentic system that discovers RFQs, matches them against 2.5M+ supplier products via three-tier engine (MPN exact match → keyword scoring → pgvector semantic search) with dual-evaluator LLM verification",
      "Fair Platform: AI-assisted IDE with live preview, git-based template scaffolding, one-click publishing, and per-app Kubernetes isolation — so PMs and sales can ship to clients without engineering capacity",
      "Security hardening for Fair Platform: Squid egress proxy with FQDN allow-list, Falco runtime threat detection with tiered alerts, NetworkPolicy blocking metadata access, Okta OIDC with JIT provisioning",
      "Stack: FastAPI, Next.js, React 19, PostgreSQL/pgvector, Kubernetes (DOKS), Terraform/OpenTofu, ArgoCD, OpenAI, Anthropic Claude Opus, Langfuse"
    ],
    current: true,
  },
  {
    period: "September 2025 – Present",
    company: "Zumbach Electronic",
    role: "Independent Consultant",
    description: "Modernizing the UX of a Swiss industrial measurement system whose interfaces had been frozen in the 90s. Conducted user research with factory floor operators, then designed and built a new web-based monitoring product from scratch — replacing legacy USYS hardware displays.",
    achievements: [
      "Real-time live dashboard with 4-channel measurement grid and dual view modes; ZeroMQ pub/sub streaming from device → FastAPI → WebSocket to React",
      "Visual centering guidance for 1/2/3-axis laser configurations with adaptive geometry and interactive flip view",
      "Touch-screen-optimized tolerance configuration and product-recipe editing for factory operators",
      "Multi-arch Docker builds (amd64, arm64, arm/v7 for Raspberry Pi) and a custom monorepo UI component library shipped via tsup + Storybook"
    ],
    current: true,
  },
  {
    period: "August 2025 – January 2026",
    company: "Winrate.com",
    role: "Head of Product Development",
    description: "Built the entire AI agent stack, call transcript ingestion, evaluation framework, and distributed infrastructure for a B2B sales platform from scratch. Managed a team of four engineers with full ownership of product management, roadmap, and delivery.",
    achievements: [
      "Built ICP creation, ICP scoring, account research, research-document, meeting-prep, and general-chat agents on LangGraph with PostgreSQL checkpointing and human-in-the-loop interrupts",
      "Call transcript ingestion across Gong and Fireflies — three-stage pipeline (poller → SQS → processor) with chunking, embedding (OpenAI text-embedding-3-small), and pgvector storage",
      "Evaluation framework with multi-model comparison (Claude-3.5 vs GPT-4) and dataset-driven repetitions, integrated with LangSmith",
      "Reduced wasted Lambda invocations by 96% — from ~30x to 1.1x per job at 15K jobs/day — via Redis Lua token-bucket rate limiting and a backpressure-aware singleton dispatcher"
    ],
    current: false,
  },
  {
    period: "January 2024 – February 2026",
    company: "Enabled Health Inc",
    role: "Co-founder, CTO",
    description: "AI physical therapy for hospitals. Raised $200K pre-seed, won MA Digital Health Sandbox grant, launched two hospital pilots. Closed in February 2026 after concluding the team could not establish sustainable revenue against long hospital sales cycles; returned remaining capital to investors.",
    achievements: [
      "iOS bedside trainer integrating computer vision–based engagement tracking and exercise guidance for hospitalized patients",
      "Voice AI agent in production to communicate with patients, deliver exercise prompts, and collect feedback",
      "Led R&D of computer vision algorithms for body-pose estimation and motion tracking",
      "Managed a mixed remote and on-site team of engineers, UX and motion designers, and data analysts",
      "Conducted hospital staff and patient interviews to validate features"
    ],
    current: false,
  },
  {
    period: "2021 – August 2025 (Acquired)",
    company: "Ace Trace",
    role: "Founder & CEO",
    description: "Mobile sports video editor and shot-tracer app for golf, disc golf, and baseball. Built solo and sold in 2025 to an Italian app portfolio company through Flippa, with full upfront payment via escrow.com.",
    achievements: [
      "Grew to 6,000 paying subscribers, $15K MRR, ~10,000 monthly installs, 4.4-star App Store rating, #2 on App Store for \"golf tracer\"",
      "Custom UNet-RCNN neural network detecting 4-pixel objects in video, deployed on-device via iOS On-Demand Resources",
      "Physics-based trajectory fitting with NLopt + Boost/odeint compiled as iOS DyLib; OpenCV video stabilization; visual SLAM camera pose estimation",
      "Hired and managed contractors for UX, ML research, and QA; ran weekly QA testing meetings and extensive A/B tests on retention, pricing, and onboarding"
    ],
    current: false,
  },
  {
    period: "April 2015 – March 2022",
    company: "ALM Works",
    role: "Lead Software Developer",
    description: "One of the early engineers building Structure for Jira — the flagship enterprise project portfolio plugin. ALM Works grew to 5,000+ customers and was acquired by Tempo Software in 2021. Led a team of four building Structure.Gantt from scratch.",
    achievements: [
      "Built Structure.Gantt from initial concept to 5,000+ installations with full architectural ownership; led a team of four engineers",
      "Joined the Labs team (Structure Innovations) — researched new product ideas, ran customer interviews, prototyped MVPs, and shipped Cross-Team PI Planner",
      "Established new development processes, interviewed engineering candidates, and mentored junior developers across seven years",
      "Served as technical escalation point for complex support issues; presented company products at international conferences"
    ],
    current: false,
  },
];

export const CAREER_STOPS: readonly CareerStop[] = [
  { name: 'ALM Works', years: '2015–2022', status: 'done' },
  { name: 'Ace Trace', years: 'Acquired 2025', status: 'acquired' },
  { name: 'Enabled Health', years: 'Closed 2026', status: 'closed' },
  { name: 'Winrate', years: '2025–2026', status: 'done' },
  { name: 'Fairmarkit AI Labs', years: 'Now', status: 'current' },
];

export const SKILLS: Readonly<Record<string, readonly string[]>> = {
  "AI & Machine Learning": [
    "Agentic AI systems and multi-agent workflows",
    "LangGraph/LangChain for AI workflows",
    "Computer vision (pose estimation, object tracking)",
    "Voice agents and chatbots using LLMs",
    "PyTorch"
  ],
  "Mobile Development": [
    "Swift, SwiftUI",
    "Kotlin, Jetpack Compose",
    "React Native, Flutter",
    "iOS and Android native development"
  ],
  "Backend & Cloud": [
    "Python, Java, Kotlin",
    "Node.js, TypeScript",
    "AWS (Lambda, CDK, API Gateway)",
    "Google Cloud, Firebase",
    "PostgreSQL, MongoDB",
    "Docker, REST APIs",
    "Scalable serverless architecture"
  ],
  "Frontend": [
    "React, Redux",
    "TypeScript",
    "Real-time streaming interfaces",
    "Modern responsive design",
    "UX design"
  ]
};
