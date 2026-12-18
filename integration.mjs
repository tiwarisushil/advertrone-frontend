import { chromium } from "playwright-core";
import { createServer } from "vite";
import assert from "node:assert/strict";
const api = "http://127.0.0.1:5014/api";
process.env.VITE_API_URL = api;
const s = await createServer({
  server: { host: "127.0.0.1", port: 5199, strictPort: true },
});
await s.listen();
const base = s.resolvedUrls.local[0];
const b = await chromium.launch({ channel: "chrome" });
try {
  const c = await b.newContext({ serviceWorkers: "block" });
  c.setDefaultTimeout(6000);
  await c.route("**/*", (r) =>
    r.request().url().startsWith(base) ||
    r
      .request()
      .url()
      .startsWith(api + "/")
      ? r.continue()
      : r.abort(),
  );
  let errors = [],
    count = 0;
  c.on("page", (p) =>
    p.on("pageerror", (e) => errors.push([p.url(), e.message])),
  );
  c.on("response", (r) => {
    if (r.url().startsWith(api)) {
      count++;
      if (r.status() >= 400 && r.url() !== api + "/auth/login")
        errors.push([r.status(), r.url()]);
    }
  });
  const p = await c.newPage();
  for (const route of ["", "register", "dashboard/staff"]) {
    await p.goto(base + route);
    await p.waitForURL("**/login");
  }
  await p.goto(base + "referral", { waitUntil: "domcontentloaded" });
  await p.getByText("Referral Lead Form").waitFor();
  await p.goto(base + "login");
  async function login(role, pw = "LocalQa123!") {
    await p.fill("[type=email]", role + "@example.test");
    await p.fill("[type=password]", pw);
    await p.click("button[type=submit]");
  }
  await login("admin", "incorrect");
  await p
    .getByText(/invalid email or password/i)
    .first()
    .waitFor();
  await login("admin");
  await p.waitForURL("**/dashboard/stats");
  console.log("login, denial and redirect passed");
  await p.goto(base + "dashboard/contacts");
  await p
    .getByRole("button", { name: /Add Overall Lead/i })
    .first()
    .click();
  for (const [k, v] of Object.entries({
    name: "Demo Person",
    phone: "9100000000",
    address: "Demo Street",
  }))
    await p.fill("form [name=" + k + "]", v);
  const post = p.waitForResponse(
    (r) => r.request().method() === "POST" && r.url().includes("/contacts"),
  );
  await p.click("form button[type=submit]");
  const res = await post;
  const contact = await res.json();
  assert.equal(res.status(), 201);
  assert.ok(contact._id);
  await p.reload();
  await p.getByPlaceholder(/search by name, phone/i).fill("Demo Person");
  await p
    .getByText(/Demo Person/i)
    .first()
    .waitFor();
  console.log("persistence/search passed");
  const staff = await (
    await c.request.get(api + "/staff", {
      headers: {
        Authorization:
          "Bearer " +
          (await p.evaluate(() => JSON.parse(localStorage.userInfo).token)),
      },
    })
  ).json();
  const routes =
    "stats tasks leads quotations quotations/create invoices staff staff-analytics product-prices contacts inventory estimations orders payments settings".split(
      " ",
    );
  routes.push(...process.argv.slice(2));
  if (staff[0]) routes.push("staff/" + staff[0]._id);
  if (contact._id) routes.push("contacts/" + contact._id);
  assert.equal(routes.length, 24);
  for (const width of [1366, 390]) {
    for (let i = 0; i < routes.length; i += 4)
      await Promise.all(
        routes.slice(i, i + 4).map(async (route) => {
          const tab = await c.newPage();
          await tab.setViewportSize({ width, height: 844 });
          const url = base + "dashboard/" + route;
          await tab.goto(url);
          await tab.waitForLoadState("networkidle", { timeout: 12000 });
          const result = await tab.evaluate(() => [
            document.body.innerText.length,
            document.documentElement.scrollWidth - innerWidth,
          ]);
          if (tab.url() !== url || !result[0] || result[1] > 1)
            errors.push([route, width, result, tab.url()]);
          await tab.close();
        }),
      );
    console.log(width, routes.length, "routes", errors);
  }
  await p
    .getByText(/logout/i)
    .first()
    .click();
  await p.waitForURL("**/login");
  assert.equal(await p.evaluate(() => localStorage.userInfo), undefined);
  await login("staff");
  await p.waitForURL("**/dashboard/stats");
  await p.goto(base + "dashboard/staff");
  await p.waitForURL("**/dashboard/stats");
  console.log("logout and staff guard passed", count, "API responses", errors);
  assert.equal(errors.length, 0);
} finally {
  await b.close();
  await s.close();
}
