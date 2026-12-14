# EmailJS Contact Form Setup Guide

The Contact section uses [`@emailjs/browser`](https://www.emailjs.com/docs/sdk/installation/) to send messages directly from the browser without exposing any private credentials.

## 1. Create Your Environment File

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

Fill in the three Vite-prefixed values from your EmailJS dashboard:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

> **Security Note:** Only use your EmailJS **Public Key** here. Never store EmailJS private keys, API secrets, or SMTP passwords in `.env` or frontend code. `.env` is already listed in `.gitignore`.

## 2. Configure Your EmailJS Template

In your EmailJS dashboard (**Email Templates → Create New Template**), use these exact template variables so they match the form payload in `src/services/emailService.js`:

- `{{from_name}}` — Sender's name
- `{{from_email}}` — Sender's email address
- `{{reply_to}}` — Sender's email address (set as **Reply To** in the EmailJS template settings)
- `{{subject}}` — Message subject
- `{{message}}` — Message body
- `{{to_name}}` — Your configured portfolio name (`portfolioData.personal.name`)
- `{{to_email}}` — Your configured portfolio email (`portfolioData.personal.email`)

### Example EmailJS Template Body

**Subject:**
```text
[Portfolio Contact] {{subject}}
```

**Content:**
```text
New message from {{from_name}} ({{from_email}}):

Subject: {{subject}}

Message:
{{message}}
```

**Reply To:** `{{reply_to}}`

## 3. Configure & Test Locally

1. Ensure your Email Service (e.g., Gmail / Outlook) is connected in EmailJS.
2. Restart the Vite dev server (`npm run dev`) after creating or editing `.env` so Vite loads the new `VITE_*` variables.
3. Submit a test message through the **Contact** section and verify it arrives in your inbox.
4. For production hosting (Vercel, Netlify, Render, etc.), add the same three `VITE_EMAILJS_*` environment variables in your hosting provider's dashboard.
