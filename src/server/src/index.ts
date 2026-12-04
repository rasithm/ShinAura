import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { connectDb } from './lib/db.js';
import { healthRouter } from './routes/health.js';

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));

app.use('/api/v1', healthRouter);

app.use((_req, res) => {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } });
});

// Generic error handler: never leaks stack traces or internal messages
app.use((_err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error({ code: 'HTTP_INTERNAL', operation: 'handleRequest', status: 500, time: new Date().toISOString() });
  res.status(500).json({ error: { code: 'INTERNAL', message: 'Something went wrong' } });
});

async function start() {
  await connectDb().catch(() => {
    console.error({ code: 'DB_CONNECT_FAILED', operation: 'connectDb', time: new Date().toISOString() });
  });
  app.listen(env.PORT, () => console.log(`[api] listening on http://localhost:${env.PORT}`));
}

start();
