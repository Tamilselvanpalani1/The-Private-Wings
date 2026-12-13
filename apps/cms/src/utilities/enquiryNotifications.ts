import type { Payload } from "payload";

type Enquiry = {
  id?: number | string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  service?: string | null;
  tripType?: string | null;
  departure?: string | null;
  destination?: string | null;
  departureDate?: string | null;
  returnDate?: string | null;
  passengers?: number | null;
  aircraftPreference?: string | null;
  requirements?: string | null;
  privateFlyingExperience?: string | null;
};

const asText = (value: unknown) =>
  value === undefined || value === null || value === ""
    ? "Not provided"
    : String(value);
const escapeHtml = (value: unknown) =>
  asText(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function enquiryEmail(enquiry: Enquiry) {
  const route =
    [enquiry.departure, enquiry.destination].filter(Boolean).join(" → ") ||
    "Not provided";
  const fields: Array<[string, unknown]> = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Company", enquiry.company],
    ["Service", enquiry.service],
    ["Trip type", enquiry.tripType],
    ["Route", route],
    ["Departure date", enquiry.departureDate],
    ["Return date", enquiry.returnDate],
    ["Passengers", enquiry.passengers],
    ["Aircraft preference", enquiry.aircraftPreference],
    ["Private flying experience", enquiry.privateFlyingExperience],
    ["Additional requirements", enquiry.requirements],
  ];
  return fields
    .map(([label, value]) => `${label}: ${asText(value)}`)
    .join("\n");
}

function customerConfirmationEmail(enquiry: Enquiry) {
  const route = [enquiry.departure, enquiry.destination]
    .filter(Boolean)
    .join(" to ");
  const details = [
    `Service: ${asText(enquiry.service)}`,
    ...(route ? [`Journey: ${route}`] : []),
    ...(enquiry.departureDate
      ? [`Departure date: ${enquiry.departureDate}`]
      : []),
  ];

  return [
    `Hello ${asText(enquiry.name)},`,
    "",
    "Thank you for contacting The Private Wings. We have received your enquiry and our team will review it and follow up using the contact details you provided.",
    "",
    ...details,
    "",
    "This email confirms receipt of your enquiry. It is not a booking or confirmation of aircraft availability, pricing, or travel arrangements.",
    "",
    "Where Time Meets Luxury.",
    "The Private Wings",
  ].join("\n");
}

function customerConfirmationHtml(enquiry: Enquiry) {
  const route = [enquiry.departure, enquiry.destination]
    .filter(Boolean)
    .join(" to ");
  const details: Array<[string, unknown]> = [
    ["Service", enquiry.service],
    ...(route ? [["Journey", route] as [string, unknown]] : []),
    ...(enquiry.tripType
      ? [["Trip type", enquiry.tripType] as [string, unknown]]
      : []),
    ...(enquiry.departureDate
      ? [["Departure date", enquiry.departureDate] as [string, unknown]]
      : []),
    ...(enquiry.returnDate
      ? [["Return date", enquiry.returnDate] as [string, unknown]]
      : []),
    ...(enquiry.passengers
      ? [["Passengers", enquiry.passengers] as [string, unknown]]
      : []),
  ];
  const rows = details
    .map(
      ([label, value]) => `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #334657;color:#B8C7D4;font:12px Arial,sans-serif;letter-spacing:.04em">${escapeHtml(label)}</td>
      <td style="padding:12px 0;border-bottom:1px solid #334657;color:#F4F7F9;font:14px Arial,sans-serif;text-align:right">${escapeHtml(value)}</td>
    </tr>`,
    )
    .join("");
  const websiteOrigin = (
    process.env.WEB_ORIGIN || "https://theprivatewings.com"
  )
    .split(",")[0]
    .trim()
    .replace(/\/$/, "");

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"></head>
<body style="margin:0;padding:28px 12px;background:#E9EEF1;font-family:Arial,Helvetica,sans-serif;color:#F4F7F9">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td align="center">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background:#1C2A39;border:1px solid #384E64;border-radius:16px;overflow:hidden">
      <tr><td style="padding:28px 32px;background:#1A2026;border-bottom:2px solid #D46A38">
        <img src="${websiteOrigin}/assets/private-wings-email-logo.png" width="300" alt="The Private Wings — Where Time Meets Luxury" style="display:block;width:300px;max-width:100%;height:auto;border:0">
      </td></tr>
      <tr><td style="padding:34px 32px 12px">
        <p style="margin:0 0 12px;color:#D46A38;font-size:11px;font-weight:bold;letter-spacing:3px;text-transform:uppercase">Enquiry received</p>
        <h1 style="margin:0 0 18px;color:#F4F7F9;font:normal 32px/1.2 Georgia,'Times New Roman',serif">Thank you, ${escapeHtml(enquiry.name || "for reaching out")}.</h1>
        <p style="margin:0;color:#D6E0E6;font-size:15px;line-height:1.75">Your enquiry is safely with our team. We’ll review the details and follow up using the contact information you provided.</p>
      </td></tr>
      <tr><td style="padding:20px 32px 26px">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="padding:8px 18px;background:#253745;border:1px solid #384E64;border-radius:10px">${rows}</table>
      </td></tr>
      <tr><td style="padding:0 32px 28px;color:#B8C7D4;font-size:12px;line-height:1.7">
        This message confirms receipt only. It is not a booking or confirmation of aircraft availability, pricing or travel arrangements. All options remain subject to provider confirmation.
      </td></tr>
      <tr><td style="padding:20px 32px;background:#1A2026;border-top:1px solid #384E64">
        <p style="margin:0 0 6px;color:#F4F7F9;font:16px Georgia,'Times New Roman',serif">Where Time Meets Luxury.</p>
        <p style="margin:0;color:#B8C7D4;font-size:11px;letter-spacing:1px">THE PRIVATE WINGS&nbsp;&nbsp;·&nbsp;&nbsp;<a href="${websiteOrigin}" style="color:#D46A38;text-decoration:none">theprivatewings.com</a></p>
      </td></tr>
    </table>
  </td></tr></table>
</body>
</html>`;
}

function whatsappReady() {
  return Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN &&
    process.env.WHATSAPP_PHONE_NUMBER_ID &&
    process.env.WHATSAPP_NOTIFICATION_TO &&
    process.env.WHATSAPP_TEMPLATE_NAME &&
    process.env.WHATSAPP_TEMPLATE_LANGUAGE &&
    process.env.WHATSAPP_GRAPH_API_VERSION,
  );
}

async function sendWhatsAppNotification(enquiry: Enquiry) {
  const apiVersion = process.env.WHATSAPP_GRAPH_API_VERSION!;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID!;
  const route =
    [enquiry.departure, enquiry.destination].filter(Boolean).join(" → ") ||
    "Route not provided";
  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: process.env.WHATSAPP_NOTIFICATION_TO!.replace(/\D/g, ""),
      type: "template",
      template: {
        name: process.env.WHATSAPP_TEMPLATE_NAME,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE },
        components: [
          {
            type: "body",
            parameters: [
              enquiry.name,
              enquiry.service,
              route,
              enquiry.phone,
              enquiry.email,
            ].map((value) => ({ type: "text", text: asText(value) })),
          },
        ],
      },
    }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    const metaError = result?.error;
    const details = [metaError?.code, metaError?.message]
      .filter(Boolean)
      .join(" ");
    throw new Error(
      `WhatsApp Cloud API returned HTTP ${response.status}${details ? `: ${details}` : ""}`,
    );
  }
}

export async function notifyEnquiryTeam(payload: Payload, enquiry: Enquiry) {
  const tasks: Array<{ name: string; run: () => Promise<unknown> }> = [];

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    tasks.push({
      name: "team email",
      run: () =>
        payload.sendEmail({
          to: process.env.ENQUIRY_TO_EMAIL || "theprivatewings@gmail.com",
          replyTo: enquiry.email || undefined,
          subject: `New website enquiry — ${asText(enquiry.service)}`,
          text: enquiryEmail(enquiry),
        }),
    });
    if (enquiry.email) {
      tasks.push({
        name: "customer confirmation email",
        run: () =>
          payload.sendEmail({
            to: enquiry.email!,
            replyTo:
              process.env.ENQUIRY_TO_EMAIL || "theprivatewings@gmail.com",
            subject: "We have received your enquiry | The Private Wings",
            text: customerConfirmationEmail(enquiry),
            html: customerConfirmationHtml(enquiry),
          }),
      });
    }
  } else {
    payload.logger.warn({
      msg: "Enquiry was saved, but email notification is skipped because SMTP is not configured.",
    });
  }

  if (whatsappReady()) {
    tasks.push({
      name: "WhatsApp",
      run: () => sendWhatsAppNotification(enquiry),
    });
  } else {
    payload.logger.warn({
      msg: "Enquiry was saved, but WhatsApp notification is skipped because Meta Cloud API settings are incomplete.",
    });
  }

  const results = await Promise.allSettled(tasks.map((task) => task.run()));
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      payload.logger.error({
        err: result.reason,
        msg: `Enquiry ${tasks[index].name} notification failed.`,
      });
    } else {
      payload.logger.info({
        msg: `Enquiry ${tasks[index].name} notification accepted by the provider.`,
      });
    }
  });
}
