import { z } from 'zod';

// Every env value is validated once at startup. The app refuses to start on bad config.
const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:5173'),
  MONGODB_URI: z.string().optional(),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().regex(/^\d+[smhd]$/).default('7d'),
  SMTP_HOST: z.string().trim().min(1).regex(/^[a-z\d.-]+$/i),
  SMTP_PORT: z.coerce.number().pipe(z.union([z.literal(587), z.literal(465)])),
  SMTP_USER: z.string().trim().min(1),
  SMTP_PASS: z.string().regex(/\S/),
  SMTP_FROM: z.string().refine(value => {
    if (/[\r\n]/.test(value)) return false;
    const namedMailbox = /^[^<>]+<([^<>]+)>$/.exec(value);
    return z.string().email().safeParse(namedMailbox?.[1] ?? value).success;
  }, 'Expected a sender email address or display name with address'),
  OWNER_WHATSAPP_NUMBER: z.string().regex(/^\d{10,15}$/, 'digits with country code, no plus'),
  PUBLIC_PHONE_DISPLAY: z.string().optional(),
  INSTAGRAM_HANDLE: z.string().optional(),
  OTP_DEV_LOG: z.enum(['true', 'false']).default('true'),
});

// Empty values in .env (e.g. JWT_SECRET=) mean "not set", so they fall back to defaults or stay optional.
const cleaned = Object.fromEntries(
  Object.entries(process.env).map(([k, v]) => [k, v === '' ? undefined : v]),
);

const parsed = schema.safeParse(cleaned);
if (!parsed.success) {
  const fields = parsed.error.issues.map(issue => issue.path.join('.'));
  throw new Error(`Invalid server configuration fields: ${fields.join(', ')}`);
}
export const env = parsed.data;

export const smtpTransportOptions = {
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  requireTLS: env.SMTP_PORT === 587,
  auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
};
