import nodemailer from "nodemailer";

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 587),
    secure: Number(SMTP_PORT ?? 587) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export async function sendLeadNotification(lead: {
  name: string;
  phone: string;
  email?: string;
  procedure: string;
  preferredDate?: string;
  message?: string;
}) {
  const t = getTransporter();
  const to = process.env.NOTIFICATION_EMAIL;
  if (!t || !to) {
    console.warn("[email] SMTP not configured — skipping notification");
    return { skipped: true };
  }

  const html = `
    <div style="font-family: -apple-system, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; color: #2d2d2d;">
      <h2 style="color: #0d7377; font-family: Georgia, serif;">New Consultation Request</h2>
      <table cellpadding="8" style="border-collapse: collapse; width: 100%; background: #fafaf8; border: 1px solid #e4ded9;">
        <tr><td><strong>Name</strong></td><td>${escapeHtml(lead.name)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${escapeHtml(lead.phone)}</td></tr>
        ${lead.email ? `<tr><td><strong>Email</strong></td><td>${escapeHtml(lead.email)}</td></tr>` : ""}
        <tr><td><strong>Procedure</strong></td><td>${escapeHtml(lead.procedure)}</td></tr>
        ${lead.preferredDate ? `<tr><td><strong>Preferred Date</strong></td><td>${escapeHtml(lead.preferredDate)}</td></tr>` : ""}
        ${lead.message ? `<tr><td valign="top"><strong>Message</strong></td><td>${escapeHtml(lead.message)}</td></tr>` : ""}
      </table>
      <p style="color: #6b6b6b; font-size: 13px; margin-top: 16px;">— Svastam Skin & Hair Clinic website</p>
    </div>
  `;

  await t.sendMail({
    from: `"Svastam Website" <${process.env.SMTP_USER}>`,
    to,
    subject: `New lead: ${lead.name} — ${lead.procedure}`,
    html,
  });
  return { sent: true };
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}
