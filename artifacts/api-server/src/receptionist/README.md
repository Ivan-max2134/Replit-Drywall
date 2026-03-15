# AI Phone Receptionist — Claire V1

An AI-powered phone receptionist for **Immaculate Drywall Repair** that handles inbound calls via **Retell AI** and **Twilio**, captures lead information, and stores it for the estimating department.

## Architecture

Claire lives as a module inside the existing `api-server`. All receptionist endpoints are mounted under `/api/receptionist/`.

```
artifacts/api-server/src/receptionist/
  config/agent.ts       — Claire's configuration (name, voice, services, etc.)
  controllers/           — Request handlers for webhooks and lead CRUD
  middleware/            — Retell webhook signature validation
  prompts/claire.ts     — Complete system prompt for the Retell AI agent
  routes/               — Express route definitions
  services/             — Database operations and call summary generation
  types/                — TypeScript interfaces
  utils/                — Service classifier, normalizer, validator
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/receptionist/health` | Health check |
| `POST` | `/api/receptionist/webhooks/retell/call-ended` | Retell call-ended webhook (signature-validated) |
| `POST` | `/api/receptionist/webhooks/retell/call-updated` | Retell call-updated webhook (signature-validated) |
| `POST` | `/api/receptionist/leads` | Manually create a lead (for testing) |
| `GET` | `/api/receptionist/leads` | List all leads (optional `?status=qualified`) — requires admin token |
| `GET` | `/api/receptionist/leads/:id` | Get a single lead by ID — requires admin token |
| `GET` | `/api/receptionist/admin/leads` | Admin HTML page showing all leads — requires admin token |
| `GET` | `/api/receptionist/prompt` | View Claire's current system prompt |

## Setup Guide

### 1. Environment Variables

Set these in Replit Secrets:

| Variable | Required | Description |
|----------|----------|-------------|
| `RETELL_API_KEY` | Yes | Your Retell AI API key (used for webhook signature validation) |
| `DATABASE_URL` | Yes | Already set — shared PostgreSQL database |
| `TWILIO_ACCOUNT_SID` | Future | Twilio account SID |
| `TWILIO_AUTH_TOKEN` | Future | Twilio auth token |
| `TWILIO_PHONE_NUMBER` | Future | Your Twilio phone number |

### 2. Connect Retell AI

1. Sign up at [retellai.com](https://www.retellai.com/) and get your API key
2. Add the API key as `RETELL_API_KEY` in Replit Secrets
3. Create a new agent in Retell's dashboard
4. Set the agent's system prompt — copy the full prompt from `GET /api/receptionist/prompt`
5. Configure the agent voice to a female voice (e.g., "Kore" or similar natural female voice)
6. Set the agent name to "Claire"
7. Configure the Retell webhook URL to:
   `https://immaculatedrywallrepair.com/api/receptionist/webhooks/retell/call-ended`
8. For real-time events:
   `https://immaculatedrywallrepair.com/api/receptionist/webhooks/retell/call-updated`

### 3. Connect Twilio

1. Sign up at [twilio.com](https://www.twilio.com/) and get a phone number
2. In Twilio's console, configure the phone number's incoming call webhook to point to your Retell agent
3. Retell handles the connection between Twilio and the AI agent — you don't need to code anything for this integration
4. Add Twilio credentials to Replit Secrets (for future use)

### 4. Test Without Phone

Lead API endpoints and the admin page require an admin token (same `ADMIN_SECRET` used for gallery admin). First, get a token:

```bash
# Get an admin token
TOKEN=$(curl -s -X POST https://your-domain.com/api/admin/auth \
  -H "Content-Type: application/json" \
  -d '{"password":"YOUR_ADMIN_SECRET"}' | jq -r '.token')

# Create a test lead
curl -X POST https://your-domain.com/api/receptionist/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "firstName": "John",
    "lastName": "Smith",
    "phoneNumber": "801-555-1234",
    "city": "Alpine",
    "projectDescriptionRaw": "I have a hole in my ceiling from a leak",
    "desiredTimeline": "asap",
    "preferredContactMethod": "text"
  }'

# List all leads
curl -s https://your-domain.com/api/receptionist/leads \
  -H "Authorization: Bearer $TOKEN"
```

Note: The admin HTML page at `/api/receptionist/admin/leads` also requires the admin token. Access it programmatically or use a browser extension to add the Authorization header.

## What to Edit First

1. **`config/agent.ts`** — Change business name, bot name, service categories, or add new ones
2. **`prompts/claire.ts`** — Modify Claire's conversation style, add new steps, or change the greeting
3. **`utils/serviceClassifier.ts`** — Add keywords for better service matching accuracy
4. **`utils/normalizer.ts`** — Add new timeline options or contact methods

## Service Categories

| Normalized Slug | Spoken Label |
|----------------|--------------|
| `drywall_hole_repair` | drywall hole repair |
| `ceiling_drywall_repair` | ceiling drywall repair |
| `drywall_crack_repair` | drywall crack repair |
| `drywall_patch_repair` | drywall patch repair |
| `texture_matching` | texture matching |
| `water_damaged_drywall_repair` | water-damaged drywall repair |
| `drywall_seam_repair` | drywall seam repair |
| `drywall_dent_repair` | drywall dent repair |
| `drywall_replacement` | drywall replacement |
| `general_drywall_repair` | general drywall repair |

## Lead Statuses

| Status | Description |
|--------|-------------|
| `qualified` | All required fields captured |
| `partial` | Some required fields missing |
| `spam` | Spam/telemarketer call |
| `human_requested` | Caller asked for a human |
| `abandoned` | Caller hung up early |

## Future Extensions

The architecture supports adding these later without major rewrites:
- CRM integration (FormanAI or other)
- SMS/email notifications on new leads
- Calendar booking
- Call analytics dashboard
- Multi-location support
