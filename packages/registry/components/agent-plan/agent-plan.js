(function () {
  'use strict';

  const ns = (window.Bootcn = window.Bootcn || {});
  if (ns.plan) return; // already loaded: idempotent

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

  const ROOT = '[data-bootcn-plan]';
  const STATES = {
    done: () => t('plan.done', 'Done:'),
    active: () => t('plan.active', 'In progress:'),
    pending: () => t('plan.pending', 'To do:'),
    failed: () => t('plan.failed', 'Failed:'),
    skipped: () => t('plan.skipped', 'Skipped:'),
  };

  function steps(root) {
    return Array.from(root.querySelectorAll('.bootcn-plan__step'));
  }

  /** Recounts "2 of 5 done" and the bar from the steps' statuses. */
  function refresh(root) {
    const all = steps(root);
    const done = all.filter((step) => step.getAttribute('data-status') === 'done').length;
    const count = root.querySelector('[data-bootcn-plan-count]');
    if (count)
      count.textContent = t('plan.count', '{done} of {total} done', {
        done: done,
        total: all.length,
      });
    const fill = root.querySelector('[data-bootcn-plan-fill]');
    if (fill) fill.style.width = (all.length ? (done / all.length) * 100 : 0) + '%';
  }

  /**
   * Sets step `index` (from 0) to 'done', 'active', 'pending', 'failed' or
   * 'skipped'. Setting one active clears the others' aria-current.
   */
  function setStep(root, index, status) {
    const step = steps(root)[index];
    if (!step) return;
    if (status === 'active') {
      steps(root).forEach((other) => other.removeAttribute('aria-current'));
      step.setAttribute('aria-current', 'step');
    } else {
      step.removeAttribute('aria-current');
    }
    step.setAttribute('data-status', status);
    const state = step.querySelector('[data-bootcn-plan-state]');
    if (state && STATES[status]) state.textContent = STATES[status]();
    refresh(root);
    const text = step.querySelector('.bootcn-plan__text');
    const region = root.querySelector('[data-bootcn-plan-announce]');
    if (region && text)
      region.textContent = (state ? state.textContent + ' ' : '') + text.textContent;
  }

  /** Replaces the steps: [{ text, status }]. Text is never parsed as HTML. */
  function setSteps(root, list) {
    const container = root.querySelector('.bootcn-plan__steps');
    if (!container) return;
    container.textContent = '';
    list.forEach((item) => {
      const step = document.createElement('li');
      step.className = 'bootcn-plan__step';
      const mark = document.createElement('span');
      mark.className = 'bootcn-plan__mark';
      mark.setAttribute('aria-hidden', 'true');
      const state = document.createElement('span');
      state.className = 'visually-hidden';
      state.setAttribute('data-bootcn-plan-state', '');
      const text = document.createElement('span');
      text.className = 'bootcn-plan__text';
      text.textContent = item.text;
      step.append(mark, state, text);
      container.appendChild(step);
      const status = item.status || 'pending';
      step.setAttribute('data-status', status);
      if (status === 'active') step.setAttribute('aria-current', 'step');
      state.textContent = STATES[status] ? STATES[status]() : '';
    });
    refresh(root);
  }

  function init(root = document) {
    root.querySelectorAll(ROOT).forEach(refresh);
  }

  function destroy() {}

  ns.plan = { init: init, destroy: destroy, setStep: setStep, setSteps: setSteps };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
