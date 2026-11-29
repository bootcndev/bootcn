# Agent plan

The steps an AI agent plans to take, with done, in progress, to do, failed and skipped, and a progress bar.

## Usage

Show the plan your agent writes before it starts, and update it as it
works:

```js
const plan = document.querySelector('[data-bootcn-plan]');
Bootcn.plan.setSteps(plan, [
  { text: 'Find the order', status: 'active' },
  { text: 'Refund €240.00' },
]);
Bootcn.plan.setStep(plan, 0, 'done');
Bootcn.plan.setStep(plan, 1, 'active');
```

## JavaScript API

- `data-bootcn-plan`; each `.bootcn-plan__step` has `data-status`: `done`,
  `active`, `pending`, `failed` or `skipped`. The active one has
  `aria-current="step"`.
- `setStep(plan, index, status)` (index from 0) updates the count ("2 of 5
  done"), the bar and announces the change.
- `setSteps(plan, [{ text, status }])` replaces the steps (text only).
- Texts: `plan.count` (`{done} of {total} done`), `plan.done`,
  `plan.active`, `plan.pending`, `plan.failed`, `plan.skipped`.

## Accessibility

- Each step says its state in words for screen readers ("Done:", "In
  progress:"); the marks and the bar are decoration.
- The spinning mark stops under reduced motion.

## Dependencies

- Bootstrap 5.3+ CSS and `themes/tokens/tokens.css`.
