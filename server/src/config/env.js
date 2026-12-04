import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { z } from 'zod';

const configDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(configDirectory, '../../../.env'), quiet: true });
dotenv.config({ path: path.resolve(configDirectory, '../../.env'), quiet: true });

const optionalEmail = z.preprocess(
  value => typeof value === 'string' && value.trim() === '' ? undefined : value,
  z.email().optional()
);

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(5000), CLIENT_URL: z.string().default('http://localhost:5173'),
  MONGODB_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/generationsfix'),
  JWT_ACCESS_SECRET: z.string().min(32).default('development-access-secret-change-me-123456'),
  JWT_REFRESH_SECRET: z.string().min(32).default('development-refresh-secret-change-me-12345'),
  BREVO_SMTP_HOST: z.string().default('smtp-relay.brevo.com'), BREVO_SMTP_PORT: z.coerce.number().default(587),
  BREVO_SMTP_USER: z.string().optional(), BREVO_SMTP_KEY: z.string().optional(),
  MAIL_FROM_NAME: z.string().default('GenerationsFix'), MAIL_FROM_ADDRESS: z.string().email().default('noreply@example.com'),
  ADMIN_NOTIFICATION_EMAIL: optionalEmail
});
const parsed = schema.safeParse(process.env);
if (!parsed.success) { console.error('Invalid environment configuration', parsed.error.flatten().fieldErrors); process.exit(1); }
export const env = parsed.data;
