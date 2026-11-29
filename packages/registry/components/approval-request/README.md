# Approval request

A card that asks a person to approve what an AI agent wants to do: the action, its risk and details, an expiry, and Approve, Always allow or Deny.

## Usage

Show it when your agent pauses for a person (a "human in the loop" step).
Fill the title, details and expiry from the agent's pending tool call, and
mark risky actions with `data-risk="high"`: the card turns red-tinted and the
warning line says what can't be undone. Remove buttons you don't offer (for
example Always allow).

```js
document.addEventListener('bootcn:approval:decide', async (event) => {
  event.preventDefault(); // wait for the server
  const card = event.target;
  await fetch('/agent/approve', { method: 'POST', body: event.detail.decision });
  Bootcn.approval.setStatus(card, event.detail.decision === 'deny' ? 'denied' : 'approved');
});
```

## JavaScript API

- `data-bootcn-approval` on the card; buttons with
  `data-bootcn-approval-action="once" | "always" | "deny"`; the outcome line
  `data-bootcn-approval-result` (a status region).
- Event `bootcn:approval:decide` (bubbles, cancelable), `detail.decision`:
  `'once'`, `'always'` or `'deny'`. Not cancelled, the card shows the outcome
  at once.
- `Bootcn.approval.setStatus(card, status, message?)`: `'pending'`,
  `'approved'`, `'always'`, `'denied'` or `'expired'` (for example when the
  request times out). Decided cards hide the buttons and the expiry.
- Texts: `approval.approved`, `approval.always`, `approval.denied`,
  `approval.expired` in `window.Bootcn.messages`.

## Accessibility

- An `<article>` named by its title and described by its description.
- After a decision the buttons go away, so focus moves to the outcome, which
  is also announced (`role="status"`).
- Risk is said in words (the warning line), not by colour alone.

## Dependencies

- Bootstrap 5.3+ CSS and `themes/tokens/tokens.css`.
- Button (`button.css`).
