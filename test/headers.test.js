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

test("security headers are set and X-Powered-By is not", async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/health`);
  for (const h of ["content-security-policy", "strict-transport-security", "x-content-type-options", "x-frame-options", "referrer-policy"]) {
    assert.ok(res.headers.get(h), h);
  }
  assert.equal(res.headers.get("x-powered-by"), null);
  await close();
});
