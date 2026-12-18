# Advertrone Solar Solutions

Recovered React 19 frontend with Vite, Tailwind CSS 4 and Workbox. Tested with Node 24 and Chrome.

1. Run `npm ci` on a fresh checkout.
2. Copy `.env.example` to `.env` if missing. Set `VITE_API_URL=https://your-backend.example.com/api`. The default `/api` needs a same-origin backend or reverse proxy. Keep credentials out of frontend environment variables.
3. Run `npm run dev`. Restart after changing the URL. Allow the frontend origin on the backend if using cross-origin requests.
4. Run `npm run build` and deploy the contents of dist at the site root. Rebuild after changing the URL. Configure SPA fallback to index.html and serve API paths separately.
5. Run `npm test` with Chrome installed for a mock login and production route smoke tests. These tests intercept API requests and do not verify a live server.

Routes live in src/App.jsx. Each screen has a separate JSX file. src/shared.jsx contains recovered bundled libraries, contexts and shared UI helpers. Some identifiers remain abbreviated because the build lacked source maps. src/styles.css retains the deployed stylesheet and generates Tailwind utilities for edits. The backend and database are separate.

## Local integration tests

Run the following from the workspace root with Node 24 and Chrome installed. Both apps need their npm dependencies installed.

```powershell
npm ci --prefix advertrone-backend-main/.qa
node advertrone-backend-main/.qa/start.cjs
```

This starts a temporary MongoDB instance, seeds fictional records, runs the API on loopback port 5014 and Vite on 5199, and launches integration.mjs. The runner skips backend .env loading. MongoDB Memory Server may download a binary on first use.

The test checks redirects, login, logout, staff restrictions, contact creation and search, and 24 dashboard routes at widths of 390 and 1366 pixels. It checks page errors, API response codes, blank pages, unexpected redirects and document overflow. It does not validate every form or external service.

For local development with the configured database, run `$env:FRONTEND_TEST='1'; node index.js` from the backend folder and `npm run dev -- --host 127.0.0.1` from this folder in another terminal. The local development override points at port 5003. FRONTEND_TEST disables the database reset endpoint, reminder scheduler and automatic collection and index creation. Other write operations remain enabled.
