// Vercel Serverless Function: /api/notify-lead
// Sends instant Email + Calendar invite (.ics) via Resend and/or forwards to Google Apps Script Webhook (Gmail + Google Calendar).

const ALLOWED_REQUIREMENTS = [
  'Website',
  'Ads (Facebook & Instagram)',
  'Both (Website + Ads)'
];

const ALLOWED_CALLING_TIMES = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 3:00 PM',
  '3:00 PM – 6:00 PM',
  '6:00 PM – 9:00 PM',
  'Anytime'
];

function pad(n) {
  return String(n).padStart(2, '0');
}

function formatIcsUtc(date) {
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function getSlotStartIst(callingTime) {
  // Schedule for today (or tomorrow if slot already passed) in IST (+05:30)
  const nowUtc = new Date();
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const nowIst = new Date(nowUtc.getTime() + istOffsetMs);

  let targetHourIst = nowIst.getUTCHours() + 1;
  let targetMinIst = 0;

  if (callingTime.startsWith('10:00 AM')) targetHourIst = 10;
  else if (callingTime.startsWith('12:00 PM')) targetHourIst = 12;
  else if (callingTime.startsWith('3:00 PM')) targetHourIst = 15;
  else if (callingTime.startsWith('6:00 PM')) targetHourIst = 18;

  const eventIst = new Date(
    Date.UTC(
      nowIst.getUTCFullYear(),
      nowIst.getUTCMonth(),
      nowIst.getUTCDate(),
      targetHourIst,
      targetMinIst,
      0
    )
  );

  if (eventIst.getTime() <= nowIst.getTime()) {
    eventIst.setUTCDate(eventIst.getUTCDate() + 1);
  }

  return new Date(eventIst.getTime() - istOffsetMs);
}

function buildIcsContent({ name, phone, whatsapp, requirement, callingTime }) {
  const start = getSlotStartIst(callingTime);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const uid = `castflow-lead-${Date.now()}@castflow.in`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CastFlow Agency//Meta Ads Lead//EN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:Call ${name} (${requirement})`,
    `DESCRIPTION:New Meta Ads Lead\\nName: ${name}\\nPhone: ${phone}\\nWhatsApp: ${whatsapp || phone}\\nRequirement: ${requirement}\\nPreferred Time: ${callingTime}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT10M',
    'ACTION:DISPLAY',
    `DESCRIPTION:Call ${name} (${phone})`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    // Honeypot check
    if (body.website_url && String(body.website_url).trim() !== '') {
      return res.status(200).json({ ok: true });
    }

    const name = String(body.name || '').trim().slice(0, 80);
    const phone = String(body.phone || '').trim().slice(0, 20);
    const whatsapp = String(body.whatsapp || '').trim().slice(0, 20);
    const requirement = String(body.requirement || '').trim();
    const callingTime = String(body.callingTime || '').trim();

    if (name.length < 2 || phone.replace(/\D/g, '').length < 10) {
      return res.status(400).json({ error: 'Invalid name or phone' });
    }
    if (!ALLOWED_REQUIREMENTS.includes(requirement) || !ALLOWED_CALLING_TIMES.includes(callingTime)) {
      return res.status(400).json({ error: 'Invalid requirement or calling time' });
    }

    const results = { webhook: false, email: false };

    // 1. Forward to Google Apps Script Webhook (sends Gmail + creates Google Calendar Event)
    const webhookUrl = process.env.GOOGLE_NOTIFY_WEBHOOK_URL;
    if (webhookUrl) {
      const startIso = getSlotStartIst(callingTime).toISOString();
      const endIso = new Date(getSlotStartIst(callingTime).getTime() + 30 * 60 * 1000).toISOString();

      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          whatsapp: whatsapp || phone,
          requirement,
          callingTime,
          notifyEmail: process.env.NOTIFY_EMAIL || '',
          eventStartIso: startIso,
          eventEndIso: endIso
        })
      });
      const hookData = await hookRes.json().catch(() => ({}));
      results.webhook = hookRes.ok && hookData.ok !== false;
      results.webhookDetail = hookData;
    }

    // 2. Optional Resend Email + .ics Calendar Attachment
    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.NOTIFY_EMAIL || 'support@castflow.in';
    if (resendKey) {
      const ics = buildIcsContent({ name, phone, whatsapp, requirement, callingTime });
      const icsBase64 = Buffer.from(ics, 'utf-8').toString('base64');

      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'CastFlow Leads <onboarding@resend.dev>',
          to: [notifyEmail],
          subject: `New Meta Ads Lead: ${name} (${requirement})`,
          html: `
            <h2>New Meta Ads Lead Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>WhatsApp:</strong> ${whatsapp || phone}</p>
            <p><strong>Requirement:</strong> ${requirement}</p>
            <p><strong>Preferred Calling Time:</strong> ${callingTime}</p>
            <hr />
            <p>Open the attached <strong>call-reminder.ics</strong> file to add it to your calendar, or view it in your CastFlow Admin Panel.</p>
          `,
          attachments: [
            {
              filename: 'call-reminder.ics',
              content: icsBase64
            }
          ]
        })
      });
      results.email = emailRes.ok;
    }

    return res.status(200).json({ ok: true, results });
  } catch (err) {
    console.error('notify-lead error:', err);
    return res.status(500).json({ error: 'Notification failed' });
  }
}
