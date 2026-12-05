import { expect, test } from 'vitest';
import express from 'express';
import request from 'supertest';
import { healthRouter } from '../src/routes/health';
test('health returns the disconnected state without live credentials', async () => {
  const result = await request(express().use(healthRouter)).get('/health');
  expect(result.status).toBe(200);
  expect(result.body).toMatchObject({ ok: true, db: 'disconnected' });
});
