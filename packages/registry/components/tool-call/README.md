# Tool call

A collapsible row for each tool an AI agent calls: name, a one-line summary, running, done or failed, the time it took, and its input and output.

## Usage

Add a row when your agent starts a tool, then update it when the result
comes back:

```js
const call = document.querySelector('#refund-call');
Bootcn.toolCall.update(call, {
  status: 'done',
  summary: 'Refunded €240.00',
  duration: 1240,
  output: JSON.stringify(result, null, 2),
});
```

Put rows in an Agent run step, or list them in a `.bootcn-tool-call-list`.

## JavaScript API

- `data-bootcn-tool-call` with `data-status="running" | "done" | "failed"`.
  The header is a button with `aria-expanded` and `aria-controls` pointing to
  the body (input and output).
- `Bootcn.toolCall.update(row, { status, summary, output, duration })`:
  `output` and `summary` are text (never parsed as HTML), `duration` in
  milliseconds ("0.8 s", "12 s", "1 min 5 s").
- `Bootcn.toolCall.toggle(row, open?)` opens or closes the details.
- Texts: `toolCall.running`, `toolCall.done`, `toolCall.failed`.

## Accessibility

- The status is in the button's name as text ("Running", "Done", "Failed"),
  not only as an icon.
- Input and output are focusable, scrollable `<pre>` blocks.
- The spinner slows down under reduced motion.

## Dependencies

- Bootstrap 5.3+ CSS and `themes/tokens/tokens.css`.
