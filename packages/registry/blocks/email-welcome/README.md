# Welcome email

A welcome email: a greeting, three first steps and a button to the app, light and dark.

## Usage

Install it, then fill in your text and links where the sample has them,
with the template language you send email with (Blade, Twig, Handlebars,
JSX Email…):

```bash
npx bootcn add email-welcome
```

Replace the three steps with the first things a new user should do in your app.

The file is a whole HTML document made for mail clients: layout tables with
inline styles (Outlook needs them), a hidden preview line under the subject,
a 600px column that narrows on phones, and dark mode where the client
supports it (`prefers-color-scheme`). It has no Bootstrap and no JavaScript:
mail clients do not run them. See the [Emails guide](https://bootcn.dev/guide/emails)
for sending it and testing it.

## Accessibility

- `lang` on `<html>`, a `<title>` (the subject) and one `<h1>`.
- Layout tables have `role="presentation"`; data tables keep their headers.
- Text is real text, never an image; contrast is at least 4.5:1 in light and
  dark.
- Links say where they go ("Choose a new password", not "click here").

## Dependencies

None: the styles are inside the file.
