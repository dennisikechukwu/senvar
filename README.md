# Senvar website

Marketing site for Senvar. Next.js 16, React 19, TypeScript, Tailwind CSS 4.

## Run it

```bash
cp .env.example .env.local   # then fill in the values
npm install
npm run dev                  # http://localhost:3000
```

<!--
## Environment

| Variable | What it's for |
| --- | --- |
| `RESEND_API_KEY` | Sends contact-form emails |
| `ENQUIRY_TO` | Inbox that receives enquiries |
| `ENQUIRY_FROM` | Sender address (must be on a domain verified in Resend) |
| `SITE_URL` | Public URL, e.g. `https://senvar.com` |

Set the same variables in Vercel or Amplify when deploying.
-->

## Where things live

- `content/`: all the words. Edit copy here.
- `components/`: the UI, one file per section.
- `app/`: pages, plus the contact form's email route (`app/api/enquiry`).
- `app/globals.css`: colours, type and motion.
- `lib/enquiry-email.ts`: the enquiry email template.

## Before launch

- Replace placeholder photos and founder details.
- Fill in the privacy details in `content/privacy.ts`.
- Verify the domain in Resend and update `ENQUIRY_FROM`.
