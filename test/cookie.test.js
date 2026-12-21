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

test("login cookie is HttpOnly and SameSite=Lax", async () => {
  const { base, close } = await startApp();
  const res = await fetch(`${base}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "will" })
  });
  const cookie = res.headers.get("set-cookie");
  assert.match(cookie, /HttpOnly/i);
  assert.match(cookie, /SameSite=Lax/i);
  await close();
});
