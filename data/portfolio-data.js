const diagrams = {
  aiEventSearch: {
    mermaid: `flowchart LR
    S["Multi-Source Logs"] --> YAML["YAML Vendor Templates"]
    YAML --> ECS["ECS Normalizer"]
    ECS --> CH[("ClickHouse (ECS)")]
    UI["Next.js SOC Console (VN NLQ)"] --> API["FastAPI Orchestrator"]
    API <--> PG[("PostgreSQL (State & Audit)")]
    API --> PLAN["Structured Query Plan"]
    PLAN --> GLOT["SQLGlot AST Validator"]
    GLOT --> HITL["Human Approval Gate"]
    HITL -->|"Least-Privilege Role"| CH
    CH -->|"Aggregated Evidence"| MITRE["MITRE ATT&CK Correlator"]
    MITRE --> UI`,
    svg: `<svg viewBox="0 0 780 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI Event Search Architecture Diagram">
      <defs>
        <marker id="arrow-ai" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.55"/>
        </marker>
      </defs>
      <rect x="16" y="24" width="150" height="54" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="91" y="48" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Log Sources</text>
      <text x="91" y="65" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Multi-format telemetry</text>

      <rect x="210" y="24" width="170" height="54" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="295" y="48" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">ECS Normalizer</text>
      <text x="295" y="65" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">YAML Vendor Templates</text>

      <rect x="424" y="24" width="160" height="54" rx="6" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" fill="var(--diag-bg)"/>
      <text x="504" y="48" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">ClickHouse</text>
      <text x="504" y="65" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">ECS Security Events</text>

      <rect x="616" y="24" width="148" height="54" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="690" y="48" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">PostgreSQL</text>
      <text x="690" y="65" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">State &amp; Approvals</text>

      <rect x="16" y="168" width="150" height="68" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="91" y="196" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Next.js Console</text>
      <text x="91" y="214" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Vietnamese NLQ</text>

      <rect x="210" y="168" width="170" height="68" rx="6" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" fill="var(--diag-bg)"/>
      <text x="295" y="193" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">FastAPI + Guard Layer</text>
      <text x="295" y="210" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Query Plan · SQLGlot</text>
      <text x="295" y="224" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Human Approval</text>

      <rect x="424" y="168" width="340" height="68" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="594" y="196" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Multi-Agent Correlator &amp; MITRE ATT&amp;CK Mapper</text>
      <text x="594" y="214" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Evidence Synthesis · Technique Mapping · Remediation Guidance</text>

      <line x1="166" y1="51" x2="208" y2="51" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ai)"/>
      <line x1="380" y1="51" x2="422" y2="51" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ai)"/>
      <line x1="166" y1="202" x2="208" y2="202" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ai)"/>
      <path d="M 380 184 L 465 184 L 465 80" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ai)"/>
      <text x="415" y="128" font-size="9.5" fill="currentColor" opacity="0.6">Scoped DB Role</text>
      <path d="M 540 78 L 540 166" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ai)"/>
      <text x="548" y="128" font-size="9.5" fill="currentColor" opacity="0.6">Validated Results</text>
      <path d="M 690 78 L 690 120 L 340 120 L 340 166" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="4 3" marker-end="url(#arrow-ai)"/>
    </svg>`
  },
  acendio: {
    mermaid: `flowchart TB
    DEV["Developer / Git"] --> API["Gin REST API"]
    API --> ORCH["Hexagonal Core (Orchestrator)"]
    ORCH <--> PG[("PostgreSQL (Desired State)")]
    REC["Reconciler Control Loop"] <--> PG
    REC --> CNB["Git + CNB Builder"]
    CNB --> DSDK["Docker Go SDK"]
    REC <-->|"Observe & Reconcile"| DSDK
    DSDK --> TRF["Traefik Reverse Proxy"]`,
    svg: `<svg viewBox="0 0 780 265" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acendio Architecture Diagram">
      <defs>
        <marker id="arrow-ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.55"/>
        </marker>
      </defs>
      <rect x="16" y="34" width="142" height="58" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="87" y="59" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Gin REST API</text>
      <text x="87" y="76" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Inbound Adapter</text>

      <rect x="200" y="18" width="236" height="226" rx="8" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="5 3" fill="none"/>
      <text x="318" y="38" text-anchor="middle" font-size="10.5" font-weight="600" fill="currentColor" opacity="0.65">HEXAGONAL CORE (GOLANG)</text>

      <rect x="220" y="52" width="196" height="54" rx="6" stroke="currentColor" stroke-opacity="0.35" fill="var(--diag-bg)"/>
      <text x="318" y="75" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Deployment Orchestrator</text>
      <text x="318" y="92" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Domain Logic &amp; Ports</text>

      <rect x="220" y="142" width="196" height="74" rx="6" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3" fill="var(--diag-bg)"/>
      <text x="318" y="170" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Reconciler Control Loop</text>
      <text x="318" y="188" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Desired vs. Actual State</text>
      <text x="318" y="203" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Continuous Self-Healing</text>

      <rect x="486" y="22" width="276" height="52" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="624" y="45" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">PostgreSQL</text>
      <text x="624" y="61" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Desired Application State</text>

      <rect x="486" y="102" width="276" height="56" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="624" y="126" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Git + CNB + Docker Go SDK</text>
      <text x="624" y="143" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Source-to-Image &amp; Multi-Container Runtime</text>

      <rect x="486" y="186" width="276" height="52" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="624" y="209" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Traefik Reverse Proxy</text>
      <text x="624" y="225" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Dynamic Routing to Live Containers</text>

      <line x1="158" y1="68" x2="218" y2="68" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ac)"/>
      <line x1="416" y1="62" x2="484" y2="48" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ac)"/>
      <path d="M 484 60 L 456 60 L 456 164 L 418 164" stroke="currentColor" stroke-opacity="0.35" marker-end="url(#arrow-ac)"/>
      <line x1="416" y1="176" x2="484" y2="132" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ac)"/>
      <line x1="624" y1="158" x2="624" y2="184" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-ac)"/>
    </svg>`
  },
  kagent: {
    mermaid: `flowchart LR
    PDF["Complex PDFs"] --> API["Non-Blocking API"]
    API --> RQ[("Redis Queue")]
    RQ --> OCR["Docling & OCR Extractor"]
    OCR --> CHUNK["Semantic Chunker"]
    CHUNK --> GEN["QA Generator"]
    GEN <--> SERVE["Model Serving (Ollama / Cloud)"]
    GEN --> OUT["Structured QA Output"]`,
    svg: `<svg viewBox="0 0 780 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kagent Pipeline Architecture Diagram">
      <defs>
        <marker id="arrow-kg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.55"/>
        </marker>
      </defs>
      <rect x="16" y="34" width="124" height="58" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="78" y="59" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Complex PDFs</text>
      <text x="78" y="76" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Tables &amp; Scans</text>

      <rect x="176" y="34" width="124" height="58" rx="6" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" fill="var(--diag-bg)"/>
      <text x="238" y="59" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Redis Queue</text>
      <text x="238" y="76" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Async Job Buffer</text>

      <rect x="336" y="34" width="136" height="58" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="404" y="59" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Docling &amp; OCR</text>
      <text x="404" y="76" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Structured Text</text>

      <rect x="508" y="34" width="136" height="58" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="576" y="59" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Semantic Chunk</text>
      <text x="576" y="76" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Context Preserved</text>

      <rect x="676" y="34" width="88" height="58" rx="6" stroke="currentColor" stroke-opacity="0.28" fill="var(--diag-bg)"/>
      <text x="720" y="59" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">QA Pairs</text>
      <text x="720" y="76" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Output</text>

      <rect x="336" y="142" width="308" height="60" rx="6" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" fill="var(--diag-bg)"/>
      <text x="490" y="168" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Dockerized Model Serving (Ollama / Cloud LLMs)</text>
      <text x="490" y="186" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.6">Throughput &amp; Latency Optimization for Mass Generation</text>

      <line x1="140" y1="63" x2="174" y2="63" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-kg)"/>
      <line x1="300" y1="63" x2="334" y2="63" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-kg)"/>
      <line x1="472" y1="63" x2="506" y2="63" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-kg)"/>
      <line x1="644" y1="63" x2="674" y2="63" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-kg)"/>
      <line x1="576" y1="92" x2="576" y2="140" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-kg)"/>
      <path d="M 644 172 L 720 172 L 720 94" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#arrow-kg)"/>
    </svg>`
  }
};

export const portfolioLocales = {
  en: {
    pageTitle: "Nguyen Quang Huy — Backend & Cloud-Native Engineer",
    ui: {
      nav: {
        experience: "Experience",
        projects: "Projects",
        skills: "Skills",
        education: "Education",
        cv: "CV (PDF)"
      },
      themeLight: "Light",
      themeDark: "Dark",
      heroProjectsBtn: "View Selected Projects",
      heroContactBtn: "Contact via Email",
      copyHint: "copy",
      copied: "copied",
      copyFailed: "Copy failed",
      emailLabel: "Email",
      mermaidLabel: "Mermaid diagram",
      sections: {
        experience: "Experience",
        projects: "Selected Projects",
        projectsNote:
          "Each project includes a multi-audience showcase dossier: Executive Summary, Technical Deep-Dive, System Architecture, and STAR Interview Story.",
        skills: "Technical Skills",
        education: "Education & Certificates"
      },
      projectActions: {
        executive: "Executive",
        deepDive: "Deep-Dive",
        architecture: "Architecture",
        star: "STAR Story",
        openShowcase: "Open Showcase →",
        github: "GitHub ↗"
      },
      modal: {
        tabs: {
          executive: "Executive Summary",
          deepDive: "Technical Deep-Dive",
          architecture: "Architecture",
          star: "STAR Story"
        },
        execHeading: "Executive Summary · Recruiters & Hiring Managers",
        impactHeading: "Engineering & Business Impact",
        impactCols: ["Dimension", "Engineering Mechanism", "Value Delivered"],
        challengesHeading: "Architectural Challenges",
        decisionsHeading: "Key Design Decisions",
        archHeading: "System Architecture",
        mermaidSource: "Mermaid Source",
        copyMermaid: "Copy Mermaid",
        starHeading: "STAR Interview Story (90–120 Seconds)",
        starLabels: {
          situation: "Situation",
          task: "Task",
          action: "Action",
          result: "Result"
        },
        githubRepo: "GitHub Repo ↗",
        markdownDossier: "Markdown Dossier ↗",
        close: "Close"
      },
      footerCopy: "© 2026 Nguyen Quang Huy · Ha Dong, Ha Noi",
      footerResume: "Resume PDF"
    },
    profile: {
      name: "Nguyen Quang Huy",
      title: "Backend & Cloud-Native Engineer",
      availability: "Seeking DevOps / Cloud Engineer Internship",
      location: "Ha Dong, Ha Noi",
      email: "huyqktk@gmail.com",
      github: "https://github.com/huyvnnb",
      githubHandle: "github.com/huyvnnb",
      cvFile: "./NGUYEN-QUANG-HUY-TopCV.vn-221226.221817.pdf",
      summary:
        "IT student with a strong foundation in high-performance backend architectures and cloud-native infrastructure. Experienced in Docker containerization, Kubernetes, and CI/CD automation, aiming to optimize developer productivity and system reliability while integrating AI into automated cloud ecosystems."
    },
    experience: [
      {
        company: "FPT Smart Cloud",
        role: "CTV – Software Engineer",
        period: "10/2025 – Present",
        highlights: [
          {
            label: "Cloud-Native Infrastructure",
            detail:
              "Participated in deploying and validating core components of FPT Kubernetes Engine, gaining hands-on experience with managed Kubernetes, Docker containerization, and automated CI/CD workflows."
          },
          {
            label: "Automation Testing & Integration",
            detail:
              "Built comprehensive end-to-end and API testing frameworks using Playwright and Postman, containerizing test environments to ensure software quality and seamless continuous integration."
          }
        ],
        tags: ["Kubernetes", "FPT Kubernetes Engine", "Docker", "CI/CD", "Playwright", "Postman"]
      }
    ],
    projects: [
      {
        id: "ai-event-search",
        title: "AI Event Search",
        subtitle: "AI-Powered SOC Event Investigation Platform",
        role: "Fullstack Developer",
        period: "09/2026 – Present",
        repoUrl: "https://github.com/HuyHoang4477/AI_Event_Search",
        showcaseFile: "./showcase/ai-event-search.md",
        brief:
          "Enables SOC analysts to investigate security logs using natural-language Vietnamese questions without writing SQL, combining multi-agent MITRE ATT&CK correlation with a defense-in-depth query security layer.",
        tags: ["Python", "FastAPI", "Next.js", "ClickHouse", "PostgreSQL", "SQLGlot", "ECS", "MITRE ATT&CK"],
        executive: {
          summary: [
            "Security Operations Center (SOC) analysts routinely lose investigation time translating threat-hunting hypotheses into complex SQL across inconsistent log formats. AI Event Search lets analysts query and investigate security logs in natural Vietnamese—without writing SQL.",
            "I architected and built the fullstack platform combining a multi-agent analysis workflow, a strict query-security guard layer, and a vendor-agnostic log ingestion pipeline targeting Elastic Common Schema (ECS). Rather than exposing raw logs to an LLM, the system enforces structured query plans, SQLGlot AST validation, human-in-the-loop approval, and least-privilege database permissions.",
            "Suspicious activity is automatically correlated and mapped to MITRE ATT&CK techniques alongside concrete evidence and remediation guidance, powered by Python (FastAPI), Next.js, ClickHouse, and PostgreSQL."
          ],
          impact: [
            {
              dimension: "Analyst Velocity",
              mechanism: "Vietnamese NLQ + Multi-Agent Query Planner",
              value: "Faster security triage without manual SQL bottlenecks"
            },
            {
              dimension: "AI Security",
              mechanism: "Structured Plans + SQLGlot + Human Approval + DB RBAC",
              value: "Prevents raw-log exposure and unsafe query execution"
            },
            {
              dimension: "Data Consistency",
              mechanism: "YAML Vendor Templates → Elastic Common Schema (ECS)",
              value: "Reusable normalization across multi-source log formats"
            },
            {
              dimension: "Actionable Output",
              mechanism: "Automated MITRE ATT&CK Mapping & Remediation",
              value: "Turns raw telemetry into structured incident evidence"
            }
          ]
        },
        deepDive: {
          challenges: [
            "Data exfiltration & prompt injection: Passing raw security logs directly into LLM prompts risks leaking sensitive payloads and letting attacker-crafted log strings manipulate agent behavior.",
            "Schema fragmentation: Logs from firewalls, endpoints, and auth systems arrive in incompatible formats, making unified threat hunting difficult."
          ],
          decisions: [
            {
              title: "Defense-in-Depth Query Guard",
              detail:
                "Agents emit structured query plans rather than arbitrary SQL. SQLGlot validates the parsed AST before a human-in-the-loop gate approves execution under restricted database permissions."
            },
            {
              title: "Multi-Agent Threat Correlation",
              detail:
                "Separated intent parsing, query validation, event correlation, and MITRE ATT&CK mapping so each stage produces auditable evidence and remediation guidance."
            },
            {
              title: "Declarative ECS Ingestion Pipeline",
              detail:
                "Normalized multi-format sources into Elastic Common Schema (ECS) via YAML mappings and reusable vendor templates before indexing into ClickHouse."
            },
            {
              title: "Polyglot Storage (ClickHouse + PostgreSQL)",
              detail:
                "Paired ClickHouse for high-throughput analytical log scans with PostgreSQL for investigation state, approval workflows, and governance."
            }
          ]
        },
        star: {
          situation:
            "SOC analysts had to manually craft complex SQL across fragmented log schemas while cross-referencing MITRE ATT&CK, slowing down incident investigation.",
          task:
            "Build an AI-assisted SOC search platform supporting natural-language Vietnamese queries while strictly preventing AI access to raw logs or unsafe queries.",
          action:
            "Built a FastAPI + Next.js + ClickHouse + PostgreSQL platform with a YAML-based ECS ingestion pipeline and a multi-agent workflow guarded by structured query plans, SQLGlot validation, human approval, and scoped DB permissions.",
          result:
            "Delivered a secure, auditable SOC investigation workflow that turns Vietnamese questions into validated queries and MITRE ATT&CK-mapped evidence with remediation guidance."
        },
        mermaid: diagrams.aiEventSearch.mermaid,
        diagramSvg: diagrams.aiEventSearch.svg
      },
      {
        id: "acendio",
        title: "Acendio",
        subtitle: "Automated Application Deployment Engine (Self-Hosted PaaS)",
        role: "Fullstack Developer",
        period: "09/2025 – 11/2025",
        repoUrl: "https://github.com/huyvnnb/acendio",
        showcaseFile: "./showcase/acendio.md",
        brief:
          "A self-hosted PaaS written in Golang using Hexagonal Architecture and a custom Kubernetes-style Reconciler loop to automate source-to-image builds and multi-container lifecycles.",
        tags: ["Golang", "Gin", "PostgreSQL", "Docker Go SDK", "Docker", "Git", "CNB", "Traefik"],
        executive: {
          summary: [
            "Self-hosted deployments often rely on brittle imperative scripts that fail to recover when containers crash or drift from intended state. Acendio is a self-hosted Platform-as-a-Service (PaaS) engine built in Golang that automates the full application lifecycle from Git repository to live, routed containers.",
            "Structured with Hexagonal Architecture, Acendio cleanly isolates core orchestration logic from PostgreSQL, Git, Docker, and Traefik adapters. At its core is a custom Reconciler Pattern control loop that continuously compares desired state against live container state and heals discrepancies automatically.",
            "By integrating the Docker Go SDK, Cloud Native Buildpacks (CNB), and Traefik, Acendio delivers automated source-to-image building, multi-container orchestration, and dynamic reverse-proxy routing."
          ],
          impact: [
            {
              dimension: "Reliability",
              mechanism: "Custom Reconciler Pattern Control Loop",
              value: "Continuously converges running containers to desired state"
            },
            {
              dimension: "Maintainability",
              mechanism: "Hexagonal Architecture (Ports & Adapters)",
              value: "Decouples orchestration domain from runtime dependencies"
            },
            {
              dimension: "Deployment Automation",
              mechanism: "Git + CNB + Docker Go SDK + Traefik",
              value: "End-to-end automated source-to-image and routing lifecycle"
            }
          ]
        },
        deepDive: {
          challenges: [
            "Configuration & runtime drift: Imperative deploy scripts cannot self-heal when containers exit unexpectedly or diverge from desired specifications.",
            "Infrastructure lock-in: Coupling Docker SDK and SQL calls directly inside orchestration handlers hurts testability and extensibility."
          ],
          decisions: [
            {
              title: "Hexagonal Architecture (Ports & Adapters)",
              detail:
                "Defined Go interfaces for state persistence, image building, and container orchestration so core logic stays independent of PostgreSQL, Docker, and Traefik."
            },
            {
              title: "Kubernetes-Inspired Reconciler Loop",
              detail:
                "Built a continuous reconciliation worker that reads desired state from PostgreSQL, inspects actual container state via Docker Go SDK, and applies corrective actions."
            },
            {
              title: "Automated Source-to-Image & Dynamic Routing",
              detail:
                "Combined Git checkout, Cloud Native Buildpacks (CNB), Docker Go SDK multi-container orchestration, and Traefik for zero-manual-config HTTP routing."
            }
          ]
        },
        star: {
          situation:
            "Self-hosted application deployments frequently break due to container drift, manual Dockerfiles, and tightly coupled deployment scripts.",
          task:
            "Build a maintainable, self-hosted PaaS engine in Golang capable of automated source-to-image builds and continuous state reconciliation.",
          action:
            "Architected Acendio with Hexagonal Architecture in Golang (Gin), implemented a custom Reconciler Pattern loop backed by PostgreSQL, and integrated Git, CNB, Docker Go SDK, and Traefik.",
          result:
            "Delivered a self-healing, decoupled PaaS engine that automates source-to-container deployment lifecycles on self-hosted infrastructure."
        },
        mermaid: diagrams.acendio.mermaid,
        diagramSvg: diagrams.acendio.svg
      },
      {
        id: "kagent",
        title: "Kagent",
        subtitle: "Automated Document-to-QA Pipeline",
        role: "Fullstack Developer & LLM",
        period: "07/2025 – 02/2026",
        repoUrl: "https://github.com/huyvnnb/kagent",
        showcaseFile: "./showcase/kagent.md",
        brief:
          "An asynchronous document intelligence pipeline using Redis Queue, Docling/OCR, semantic chunking, and Dockerized Ollama/cloud LLM serving for high-throughput QA generation.",
        tags: ["Python", "Docling / OCR", "Redis Queue", "Docker", "Ollama", "LLM Serving"],
        executive: {
          summary: [
            "Converting complex PDFs into accurate Question-Answer datasets manually is slow, while synchronous automation pipelines stall under heavy OCR and LLM inference workloads. Kagent is an asynchronous Document-to-QA pipeline designed to extract structured knowledge and generate contextual QA pairs at scale.",
            "I designed a Redis Queue-backed worker architecture that offloads heavy Docling/OCR extraction and semantic chunking from the main application thread. Semantic chunking preserves document structure and context before passing segments to the LLM generation layer.",
            "On the infrastructure side, I managed Dockerized model serving for local (Ollama) and cloud LLMs, tuning throughput and response latency during bulk question generation."
          ],
          impact: [
            {
              dimension: "Responsiveness",
              mechanism: "Redis Queue Asynchronous Worker Pool",
              value: "Prevents heavy OCR jobs from blocking main API threads"
            },
            {
              dimension: "Extraction Fidelity",
              mechanism: "Docling + OCR Layout Parsing",
              value: "Accurately captures structured text from complex PDFs"
            },
            {
              dimension: "QA Quality",
              mechanism: "Semantic Chunking Strategy",
              value: "Preserves contextual boundaries before LLM prompting"
            },
            {
              dimension: "Serving Efficiency",
              mechanism: "Dockerized Ollama & Cloud Model Serving",
              value: "Optimizes throughput and latency during mass generation"
            }
          ]
        },
        deepDive: {
          challenges: [
            "Thread starvation & timeouts: Heavy OCR and PDF layout parsing block synchronous request handlers under concurrent uploads.",
            "Context loss: Fixed-length character splitting breaks tables and logical paragraphs, lowering generated QA accuracy."
          ],
          decisions: [
            {
              title: "Async Producer-Consumer via Redis Queue",
              detail:
                "Decoupled ingestion from processing by queueing OCR, semantic chunking, and LLM generation as background worker jobs."
            },
            {
              title: "Layout-Aware Extraction + Semantic Chunking",
              detail:
                "Paired Docling and OCR engines with semantic chunking to maintain document hierarchy and coherent context windows."
            },
            {
              title: "Hybrid Local/Cloud Model Serving",
              detail:
                "Containerized Ollama and cloud LLM serving endpoints in Docker, managing concurrency to optimize throughput and latency during mass QA generation."
            }
          ]
        },
        star: {
          situation:
            "Building QA datasets from complex PDFs with tables and scans was blocking main threads and producing fragmented questions due to naive text splitting.",
          task:
            "Architect an asynchronous Document-to-QA pipeline that extracts structured PDF content accurately and scales LLM generation reliably.",
          action:
            "Implemented a Redis Queue worker pipeline integrating Docling/OCR and semantic chunking, and managed Dockerized model serving (Ollama + cloud LLMs) to optimize throughput and latency.",
          result:
            "Kept the application non-blocking under heavy OCR loads while generating context-preserving QA pairs efficiently across local and cloud LLMs."
        },
        mermaid: diagrams.kagent.mermaid,
        diagramSvg: diagrams.kagent.svg
      }
    ],
    skills: [
      { category: "Programming Languages", items: ["Python", "Golang"] },
      {
        category: "Backend Development",
        items: ["RESTful API", "WebSocket", "JWT", "Hexagonal Architecture", "Concurrency & Async"]
      },
      { category: "Database & Caching", items: ["PostgreSQL", "MySQL", "Redis", "ClickHouse"] },
      {
        category: "DevOps & Tools",
        items: ["Docker", "Kubernetes", "CI/CD", "Jenkins", "VMware", "Traefik", "Playwright", "Postman"]
      },
      { category: "Linux", items: ["Bash Scripting (System Monitoring & Automation)"] }
    ],
    education: {
      school: "Academy of Cryptography Techniques",
      major: "Information Technology",
      period: "2023 – Present",
      gpa: "GPA 3.7 / 4.0"
    },
    certificates: [
      { title: "Certificate in Artificial Intelligence", issuer: "Samsung Innovation Campus", year: "2025" },
      { title: "TOEIC Speaking & Writing — 340 / 400", issuer: "ETS", year: "2025" },
      { title: "TOEIC Listening & Reading — 860 / 990", issuer: "ETS", year: "2024" }
    ]
  },

  vi: {
    pageTitle: "Nguyễn Quang Huy — Kỹ sư Backend & Cloud-Native",
    ui: {
      nav: {
        experience: "Kinh nghiệm",
        projects: "Dự án",
        skills: "Kỹ năng",
        education: "Học vấn",
        cv: "CV (PDF)"
      },
      themeLight: "Sáng",
      themeDark: "Tối",
      heroProjectsBtn: "Xem dự án nổi bật",
      heroContactBtn: "Liên hệ qua Email",
      copyHint: "sao chép",
      copied: "đã sao chép",
      copyFailed: "Không thể sao chép",
      emailLabel: "Email",
      mermaidLabel: "Mã Mermaid",
      sections: {
        experience: "Kinh nghiệm làm việc",
        projects: "Dự án tiêu biểu",
        projectsNote:
          "Mỗi dự án đi kèm hồ sơ đa góc nhìn theo chuẩn Portfolio Showcase Generator: Tóm tắt cho NTD, Phân tích kiến trúc, Sơ đồ hệ thống và Câu chuyện phỏng vấn STAR.",
        skills: "Kỹ năng kỹ thuật",
        education: "Học vấn & Chứng chỉ"
      },
      projectActions: {
        executive: "Tóm tắt",
        deepDive: "Kỹ thuật",
        architecture: "Kiến trúc",
        star: "STAR",
        openShowcase: "Xem hồ sơ dự án →",
        github: "GitHub ↗"
      },
      modal: {
        tabs: {
          executive: "Tóm tắt (NTD)",
          deepDive: "Phân tích kỹ thuật",
          architecture: "Kiến trúc hệ thống",
          star: "Câu chuyện STAR"
        },
        execHeading: "Tóm tắt tổng quan · Dành cho Nhà tuyển dụng & Quản lý",
        impactHeading: "Giá trị kỹ thuật & Tác động",
        impactCols: ["Khía cạnh", "Cơ chế kỹ thuật", "Giá trị mang lại"],
        challengesHeading: "Bài toán kiến trúc",
        decisionsHeading: "Quyết định thiết kế chính",
        archHeading: "Sơ đồ kiến trúc hệ thống",
        mermaidSource: "Mã nguồn Mermaid",
        copyMermaid: "Sao chép Mermaid",
        starHeading: "Câu chuyện phỏng vấn STAR (90–120 giây)",
        starLabels: {
          situation: "Tình huống (Situation)",
          task: "Nhiệm vụ (Task)",
          action: "Hành động (Action)",
          result: "Kết quả (Result)"
        },
        githubRepo: "Kho mã nguồn GitHub ↗",
        markdownDossier: "Xem file Markdown ↗",
        close: "Đóng"
      },
      footerCopy: "© 2026 Nguyễn Quang Huy · Hà Đông, Hà Nội",
      footerResume: "CV PDF"
    },
    profile: {
      name: "Nguyễn Quang Huy",
      title: "Kỹ sư Backend & Hạ tầng Cloud-Native",
      availability: "Tìm kiếm cơ hội Thực tập DevOps / Cloud Engineer",
      location: "Hà Đông, Hà Nội",
      email: "huyqktk@gmail.com",
      github: "https://github.com/huyvnnb",
      githubHandle: "github.com/huyvnnb",
      cvFile: "./NGUYEN-QUANG-HUY-TopCV.vn-221226.221817.pdf",
      summary:
        "Sinh viên CNTT có nền tảng vững chắc về kiến trúc backend hiệu năng cao và hạ tầng cloud-native. Có kinh nghiệm thực tế với Docker, Kubernetes và tự động hóa quy trình CI/CD, hướng tới tối ưu năng suất phát triển, độ tin cậy hệ thống và tích hợp AI vào hệ sinh thái cloud tự động."
    },
    experience: [
      {
        company: "FPT Smart Cloud",
        role: "CTV – Kỹ sư Phần mềm",
        period: "10/2025 – Hiện tại",
        highlights: [
          {
            label: "Hạ tầng Cloud-Native",
            detail:
              "Tham gia triển khai và kiểm thử các thành phần cốt lõi của FPT Kubernetes Engine, tích lũy kinh nghiệm thực chiến với Managed Kubernetes, container hóa bằng Docker và quy trình CI/CD tự động."
          },
          {
            label: "Kiểm thử tự động & Tích hợp",
            detail:
              "Xây dựng framework kiểm thử E2E và API với Playwright và Postman, đóng gói môi trường kiểm thử bằng container để đảm bảo chất lượng phần mềm và tích hợp liên tục mượt mà."
          }
        ],
        tags: ["Kubernetes", "FPT Kubernetes Engine", "Docker", "CI/CD", "Playwright", "Postman"]
      }
    ],
    projects: [
      {
        id: "ai-event-search",
        title: "AI Event Search",
        subtitle: "Nền tảng điều tra sự kiện SOC ứng dụng AI",
        role: "Fullstack Developer",
        period: "09/2026 – Hiện tại",
        repoUrl: "https://github.com/HuyHoang4477/AI_Event_Search",
        showcaseFile: "./showcase/ai-event-search.md",
        brief:
          "Giúp chuyên viên SOC điều tra log bảo mật bằng câu hỏi tiếng Việt tự nhiên mà không cần viết SQL, kết hợp quy trình multi-agent ánh xạ MITRE ATT&CK và kiến trúc truy vấn bảo mật nhiều lớp.",
        tags: ["Python", "FastAPI", "Next.js", "ClickHouse", "PostgreSQL", "SQLGlot", "ECS", "MITRE ATT&CK"],
        executive: {
          summary: [
            "Chuyên viên vận hành an ninh mạng (SOC) thường tốn nhiều thời gian chuyển đổi giả thuyết điều tra sang các câu lệnh SQL phức tạp trên nhiều định dạng log khác nhau. AI Event Search cho phép truy vấn và điều tra sự kiện bảo mật bằng tiếng Việt tự nhiên mà không cần viết SQL.",
            "Tôi xây dựng trọn gói nền tảng kết hợp luồng phân tích multi-agent, lớp kiểm soát truy vấn an toàn và pipeline chuẩn hóa log đa nguồn về Elastic Common Schema (ECS). Thay vì cho AI đọc trực tiếp log thô, hệ thống áp dụng kế hoạch truy vấn có cấu trúc, kiểm tra AST bằng SQLGlot, phê duyệt thủ công (human-in-the-loop) và phân quyền cơ sở dữ liệu chặt chẽ.",
            "Các hành vi đáng ngờ được tự động tương quan và ánh xạ tới kỹ thuật MITRE ATT&CK kèm bằng chứng và hướng dẫn khắc phục trên nền Python (FastAPI), Next.js, ClickHouse và PostgreSQL."
          ],
          impact: [
            {
              dimension: "Tốc độ điều tra",
              mechanism: "Truy vấn tiếng Việt + Multi-Agent Query Planner",
              value: "Rút ngắn thời gian phân tích sự cố, giảm phụ thuộc viết SQL tay"
            },
            {
              dimension: "An toàn AI",
              mechanism: "Query Plan + SQLGlot + Phê duyệt người dùng + DB RBAC",
              value: "Ngăn AI tiếp cận log thô và chặn câu truy vấn không an toàn"
            },
            {
              dimension: "Đồng nhất dữ liệu",
              mechanism: "YAML Vendor Templates → Elastic Common Schema (ECS)",
              value: "Dễ dàng chuẩn hóa và mở rộng nhiều nguồn log khác nhau"
            },
            {
              dimension: "Kết quả hành động",
              mechanism: "Tự động ánh xạ MITRE ATT&CK & gợi ý xử lý",
              value: "Biến dữ liệu log thành bằng chứng bảo mật rõ ràng cho SOC"
            }
          ]
        },
        deepDive: {
          challenges: [
            "Rò rỉ dữ liệu & prompt injection: Đưa trực tiếp log thô vào LLM dễ làm lộ thông tin nhạy cảm hoặc bị kẻ tấn công chèn payload điều khiển agent.",
            "Phân mảnh schema: Log từ firewall, endpoint và hệ thống xác thực có cấu trúc khác nhau, gây khó khăn khi truy vấn tổng hợp."
          ],
          decisions: [
            {
              title: "Kiến trúc truy vấn bảo mật nhiều lớp",
              detail:
                "Agent sinh kế hoạch truy vấn có cấu trúc thay vì SQL tự do; SQLGlot kiểm tra cú pháp AST trước khi qua bước phê duyệt của chuyên viên và chạy bằng quyền DB tối thiểu."
            },
            {
              title: "Điều phối Multi-Agent & MITRE ATT&CK",
              detail:
                "Tách biệt các bước hiểu câu hỏi, xác thực truy vấn, tương quan sự kiện và ánh xạ MITRE ATT&CK kèm bằng chứng và hướng dẫn khắc phục."
            },
            {
              title: "Pipeline chuẩn hóa ECS linh hoạt",
              detail:
                "Dùng cấu hình YAML và template tái sử dụng theo từng nhà cung cấp để chuẩn hóa log đa định dạng sang Elastic Common Schema (ECS) trước khi lưu vào ClickHouse."
            },
            {
              title: "Lưu trữ kết hợp ClickHouse + PostgreSQL",
              detail:
                "ClickHouse đảm nhiệm phân tích log tốc độ cao, còn PostgreSQL quản lý trạng thái điều tra, luồng phê duyệt và nhật ký kiểm soát."
            }
          ]
        },
        star: {
          situation:
            "Chuyên viên SOC phải viết tay các câu SQL phức tạp trên nhiều schema log khác nhau và tự đối chiếu MITRE ATT&CK, làm chậm quá trình xử lý sự cố.",
          task:
            "Xây dựng nền tảng điều tra log bảo mật hỗ trợ câu hỏi tiếng Việt bằng AI nhưng đảm bảo AI không bao giờ truy cập trực tiếp log thô hay chạy truy vấn nguy hiểm.",
          action:
            "Tôi phát triển nền tảng với FastAPI, Next.js, ClickHouse và PostgreSQL; xây dựng pipeline YAML chuẩn hóa log sang ECS và luồng multi-agent kiểm soát bằng query plan, SQLGlot, phê duyệt thủ công và phân quyền DB.",
          result:
            "Hoàn thiện quy trình điều tra SOC an toàn, dễ kiểm soát, giúp chuyên viên truy vấn bằng tiếng Việt và nhận ngay bằng chứng ánh xạ MITRE ATT&CK kèm hướng dẫn khắc phục."
        },
        mermaid: diagrams.aiEventSearch.mermaid,
        diagramSvg: diagrams.aiEventSearch.svg
      },
      {
        id: "acendio",
        title: "Acendio",
        subtitle: "Hệ thống tự động triển khai ứng dụng (Self-Hosted PaaS)",
        role: "Fullstack Developer",
        period: "09/2025 – 11/2025",
        repoUrl: "https://github.com/huyvnnb/acendio",
        showcaseFile: "./showcase/acendio.md",
        brief:
          "Nền tảng PaaS tự vận hành viết bằng Golang theo kiến trúc Hexagonal cùng vòng lặp Reconciler tùy biến giúp tự động build source-to-image và quản lý vòng đời đa container.",
        tags: ["Golang", "Gin", "PostgreSQL", "Docker Go SDK", "Docker", "Git", "CNB", "Traefik"],
        executive: {
          summary: [
            "Việc triển khai ứng dụng trên hạ tầng tự quản trị thường phụ thuộc vào các script rời rạc, dễ lỗi khi container bị dừng đột ngột hoặc lệch cấu hình. Acendio là hệ thống PaaS tự vận hành viết bằng Golang giúp tự động hóa toàn bộ vòng đời từ mã nguồn Git tới container đang chạy.",
            "Thiết kế theo Hexagonal Architecture, Acendio tách bạch hoàn toàn logic điều phối cốt lõi khỏi các thành phần hạ tầng (PostgreSQL, Git, Docker, Traefik). Trọng tâm hệ thống là vòng lặp Reconciler Pattern liên tục đối chiếu trạng thái mong muốn với trạng thái thực tế để tự phục hồi.",
            "Nhờ tích hợp Docker Go SDK, Cloud Native Buildpacks (CNB) và Traefik, Acendio tự động build OCI image từ mã nguồn, điều phối đa container và định tuyến HTTP động."
          ],
          impact: [
            {
              dimension: "Độ tin cậy",
              mechanism: "Vòng lặp Reconciler Pattern tùy biến",
              value: "Liên tục duy trì và tự khôi phục trạng thái mong muốn của container"
            },
            {
              dimension: "Khả năng bảo trì",
              mechanism: "Hexagonal Architecture (Ports & Adapters)",
              value: "Tách rời nghiệp vụ điều phối khỏi hạ tầng, dễ kiểm thử và mở rộng"
            },
            {
              dimension: "Tự động triển khai",
              mechanism: "Git + CNB + Docker Go SDK + Traefik",
              value: "Tự động hóa khép kín từ mã nguồn đến dịch vụ đang chạy"
            }
          ]
        },
        deepDive: {
          challenges: [
            "Lệch trạng thái vận hành: Script triển khai một lần không có khả năng tự phục hồi khi container crash hoặc lệch cấu hình.",
            "Phụ thuộc chặt vào hạ tầng: Viết trực tiếp lời gọi Docker SDK và SQL trong logic nghiệp vụ khiến hệ thống khó bảo trì."
          ],
          decisions: [
            {
              title: "Kiến trúc Hexagonal (Ports & Adapters)",
              detail:
                "Định nghĩa các interface trong Golang cho lưu trữ, build image và điều phối container để phần lõi không phụ thuộc trực tiếp vào PostgreSQL, Docker hay Traefik."
            },
            {
              title: "Vòng lặp Reconciler lấy cảm hứng từ Kubernetes",
              detail:
                "Xây dựng worker chạy liên tục đọc trạng thái mong muốn từ PostgreSQL, kiểm tra container thực tế qua Docker Go SDK và tự động đồng bộ lại khi có sai lệch."
            },
            {
              title: "Tự động Source-to-Image & Định tuyến động",
              detail:
                "Kết hợp Git, Cloud Native Buildpacks (CNB), Docker Go SDK và Traefik để build image tự động và định tuyến traffic mà không cần cấu hình proxy thủ công."
            }
          ]
        },
        star: {
          situation:
            "Triển khai ứng dụng trên server tự quản lý thường thiếu cơ chế tự phục hồi khi container gặp sự cố và dễ bị rối do code điều phối gắn chặt với hạ tầng.",
          task:
            "Thiết kế và xây dựng một hệ thống PaaS tự vận hành bằng Golang hỗ trợ build tự động từ mã nguồn và duy trì trạng thái ứng dụng liên tục.",
          action:
            "Tôi kiến trúc Acendio theo Hexagonal Architecture với Gin (Golang), tự cài đặt vòng lặp Reconciler dựa trên PostgreSQL và tích hợp Git, CNB, Docker Go SDK cùng Traefik.",
          result:
            "Xây dựng thành công nền tảng PaaS tự vận hành gọn gàng, có khả năng tự cân bằng trạng thái và tự động hóa trọn vẹn vòng đời triển khai container."
        },
        mermaid: diagrams.acendio.mermaid,
        diagramSvg: diagrams.acendio.svg
      },
      {
        id: "kagent",
        title: "Kagent",
        subtitle: "Pipeline tự động chuyển đổi tài liệu thành bộ câu hỏi QA",
        role: "Fullstack Developer & LLM",
        period: "07/2025 – 02/2026",
        repoUrl: "https://github.com/huyvnnb/kagent",
        showcaseFile: "./showcase/kagent.md",
        brief:
          "Pipeline xử lý tài liệu bất đồng bộ kết hợp Redis Queue, Docling/OCR, phân đoạn ngữ nghĩa (semantic chunking) và hạ tầng phục vụ mô hình LLM (Ollama/Cloud) tối ưu thông lượng sinh QA.",
        tags: ["Python", "Docling / OCR", "Redis Queue", "Docker", "Ollama", "LLM Serving"],
        executive: {
          summary: [
            "Tạo bộ dữ liệu Hỏi–Đáp (QA) từ các file PDF phức tạp theo cách thủ công rất tốn công, trong khi xử lý đồng bộ dễ gây nghẽn hệ thống do tác vụ OCR và suy luận LLM nặng. Kagent là pipeline tự động hóa bất đồng bộ giúp trích xuất tri thức có cấu trúc và sinh cặp QA chất lượng cao ở quy mô lớn.",
            "Tôi thiết kế kiến trúc worker bất đồng bộ sử dụng Redis Queue để tách các tác vụ OCR (Docling) và phân đoạn ngữ nghĩa khỏi luồng chính. Chiến lược semantic chunking giúp giữ nguyên ngữ cảnh tài liệu trước khi đưa vào tầng sinh câu hỏi LLM.",
            "Về hạ tầng, tôi quản lý hệ thống model serving đóng gói Docker cho cả LLM cục bộ (Ollama) và cloud, tối ưu thông lượng và độ trễ khi sinh câu hỏi hàng loạt."
          ],
          impact: [
            {
              dimension: "Độ mượt hệ thống",
              mechanism: "Hàng đợi bất đồng bộ Redis Queue",
              value: "Tách tác vụ OCR nặng, không gây block luồng ứng dụng chính"
            },
            {
              dimension: "Độ chính xác trích xuất",
              mechanism: "Tích hợp Docling & OCR",
              value: "Bóc tách chính xác văn bản có cấu trúc từ PDF phức tạp"
            },
            {
              dimension: "Chất lượng QA",
              mechanism: "Chiến lược Semantic Chunking",
              value: "Bảo toàn ngữ cảnh logic trước khi đưa vào LLM"
            },
            {
              dimension: "Hiệu năng Model Serving",
              mechanism: "Dockerized Ollama & Cloud LLMs",
              value: "Tối ưu thông lượng và độ trễ khi sinh dữ liệu hàng loạt"
            }
          ]
        },
        deepDive: {
          challenges: [
            "Nghẽn luồng & timeout: OCR và phân tích bố cục PDF tiêu tốn nhiều tài nguyên, dễ làm treo request nếu xử lý đồng bộ.",
            "Đứt gãy ngữ cảnh: Cắt đoạn theo độ dài ký tự cố định làm vỡ bảng biểu và đoạn văn, giảm chất lượng câu hỏi sinh ra."
          ],
          decisions: [
            {
              title: "Kiến trúc Producer–Consumer bất đồng bộ với Redis Queue",
              detail:
                "Đẩy các bước OCR, semantic chunking và gọi LLM sang nhóm worker nền, giúp tầng API luôn phản hồi nhanh."
            },
            {
              title: "Trích xuất theo bố cục kết hợp Semantic Chunking",
              detail:
                "Kết hợp Docling/OCR để giữ cấu trúc tài liệu và phân đoạn theo ngữ nghĩa nhằm đảm bảo đầu vào mạch lạc cho LLM."
            },
            {
              title: "Quản lý Model Serving linh hoạt Local/Cloud",
              detail:
                "Vận hành Ollama và endpoint cloud LLM trong Docker, cân chỉnh mức đồng thời để tối ưu throughput và giảm latency."
            }
          ]
        },
        star: {
          situation:
            "Xử lý PDF nhiều bảng biểu và bản scan để sinh bộ QA thường làm nghẽn luồng chính và tạo câu hỏi thiếu ngữ cảnh do cắt văn bản máy móc.",
          task:
            "Thiết kế pipeline Document-to-QA bất đồng bộ có khả năng trích xuất cấu trúc chính xác và vận hành LLM hiệu quả khi sinh số lượng lớn.",
          action:
            "Tôi xây dựng pipeline worker dùng Redis Queue tích hợp Docling/OCR và semantic chunking, đồng thời triển khai hạ tầng model serving với Docker và Ollama/cloud LLM.",
          result:
            "Hệ thống không bị block dưới tải OCR nặng, giữ trọn ngữ cảnh tài liệu và tối ưu thông lượng sinh câu hỏi trên cả mô hình cục bộ lẫn cloud."
        },
        mermaid: diagrams.kagent.mermaid,
        diagramSvg: diagrams.kagent.svg
      }
    ],
    skills: [
      { category: "Ngôn ngữ lập trình", items: ["Python", "Golang"] },
      {
        category: "Phát triển Backend",
        items: ["RESTful API", "WebSocket", "JWT", "Hexagonal Architecture", "Concurrency & Async"]
      },
      { category: "Cơ sở dữ liệu & Caching", items: ["PostgreSQL", "MySQL", "Redis", "ClickHouse"] },
      {
        category: "DevOps & Công cụ",
        items: ["Docker", "Kubernetes", "CI/CD", "Jenkins", "VMware", "Traefik", "Playwright", "Postman"]
      },
      { category: "Linux", items: ["Bash Scripting (Giám sát & Tự động hóa hệ thống)"] }
    ],
    education: {
      school: "Học viện Kỹ thuật Mật mã",
      major: "Công nghệ Thông tin",
      period: "2023 – Hiện tại",
      gpa: "GPA 3.7 / 4.0"
    },
    certificates: [
      { title: "Chứng chỉ Trí tuệ Nhân tạo (Artificial Intelligence)", issuer: "Samsung Innovation Campus", year: "2025" },
      { title: "TOEIC Speaking & Writing — 340 / 400", issuer: "ETS", year: "2025" },
      { title: "TOEIC Listening & Reading — 860 / 990", issuer: "ETS", year: "2024" }
    ]
  }
};
