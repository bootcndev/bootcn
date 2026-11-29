(function () {
  'use strict';

  const ns = (window.Bootcn = window.Bootcn || {});
  if (ns.agentRun) return; // already loaded: idempotent

  // Messages: override them for your language with window.Bootcn.messages
  // (see the Translations guide).
  function t(key, fallback, vars) {
    const custom = window.Bootcn && window.Bootcn.messages && window.Bootcn.messages[key];
    let text = typeof custom === 'string' ? custom : fallback;
    Object.keys(vars || {}).forEach(function (name) {
      text = text.split('{' + name + '}').join(String(vars[name]));
    });
    return text;
  }

  const ROOT = '[data-bootcn-agent-run]';
  const STEP_STATES = {
    done: () => t('agentRun.step.done', 'Done:'),
    running: () => t('agentRun.step.running', 'In progress:'),
    failed: () => t('agentRun.step.failed', 'Failed:'),
    pending: () => t('agentRun.step.pending', 'To do:'),
  };
  const STATES = {
    running: () => t('agentRun.running', 'Running'),
    done: () => t('agentRun.done', 'Done'),
    failed: () => t('agentRun.failed', 'Failed'),
    stopped: () => t('agentRun.stopped', 'Stopped'),
  };
  let listening = false;

  function announce(root, message) {
    const region = root.querySelector('[data-bootcn-agent-run-announce]');
    if (!region) return;
    // Clear first, so the same text is announced again.
    region.textContent = '';
    window.setTimeout(() => {
      region.textContent = message;
    }, 50);
  }

  function fill(step, options) {
    if (options.kind) step.setAttribute('data-kind', options.kind);
    if (options.status) {
      step.setAttribute('data-status', options.status);
      const state = step.querySelector('[data-bootcn-agent-run-step-state]');
      if (state && STEP_STATES[options.status]) state.textContent = STEP_STATES[options.status]();
    }
    const title = step.querySelector('.bootcn-agent-run__step-title');
    const detail = step.querySelector('.bootcn-agent-run__detail');
    const time = step.querySelector('.bootcn-agent-run__time');
    if (typeof options.title === 'string' && title) title.textContent = options.title;
    if (typeof options.detail === 'string' && detail) detail.textContent = options.detail;
    if (typeof options.time === 'string' && time) time.textContent = options.time;
  }

  /**
   * Adds a step: { kind: 'thought' | 'tool' | 'message' | 'waiting',
   * title, detail, status: 'running' | 'done' | 'failed' | 'pending',
   * time }. Text is never parsed as HTML. Returns the new <li>.
   */
  function addStep(root, options) {
    const opts = options || {};
    const list = root.querySelector('[data-bootcn-agent-run-steps]');
    const template = root.querySelector('template[data-bootcn-agent-run-template]');
    if (!list || !template) return null;
    const step = template.content.firstElementChild.cloneNode(true);
    fill(step, Object.assign({ kind: 'thought', status: 'running' }, opts));
    list.appendChild(step);
    if (opts.title) announce(root, opts.title);
    return step;
  }

  /** Changes a step's status, title, detail or time. */
  function updateStep(step, options) {
    fill(step, options || {});
    const root = step.closest(ROOT);
    const opts = options || {};
    if (root && opts.status === 'failed') {
      const title = step.querySelector('.bootcn-agent-run__step-title');
      announce(
        root,
        t('agentRun.stepFailed', 'Failed: {title}', { title: title ? title.textContent : '' }),
      );
    }
  }

  /** The run's status: 'running', 'done', 'failed' or 'stopped'; time as text. */
  function setStatus(root, status, time) {
    root.setAttribute('data-status', status);
    const state = root.querySelector('[data-bootcn-agent-run-state]');
    if (state) state.textContent = STATES[status] ? STATES[status]() : status;
    if (typeof time === 'string') {
      const label = root.querySelector('[data-bootcn-agent-run-time]');
      if (label) label.textContent = time;
    }
    if (status !== 'running') {
      // A step left running when the run ends is not running any more.
      root.querySelectorAll('.bootcn-agent-run__step[data-status="running"]').forEach((step) => {
        fill(step, { status: status === 'done' ? 'done' : 'failed' });
      });
      announce(root, state ? state.textContent : status);
    }
  }

  function onClick(event) {
    const button = event.target.closest('[data-bootcn-agent-run-stop]');
    const root = button && button.closest(ROOT);
    if (!root || root.getAttribute('data-status') !== 'running') return;
    // Cancelable: call preventDefault() to stop the run on your server first.
    const proceed = root.dispatchEvent(
      new CustomEvent('bootcn:agent-run:stop', { bubbles: true, cancelable: true }),
    );
    if (!proceed) return;
    setStatus(root, 'stopped');
    // The Stop button is gone: move focus to the run's title.
    const title = root.querySelector('.bootcn-agent-run__title');
    if (title) {
      title.setAttribute('tabindex', '-1');
      title.focus();
    }
  }

  function init() {
    if (listening) return;
    document.addEventListener('click', onClick);
    listening = true;
  }

  function destroy() {
    if (!listening) return;
    document.removeEventListener('click', onClick);
    listening = false;
  }

  ns.agentRun = {
    init: init,
    destroy: destroy,
    addStep: addStep,
    updateStep: updateStep,
    setStatus: setStatus,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
