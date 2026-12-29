import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import express from 'express';
import City from '../src/models/City.js';
import router from '../src/routes/api.js';
import { errorHandler } from '../src/middleware/errorHandler.js';
import { summarizeForecast } from '../src/utils/summarizeForecast.js';

process.env.JWT_SECRET = 'test-secret';
const token = jwt.sign({ sub: '507f1f77bcf86cd799439012' }, 'test-secret');

async function call(path, options = {}, auth = true) {
  if (auth) options.headers = { authorization: `Bearer ${token}` };
  const app = express().use(express.json()).use('/api', router).use(errorHandler);
  const server = app.listen(0);
  try {
    const response = await fetch(`http://localhost:${server.address().port}/api${path}`, options);
    return { status: response.status, body: await response.json() };
  } finally {
    server.close();
  }
}

test('rejects an empty city name', async () => {
  const { status } = await call('/cities', { method: 'POST' });
  assert.equal(status, 400);
});

test('rejects an invalid city id', async () => {
  const { status } = await call('/cities/abc', { method: 'DELETE' });
  assert.equal(status, 400);
});

test('returns 404 when removing an unknown city', async (t) => {
  t.mock.method(City, 'findOneAndDelete', async () => null);
  const { status, body } = await call('/cities/507f1f77bcf86cd799439011', { method: 'DELETE' });
  assert.equal(status, 404);
  assert.equal(body.error, 'City not found');
});

test('groups the forecast by the local date of the city', () => {
  const entry = (iso) => ({ dt: Date.parse(iso) / 1000, main: { temp: 20 }, weather: [{ icon: '01n' }] });
  const { daily } = summarizeForecast({
    city: { timezone: 19800 },
    list: [entry('2026-01-01T18:00:00Z'), entry('2026-01-01T21:00:00Z')],
  });
  assert.deepEqual(daily.map((d) => d.date), ['2026-01-01', '2026-01-02']);
});

test('blocks requests without a token', async () => {
  const { status } = await call('/cities', {}, false);
  assert.equal(status, 401);
});
