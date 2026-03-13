# Event Requirements Posting App

A full-stack app to post event hiring requirements for Planners, Performers, or Crew.

## Tech Stack
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS (Vercel)
- **Backend**: Node.js + Express + MongoDB (Render/Railway)

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Add your MongoDB URI to .env
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.local.example .env.local
# Set NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```

## API Endpoints
- `POST /api/requirements` — Create a new requirement
- `GET /api/requirements` — List all (filter by `?hireType=planner|performer|crew`)
- `GET /api/requirements/:id` — Get single requirement
