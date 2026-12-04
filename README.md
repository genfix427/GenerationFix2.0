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
- Brevo SMTP through Nodemailer; Cloudinary dependency included for the media phase

## Local setup

1. Install Node.js 20+ and MongoDB locally, or create a MongoDB Atlas database.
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

Create an authenticated sender, then set `BREVO_SMTP_USER`, `BREVO_SMTP_KEY`, `MAIL_FROM_ADDRESS`, and `ADMIN_NOTIFICATION_EMAIL`. Credentials remain server-side. When credentials are absent locally, records are stored and email delivery is safely skipped.

### Cloudinary

Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. The secret must remain on the server. Restrict uploads by MIME type, content signature, and size before enabling media-library uploads.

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

## Security notes

Admin authorization is enforced on server routes. Authentication cookies are HTTP-only, secure in production, and SameSite Strict. State-changing requests verify the allowed origin. Login and public forms are rate-limited; inputs are allowlisted with Zod; operator keys are stripped; error responses do not expose stack traces.

Before launch, have legal counsel review policy text, configure CAPTCHA verification, complete the Cloudinary media endpoints, and run an external security review.
