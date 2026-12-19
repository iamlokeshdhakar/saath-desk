# Astro Starter Kit: Basics

```sh
pnpm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## Form email (Vercel)

The contact form and the free audit form can send by email. Pressing **Send by email** posts the form to `/api/send` (`src/pages/api/send.ts`), a Vercel Function that uses Nodemailer to:

1. email the request to your inbox (with **Reply** going straight to the visitor), and
2. send the visitor a short "We got your request" email with a copy of what they sent.

WhatsApp stays as the second button. Pages are still static; only `/api/send` runs on the server (`@astrojs/vercel` adapter in `astro.config.mjs`).

### Settings to add in Vercel

In Vercel: your project → **Settings → Environment Variables**. Add these for **Production** (and **Preview** if you want preview deploys to send too), then redeploy. Never put these values in the code or in a chat.

| Variable | What to put | Example |
| --- | --- | --- |
| `SMTP_HOST` | Your mail provider's SMTP server | `smtp.gmail.com` |
| `SMTP_PORT` | `465` (SSL) or `587` (TLS) | `465` |
| `SMTP_USER` | The mailbox that sends the emails | `hello.saath@gmail.com` |
| `SMTP_PASS` | That mailbox's **app password** (not your normal password) | `abcd efgh ijkl mnop` |
| `MAIL_TO` | Where requests should arrive (comma-separate for several) | `team@yourdomain.in` |
| `MAIL_FROM` | Sender name and address shown on emails | `Saath <hello.saath@gmail.com>` |

If any of the first four is missing, the form says it couldn't send by email and suggests WhatsApp. Nothing breaks.

### Gmail (personal account)

1. Turn on **2-Step Verification** for the Google account.
2. Open <https://myaccount.google.com/apppasswords>, create an app password (name it "Saath website") and copy the 16 characters.
3. Use `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER` = the Gmail address, `SMTP_PASS` = the app password.
4. Keep `MAIL_FROM` on the same Gmail address, or Gmail replaces it.

App passwords aren't available for work or school Google accounts, accounts that use only security keys for 2-Step Verification, or Advanced Protection ([Google's help page](https://support.google.com/accounts/answer/185833)). Gmail also limits how many emails one account can send a day, which is plenty for a contact form.

### Zoho Mail (good with your own domain)

1. In Zoho Mail, open **Settings → Mail Accounts**, pick your account and open **SMTP**: it shows the exact server for your account. It differs by plan and data centre (for example `smtp.zoho.com` or `smtppro.zoho.com`), so copy it from there.
2. If two-factor sign-in is on, create an **application-specific password** in your Zoho account security settings and use it as `SMTP_PASS`.
3. Use port `465`, your Zoho address as `SMTP_USER`, and the same address in `MAIL_FROM`.

### Spam guard

The forms include a hidden field that people never fill and a short minimum time on the page; submissions that trip either are dropped quietly. All fields are length-capped and line breaks are stripped from anything that goes into an email header.

### Trying it locally

Put the variables in a `.env` file (already git-ignored) and run `pnpm dev`. The static preview (`pnpm build` + a file server) has no `/api/send`, so there the email button shows the "try WhatsApp" message.

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
