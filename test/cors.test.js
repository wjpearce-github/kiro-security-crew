const test = require("node:test");
const assert = require("node:assert/strict");
const { createApp } = require("../src/app");
const { createStore } = require("../src/store");

async function startApp() {
  const app = createApp({ store: createStore() });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  return { base: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((r) => server.close(r)) };
}

test("unlisted origins get no CORS headers", async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/health`, { headers: { Origin: "https://evil.example" } });
  assert.equal(res.headers.get("access-control-allow-origin"), null);
  assert.equal(res.headers.get("access-control-allow-credentials"), null);
  await close();
});
