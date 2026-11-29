(function () {
  'use strict';

  const ns = (window.Bootcn = window.Bootcn || {});
  if (ns.toolCall) return; // already loaded: idempotent

  // Messages: override them for your language with window.Bootcn.messages
  // (see the Translations guide).
  function t(key, fallback) {
    const custom = window.Bootcn && window.Bootcn.messages && window.Bootcn.messages[key];
    return typeof custom === 'string' ? custom : fallback;
  }

  const ROOT = '[data-bootcn-tool-call]';
  const LABELS = {
    running: () => t('toolCall.running', 'Running'),
    done: () => t('toolCall.done', 'Done'),
    failed: () => t('toolCall.failed', 'Failed'),
  };
  let listening = false;

  /** "0.8 s", "12 s", "1 min 5 s" from milliseconds. */
  function duration(ms) {
    if (ms < 10000) return (Math.round(ms / 100) / 10).toLocaleString() + ' s';
    if (ms < 60000) return Math.round(ms / 1000) + ' s';
    const seconds = Math.round(ms / 1000);
    return Math.floor(seconds / 60) + ' min ' + (seconds % 60) + ' s';
  }

  /**
   * Updates a call: status 'running', 'done' or 'failed'; `output` (text,
   * never parsed as HTML), `summary` and `duration` (milliseconds) optional.
   */
  function update(root, options) {
    const opts = options || {};
    if (opts.status) {
      root.setAttribute('data-status', opts.status);
      const state = root.querySelector('[data-bootcn-tool-call-state]');
      if (state && LABELS[opts.status]) state.textContent = LABELS[opts.status]();
    }
    if (typeof opts.output === 'string') {
      const output = root.querySelector('[data-bootcn-tool-call-output]');
      if (output) {
        const code = output.querySelector('code') || output;
        code.textContent = opts.output;
      }
    }
    if (typeof opts.summary === 'string') {
      const summary = root.querySelector('.bootcn-tool-call__summary');
      if (summary) summary.textContent = opts.summary;
    }
    if (typeof opts.duration === 'number') {
      const time = root.querySelector('[data-bootcn-tool-call-time]');
      if (time) time.textContent = duration(opts.duration);
    }
  }

  function toggle(root, open) {
    const button = root.querySelector('.bootcn-tool-call__header');
    const body = root.querySelector('.bootcn-tool-call__body');
    if (!button || !body) return;
    const next = typeof open === 'boolean' ? open : button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(next));
    body.hidden = !next;
  }

  function onClick(event) {
    const button = event.target.closest('.bootcn-tool-call__header');
    const root = button && button.closest(ROOT);
    if (root) toggle(root);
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

  ns.toolCall = {
    init: init,
    destroy: destroy,
    update: update,
    toggle: toggle,
    duration: duration,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
