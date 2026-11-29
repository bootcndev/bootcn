<p><img src="apps/docs/public/icon-192.png" alt="" width="64" height="64"></p>

# Bootcn

Copy-paste UI components for [Bootstrap](https://getbootstrap.com/) 5.3+ and vanilla JavaScript, with React and Vue components.

Bootcn brings the copy-paste component workflow to Bootstrap developers who
build with plain HTML, native PHP, Laravel, React or Vue. Components are
installed as editable source files that you own: HTML, CSS and JavaScript,
Blade views in Laravel, or `.tsx` and `.vue` components in React and Vue.
Plain HTML and PHP sites need no jQuery, bundler or Node.js at runtime.

> **Status:** early (0.x). 143 components, 62 blocks (authentication, dashboard, navigation, marketing, blog, commerce, communication, charts, AI chat, AI agents and emails), admin dashboard, analytics dashboard, landing page, settings, e-commerce, CRM and SaaS templates and design
> tokens, with a Tailwind-like look built on Bootstrap. The CLI is on
> [npm](https://www.npmjs.com/package/bootcn); documentation, live previews and
> the registry are at <https://bootcn.dev/>. News: [@bootcndev](https://x.com/bootcndev) on X.

## Quick start

In your project (Node.js 20+ is needed only while running the CLI):

```bash
npx bootcn init
```

```bash
npx bootcn add button dialog
```

`init` detects a Laravel, React, Vue, PHP or plain HTML project, checks for Bootstrap, asks where
files should go, writes `bootcn.json` and installs the design tokens. `add`
shows the files it will create, asks before overwriting anything, and prints
the `<link>` and `<script>` tags to add to your layout.

### React and Vue

In a React or Vue project (`react`, `next`, `vue` or `nuxt` in
`package.json`) the same commands install `.tsx` or `.vue` components:
Button, Dialog, Toaster, Input, Textarea, Select, Checkbox, Switch, Tabs,
Card, Alert, Badge, Avatar, Dropdown, Tooltip, Popover, Sheet, Combobox, Date
picker and Data table so far, typed and tested. See
[React](https://bootcn.dev/guide/react) and [Vue](https://bootcn.dev/guide/vue).

### With an AI assistant

Give your assistant the [Bootcn skill](https://bootcn.dev/skills/bootcn/SKILL.md)
(for Claude Code, save it as `.claude/skills/bootcn/SKILL.md`) or connect the
MCP server (`npx bootcn@latest mcp`). Assistants can also read
[llms.txt](https://bootcn.dev/llms.txt), [llms-full.txt](https://bootcn.dev/llms-full.txt)
and any docs page as Markdown by adding `.md` to its address. See
[AI assistants](https://bootcn.dev/guide/mcp).

## Core principles

- **Source ownership:** installed files live in your project and are yours to edit.
- **Bootstrap-native:** built on Bootstrap 5.3+, its plugins, utilities and CSS variables.
- **No framework lock-in:** components run with browser-native JavaScript; React and Vue
  components are thin wrappers over the same CSS and JavaScript.
- **No runtime Node.js:** Node.js is only used for development tooling.

## What is available

| Item                   | Type  | Files         | Requires                  | Depends on                                                          |
| ---------------------- | ----- | ------------- | ------------------------- | ------------------------------------------------------------------- |
| `tokens`               | theme | CSS           | Bootstrap CSS             | —                                                                   |
| `soft`                 | theme | CSS           | Bootstrap CSS             | `tokens`                                                            |
| `accordion`            | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | —                                                                   |
| `action-sheet`         | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | `button`                                                            |
| `agent-plan`           | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `agent-run`            | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `alert-dialog`         | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `dialog`, `button`                                                  |
| `alert`                | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | —                                                                   |
| `animated-button`      | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `approval-request`     | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `aspect-ratio`         | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `audio-player`         | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `aurora`               | ui    | HTML, CSS     | Bootstrap CSS             | `button`                                                            |
| `autocomplete`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `avatar`               | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `badge`                | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `border-beam`          | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `breadcrumb`           | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `button-group`         | ui    | HTML, CSS     | Bootstrap CSS             | `button`                                                            |
| `button`               | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `calendar`             | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `card`                 | ui    | HTML, CSS     | Bootstrap CSS             | `button`                                                            |
| `carousel`             | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | —                                                                   |
| `cart`                 | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `sheet`, `button`, `product-card`                                   |
| `chart`                | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `checkbox-group`       | ui    | HTML, CSS, JS | Bootstrap CSS             | `checkbox`                                                          |
| `checkbox`             | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `choropleth`           | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`, `select`                                                   |
| `close-button`         | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `code-block`           | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `collapsible`          | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | `button`                                                            |
| `color-area`           | ui    | HTML, CSS, JS | Bootstrap CSS             | `color-slider`, `label`, `input`                                    |
| `color-picker`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `color-slider`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `combobox`             | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `command`              | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `kbd`, `button`                                                     |
| `confetti`             | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `context-menu`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `dropdown`                                                          |
| `conversation`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `code-block`                                                        |
| `data-table`           | ui    | HTML, CSS, JS | Bootstrap CSS             | `table`, `input`, `button`, `checkbox`                              |
| `date-field`           | ui    | HTML, CSS     | Bootstrap CSS             | `label`, `input`                                                    |
| `date-input`           | ui    | HTML, CSS, JS | Bootstrap CSS             | `field`, `label`, `input`                                           |
| `date-picker`          | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `calendar`, `button`, `label`                                       |
| `date-range-input`     | ui    | HTML, CSS, JS | Bootstrap CSS             | `date-input`, `label`                                               |
| `date-range-picker`    | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `calendar`, `button`, `label`                                       |
| `delivery-tracker`     | ui    | HTML, CSS, JS | Bootstrap CSS             | `avatar`, `button`, `location-pin`                                  |
| `dialog`               | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `button`                                                            |
| `drawer`               | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | `button`, `input`                                                   |
| `dropdown`             | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | `button`                                                            |
| `dropzone`             | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `empty`                | ui    | HTML, CSS     | Bootstrap CSS             | `button`                                                            |
| `experience-timeline`  | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `feedback`             | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`, `input`, `textarea`, `checkbox`                           |
| `field`                | ui    | HTML, CSS     | Bootstrap CSS             | `input`, `select`, `switch`, `label`                                |
| `file-manager`         | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `dropzone`, `breadcrumb`, `input`, `checkbox`, `dropdown`, `button` |
| `filter-bar`           | ui    | HTML, CSS, JS | Bootstrap CSS             | `input`, `checkbox`, `radio-group`, `button`, `table`               |
| `flow-builder`         | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `form`                 | ui    | HTML, CSS, JS | Bootstrap CSS             | `field`, `label`, `input`, `select`, `checkbox`, `button`           |
| `funnel`               | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `glow-card`            | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `gradient-text`        | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `grouped-list`         | ui    | HTML, CSS     | Bootstrap CSS             | `switch`                                                            |
| `heatmap`              | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `hover-card`           | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `avatar`                                                            |
| `icon-button`          | ui    | HTML, CSS     | Bootstrap CSS             | `button`                                                            |
| `image`                | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `input-group`          | ui    | HTML, CSS     | Bootstrap CSS             | `button`, `label`                                                   |
| `input-otp`            | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `input`                | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `item`                 | ui    | HTML, CSS     | Bootstrap CSS             | `button`, `avatar`                                                  |
| `kanban`               | ui    | HTML, CSS, JS | Bootstrap CSS             | `avatar`, `button`, `textarea`                                      |
| `kbd`                  | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `label`                | ui    | HTML, CSS     | Bootstrap CSS             | `input`                                                             |
| `large-title`          | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `link`                 | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `listbox`              | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `loader`               | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `location-pin`         | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `map-embed`            | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `marquee`              | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `mcp-servers`          | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`, `switch`                                                  |
| `menubar`              | ui    | HTML, CSS, JS | Bootstrap CSS             | `dropdown`                                                          |
| `meter`                | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `modal`                | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `dialog`, `button`, `input`                                         |
| `navigation-menu`      | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | —                                                                   |
| `notification-center`  | ui    | HTML, CSS, JS | Bootstrap CSS             | `avatar`, `button`, `timeline`                                      |
| `number-field`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`, `input`                                                    |
| `number-ticker`        | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `onboarding-checklist` | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`, `progress`                                                |
| `pagination`           | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `password-strength`    | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`, `input`                                                    |
| `payment-card`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `input`, `button`                                                   |
| `popover`              | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `button`                                                            |
| `product-card`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `rating`, `button`                                                  |
| `progress-circle`      | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `progress`             | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `prompt-input`         | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `radio-group`          | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `range-slider`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `rating`               | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `recent-purchase`      | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `resizable`            | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `route-tracker`        | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`, `location-pin`                                            |
| `scroll-area`          | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `scroll-reveal`        | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `scroll-shadow`        | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `search-field`         | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `segmented-control`    | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `select`               | ui    | HTML, CSS     | Bootstrap CSS             | `input`                                                             |
| `separator`            | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `share-card`           | ui    | HTML, CSS, JS | Bootstrap CSS             | `input`, `button`                                                   |
| `sheet`                | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | `button`, `input`                                                   |
| `sidebar`              | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `avatar`                                                            |
| `signature-pad`        | ui    | HTML, CSS, JS | Bootstrap CSS             | `input`, `button`                                                   |
| `skeleton`             | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `slider`               | ui    | HTML, CSS, JS | Bootstrap CSS             | `label`                                                             |
| `snippet`              | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `social-actions`       | ui    | HTML, CSS, JS | Bootstrap CSS             | `avatar`, `button`                                                  |
| `sparkline`            | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `spinner`              | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `spotlight`            | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `stepper`              | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`, `input`                                                   |
| `success-state`        | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `swipe-actions`        | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `switch`               | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `tab-bar`              | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `table`                | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `tabs`                 | ui    | HTML, CSS     | Bootstrap CSS + JS bundle | —                                                                   |
| `tag-group`            | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `textarea`             | ui    | HTML, CSS     | Bootstrap CSS             | `input`                                                             |
| `timeline`             | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `toast`                | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `button`                                                            |
| `toaster`              | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `toggle-group`         | ui    | HTML, CSS     | Bootstrap CSS             | `toggle`                                                            |
| `toggle`               | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `token-usage`          | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `tool-call`            | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `toolbar`              | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `tooltip`              | ui    | HTML, CSS, JS | Bootstrap CSS + JS bundle | `button`                                                            |
| `tour`                 | ui    | HTML, CSS, JS | Bootstrap CSS             | `button`                                                            |
| `tree`                 | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `typography`           | ui    | HTML, CSS     | Bootstrap CSS             | —                                                                   |
| `user`                 | ui    | HTML, CSS     | Bootstrap CSS             | `avatar`                                                            |
| `variant-picker`       | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |
| `video-player`         | ui    | HTML, CSS, JS | Bootstrap CSS             | —                                                                   |

Each component lives in `packages/registry/components/<name>/` with a
`README.md` (usage, accessibility, API) and a `preview.html` you can open
directly in a browser.

### Blocks and templates

Blocks are larger sections built from components; templates are complete
pages. `bootcn add` installs the components a block or template uses.

| Item                   | Type     | Files                | Requires                  | Depends on                                                                                                                                                                                                                                                                                                 |
| ---------------------- | -------- | -------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activity-feed`        | block    | HTML, CSS            | Bootstrap CSS             | `card`, `avatar`                                                                                                                                                                                                                                                                                           |
| `agent-session`        | block    | HTML, CSS, JS        | Bootstrap CSS             | `agent-run`, `tool-call`, `approval-request`, `agent-plan`, `token-usage`, `button`                                                                                                                                                                                                                        |
| `ai-chat`              | block    | HTML, CSS, JS        | Bootstrap CSS             | `conversation`, `prompt-input`, `button`                                                                                                                                                                                                                                                                   |
| `api-keys`             | block    | HTML, CSS, JS        | Bootstrap CSS + JS bundle | `button`, `badge`, `table`, `input`, `select`, `dialog`, `modal`, `alert-dialog`                                                                                                                                                                                                                           |
| `app-navbar`           | block    | HTML, CSS            | Bootstrap CSS + JS bundle | `user-menu`, `input`                                                                                                                                                                                                                                                                                       |
| `app-sidebar`          | block    | HTML, CSS            | Bootstrap CSS + JS bundle | `button`, `badge`, `avatar`                                                                                                                                                                                                                                                                                |
| `blog-article`         | block    | HTML, CSS, JS        | Bootstrap CSS             | `button`, `badge`, `avatar`, `typography`, `blog-list`                                                                                                                                                                                                                                                     |
| `blog-list`            | block    | HTML, CSS, JS        | Bootstrap CSS             | `button`, `badge`, `avatar`                                                                                                                                                                                                                                                                                |
| `booking`              | block    | HTML, CSS, JS        | Bootstrap CSS             | `calendar`, `card`, `button`                                                                                                                                                                                                                                                                               |
| `call-to-action`       | block    | HTML, CSS            | Bootstrap CSS             | `button`                                                                                                                                                                                                                                                                                                   |
| `chart-area`           | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chart-bar-horizontal` | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chart-bar-stacked`    | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chart-bar`            | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chart-line`           | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chart-pie`            | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chart-radar`          | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chart-radial`         | block    | HTML, CSS            | Bootstrap CSS             | `chart`, `card`                                                                                                                                                                                                                                                                                            |
| `chat`                 | block    | HTML, CSS, JS        | Bootstrap CSS             | `avatar`                                                                                                                                                                                                                                                                                                   |
| `checkout`             | block    | HTML, CSS, JS        | Bootstrap CSS             | `product-card`, `success-state`, `confetti`, `input`, `select`, `checkbox`, `button`                                                                                                                                                                                                                       |
| `email-digest`         | block    | HTML                 | —                         | —                                                                                                                                                                                                                                                                                                          |
| `email-inbox`          | block    | HTML, CSS, JS        | Bootstrap CSS             | `button`, `checkbox`, `input`, `textarea`, `kbd`                                                                                                                                                                                                                                                           |
| `email-invoice`        | block    | HTML                 | —                         | —                                                                                                                                                                                                                                                                                                          |
| `email-receipt`        | block    | HTML                 | —                         | —                                                                                                                                                                                                                                                                                                          |
| `email-reset-password` | block    | HTML                 | —                         | —                                                                                                                                                                                                                                                                                                          |
| `email-verify`         | block    | HTML                 | —                         | —                                                                                                                                                                                                                                                                                                          |
| `email-welcome`        | block    | HTML                 | —                         | —                                                                                                                                                                                                                                                                                                          |
| `event-calendar`       | block    | HTML, CSS, JS        | Bootstrap CSS             | `button`, `input`, `select`, `checkbox`, `textarea`                                                                                                                                                                                                                                                        |
| `faq-section`          | block    | HTML, CSS            | Bootstrap CSS + JS bundle | `accordion`                                                                                                                                                                                                                                                                                                |
| `feature-grid`         | block    | HTML, CSS            | Bootstrap CSS             | —                                                                                                                                                                                                                                                                                                          |
| `forgot-password-card` | block    | HTML, CSS            | Bootstrap CSS             | `card`, `input`, `button`                                                                                                                                                                                                                                                                                  |
| `hero-section`         | block    | HTML, CSS            | Bootstrap CSS             | `button`, `badge`                                                                                                                                                                                                                                                                                          |
| `invoice`              | block    | HTML, CSS, JS        | Bootstrap CSS             | `button`, `badge`, `table`                                                                                                                                                                                                                                                                                 |
| `location-card`        | block    | HTML, CSS            | Bootstrap CSS             | `map-embed`, `card`, `button`                                                                                                                                                                                                                                                                              |
| `login-card`           | block    | HTML, CSS            | Bootstrap CSS             | `card`, `input`, `checkbox`, `button`                                                                                                                                                                                                                                                                      |
| `login-image`          | block    | HTML, CSS            | Bootstrap CSS             | `card`, `input`, `button`                                                                                                                                                                                                                                                                                  |
| `login-magic-link`     | block    | HTML, CSS            | Bootstrap CSS             | `card`, `input`, `button`, `label`                                                                                                                                                                                                                                                                         |
| `login-otp`            | block    | HTML, CSS            | Bootstrap CSS             | `card`, `input-otp`, `button`, `label`                                                                                                                                                                                                                                                                     |
| `login-split`          | block    | HTML, CSS            | Bootstrap CSS             | `input`, `checkbox`, `button`                                                                                                                                                                                                                                                                              |
| `login-sso`            | block    | HTML, CSS            | Bootstrap CSS             | `card`, `input`, `button`, `separator`                                                                                                                                                                                                                                                                     |
| `logo-cloud`           | block    | HTML, CSS            | Bootstrap CSS             | —                                                                                                                                                                                                                                                                                                          |
| `logo-marquee`         | block    | HTML, CSS            | Bootstrap CSS             | `marquee`                                                                                                                                                                                                                                                                                                  |
| `onboarding-flow`      | block    | HTML, CSS            | Bootstrap CSS             | `stepper`, `success-state`, `confetti`, `input`, `select`, `textarea`, `button`                                                                                                                                                                                                                            |
| `page-header`          | block    | HTML, CSS            | Bootstrap CSS             | `button`                                                                                                                                                                                                                                                                                                   |
| `payment-methods`      | block    | HTML, CSS, JS        | Bootstrap CSS + JS bundle | `payment-card`, `badge`, `button`, `input`, `dialog`, `modal`, `alert-dialog`                                                                                                                                                                                                                              |
| `pricing-table`        | block    | HTML, CSS            | Bootstrap CSS             | `button`, `badge`                                                                                                                                                                                                                                                                                          |
| `product-detail`       | block    | HTML, CSS, JS        | Bootstrap CSS             | `product-card`, `rating`, `variant-picker`, `cart`, `breadcrumb`, `input`, `button`                                                                                                                                                                                                                        |
| `product-listing`      | block    | HTML, CSS, JS        | Bootstrap CSS + JS bundle | `product-card`, `rating`, `button`, `input`, `select`, `checkbox`, `radio-group`, `sheet`                                                                                                                                                                                                                  |
| `reviews`              | block    | HTML, CSS, JS        | Bootstrap CSS             | `button`, `avatar`, `rating`, `input`, `textarea`, `select`                                                                                                                                                                                                                                                |
| `sidebar-floating`     | block    | HTML, CSS            | Bootstrap CSS             | —                                                                                                                                                                                                                                                                                                          |
| `sidebar-groups`       | block    | HTML, CSS            | Bootstrap CSS + JS bundle | `dropdown`, `input`, `user-menu`, `button`                                                                                                                                                                                                                                                                 |
| `sidebar-inset`        | block    | HTML, CSS            | Bootstrap CSS + JS bundle | `sidebar`                                                                                                                                                                                                                                                                                                  |
| `sidebar-rail`         | block    | HTML, CSS            | Bootstrap CSS             | —                                                                                                                                                                                                                                                                                                          |
| `signup-card`          | block    | HTML, CSS            | Bootstrap CSS             | `card`, `input`, `checkbox`, `button`                                                                                                                                                                                                                                                                      |
| `signup-split`         | block    | HTML, CSS            | Bootstrap CSS             | `input`, `checkbox`, `button`                                                                                                                                                                                                                                                                              |
| `site-footer`          | block    | HTML, CSS            | Bootstrap CSS             | `input`, `button`                                                                                                                                                                                                                                                                                          |
| `site-header`          | block    | HTML, CSS, JS        | Bootstrap CSS + JS bundle | `button`                                                                                                                                                                                                                                                                                                   |
| `stats-cards`          | block    | HTML, CSS            | Bootstrap CSS             | —                                                                                                                                                                                                                                                                                                          |
| `testimonials`         | block    | HTML, CSS            | Bootstrap CSS             | `avatar`                                                                                                                                                                                                                                                                                                   |
| `traffic-overview`     | block    | HTML, CSS            | Bootstrap CSS             | `sparkline`, `funnel`, `heatmap`, `card`                                                                                                                                                                                                                                                                   |
| `transactions-table`   | block    | HTML, CSS            | Bootstrap CSS             | `card`, `badge`, `button`, `input`                                                                                                                                                                                                                                                                         |
| `user-menu`            | block    | HTML, CSS            | Bootstrap CSS + JS bundle | `dropdown`, `avatar`                                                                                                                                                                                                                                                                                       |
| `admin-dashboard`      | template | page (HTML), CSS, JS | Bootstrap CSS + JS bundle | `app-sidebar`, `user-menu`, `page-header`, `stats-cards`, `activity-feed`, `transactions-table`                                                                                                                                                                                                            |
| `analytics-dashboard`  | template | page (HTML), CSS, JS | Bootstrap CSS + JS bundle | `sidebar`, `breadcrumb`, `date-picker`, `stats-cards`, `chart-area`, `chart-pie`, `chart-bar`, `chart-radial`, `data-table`, `button`                                                                                                                                                                      |
| `crm`                  | template | page (HTML), CSS, JS | Bootstrap CSS + JS bundle | `button`, `badge`, `avatar`, `input`, `textarea`, `select`, `checkbox`, `radio-group`, `table`, `dialog`, `modal`, `kanban`, `timeline`, `filter-bar`, `notification-center`                                                                                                                               |
| `ecommerce`            | template | page (HTML), CSS, JS | Bootstrap CSS + JS bundle | `button`, `badge`, `breadcrumb`, `input`, `select`, `checkbox`, `radio-group`, `sheet`, `rating`, `variant-picker`, `product-card`, `cart`, `confetti`, `success-state`, `product-listing`, `product-detail`, `checkout`                                                                                   |
| `landing-page`         | template | page (HTML), CSS, JS | Bootstrap CSS + JS bundle | `site-header`, `hero-section`, `logo-cloud`, `feature-grid`, `testimonials`, `pricing-table`, `faq-section`, `call-to-action`, `site-footer`, `button`                                                                                                                                                     |
| `saas`                 | template | page (HTML), CSS, JS | Bootstrap CSS + JS bundle | `site-header`, `pricing-table`, `faq-section`, `call-to-action`, `site-footer`, `blog-list`, `blog-article`, `app-sidebar`, `user-menu`, `activity-feed`, `onboarding-checklist`, `meter`, `payment-methods`, `table`, `dialog`, `radio-group`, `card`, `badge`, `avatar`, `button`, `input`, `typography` |
| `settings-page`        | template | page (HTML), CSS, JS | Bootstrap CSS + JS bundle | `card`, `avatar`, `field`, `input`, `textarea`, `button`, `form`, `checkbox-group`, `switch`, `table`, `badge`, `alert-dialog`                                                                                                                                                                             |

A template is installed as a page (`registry:page`) at the project root, or
under `paths.pages` in `bootcn.json` (`public/` for PHP projects with a
`public/` folder). Its links use placeholders such as `{{bootcn:css}}`, which
the CLI replaces with the path from the page to your asset folders. Templates
need `bootcn` 0.2.0 or newer.

## Development

Requirements: Node.js >= 20, pnpm 11, and PHP 8+ (optional; only for the
native PHP end-to-end test).

```bash
pnpm install
pnpm build          # builds the registry (packages/registry/dist), the CLI and the docs
pnpm test           # unit tests (registry tooling + CLI)
pnpm test:e2e       # builds, then runs Playwright component and install tests
pnpm test:docs      # builds the Pages site (_site) and tests the docs in a browser
pnpm --filter @bootcn/docs dev   # docs site with live reload
```

First run of the browser tests needs Playwright's Chromium:

```bash
pnpm exec playwright install chromium
```

### Run your local build of the CLI

Run the built file with Node. It installs from the hosted registry by default;
pass `--registry packages/registry/dist` to use your local registry build.

```bash
node packages/cli/dist/index.js init --cwd ../my-site
node packages/cli/dist/index.js add button dialog --cwd ../my-site
node packages/cli/dist/index.js list --cwd ../my-site
node packages/cli/dist/index.js info dialog --cwd ../my-site
```

### CLI reference

| Command           | What it does                                             |
| ----------------- | -------------------------------------------------------- |
| `init`            | Create `bootcn.json`, the directories and install tokens |
| `add <names...>`  | Install items and their registry dependencies            |
| `list`            | List registry items, marking the installed ones          |
| `info <name>`     | Show an item's files, dependencies and requirements      |
| `diff [names...]` | Compare installed files with the registry (read-only)    |

| Flag                       | Meaning                                               |
| -------------------------- | ----------------------------------------------------- |
| `--cwd <path>`             | Project directory (default: current directory)        |
| `--registry <url-or-path>` | Registry `https://` URL or local directory            |
| `-y, --yes`                | Never prompt; accept defaults; **skip** changed files |
| `--overwrite`              | Replace files that differ from the registry           |
| `--dry-run`                | Show the plan, write nothing                          |
| `--verbose`                | Show stack traces on errors                           |

Exit codes: `0` success, `1` user or configuration error, `2` registry or
network error, `3` partial install.

### `bootcn.json`

```json
{
  "$schema": "https://bootcn.dev/schema/config.schema.json",
  "registry": "https://bootcn.dev",
  "style": "default",
  "bootstrap": "5.3",
  "paths": {
    "components": "components/ui",
    "css": "assets/css",
    "js": "assets/js",
    "lib": "assets/js/lib"
  }
}
```

Paths are relative to the project root. For PHP projects with a `public/`
directory, `init` proposes `public/assets/...` for CSS and JavaScript.

### Hosted registry

The registry is published to GitHub Pages by
[`deploy-registry.yml`](.github/workflows/deploy-registry.yml) whenever
`packages/registry` changes on `main`:

| URL                                | Contents                        |
| ---------------------------------- | ------------------------------- |
| `https://bootcn.dev/`              | Latest registry (`main`)        |
| `https://bootcn.dev/v/<version>`   | A frozen version, never changes |
| `https://bootcn.dev/versions.json` | `{ latest, versions }`          |

To pin a project to a version, set `"registry"` in `bootcn.json` to its
`/v/<version>` URL. To publish a version, bump `version` in
`packages/registry/registry.json` and push a `registry-v<version>` tag; every
deploy rebuilds each tagged version from its own sources (`pnpm site:build`).
After deploying, the workflow installs `button` and `dialog` from the live site
with the CLI's default URL.

## Repository layout

```text
apps/
  docs/                Documentation site (VitePress), generated from the registry
packages/
  cli/                 Node.js + TypeScript CLI (bin: bootcn)
  registry/
    components/        Component source: html, css, js, preview, README, manifest
    themes/tokens/     Shared design tokens (registry:theme)
    schema/            JSON Schemas: registry item, bootcn.json, built index
    tooling/           Registry validation and build (development only)
    CONVENTIONS.md     Naming, CSS, JavaScript and accessibility rules
examples/
  plain-html/          Static page fixture
  native-php/          PHP fixture (header/footer includes)
  vite/                Vite fixture (bundles the installed CSS/JS)
scripts/               registry:validate and registry:build entry points
tests/
  components/          Playwright + axe tests for every preview
  e2e/                 Install-and-run tests over the examples
```

The registry is the single source of truth: `pnpm registry:build` writes
`packages/registry/dist/index.json` and `dist/r/<name>.json` (with file
contents inlined), which the CLI reads. Previews load the same source files.

## Known limitations

- The registry is on a GitHub Pages URL until a custom domain is set up.
- No `doctor` or `update` commands. `diff` compares with the current registry
  only; installed versions are not recorded.
- Plain HTML projects must copy the markup from `components/ui/*.html` into
  their pages by hand (PHP can `include` it).
- CI runs the browser tests on Chromium, Firefox and WebKit; locally only
  Chromium runs unless `PW_ALL_BROWSERS=1` (after `pnpm exec playwright install`).
  Edge is covered through Chromium only.
- Dark mode and contrast are checked by axe on every preview (whole page in
  dark mode), not by visual regression tests.
- No searchable multi-select, date picker, data table or command palette yet.
- `bootcn` 0.1.x cannot read registry 0.3.0's index (it does not know the
  `registry:page` file type); use `npx bootcn@latest`, or pin the registry to
  `/v/0.2.0`. From this version on, the index accepts new file types.

## License

MIT © George Tsiros. See [LICENSE](LICENSE).
