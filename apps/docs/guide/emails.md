---
description: 'Bootcn emails: HTML emails for mail clients (welcome, verify, reset password, receipt, invoice, weekly digest), with dark mode, and how to send and test them.'
---

# Emails

Bootcn's [email blocks](../blocks/) are whole HTML documents made for
mail clients: welcome, verify email, reset password, receipt, invoice and a
weekly digest. They look like the rest of Bootcn, but they are built the way
email has to be:

- **Tables and inline styles.** Outlook on Windows draws email with Word, so
  layout uses tables and every style is also written on the element.
- **No Bootstrap, no JavaScript.** Mail clients drop stylesheets and never
  run scripts. Each file has everything it needs.
- **A 600px column** that narrows on phones, and a hidden preview line that
  clients show next to the subject.
- **Dark mode** with `prefers-color-scheme` where the client supports it
  (Apple Mail, Outlook on Mac and iOS, some others); elsewhere the client
  may invert colours itself, and the design still reads.

```bash
npx bootcn add email-welcome email-reset-password
```

The files are written to your components folder (in Laravel, as Blade views
under `resources/views/components/ui`).

## Fill in your content

The emails ship with sample text. Replace it with your template language's
variables: the name, links, codes and amounts. Keep the structure: the
tables, the `bootcn-email__*` classes (dark mode uses them) and the inline
styles.

## Sending them

In Laravel, use the view in a Mailable:

```php
public function content(): Content
{
    return new Content(view: 'components.ui.email-reset-password');
}
```

In Node.js, read the file, fill it in and send it as the HTML body, for
example with Nodemailer:

```js
import { readFile } from 'node:fs/promises';

const html = (await readFile('components/ui/email-welcome.html', 'utf8')).replace(
  'Olivia',
  user.firstName,
);
await transporter.sendMail({ to: user.email, subject: 'Welcome to Acme', html });
```

Always send a plain-text part too (most sending services make one from the
HTML), and put the subject in the email's `<title>`.

## Testing

Open the file in a browser first: it is a normal page. Then send it to
yourself in Gmail, Apple Mail and Outlook (web and Windows), or use a
rendering service such as Litmus or Email on Acid, which show it in dozens
of clients. Check it in dark mode on a phone too.

## Accessibility

Each email has a language, a title, one heading, real text (never an image
of text), descriptive links and at least 4.5:1 contrast in light and dark.
Layout tables are marked `role="presentation"` so screen readers skip them;
receipts and invoices use real data tables with headers.
