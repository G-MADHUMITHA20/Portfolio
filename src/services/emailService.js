import emailjs from '@emailjs/browser';

const PLACEHOLDER_VALUES = new Set([
  '',
  'your_service_id',
  'your_template_id',
  'your_public_key',
]);

export function getEmailConfig() {
  const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim();
  const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
  const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim();

  const isConfigured =
    !PLACEHOLDER_VALUES.has(serviceId) &&
    !PLACEHOLDER_VALUES.has(templateId) &&
    !PLACEHOLDER_VALUES.has(publicKey);

  return { serviceId, templateId, publicKey, isConfigured };
}

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
  recipientName,
}) {
  const { serviceId, templateId, publicKey, isConfigured } = getEmailConfig();

  if (!isConfigured) {
    throw new Error(
      'Email delivery is not configured yet. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env.'
    );
  }

  const templateParams = {
    from_name: name.trim(),
    from_email: email.trim(),
    reply_to: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    to_name: recipientName,
  };

  return emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
  });
}
