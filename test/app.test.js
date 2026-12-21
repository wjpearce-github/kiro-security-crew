const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { createStore } = require('../src/store');

// Start the app on a random free port for each test.
async function startApp() {
  const app = createApp({ store: createStore() });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, close: () => new Promise((r) => server.close(r)) };
}

test('health check responds', async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
  await close();
});

test('lists the seeded labs', async () => {
  const { base, close } = await startApp();
  const labs = await (await fetch(`${base}/api/labs`)).json();
  assert.equal(labs.length, 3);
  await close();
});

test('adds a lab', async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/labs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Rotate access keys', track: 'Identity' })
  });
  assert.equal(res.status, 201);
  const lab = await res.json();
  assert.equal(lab.title, 'Rotate access keys');
  assert.equal(lab.done, false);
  await close();
});

test('rejects a lab with no title', async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/labs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '   ' })
  });
  assert.equal(res.status, 400);
  await close();
});

test('marks a lab as done', async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/labs/2/complete`, { method: 'POST' });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).done, true);
  await close();
});

test('sign-in sets a session that /api/me can read', async () => {
  const { base, close } = await startApp();
  const login = await fetch(`${base}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'will' })
  });
  assert.equal(login.status, 200);
  const cookie = login.headers.get('set-cookie').split(';')[0];

  const me = await fetch(`${base}/api/me`, { headers: { cookie } });
  assert.equal(me.status, 200);
  assert.deepEqual(await me.json(), { username: 'will' });
  await close();
});

test('server errors return a 500', async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/crash`);
  assert.equal(res.status, 500);
  await close();
});
