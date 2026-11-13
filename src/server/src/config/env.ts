import { z } from 'zod';

// Every env value is validated once at startup. The app refuses to start on bad config.
const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:5173'),
  MONGODB_URI: z.string().optional(),
  JWT_SECRET: z.string().min(32).optional(),
  OWNER_WHATSAPP_NUMBER: z.string().regex(/^\d{10,15}$/, 'digits with country code, no plus').default('919344533082'),
  OTP_DEV_LOG: z.enum(['true', 'false']).default('true'),
});

// Empty values in .env (e.g. JWT_SECRET=) mean "not set", so they fall back to defaults or stay optional.
const cleaned = Object.fromEntries(
  Object.entries(process.env).map(([k, v]) => [k, v === '' ? undefined : v]),
);

export const env = schema.parse(cleaned);
