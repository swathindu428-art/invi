# Invi EduTech — React + CMS

This project rebuilds the Invi EduTech public website with React and Vite, plus a Node API and SQLite CMS. It uses the supplied Invi media bundle and Poppins throughout, with a blue, white and red sport-inspired visual theme. GSAP/ScrollTrigger powers the oversized italic heading reveals, staggered section entrances, animated stats, image parallax and interactive hover states. Reduced-motion preferences are respected.

## Requirements

- Node.js 22.13 or newer (Node 24 recommended; the API uses the built-in `node:sqlite` module).
- npm.

## Run locally

1. Copy `.env.example` to `.env`.
2. Set a unique `JWT_SECRET` of at least 32 characters, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` of at least 14 characters. The initial admin account is created from these values when the database is first initialized. Keep `.env` private.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:5173`. Admin login is at `http://localhost:5173/admin`.

The existing local administrator account is stored as a bcrypt hash in SQLite. `ADMIN_PASSWORD` in `.env` is used only when bootstrapping an empty database; it does not overwrite an existing admin account. Keep account credentials in a private password manager rather than in project files.

The development command starts Vite and the API together. The API listens on port 4100 by default. SQLite initializes `data/invi.sqlite` and seeds the website records from `server/seed.json` and the structured university profiles in `server/university-content.json` on its first run. Existing university records are expanded once through a database migration. Uploaded files are stored in `uploads/`.

## CMS features

- **Website content:** edit the brand, home, about, services, MBBS, contact and footer records. Each record is structured JSON, so text, image paths, page sections, FAQs and links can be revised without changing React components.
- **Homepage:** the CMS-managed home record controls the campus gallery, student-life accommodation and food details, and FAQs. Existing databases receive these homepage defaults once without overwriting saved content or section order.
- **Universities:** create, edit, publish, hide and remove university profiles, course lists, campus images and highlights.
- **Blogs:** create and edit articles, update SEO fields, add tags, save drafts, publish or schedule, and remove posts. Public listing supports category filtering, text search and pagination.
- **Gallery and media:** upload JPG, PNG, WebP, GIF, AVIF, MP4 and WebM files (maximum 80 MB per file). Large JPG, PNG, WebP and AVIF uploads are resized to a 1920-pixel maximum and converted to WebP in the browser when that reduces file size. Use the returned URL in a gallery item or content record. The sitemap is generated from published database pages.
- **Homepage media sliders:** published gallery entries, including YouTube URLs, feed the homepage campus carousel and the full gallery. Set their order in Gallery & media; edit slider headings and testimonial IDs in the Home content record.
- **Enquiries:** validated website forms save submissions in SQLite. Admins can search, filter and update enquiry status. The notification recipient name and email are editable in Admin → Website content → contact; SMTP delivery requires `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS` in the private `.env`.

## Production deployment

For Hostinger deployment to `test.inviedutech.com`, follow [HOSTINGER_DEPLOYMENT.md](./HOSTINGER_DEPLOYMENT.md). The subdomain must route to the Node.js app so Express can handle both the API and React history routes. Keep SQLite and uploads on persistent writable paths outside replaceable build folders.

For other TLS-enabled reverse proxies, run `npm run build` and `npm start`; the Node server serves the built React app, API, provided assets and uploaded media. Use persistent storage for both SQLite and uploads and back them up together. Restrict filesystem access to the service account. Do not publish `.env` or the SQLite file.

The public enquiry endpoint stores submissions in the admin inbox and sends an email notification when SMTP is configured. The initial recipient is Mahesh Prajapathi (`mahesh.invi@gmail.com`); update it in Admin → Website content → contact for future submissions. University facts, program language, eligibility and recognition should be confirmed with the relevant universities and regulators before publication. Blog content is a starter transcription from public Invi pages and should be checked against the original site before deployment.

## Project map

- `src/` — React pages, admin interface, responsive styling and GSAP motion.
- `server/index.js` — API, authentication, database schema and upload handling.
- `server/seed.json` — editable initial content based on the public Invi site.
- `public/assets/` — extracted media from the provided ZIP.
- `public/robots.txt`, `public/sitemap.xml` — crawl instructions and core page URLs.
