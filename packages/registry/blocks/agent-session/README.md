# Agent session

An AI agent at work: the run timeline with its tool calls and an approval request, next to the plan and the token usage. Approving plays the rest of the run.

## Usage

With `data-demo`, approving or denying the refund plays the rest of the run
so you can see the pieces move together. For your app, remove `data-demo`
and drive the same APIs from your agent's events, for example from a
server-sent events stream:

```js
const session = document.querySelector('[data-bootcn-agent-session]');
const run = session.querySelector('[data-bootcn-agent-run]');
const plan = session.querySelector('[data-bootcn-plan]');
const usage = session.querySelector('[data-bootcn-usage]');
const steps = new Map();

new EventSource('/agent/runs/2841/events').addEventListener('message', (message) => {
  const event = JSON.parse(message.data);
  if (event.type === 'step') steps.set(event.id, Bootcn.agentRun.addStep(run, event));
  if (event.type === 'step-update') Bootcn.agentRun.updateStep(steps.get(event.id), event);
  if (event.type === 'plan') Bootcn.plan.setStep(plan, event.index, event.status);
  if (event.type === 'usage') Bootcn.usage.set(usage, event.usage);
  if (event.type === 'end') Bootcn.agentRun.setStatus(run, event.status, event.time);
});

document.addEventListener('bootcn:approval:decide', (event) => {
  fetch('/agent/runs/2841/approval', { method: 'POST', body: event.detail.decision });
});
```

Stopping the run marks a pending approval as expired.

## Pieces

Agent run, Tool call, Approval request, Agent plan and Token usage: each
has its own page with its API. The MCP servers component fits a settings
page next to it.

## Accessibility

- The run and its steps are announced as they change; the plan and usage
  are in a labelled `<aside>`.
- See each component for its keyboard and screen reader details.

## Dependencies

- Bootstrap 5.3+ CSS and `themes/tokens/tokens.css`.
- The components above and Button.
