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

test("a 500 never returns a stack trace", async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/crash`);
  const body = await res.text();
  assert.equal(res.status, 500);
  assert.deepEqual(JSON.parse(body), { error: "internal error" });
  assert.ok(!body.includes("at "));
  await close();
});
