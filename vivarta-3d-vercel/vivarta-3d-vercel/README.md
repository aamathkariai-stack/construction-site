# Vivarta 3D Construct — Vercel-Ready Digital Business Platform

Premium 3D Construction, Architecture, Interior Design, Infrastructure & Real Estate Digital Ecosystem for Pune / PCMC, Maharashtra, India.

## Included Modules
- **Public Commercial Website** (`/`, `/about`, `/services`, `/projects`, `/projects/[id]`)
- **Interactive 3D Digital Twin Viewer** (Three.js / React Three Fiber with material configurator, lighting simulation, floor isolation & spatial hotspots)
- **Central Project CMS** (`/cms`) with approval workflow & BIM/CAD ingestion queue
- **CRM & Commercial BOQ Engine** (`/crm`) with real-time estimation, 6.5% overheads, and 18% GST calculation
- **Customer Portal & WBS Gantt** (`/client-portal`) with milestones, document vault, ledger & service tickets
- **Integrated Operational ERP** (`/erp`) with S-Curve analytics, project profitability, inventory alerts, QA/QC & HSE

## Quick Deploy to Vercel
1. Extract this zip archive and push to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com).
3. (Optional) Add `DATABASE_URL` in Vercel Environment Variables to connect PostgreSQL. Without `DATABASE_URL`, the app runs cleanly using built-in demonstration datasets.
4. Deploy! Vercel runs `prisma generate && next build`.

## Local Development
```bash
npm install
npm run dev
```
Open http://localhost:3000.
