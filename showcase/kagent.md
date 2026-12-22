# Kagent – Automated Document-to-QA Pipeline — Portfolio Showcase

> **Role:** Fullstack Developer & LLM | **Timeline:** 07/2025 – 02/2026  
> **Repository:** [github.com/huyvnnb/kagent](https://github.com/huyvnnb/kagent)  
> **Stack:** Python, Docling / OCR, Redis Queue, Docker, Ollama (Model Serving)

---

## 1. Executive Summary (Recruiters & Hiring Managers)

Transforming dense, complex PDFs into high-quality Question-Answer datasets for training or knowledge bases is slow and error-prone when done manually—and naive synchronous pipelines stall under heavy OCR and LLM inference workloads. **Kagent** is an automated, asynchronous Document-to-QA pipeline engineered to extract structured knowledge from complex documents and generate contextual QA pairs at scale.

I designed the asynchronous worker architecture using **Redis Queue** to decouple CPU/GPU-intensive OCR and chunking from the main application thread. By integrating **Docling** and OCR engines with **semantic chunking**, the pipeline preserves layout hierarchy and contextual boundaries before feeding content to locally or cloud-hosted LLMs via **Ollama** and containerized model serving.

The result is a resilient, Dockerized document intelligence pipeline that maintains responsive user interactions while optimizing throughput and latency during mass QA generation.

---

## 2. Technical Deep-Dive (Architects & Tech Leads)

### Architectural Challenge
Document-to-QA systems fail in production for three main reasons:
1. **Request timeouts & thread starvation**: OCR and PDF layout parsing are compute-heavy and cannot run inside synchronous HTTP request lifecycles.
2. **Context fragmentation**: Naive fixed-size character splitting breaks tables, headings, and multi-paragraph arguments, degrading LLM QA quality.
3. **Inference bottlenecks**: Burst document uploads overwhelm local LLM serving unless concurrency and batching are controlled.

### System Design & Key Decisions
- **Asynchronous Producer-Consumer Architecture**: Introduced **Redis Queue** to offload PDF ingestion, OCR extraction, semantic chunking, and QA generation into background worker stages—keeping the API tier non-blocking.
- **Layout-Aware Extraction**: Combined **Docling** with OCR engines to accurately parse tables, multi-column layouts, and scanned PDFs into structured intermediate representations.
- **Semantic Chunking Strategy**: Grouped extracted blocks by semantic coherence and structural boundaries rather than arbitrary token cutoffs, preserving context for downstream LLM prompting.
- **Containerized Model Serving**: Managed local and cloud LLM serving infrastructure (including **Ollama** in **Docker**), tuning worker concurrency to optimize throughput and response latency during mass question generation.

---

## 3. System Architecture (Mermaid)

```mermaid
flowchart LR
    DOC["Complex PDFs\n(Tables / Scans)"] --> API["API Gateway\n(Non-blocking)"]
    API -->|"Enqueue Job"| RQ[("Redis Queue")]

    subgraph Workers["Async Worker Pool (Docker)"]
        OCR["Docling & OCR\nLayout Extractor"]
        CHUNK["Semantic Chunker\n(Context Preservation)"]
        GEN["QA Prompt Orchestrator"]
    end

    subgraph Serving["Model Serving Layer"]
        OLLAMA["Local LLM (Ollama)\n/ Cloud LLM API"]
    end

    RQ --> OCR --> CHUNK --> GEN
    GEN <-->|"Batched Inference"| OLLAMA
    GEN --> OUT["Structured QA Dataset"]
```

---

## 4. STAR Interview Story (90–120 Seconds)

- **Situation**: Generating QA datasets from complex PDFs with tables and scans was blocking application threads and producing low-quality questions due to broken document structure.
- **Task**: Design a scalable, asynchronous Document-to-QA pipeline capable of accurate structured extraction and high-throughput LLM generation.
- **Action**: I built a Redis Queue-backed asynchronous pipeline that offloads heavy Docling/OCR parsing and semantic chunking to background workers. I implemented semantic chunking to keep logical sections intact and configured Dockerized model serving (Ollama + cloud LLMs) to balance throughput and latency during bulk generation.
- **Result**: The main thread stays responsive under heavy document loads, extracted text retains complex PDF structure, and mass QA generation runs reliably across local or cloud LLM backends.

---

## 5. Engineering & Business Impact Analysis

| Dimension | Problem Addressed | Engineering Mechanism | Value Delivered |
| :--- | :--- | :--- | :--- |
| **System Responsiveness** | Heavy OCR blocking HTTP threads | Redis Queue async worker pool | Non-blocking API & resilient job processing |
| **Extraction Accuracy** | Complex tables & scanned PDF layouts | Docling + OCR integration | High-fidelity structured text input |
| **LLM Output Quality** | Lost context from naive text splitting | Semantic chunking strategy | Coherent, accurate generated QA pairs |
| **Inference Efficiency** | Slow mass generation & resource spikes | Dockerized Ollama / Cloud model serving | Optimized throughput and controlled latency |
