# Node.js CI/CD Architecture Benchmark Repository

Brownfield Node.js + TypeScript service with unit, integration, and Playwright E2E test suites for evaluating CI/CD pipeline performance under runner resource limits (7 GB RAM, 14 GB disk).

## Local Setup

1. Install dependencies:
   `npm ci`
2. Run lint and type-check:
   `npm run lint && npm run typecheck`
3. Run unit tests:
   `npm run test:unit`
4. Run integration tests (requires Docker / Testcontainers):
   `npm run test:integration`
5. Run Playwright E2E tests:
   `npx playwright install chromium && npm run test:e2e`
6. Build TypeScript output:
   `npm run build`
