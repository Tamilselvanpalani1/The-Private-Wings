# The Private Wings — dynamic website

This workspace migrates the static preview into a Vue 3 + Tailwind frontend and a Payload CMS / Node.js backend using MongoDB. The original static pages remain in the project as a reference; the runnable app is in `apps/web` and the CMS is in `apps/cms`.

Payload's Admin Panel and API run inside its supported Next.js application. This is the CMS/backend runtime only; the visitor-facing site is Vue. Vue reads published pages and listings from Payload's REST API. Payload is open source and self-hosted; no paid chatbot or CMS service is involved.

## Start locally

Requirements: Node.js `22.23.5` or a supported newer LTS release, npm, and Docker Desktop (or another MongoDB 8 instance). Payload's currently documented Node and Next.js version requirements are reflected in the package versions.

1. Start MongoDB: `docker compose up -d mongo`, or use your Atlas cluster by setting its URI as `DATABASE_URL` in `apps/cms/.env`.
2. Copy `apps/cms/.env.example` to `apps/cms/.env` and set a unique `PAYLOAD_SECRET`.
3. Copy `apps/web/.env.example` to `apps/web/.env`.
4. Install dependencies at the workspace root: `npm install`.
5. Start both apps: `npm run dev`.
6. Open `http://localhost:3000/admin` and create the first administrator account.
7. In a second terminal, run `npm run seed --workspace @tpw/cms` to populate the initial pages, services, aircraft examples and draft mock empty-leg records.
8. Open the Vue site at `http://localhost:5173`.

The first administrator account is created using Payload's first-user setup flow; no default credentials are checked into this project. Add editor accounts from the Users collection and assign the `editor` role.

The root HTML files are a visual reference and are not imported automatically. The Vue site requests published pages from Payload and falls back to bundled preview content in `apps/web/src/content.js` when a page is missing or the CMS is unavailable. Run the seed command above once to create the initial Payload content; the seed script reads `apps/cms/.env` and upserts the starter pages, services, aircraft examples and site settings.

## CMS content model

- **Pages** — one page per slug with SEO metadata and a `layout` Blocks field. Editors add, remove and drag to reorder independently configurable hero, introduction, services, destinations, aircraft, empty-leg listings, FAQ, enquiry form and CTA sections.
- **Services, Aircraft, Empty Legs, Media** — separate collections. Page sections can select/order service and aircraft records. Empty legs have India/Europe regions, dates, provider availability state and an `isIllustrative` flag; only confirmed, non-illustrative records appear as live CMS opportunities.
- **Enquiries** — public form submission creates a record. Only administrators can read or update submitted enquiries in the CMS. MongoDB is never accessed by the browser.
- **Site Settings** — editable brand tagline, contact points, WhatsApp number, navigation and footer note.
- **Users** — Payload authentication with administrator/editor roles. Protect the CMS behind HTTPS and strong credentials when deployed.

The Vue frontend has readable preview content while the CMS is offline. This preview includes mock empty-leg examples and explicitly labels them as illustrative. A CMS-backed route is displayed as current only after an editor marks it available, confirms it with the operating provider and clears the illustrative flag.

## Environment and deployment

`apps/web/.env` uses `VITE_CMS_URL` (default `http://localhost:3000`). `apps/cms/.env` uses `DATABASE_URL`, `PAYLOAD_SECRET`, `PAYLOAD_PUBLIC_SERVER_URL` and `WEB_ORIGIN`. For deployment, set the real HTTPS origins, use a managed or self-hosted MongoDB connection with authentication and network restrictions, configure backups and storage, and set a unique random Payload secret. Uploaded media is stored in the CMS app's local upload directory by default; configure persistent/object storage before deploying multiple instances.

The enquiry endpoint stores requests in MongoDB and sends email notifications when SMTP is configured. The default team recipient is `theprivatewings@gmail.com`; the visitor also receives a receipt email at the address they entered, summarizing the service and any submitted route/date. The visitor email confirms receipt only, not a booking or availability. For Gmail, enable 2-Step Verification on that account, create a Google App Password, and put it in `SMTP_PASS` in `apps/cms/.env` without spaces; use the same account in `SMTP_USER` and `SMTP_FROM_ADDRESS`. Restart the CMS after changing environment variables. To send a one-time delivery check, run `npm run check:smtp --workspace @tpw/cms`; it sends a test email to `ENQUIRY_TO_EMAIL`. Enquiry delivery successes and failures are logged in the CMS terminal. The team notification includes the submitted enquiry and sets the visitor's email as `Reply-To`.

WhatsApp notifications use Meta's official WhatsApp Cloud API. They remain disabled until Meta setup is complete. In Meta for Developers, create a business app, add WhatsApp, connect the business WhatsApp sender number, and generate a system-user token with `whatsapp_business_messaging` and `whatsapp_business_management` permissions (plus `business_management` if prompted). Meta recommends expiring system-user tokens with a refresh/rotation process. In WhatsApp Manager, create and wait for approval of a Utility template named `website_enquiry_notification`, language `en_US`, with this body and five positional text parameters: `New website enquiry from {{1}}. Service: {{2}}. Route: {{3}}. Phone: {{4}}. Email: {{5}}.` Then set `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID` (the sender ID shown in the API setup), `WHATSAPP_NOTIFICATION_TO` (the receiving number in international digits, without `+`), `WHATSAPP_TEMPLATE_NAME=website_enquiry_notification`, `WHATSAPP_TEMPLATE_LANGUAGE=en_US`, and `WHATSAPP_GRAPH_API_VERSION=v27.0` in `apps/cms/.env`. The configured recipient is the number supplied by the business owner. Keep all credentials server-side; never put the token in Vue variables, GitHub, or public CMS settings. Meta requires the message template to be approved before template messages can be sent. Notification failures are logged and do not discard the saved enquiry.

Before production, verify delivery with test credentials and add rate limiting/bot protection at the server or edge before exposing public forms. Configure the real business phone/WhatsApp number in Site Settings before publishing those contact options.

## Project files

The active website is the Vue app in `apps/web`, with the Payload CMS in `apps/cms`. Run `npm run dev` from the repository root. Legacy static preview files are not part of the application.

## Hostinger deployment

This repository has a static Vue frontend and a persistent Payload/Next.js backend. Deploy the CMS as a Hostinger Node.js Web App on a subdomain such as `cms.theprivatewings.com`. For the monorepo deployment, set the app root to `apps/cms`, select the Next.js framework preset, use Node.js 22 and npm, build with `npm run build`, and start with `npm start`. Set production environment variables in Hostinger's app settings: `DATABASE_URL`, `PAYLOAD_SECRET`, `PAYLOAD_PUBLIC_SERVER_URL=https://cms.theprivatewings.com`, `WEB_ORIGIN=https://theprivatewings.com,https://www.theprivatewings.com`, and SMTP values. Do not upload `.env` files. The CMS build prepares Next.js standalone output and removes copied local environment files.

Build the Vue frontend with `VITE_CMS_URL=https://cms.theprivatewings.com` set at build time, then upload the contents of `apps/web/dist` to the main domain's document root. The included `.htaccess` supports direct navigation to Vue routes on Apache hosting. Before replacing an existing WordPress site, make and verify a full backup; retain DNS MX records so existing email delivery is unaffected. The CMS needs a MongoDB Atlas URI and Atlas network access for the Hostinger runtime.
