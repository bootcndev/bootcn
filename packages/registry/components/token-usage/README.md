# Token usage

How much of the context window a conversation uses, split into input, output and cached tokens, with the cost.

## Usage

Set the numbers as data attributes; the script formats them for the page's
language ("48.2K") and draws the meter. Update them after each reply:

```js
Bootcn.usage.set(document.querySelector('[data-bootcn-usage]'), {
  input: 31400,
  output: 9600,
  cached: 7200,
  cost: 0.42,
});
```

Over 80% of the context window, the total turns red.

## JavaScript API

- `data-bootcn-usage` with `data-limit`, `data-input`, `data-output`,
  `data-cached`, `data-cost` and `data-currency` (ISO code, default USD).
- `Bootcn.usage.set(root, { input, output, cached, limit, cost, currency })`.
- Colours: `--bootcn-usage-input`, `--bootcn-usage-output`,
  `--bootcn-usage-cached` (chart colours by default).
- Texts: `usage.total` (`{used} of {limit} tokens`), `usage.meter`.

## Accessibility

- The bar is a `role="meter"` with the exact numbers and the percentage as
  its value text; the list below gives each part in words.
- Colour is never the only cue: each part is named.

## Dependencies

- Bootstrap 5.3+ CSS and `themes/tokens/tokens.css`.
