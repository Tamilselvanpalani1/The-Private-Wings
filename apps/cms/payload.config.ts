import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { Users } from "./src/collections/Users";
import { Media } from "./src/collections/Media";
import { Pages } from "./src/collections/Pages";
import { Services } from "./src/collections/Services";
import { Aircraft } from "./src/collections/Aircraft";
import { EmptyLegs } from "./src/collections/EmptyLegs";
import { Enquiries } from "./src/collections/Enquiries";
import { SiteSettings } from "./src/globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const smtpConfigured = Boolean(
  process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS,
);
const webOrigins = (process.env.WEB_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export default buildConfig({
  secret:
    process.env.PAYLOAD_SECRET ||
    "development-only-replace-this-secret-before-deploying-please",
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL,
  admin: { user: Users.slug, importMap: { baseDir: path.resolve(dirname) } },
  editor: lexicalEditor(),
  collections: [Users, Media, Pages, Services, Aircraft, EmptyLegs, Enquiries],
  globals: [SiteSettings],
  email: smtpConfigured
    ? nodemailerAdapter({
        defaultFromAddress:
          process.env.SMTP_FROM_ADDRESS || process.env.SMTP_USER!,
        defaultFromName: "The Private Wings",
        skipVerify: true,
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 465),
          secure: process.env.SMTP_SECURE !== "false",
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/private-wings",
  }),
  typescript: { outputFile: path.resolve(dirname, "src/payload-types.ts") },
  cors: webOrigins,
  csrf: webOrigins,
});
