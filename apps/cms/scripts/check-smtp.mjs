import { nodemailerAdapter } from "@payloadcms/email-nodemailer";

const required = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "ENQUIRY_TO_EMAIL"];
const missing = required.filter((key) => !process.env[key]?.trim());

if (missing.length) {
  console.error(
    `SMTP check cannot run; missing settings: ${missing.join(", ")}`,
  );
  process.exit(1);
}

try {
  const createAdapter = await nodemailerAdapter({
    defaultFromAddress: process.env.SMTP_FROM_ADDRESS || process.env.SMTP_USER,
    defaultFromName: "The Private Wings",
    skipVerify: true,
    transportOptions: {
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== "false",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    },
  });
  const adapter = createAdapter();
  await adapter.sendEmail({
    to: process.env.ENQUIRY_TO_EMAIL,
    subject: "[The Private Wings] SMTP configuration check",
    text: "This is a one-time delivery check for the website enquiry email configuration.",
  });
  console.info(
    "SMTP accepted the test email. Check the configured recipient inbox and Spam folder.",
  );
} catch (error) {
  console.error("SMTP test email failed.", {
    name: error?.name,
    code: error?.code,
    errno: error?.errno,
    syscall: error?.syscall,
    address: error?.address,
    port: error?.port,
    responseCode: error?.responseCode,
    command: error?.command,
    message:
      typeof error?.message === "string"
        ? error.message.replace(process.env.SMTP_PASS || "\u0000", "[redacted]")
        : undefined,
  });
  process.exitCode = 1;
}
