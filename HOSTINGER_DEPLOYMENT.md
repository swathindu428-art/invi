# Hostinger deployment: `test.inviedutech.com`

The live 404 is a hosting route problem: LiteSpeed currently serves the Vite files directly, so `/api/*` never reaches Express. Deploy this as a Hostinger **Node.js Web App** attached to `test.inviedutech.com`; do not upload only `dist/` as a static website. Express serves both the built React app and the API from one origin, so the production `VITE_API_BASE_URL` should be empty and no CORS exception is needed.

## Hostinger Web App settings

- **Domain:** `test.inviedutech.com` (assign the subdomain to this Node app)
- **Runtime:** Node.js 22.13 or newer (this project uses the built-in `node:sqlite` module)
- **Application root:** project root containing `package.json` and `server/index.js`
- **Install/build:** `npm ci && npm run build`
- **Start command:** `npm start` (runs `node server/index.js`)
- **Document root:** let Hostinger's Node app integration route the domain to the app; Express serves `dist/` and the `/api` routes. Do not point the subdomain's document root at `dist/` alone.
- **Environment:** configure in Hostinger's Node app dashboard, never in a public `.env` file.

Set these environment values (use actual writable, persistent paths from Hostinger's account; replace `{account}`):

```text
NODE_ENV=production
PORT=<provided by Hostinger, if required>
JWT_SECRET=<random secret of at least 32 characters>
ADMIN_EMAIL=admin@inviedutech.com
ADMIN_PASSWORD=<strong password>
PUBLIC_SITE_URL=https://test.inviedutech.com
DATABASE_PATH=/home/{account}/domains/test.inviedutech.com/data/invi.sqlite
UPLOADS_PATH=/home/{account}/domains/test.inviedutech.com/uploads
```

Set optional mail values (`ENQUIRY_TO_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`) in the same private environment settings if enquiry email notifications are required. Enquiries are still stored in SQLite if SMTP is not configured.

## Preserve the existing CMS database and media

Before switching the domain, make a Hostinger file-manager/SSH backup of the current `data/invi.sqlite` and `uploads/` if they exist. Copy the SQLite file and uploads into the persistent paths configured above, preserving file permissions for the Node app user. **Do not point the app at a new empty database or run a seed/import over the existing database.** The server creates missing directories and tables automatically; an existing database is migrated in place. Back up SQLite using SQLite's online backup command or stop writes while copying the database and its WAL files.

After deployment, confirm `https://test.inviedutech.com/api/health` returns JSON and `/api/public/content` returns JSON. Then open `/admin`, sign in, and check university, blog, gallery, enquiry and media records before changing DNS or removing the prior hosting files. The Hostinger Node app integration must own the subdomain route; a static LiteSpeed `public_html` deployment will continue returning HTML 404s for `/api`.

## Local development and production build

```powershell
npm ci
npm run dev
```

Local Vite proxies `/api` and `/uploads` to `http://localhost:4100` by default. For a different local backend, set `API_PROXY_TARGET` before `npm run dev`. For deployment build verification:

```powershell
npm ci
npm run build
npm start
```

Keep `VITE_API_BASE_URL` unset/empty for the same-origin Hostinger deployment. The development proxy target and production API base are separate settings.
