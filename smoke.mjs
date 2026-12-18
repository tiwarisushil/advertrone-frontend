import { preview } from "vite";
import { chromium } from "playwright-core";
const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const ctx = await browser.newContext({ serviceWorkers: "block" });
  const base = server.resolvedUrls.local[0];
  await ctx.route("**/*", (r) => {
    let u = r.request().url();
    return u.includes("/api/")
      ? r.fulfill({ json: [] })
      : u.startsWith(base)
        ? r.continue()
        : r.abort();
  });
  let routes = [
    "login",
    "referral",
    ..."stats tasks leads quotations quotations/create invoices staff staff-analytics product-prices contacts inventory estimations orders payments settings"
      .split(" ")
      .map((x) => "dashboard/" + x),
  ];
  let failures = 0;
  for (let i = 0; i < routes.length; i += 5)
    await Promise.all(
      routes.slice(i, i + 5).map(async (route) => {
        let p = await ctx.newPage();
        if (route.startsWith("dashboard"))
          await p.addInitScript(
            () =>
              (localStorage.userInfo = JSON.stringify({
                role: "admin",
                name: "Demo",
                token: "mock",
                _id: "1",
              })),
          );
        p.on("pageerror", (e) => {
          console.log(route, e.stack?.slice(0, 240));
          failures++;
        });
        await p.goto(base + route);
        await p.waitForTimeout(400);
        let body = await p.locator("body").innerText();
        console.log(route, body.slice(0, 55).replaceAll("\n", " "));
        if (!body) failures++;
        await p.close();
      }),
    );
  if (failures) process.exitCode = 1;
} finally {
  await browser.close();
  server.httpServer.close();
}
