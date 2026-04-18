# ts-payment-ledger

A production-grade async payment ledger built with Node.js, TypeScript and cloud-native principles.

[![CI](https://github.com/marttheus/ts-functional-toolkit/actions/workflows/ci.yml/badge.svg)](https://github.com/marttheus/ts-functional-toolkit/actions/workflows/ci.yml)

## Overview

This project implements a double-entry bookkeeping ledger system with asynchronous payment processing. It demonstrates real-world engineering concepts commonly found in Fintech systems:

- **Idempotency** — safe operation re-processing via idempotency keys
- **Double-entry bookkeeping** — every transaction generates debit + credit entries
- **Async processing** — transfers processed via job queues (BullMQ + Redis)
- **Observability** — structured logging, distributed tracing, metrics
- **Resilience** — circuit breakers, retry with backoff, dead letter queues

## Architecture

```
┌─────────────────┐
│   Fastify API   │  ← HTTP layer (routes + validation)
└────────┬────────┘
         │
┌────────▼────────┐
│   Use Cases     │  ← Business rules (no framework dependencies)
└────────┬────────┘
         │
┌────────▼────────┐     ┌─────────────┐
│  Repositories   │────▶│  PostgreSQL │  ← Persistence (via Prisma)
└─────────────────┘     └─────────────┘
         │
┌────────▼────────┐     ┌─────────────┐
│  BullMQ Queue   │────▶│    Redis    │  ← Async job processing
└─────────────────┘     └─────────────┘
```

## Tech Stack

| Category       | Technology                  |
| -------------- | --------------------------- |
| Runtime        | Node.js + TypeScript        |
| Web Framework  | Fastify                     |
| Validation     | Zod                         |
| ORM            | Prisma                      |
| Database       | PostgreSQL                  |
| Queue          | BullMQ (Redis)              |
| Testing        | Vitest + Testcontainers     |
| Logging        | Pino                        |
| Tracing        | OpenTelemetry               |
| CI/CD          | GitHub Actions              |
| Deploy         | Railway + Cloudflare        |

## Getting Started

### Prerequisites

- Node.js 22+
- Docker + Docker Compose

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/marttheus/ts-functional-toolkit.git
cd ts-functional-toolkit

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env

# 4. Start infrastructure (PostgreSQL + Redis)
docker compose up -d

# 5. Run the development server
npm run dev
```

### Available Scripts

| Command               | Description                          |
| --------------------- | ------------------------------------ |
| `npm run build`       | Compile TypeScript to JavaScript     |
| `npm run build:watch` | Watch mode compilation               |
| `npm run lint`        | Run ESLint                           |
| `npm run lint:fix`    | Fix auto-fixable lint errors         |
| `npm run format`      | Format code with Prettier            |
| `npm test`            | Run tests once                       |
| `npm run test:watch`  | Run tests in watch mode              |
| `npm run test:coverage`| Run tests with coverage report      |

## Project Roadmap

- [x] **Phase 0** — Project setup (TypeScript, ESLint, Prettier, Vitest, Docker, CI)
- [ ] **Phase 1** — Core Ledger (accounts, transactions, double-entry, idempotency, locks)
- [ ] **Phase 2** — Async Processing (BullMQ queues, workers, outbox pattern, webhooks)
- [ ] **Phase 3** — Observability (Pino logs, OpenTelemetry traces, Prometheus metrics)
- [ ] **Phase 4** — Cloud Deploy (Railway, Cloudflare Workers, production CI/CD)

## License

ISC
