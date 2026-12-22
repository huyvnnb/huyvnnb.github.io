# Acendio – Automated Application Deployment Engine — Portfolio Showcase

> **Role:** Fullstack Developer | **Timeline:** 09/2025 – 11/2025  
> **Repository:** [github.com/huyvnnb/acendio](https://github.com/huyvnnb/acendio)  
> **Stack:** Golang (Gin), PostgreSQL, Docker Go SDK, Docker, Git, Cloud Native Buildpacks (CNB), Traefik

---

## 1. Executive Summary (Recruiters & Hiring Managers)

Deploying applications across self-hosted infrastructure often forces teams to choose between costly managed PaaS platforms or brittle, hand-maintained deployment scripts. **Acendio** is a self-hosted Platform-as-a-Service (PaaS) engine built in **Golang** that automates the complete application lifecycle—from Git source to running, routed containers.

Inspired by Kubernetes control-plane principles, I structured Acendio using **Hexagonal Architecture** to keep core orchestration logic cleanly isolated from infrastructure adapters (Docker, Git, PostgreSQL, Traefik). At its heart is a custom **Reconciler Pattern** control loop that continuously observes actual container state and reconciles it back to the user's desired deployment state.

By integrating the **Docker Go SDK**, **Cloud Native Buildpacks (CNB)**, and **Traefik**, Acendio delivers automated source-to-image builds, multi-container orchestration, and dynamic reverse-proxy routing on self-hosted servers.

---

## 2. Technical Deep-Dive (Architects & Tech Leads)

### Architectural Challenge
Building a reliable self-hosted PaaS requires solving three systems-engineering problems:
1. **State drift**: Containers crash, exit, or diverge from intended configuration; one-shot imperative deploy scripts cannot self-heal.
2. **Tight coupling**: Directly embedding Docker or database calls inside business logic makes testing and swapping runtimes nearly impossible.
3. **Zero-Dockerfile builds & routing**: Developers expect `git push` → live URL without manually crafting Dockerfiles and nginx configs.

### System Design & Key Decisions
- **Hexagonal Architecture (Ports & Adapters)**: Core domain models and deployment orchestration depend strictly on Go interfaces (ports). Concrete adapters wrap **PostgreSQL**, **Docker Go SDK**, **Git**, and **Traefik** configuration—enabling unit testing and clean extensibility.
- **Custom Reconciler Pattern Loop**: Implemented a Kubernetes-style reconciliation loop in Go that compares *desired state* (persisted in PostgreSQL) against *observed state* (queried via Docker Go SDK) and converges discrepancies automatically.
- **Automated Source-to-Image Lifecycle**: Integrated **Git** checkout with **Cloud Native Buildpacks (CNB)** to build OCI images dynamically from source code, then orchestrated multi-container deployments via the **Docker Go SDK** with **Traefik** handling dynamic HTTP routing.
- **API Layer**: Exposed clean RESTful control endpoints via **Gin (Golang)** for managing applications, deployments, and lifecycle events.

---

## 3. System Architecture (Mermaid)

```mermaid
flowchart TB
    DEV["Developer / Git Repo"] --> API["Gin REST API\n(Inbound Adapter)"]

    subgraph Core["Hexagonal Core (Domain & Ports)"]
        ORCH["Deployment Orchestrator"]
        REC["Reconciler Control Loop\n(Desired vs. Actual State)"]
    end

    subgraph Adapters["Infrastructure Adapters"]
        PG[("PostgreSQL\nDesired State")]
        CNB["Git + CNB Builder\n(Source-to-Image)"]
        DSDK["Docker Go SDK\n(Multi-Container Runtime)"]
        TRF["Traefik Reverse Proxy\n(Dynamic Routing)"]
    end

    API --> ORCH
    ORCH <--> PG
    REC <--> PG
    REC --> CNB --> DSDK
    REC <-->|"Observe & Reconcile"| DSDK
    DSDK --> TRF --> USER["Live App Traffic"]
```

---

## 4. STAR Interview Story (90–120 Seconds)

- **Situation**: Self-hosted deployments often rely on fragile imperative scripts that fail to recover when containers drift or crash, and tightly couple business logic to container runtimes.
- **Task**: Design and build a self-hosted PaaS engine in Golang that automates source-to-image builds and continuously maintains desired application state.
- **Action**: I architected Acendio with Hexagonal Architecture in Golang (Gin) to decouple orchestration from PostgreSQL, Git, and Docker. I implemented a custom Reconciler Pattern loop that monitors running containers via the Docker Go SDK and converges them to desired state, paired with Cloud Native Buildpacks (CNB) for automated image builds and Traefik for routing.
- **Result**: Delivered a clean, extensible self-hosted PaaS demonstrating cloud-native control-plane design, automated container lifecycles, and self-healing reconciliation.

---

## 5. Engineering & Business Impact Analysis

| Dimension | Problem Addressed | Engineering Mechanism | Value Delivered |
| :--- | :--- | :--- | :--- |
| **Reliability & Self-Healing** | Container drift & manual restarts | Custom Reconciler Pattern loop | Continuous convergence to desired state |
| **Maintainability** | Runtime & DB lock-in in core logic | Hexagonal Architecture (Ports & Adapters) | Testable, decoupled Go codebase |
| **Developer Experience** | Manual Dockerfiles & proxy configs | Git + CNB + Docker Go SDK + Traefik | Automated source-to-URL deployment lifecycle |
| **Cloud-Native Readiness** | Understanding Kubernetes internals | Reconciler + OCI + Proxy routing | Production-grade systems engineering foundation |
