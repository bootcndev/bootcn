(function () {
  'use strict';

  // Demo wiring for the agent session: when the refund is approved it plays
  // the rest of the run (the refund, the reply), updating the timeline, the
  // plan and the usage. Remove data-demo and drive the same APIs from your
  // agent's events instead (see the README).
  const ns = (window.Bootcn = window.Bootcn || {});
  if (ns.agentSession) return; // already loaded: idempotent

  const ROOT = '[data-bootcn-agent-session]';
  let listening = false;

  function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  async function play(session, approved) {
    const api = window.Bootcn;
    const run = session.querySelector('[data-bootcn-agent-run]');
    const plan = session.querySelector('[data-bootcn-plan]');
    const usage = session.querySelector('[data-bootcn-usage]');
    if (!run || !plan || !usage || !api.agentRun || !api.plan || !api.usage) return;
    const waiting = run.querySelector('.bootcn-agent-run__step[data-kind="waiting"]');

    if (!approved) {
      if (waiting) api.agentRun.updateStep(waiting, { status: 'failed', title: 'Refund denied' });
      api.plan.setStep(plan, 2, 'failed');
      api.plan.setStep(plan, 3, 'skipped');
      const reply = api.agentRun.addStep(run, {
        kind: 'message',
        title: 'Replying to the customer',
      });
      await wait(900);
      api.agentRun.updateStep(reply, {
        status: 'done',
        time: '0.9 s',
        detail: 'Told the customer a person will review the order.',
      });
      api.plan.setStep(plan, 4, 'done');
      api.agentRun.setStatus(run, 'done', '16 s');
      return;
    }

    if (waiting) api.agentRun.updateStep(waiting, { status: 'done', title: 'Approved' });
    api.plan.setStep(plan, 2, 'done');
    api.plan.setStep(plan, 3, 'active');
    const refund = api.agentRun.addStep(run, { kind: 'tool', title: 'Refunding €240.00' });
    await wait(1200);
    api.agentRun.updateStep(refund, {
      status: 'done',
      title: 'Refunded €240.00',
      detail: 'payments.refund: refund re_3Q8 created.',
      time: '1.2 s',
    });
    api.plan.setStep(plan, 3, 'done');
    api.plan.setStep(plan, 4, 'active');
    api.usage.set(usage, { input: 38900, output: 11200 });
    const reply = api.agentRun.addStep(run, { kind: 'message', title: 'Replying to the customer' });
    await wait(900);
    api.agentRun.updateStep(reply, {
      status: 'done',
      time: '0.9 s',
      detail: 'Sorry about the damaged parcel: your €240.00 refund is on its way.',
    });
    api.plan.setStep(plan, 4, 'done');
    api.usage.set(usage, { output: 12100, cost: 0.51 });
    api.agentRun.setStatus(run, 'done', '19 s');
  }

  function onDecide(event) {
    const session = event.target.closest(ROOT);
    if (!session || !session.hasAttribute('data-demo')) return;
    play(session, event.detail.decision !== 'deny');
  }

  function onStop(event) {
    const session = event.target.closest(ROOT);
    if (!session) return;
    const approval = session.querySelector('[data-bootcn-approval]');
    if (approval && approval.getAttribute('data-status') === 'pending' && window.Bootcn.approval) {
      window.Bootcn.approval.setStatus(approval, 'expired', 'The run was stopped.');
    }
  }

  function init() {
    if (listening) return;
    document.addEventListener('bootcn:approval:decide', onDecide);
    document.addEventListener('bootcn:agent-run:stop', onStop);
    listening = true;
  }

  function destroy() {
    if (!listening) return;
    document.removeEventListener('bootcn:approval:decide', onDecide);
    document.removeEventListener('bootcn:agent-run:stop', onStop);
    listening = false;
  }

  ns.agentSession = { init: init, destroy: destroy };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
