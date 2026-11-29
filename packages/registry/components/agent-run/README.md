# Agent run

A timeline of what an AI agent does in a run: thoughts, tool calls, messages and waits, live as they happen, with a Stop button.

## Usage

Render the steps you already have on the server, then add steps as your
agent streams events:

```js
const run = document.querySelector('[data-bootcn-agent-run]');
const step = Bootcn.agentRun.addStep(run, { kind: 'tool', title: 'Looked up the order' });
// later
Bootcn.agentRun.updateStep(step, { status: 'done', time: '0.8 s', detail: 'Found #10482' });
Bootcn.agentRun.setStatus(run, 'done', '18 s');
```

A step can hold other components, such as a Tool call or an Approval
request: put them in its `.bootcn-agent-run__content`.

## JavaScript API

- `data-bootcn-agent-run` with `data-status`; the list
  `data-bootcn-agent-run-steps`; a `<template data-bootcn-agent-run-template>`
  for new steps; `data-bootcn-agent-run-state` and `data-bootcn-agent-run-time`
  in the header; the Stop button `data-bootcn-agent-run-stop`.
- Steps: `data-kind="thought" | "tool" | "message" | "waiting"` (the icon)
  and `data-status="running" | "done" | "failed" | "pending"`.
- `addStep(run, { kind, title, detail, status, time })` returns the new
  `<li>`; text is never parsed as HTML. `updateStep(step, {...})`.
- `setStatus(run, 'running' | 'done' | 'failed' | 'stopped', time?)`: when
  the run ends, steps still running are closed and the Stop button goes.
- Event `bootcn:agent-run:stop` (bubbles, cancelable): stop the run on your
  server; not cancelled, the run shows Stopped at once.
- Texts: `agentRun.running`, `agentRun.done`, `agentRun.failed`,
  `agentRun.stopped`, `agentRun.step.done` and the other step states,
  `agentRun.stepFailed`.

## Accessibility

- An ordered list: screen readers hear the number of steps and each step's
  state ("Done:", "In progress:") before its title.
- New steps and the end of the run are announced in a status region.
- After Stop, focus moves to the run's title.
- The pulse on the running step stops under reduced motion.

## Dependencies

- Bootstrap 5.3+ CSS and `themes/tokens/tokens.css`.
- Button (`button.css`).
