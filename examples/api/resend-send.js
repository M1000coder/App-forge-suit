// Server-only example (Vercel/Node). Put your own authentication in front of this route.
// Env: RESEND_API_KEY, MAIL_FROM (a verified sender, e.g. "AppForge <hello@yourdomain.example>")
const BATCH_SIZE = 50;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { subject, body, recipients } = req.body || {};
  if (!subject || !body || !Array.isArray(recipients) || !recipients.length) {
    return res.status(400).json({ error: 'subject, body and recipients are required' });
  }
  if (!body.includes('{{unsubscribe_url}}')) {
    return res.status(400).json({ error: 'Campaign body must contain {{unsubscribe_url}}' });
  }

  let sent = 0;
  for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
    const batch = recipients.slice(i, i + BATCH_SIZE);
    const payload = batch.map(r => ({
      from: process.env.MAIL_FROM,
      to: [r.email],
      subject,
      text: body.replaceAll('{{unsubscribe_url}}', r.unsubscribe_url || ''),
      headers: r.unsubscribe_url ? { 'List-Unsubscribe': `<${r.unsubscribe_url}>` } : undefined,
    }));
    const response = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      const detail = await response.text();
      return res.status(502).json({ error: 'Resend request failed', detail, sent });
    }
    sent += batch.length;
  }
  return res.status(200).json({ sent });
};
