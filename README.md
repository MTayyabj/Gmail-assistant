# Gmail Assistant

Gmail Assistant gives users one place to manage contacts and send requests to an email-assistant workflow through n8n. It includes the account access, email verification, password recovery, and contact tools needed to support that workflow.

## Features

- Sign up, sign in, sign out, and cookie-based session checks
- Email verification and password reset by one-time code
- Protected assistant chat connected to an n8n webhook
- Per-account profile and contact management
- Responsive React interface with pricing and product pages

There is no seeded demo account. Create an account with the local setup below. Email-based flows require working SMTP credentials, and chat requires an n8n workflow.

## Architecture and stack

- **Frontend:** React 19, Vite, React Router, Tailwind CSS, and Axios
- **Backend:** Node.js ES modules, Express 5 REST endpoints, Mongoose, and JSON Web Tokens in HTTP-only cookies
- **Data and integrations:** MongoDB stores account and contact data; Nodemailer sends email; the chat endpoint forwards prompts to an n8n webhook

The frontend calls the Express API. The API checks the session cookie, reads and writes MongoDB records, sends email through the configured SMTP relay, and forwards chat requests to n8n. The project is split into `Frontend/` and `Backend/`, each with its own lockfile and npm scripts.


## Workflow

![Architecture of project](image-1.png)

## Automation Workflow

![Architecture of automation](image.png)

## Requirements

- Node.js 22.12 or newer and npm
- A MongoDB instance and database connection string
- SMTP credentials for account verification and password-reset email
- An n8n workflow webhook for assistant chat

## Local setup

Open two terminals from the repository root (`Gmail-assistant/`).

### 1. Configure the backend

```powershell
cd Backend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Edit `Backend/.env` and set:

| Variable | Purpose |
| --- | --- |
| `PORT` | API port; defaults to `5000` |
| `NODE_ENV` | Set to `development` locally |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | A unique, random secret of at least 32 characters |
| `CLIENT_URL` | Frontend origin allowed by the API; defaults to `http://localhost:5173` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | SMTP server settings (Brevo defaults are in the example) |
| `SMTP_USER`, `SMTP_PASS`, `SENDER_EMAIL` | SMTP login and approved sender address |
| `N8N_WEBHOOK_URL` | The n8n webhook URL that accepts `{ message, userId }` |

Generate a JWT secret in PowerShell with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

For n8n, use the test webhook URL only while the workflow is listening for a test event. For ongoing use, configure the workflow's active production webhook URL.

Install and start the API:

```powershell
npm ci
npm run dev
```

The API listens at `http://localhost:5000` by default. Its health response is available at `http://localhost:5000/`.

### 2. Configure and start the frontend

In a second terminal, from the repository root:

```powershell
cd Frontend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Set `VITE_BACKEND_URL` in `Frontend/.env` if the API is hosted at a different origin.

## Quick demo flow

1. Start MongoDB, the backend, the frontend, and an active n8n workflow.
2. Open the frontend and create an account with an email address you can access.
3. Enter the verification code sent by the configured SMTP service.
4. Open **Contacts** to add a contact, then open **Chat** and submit a request to the n8n assistant.
5. Sign out and sign back in to demonstrate session handling. Use **Forgot password** to exercise the reset flow.

## Useful commands

Run from `Backend/` or `Frontend/`, as applicable:

```powershell
npm ci
npm run dev
```

Frontend production checks and preview:

```powershell
cd Frontend
npm run lint
npm run build
npm run preview
```

Backend production start:

```powershell
cd Backend
npm start
```

The backend currently does not define an automated test suite. The frontend lint/build commands and backend health endpoint are the available local checks.

