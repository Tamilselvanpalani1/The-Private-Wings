import type { Payload } from 'payload'

type Enquiry = {
  id?: number | string
  name?: string | null
  email?: string | null
  phone?: string | null
  company?: string | null
  service?: string | null
  tripType?: string | null
  departure?: string | null
  destination?: string | null
  departureDate?: string | null
  returnDate?: string | null
  passengers?: number | null
  aircraftPreference?: string | null
  requirements?: string | null
  privateFlyingExperience?: string | null
}

const asText = (value: unknown) => value === undefined || value === null || value === '' ? 'Not provided' : String(value)

function enquiryEmail(enquiry: Enquiry) {
  const route = [enquiry.departure, enquiry.destination].filter(Boolean).join(' → ') || 'Not provided'
  const fields: Array<[string, unknown]> = [
    ['Name', enquiry.name], ['Email', enquiry.email], ['Phone', enquiry.phone], ['Company', enquiry.company],
    ['Service', enquiry.service], ['Trip type', enquiry.tripType], ['Route', route],
    ['Departure date', enquiry.departureDate], ['Return date', enquiry.returnDate],
    ['Passengers', enquiry.passengers], ['Aircraft preference', enquiry.aircraftPreference],
    ['Private flying experience', enquiry.privateFlyingExperience], ['Additional requirements', enquiry.requirements],
  ]
  return fields.map(([label, value]) => `${label}: ${asText(value)}`).join('\n')
}

function customerConfirmationEmail(enquiry: Enquiry) {
  const route = [enquiry.departure, enquiry.destination].filter(Boolean).join(' to ')
  const details = [
    `Service: ${asText(enquiry.service)}`,
    ...(route ? [`Journey: ${route}`] : []),
    ...(enquiry.departureDate ? [`Departure date: ${enquiry.departureDate}`] : []),
  ]

  return [
    `Hello ${asText(enquiry.name)},`,
    '',
    'Thank you for contacting The Private Wings. We have received your enquiry and our team will review it and follow up using the contact details you provided.',
    '',
    ...details,
    '',
    'This email confirms receipt of your enquiry. It is not a booking or confirmation of aircraft availability, pricing, or travel arrangements.',
    '',
    'Where Time Meets Luxury.',
    'The Private Wings',
  ].join('\n')
}

function whatsappReady() {
  return Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID &&
    process.env.WHATSAPP_NOTIFICATION_TO && process.env.WHATSAPP_TEMPLATE_NAME &&
    process.env.WHATSAPP_TEMPLATE_LANGUAGE && process.env.WHATSAPP_GRAPH_API_VERSION,
  )
}

async function sendWhatsAppNotification(enquiry: Enquiry) {
  const apiVersion = process.env.WHATSAPP_GRAPH_API_VERSION!
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID!
  const route = [enquiry.departure, enquiry.destination].filter(Boolean).join(' → ') || 'Route not provided'
  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: process.env.WHATSAPP_NOTIFICATION_TO!.replace(/\D/g, ''),
      type: 'template',
      template: {
        name: process.env.WHATSAPP_TEMPLATE_NAME,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE },
        components: [{
          type: 'body',
          parameters: [enquiry.name, enquiry.service, route, enquiry.phone, enquiry.email]
            .map((value) => ({ type: 'text', text: asText(value) })),
        }],
      },
    }),
  })
  if (!response.ok) {
    const result = await response.json().catch(() => null)
    const metaError = result?.error
    const details = [metaError?.code, metaError?.message].filter(Boolean).join(' ')
    throw new Error(`WhatsApp Cloud API returned HTTP ${response.status}${details ? `: ${details}` : ''}`)
  }
}

export async function notifyEnquiryTeam(payload: Payload, enquiry: Enquiry) {
  const tasks: Array<{ name: string; run: () => Promise<unknown> }> = []

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    tasks.push({
      name: 'team email',
      run: () => payload.sendEmail({
        to: process.env.ENQUIRY_TO_EMAIL || 'theprivatewings@gmail.com',
        replyTo: enquiry.email || undefined,
        subject: `New website enquiry — ${asText(enquiry.service)}`,
        text: enquiryEmail(enquiry),
      }),
    })
    if (enquiry.email) {
      tasks.push({
        name: 'customer confirmation email',
        run: () => payload.sendEmail({
          to: enquiry.email!,
          replyTo: process.env.ENQUIRY_TO_EMAIL || 'theprivatewings@gmail.com',
          subject: 'We have received your enquiry | The Private Wings',
          text: customerConfirmationEmail(enquiry),
        }),
      })
    }
  } else {
    payload.logger.warn({ msg: 'Enquiry was saved, but email notification is skipped because SMTP is not configured.' })
  }

  if (whatsappReady()) {
    tasks.push({ name: 'WhatsApp', run: () => sendWhatsAppNotification(enquiry) })
  } else {
    payload.logger.warn({ msg: 'Enquiry was saved, but WhatsApp notification is skipped because Meta Cloud API settings are incomplete.' })
  }

  const results = await Promise.allSettled(tasks.map((task) => task.run()))
  results.forEach((result, index) => {
    if (result.status === 'rejected') {
      payload.logger.error({ err: result.reason, msg: `Enquiry ${tasks[index].name} notification failed.` })
    } else {
      payload.logger.info({ msg: `Enquiry ${tasks[index].name} notification accepted by the provider.` })
    }
  })
}
