# AI Event Search — Portfolio Showcase

> **Role:** Fullstack Developer | **Timeline:** 09/2026 – Present  
> **Repository:** [github.com/HuyHoang4477/AI_Event_Search](https://github.com/HuyHoang4477/AI_Event_Search)  
> **Stack:** Python, FastAPI, Next.js, ClickHouse, PostgreSQL, SQLGlot, Elastic Common Schema (ECS), MITRE ATT&CK

---

## 1. Executive Summary (Recruiters & Hiring Managers)

Security Operations Center (SOC) analysts routinely lose critical investigation time translating threat-hunting hypotheses into complex SQL queries across heterogeneous log formats. **AI Event Search** is an AI-powered security event investigation platform that enables analysts to query and investigate security logs using natural-language questions in Vietnamese—without writing SQL.

I architected and built the end-to-end platform combining a **multi-agent analysis workflow**, a **zero-raw-log-exposure query guard layer**, and a **vendor-agnostic log normalization pipeline** targeting Elastic Common Schema (ECS). Rather than letting an LLM inspect sensitive raw logs directly, the system enforces structured query plans, AST-level SQL validation via **SQLGlot**, human-in-the-loop approval gates, and least-privilege database permissions. Suspicious activity is automatically correlated and mapped to **MITRE ATT&CK** techniques alongside concrete evidence and remediation guidance.

Built on **Python (FastAPI)**, **Next.js**, **ClickHouse** for high-throughput analytical log queries, and **PostgreSQL** for workflow state and governance, the platform bridges AI productivity with enterprise-grade SOC security controls.

---

## 2. Technical Deep-Dive (Architects & Tech Leads)

### Architectural Challenge
Introducing LLMs into SOC workflows creates two major engineering hazards:
1. **Data exfiltration & prompt injection via raw logs**: Passing raw security telemetry directly into LLM context windows risks leaking sensitive payloads and allows attacker-controlled log strings to hijack agent behavior.
2. **Schema fragmentation**: Enterprise SOC environments ingest logs from firewalls, endpoints, and identity providers with inconsistent field names and formats.

### System Design & Key Decisions
- **Multi-Agent Orchestration**: Separated concerns across specialized agent stages—intent & query-plan synthesis, SQL generation, event correlation, and MITRE ATT&CK mapping with remediation drafting.
- **Defense-in-Depth Query Security**:
  - Agents emit **structured query plans** instead of arbitrary free-form SQL.
  - **SQLGlot** parses and validates generated SQL at the AST level (read-only enforcement, table/column allowlisting, query-shape checks).
  - **Human-in-the-loop approval** gates high-impact or sensitive queries before execution.
  - **Database-level permissions** restrict execution roles so the AI layer never receives unrestricted access to raw log tables.
- **ECS Log Ingestion Pipeline**: Built a declarative normalization pipeline using **YAML mappings** and reusable vendor templates to transform multi-format inputs into **Elastic Common Schema (ECS)** before indexing into **ClickHouse**.
- **Polyglot Persistence**: Paired **ClickHouse** (columnar OLAP for fast security event scans and aggregations) with **PostgreSQL** (transactional state for investigations, approvals, and audit trails).

---

## 3. System Architecture (Mermaid)

```mermaid
flowchart LR
    subgraph Sources["Log Sources"]
        S1["Firewall / IDS"]
        S2["Endpoint / OS Logs"]
        S3["App / Auth Logs"]
    end

    subgraph Ingest["Ingestion & Normalization"]
        YAML["YAML Vendor Templates"]
        ECS["ECS Normalizer"]
    end

    subgraph Storage["Polyglot Storage"]
        CH[("ClickHouse\n(ECS Events)")]
        PG[("PostgreSQL\n(State & Audit)")]
    end

    subgraph AI["Multi-Agent & Security Layer"]
        UI["Next.js SOC Console\n(Vietnamese NLQ)"]
        API["FastAPI Orchestrator"]
        PLAN["Structured Query Plan"]
        GLOT["SQLGlot AST Validator"]
        HITL["Human Approval Gate"]
        MITRE["Correlator & MITRE ATT&CK Mapper"]
    end

    S1 & S2 & S3 --> YAML --> ECS --> CH
    UI --> API --> PLAN --> GLOT --> HITL
    HITL -->|"Least-Privilege Role"| CH
    CH -->|"Aggregated Evidence"| MITRE --> UI
    API <--> PG
```

---

## 4. STAR Interview Story (90–120 Seconds)

- **Situation**: SOC analysts investigating security incidents had to write complex SQL across multiple inconsistent log schemas, slowing down triage—especially when working in Vietnamese and cross-referencing MITRE ATT&CK.
- **Task**: Build an AI-assisted SOC search platform that supports natural-language Vietnamese investigations while strictly preventing the AI from accessing raw logs or executing unsafe queries.
- **Action**: I built a fullstack platform with FastAPI, Next.js, ClickHouse, and PostgreSQL. I designed a YAML-driven ingestion pipeline to normalize heterogeneous logs into Elastic Common Schema (ECS). On the AI side, I implemented a multi-agent workflow that produces structured query plans validated via SQLGlot, enforces human-in-the-loop approval and scoped database permissions, and correlates findings to MITRE ATT&CK techniques with remediation guidance.
- **Result**: Analysts can investigate security events in plain Vietnamese without writing SQL, with auditable query safety controls and structured MITRE ATT&CK evidence ready for incident response.

---

## 5. Engineering & Business Impact Analysis

| Dimension | Problem Addressed | Engineering Mechanism | Value Delivered |
| :--- | :--- | :--- | :--- |
| **Analyst Velocity** | Manual SQL authoring across disparate log formats | Vietnamese NLQ + Multi-Agent Query Planner | Faster incident triage without SQL bottleneck |
| **AI Security** | Prompt injection & raw log exposure to LLMs | Structured Plans + SQLGlot + HITL + DB RBAC | Safe, auditable AI adoption in sensitive SOCs |
| **Data Consistency** | Vendor-specific, incompatible log schemas | YAML Templates → Elastic Common Schema (ECS) | Reusable onboarding for new log sources |
| **Actionable Output** | Raw rows lack threat context | Automated MITRE ATT&CK mapping + remediation | Directly actionable security findings |
