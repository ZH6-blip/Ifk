# IFK Saathi - Anti-Exploitation Platform

Mobile-first blueprint for reducing exploitation in India's unorganized labor sector.

## Monorepo Structure

- `backend/` - REST API (Node.js + Express + Prisma + PostgreSQL)
- `mobile/` - Android-first React Native app (Expo)
- `docs/` - API and architecture references

## Why this architecture?

1. **Role-based workflow with verifiable events:** Contracts, attendance, payments and complaints are separate normalized entities, making every critical interaction auditable.
2. **OTP-first auth:** Designed around phone numbers and OTP for low-literacy / low-friction onboarding.
3. **Offline/SMS-aware UX:** Mobile UI uses icon-heavy cards and includes SMS fallback hints.
4. **Extensible trust system:** Ratings + complaint history can drive dynamic trust scores for workers and employers.

## Quick Start

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

### Mobile

```bash
cd mobile
npm install
npm run start
```

## Security Notes

- JWT authentication with role-based middleware.
- Helmet + CORS enabled.
- Sensitive secrets loaded via environment variables.
- Prisma models separate PII and transactional records for tighter access control.

See `docs/api.md` for sample endpoints and payloads.
