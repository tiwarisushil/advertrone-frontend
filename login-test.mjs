import { createServer } from "vite";
import { chromium } from "playwright-core";
process.env.VITE_API_URL = "https://api.example.test";
const server = await createServer({ server: { host: "127.0.0.1", port: 0 } });
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  let page = await browser.newPage();
  page.setDefaultTimeout(9000);
  page.on("pageerror", (e) => console.log(e.message));
  let url = server.resolvedUrls.local[0];
  await page.route("**/*", (r) => {
    let u = r.request().url();
    if (u.startsWith(url)) return r.continue();
    if (u.startsWith("https://api.example.test/api/"))
      return r.fulfill({
        json: u.endsWith("/auth/login")
          ? { role: "admin", name: "Demo", token: "mock" }
          : [],
      });
    return r.abort();
  });
  await page.goto(url);
  await page.fill("input[type=email]", "demo@example.test");
  await page.fill("input[type=password]", "123456");
  await page.click("button[type=submit]");
  await page.waitForURL("**/dashboard/stats");
  console.log("Mock login passed");
} finally {
  await browser.close();
  await server.close();
}
