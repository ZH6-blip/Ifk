# API Structure (v1)

Base URL: `/api/v1`

## Authentication

- `POST /auth/request-otp`
- `POST /auth/verify-otp`

## Worker

- `PUT /workers/profile`
- `GET /workers/jobs/nearby?city=...&state=...&skill=...`
- `GET /workers/payments`

## Employer

- `PUT /employers/profile`
- `POST /jobs`
- `POST /contracts`
- `POST /attendance`
- `POST /payments`

## Shared

- `POST /contracts/:id/accept`
- `POST /complaints`
- `POST /ratings`

## NGO/Admin

- `GET /complaints`
- `PATCH /complaints/:id/resolve`
- `GET /admin/analytics`

## Sample Payloads

### Request OTP

```json
{
  "phoneNumber": "+919999999999",
  "role": "WORKER"
}
```

### Create Job

```json
{
  "title": "Mason helper needed",
  "description": "8-hour shift at construction site",
  "requiredSkills": ["lifting", "material handling"],
  "wagePerDay": 900,
  "slots": 4,
  "city": "Pune",
  "state": "Maharashtra",
  "startsOn": "2026-03-01T00:00:00.000Z",
  "endsOn": "2026-03-07T00:00:00.000Z"
}
```

### Create Contract

```json
{
  "jobId": "job_cuid",
  "workerId": "worker_user_cuid",
  "agreedWagePerDay": 950,
  "terms": "Payment every 3 days via UPI. Safety gear provided."
}
```

### File Complaint

```json
{
  "againstUserId": "employer_user_cuid",
  "contractId": "contract_cuid",
  "category": "wage_non_payment",
  "description": "Payment overdue by 4 days",
  "evidenceUrl": "https://.../screenshot.jpg"
}
```
