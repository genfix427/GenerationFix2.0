# GenerationsFix

A production-oriented MERN application for a Miami digital growth agency. It includes a responsive public website, 16 service journeys, validated enquiry and newsletter flows, secure cookie authentication, role-aware admin APIs, enquiry operations, dynamic services, activity logging, Brevo SMTP support, and deployment-ready builds.

## Stack

- React 19, Vite 7, Tailwind CSS 4, Framer Motion, React Router, React Hook Form, Zod
- Node.js, Express 5, MongoDB/Mongoose, JWT HTTP-only cookies
- Helmet, strict CORS, request limits, throttling, validation, audit logs
- Brevo SMTP through Nodemailer; Cloudinary dependency included for the media phase

## Local setup

1. Install Node.js 20+ and MongoDB locally, or create a MongoDB Atlas database.
2. Copy `.env.example` to `.env` at the repository root and replace all required values. Never commit `.env`.
3. Install dependencies: `npm install`
4. Seed services and the first administrator: `npm run seed`
5. Start both applications: `npm run dev`
6. Open `http://localhost:5173`. Admin login is at `/admin/login`; API docs are at `http://localhost:5000/api/docs`.

The frontend uses the Vite proxy in development. If it runs on a separate origin, set `VITE_API_URL` and add that exact origin to `CLIENT_URL` (comma-separated values are supported).

## External services

### MongoDB Atlas

Create a least-privilege database user, restrict Atlas network access, and set `MONGODB_URI`. Backups should use Atlas continuous cloud backups or scheduled snapshots. Test restoration regularly.

### Brevo

Create an authenticated sender, then set `BREVO_SMTP_USER`, `BREVO_SMTP_KEY`, `MAIL_FROM_ADDRESS`, and `ADMIN_NOTIFICATION_EMAIL`. Credentials remain server-side. When credentials are absent locally, records are still stored and email delivery is safely skipped.

### Cloudinary

Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. The secret must remain on the server. Restrict uploads by MIME type, content signature, and size before enabling the media-library route.

## Commands

- `npm run dev` — run web and API in watch mode
- `npm run build` — build the client and validate the server entry point
- `npm test` — run client and server tests
- `npm run seed` — idempotently seed the administrator and service catalog
- `npm start` — start the production API/server

## Production

Set `NODE_ENV=production`, use long random JWT secrets, enforce HTTPS, configure the exact frontend origin, and run `npm run build`. Express serves `client/dist` in a single-service deployment; the client can alternatively be deployed to a static host with the API on a Node host. Add a rewrite to `index.html` for non-file frontend routes.

Use a process manager or container platform with the `/api/v1/health` probe, graceful termination, centralized logs, and secret injection. Keep the database and SMTP providers outside the application container.

## Security notes

Admin authorization is enforced on server routes. Authentication cookies are HTTP-only, secure in production, and SameSite Strict. State-changing requests verify the allowed origin. Login and public forms are rate-limited; inputs are allowlisted with Zod; operator keys are stripped; error responses do not expose stack traces.

Before launch, replace the illustrative contact configuration, have legal counsel review policy text, configure CAPTCHA verification, complete the Cloudinary media endpoints, and run an external security review.
