# GenerationsFix

A production-oriented MERN application for a Miami digital growth agency. It includes an independent public website, a role-based CRM and administration application, secure REST API, 16 service journeys, validated enquiry and newsletter flows, secure cookie authentication, activity logging, and Brevo SMTP support.

## Workspace structure

- `client/` — public React/Vite marketing website, port 5173
- `admin/` — independent React/Vite administration application, port 5174 with base path `/admin/`
- `server/` — Express API and production static host, port 5000

## Stack

- React 19, Vite 7, Tailwind CSS 4, Framer Motion, React Router, React Hook Form, Zod
- Node.js, Express 5, MongoDB/Mongoose, JWT HTTP-only cookies
- Helmet, strict CORS, request limits, throttling, validation, and audit logs
- Brevo transactional email over HTTPS, with SMTP as an optional local/paid-host fallback

## Local setup

1. Install Node.js 24 LTS and MongoDB locally, or create a MongoDB Atlas database.
2. Copy `.env.example` to `.env` at the repository root and replace all required values. Never commit `.env`.
3. Install dependencies: `npm install`
4. Seed services and the first CEO administrator: `npm run seed`
5. Start all applications: `npm run dev`
6. Open:
   - Public website: `http://localhost:5173`
   - Admin login: `http://localhost:5174/admin/login`
   - API documentation: `http://localhost:5000/api/docs`

Both frontend applications proxy `/api` to the Express server during development. If either frontend runs on another origin, add its exact origin to `CLIENT_URL`; comma-separated origins are supported.

## CRM roles and workflow

- **CEO admin** — organization-wide project visibility, project creation and editing, employee account management, task/todo assignment, contribution review, and website growth operations.
- **Employee admin** — project creation, access to created or assigned projects, dated contribution logging, and status updates for assigned tasks and todos.
- Every CRM mutation is validated on the API and recorded in the activity log. Employee permissions are enforced server-side.
- Projects include client context, members, schedule, priority, progress, budget, task board, and a date-wise contribution timeline.
- CEO website operations include a live overview, enquiry pipeline, contact inbox, newsletter audience, services catalogue, user management, and activity audit log.
- The notification center persists CRM assignments, task progress, contributions, team events, enquiries, contact messages, and newsletter signups. Server-Sent Events deliver unread counts, toasts, read state, and deletions to the dashboard in real time.

## External services

### MongoDB Atlas

Create a least-privilege database user, restrict Atlas network access, and set `MONGODB_URI`. Use Atlas continuous backups or scheduled snapshots and test restoration regularly.

### Brevo

Create and verify a sender, then set `BREVO_API_KEY`, `MAIL_FROM_ADDRESS`, and `ADMIN_NOTIFICATION_EMAIL`. The HTTPS API works on Render's Free plan, which blocks outbound SMTP ports. SMTP credentials remain supported as a fallback on hosts that allow them. When no email transport is configured, records are still stored and email delivery is safely skipped.

## Commands

- `npm run dev` — run client, admin, and API in watch mode
- `npm run build` — build client and admin, then validate the server
- `npm test` — run client, admin, and server tests
- `npm run seed` — seed the administrator and service catalog
- `npm start` — start the production API and static host

## Production

Set `NODE_ENV=production`, use long random JWT secrets, enforce HTTPS, configure the exact frontend origins, and run `npm run build`. Express serves `client/dist` at `/` and the standalone `admin/dist` application at `/admin/`.

The public client, admin app, and API can alternatively be deployed separately. When using static hosts, configure SPA rewrites to each application’s `index.html` and set `VITE_API_URL` and `VITE_ADMIN_URL` appropriately.

Use a process manager or container platform with the `/api/v1/health` probe, graceful termination, centralized logs, and secret injection. Keep the database and SMTP providers outside the application container.

## Deploy to Render

The repository includes a production Blueprint at `render.yaml`. It builds both Vite applications, serves them from the Express web service, checks MongoDB readiness, creates the first CEO account during the initial deployment, and generates the JWT secret inside Render.

1. Push this repository to GitHub, GitLab, or Bitbucket. Do not commit `.env`.
2. In Render, choose **New > Blueprint**, connect the repository, and select `render.yaml`.
3. Enter the prompted values:
   - `MONGODB_URI`: your MongoDB Atlas connection string, including the database name.
   - `ADMIN_EMAIL`: the initial CEO login email.
   - `ADMIN_PASSWORD`: a unique password with at least 12 characters.
   - `BREVO_API_KEY`: a Brevo API key for transactional email.
   - `MAIL_FROM_ADDRESS`: a sender already verified in Brevo.
   - `ADMIN_NOTIFICATION_EMAIL`: the inbox that receives new-enquiry notices.
4. After Render creates the service, open **Connect > Outbound**, copy every displayed CIDR range, and add those ranges to MongoDB Atlas **Network Access**. Use a least-privilege Atlas database user. If the first deploy cannot reach Atlas, add the ranges and retry the deploy.
5. Deploy the Blueprint. The health check must pass at `/api/v1/health` before Render sends traffic to the new version.
6. Sign in at `https://YOUR-SERVICE.onrender.com/admin/login`. After the first successful deployment, remove `ADMIN_PASSWORD` from the Render environment; the idempotent seed does not replace an existing password.

The Blueprint uses Render's Free plan for an easy first deployment. Free services can sleep after inactivity and should be upgraded for a customer-facing production workload. It is pinned to one instance because live notification delivery currently uses an in-process SSE connection registry. If you later scale to multiple instances, add a shared Redis-compatible pub/sub layer first.

When attaching `generationsfix.com`, update `VITE_SITE_URL` to `https://generationsfix.com` and rebuild so canonical SEO URLs use the custom domain. Same-origin API requests on the custom domain are accepted automatically.

## Security notes

Admin authorization is enforced on server routes. Authentication cookies are HTTP-only, secure in production, and SameSite Strict. State-changing requests verify the allowed origin. Login and public forms are rate-limited; inputs are allowlisted with Zod; operator keys are stripped; error responses do not expose stack traces.

Before launch, have legal counsel review policy text, configure CAPTCHA verification, complete the Cloudinary media endpoints, and run an external security review.
