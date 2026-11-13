# ShinAura — project

Start here: AGENT.md (rules and map), then planning/00-decisions.md.

## Run locally (Windows, macOS or Linux)
1. Copy `.env.example` to `.env` at the project root and fill the secrets (MONGODB_URI, JWT_SECRET, Cloudinary, SMTP). The owner WhatsApp number is already set to 919344533082.
2. Client: `cd src/client && npm install && npm run dev` → http://localhost:5173
3. Server: `cd src/server && npm install && npm run dev` → http://localhost:5000/api/v1/health
4. Checks: `npm run build` in each folder must pass before a milestone is marked done.

## Status
- M0 (setup): done. Client and server build; health route returns 200 (checked).
- M1 (design shell): started. Header, footer (business-card design), landing sections and design tokens are in place. Visual check in a browser is still to do.
- Next: finish M1 visual review, then M2 (landing carousel).
