(function () {
  'use strict';

  const ns = (window.Bootcn = window.Bootcn || {});
  if (ns.approval) return; // already loaded: idempotent

  // Messages: override them for your language with window.Bootcn.messages
  // (see the Translations guide).
  function t(key, fallback) {
    const custom = window.Bootcn && window.Bootcn.messages && window.Bootcn.messages[key];
    return typeof custom === 'string' ? custom : fallback;
  }

  const ROOT = '[data-bootcn-approval]';
  const STATUS = {
    approved: () => t('approval.approved', 'Approved once.'),
    always: () => t('approval.always', 'Always allowed.'),
    denied: () => t('approval.denied', 'Denied.'),
    expired: () => t('approval.expired', 'Expired.'),
  };
  const DECISION_STATUS = { once: 'approved', always: 'always', deny: 'denied' };
  let listening = false;

  /**
   * Shows the outcome: 'pending' (the buttons), 'approved', 'always',
   * 'denied' or 'expired'. `message` replaces the default text.
   */
  function setStatus(root, status, message) {
    const result = root.querySelector('[data-bootcn-approval-result]');
    root.setAttribute('data-status', status);
    if (!result) return;
    if (status === 'pending') {
      result.hidden = true;
      result.textContent = '';
      return;
    }
    result.textContent = message || (STATUS[status] ? STATUS[status]() : status);
    result.hidden = false;
  }

  function onClick(event) {
    const button = event.target.closest('[data-bootcn-approval-action]');
    const root = button && button.closest(ROOT);
    if (!root || root.getAttribute('data-status') !== 'pending') return;
    const decision = button.getAttribute('data-bootcn-approval-action');
    // Cancelable: call preventDefault() to wait for your server, then setStatus().
    const proceed = root.dispatchEvent(
      new CustomEvent('bootcn:approval:decide', {
        bubbles: true,
        cancelable: true,
        detail: { decision: decision },
      }),
    );
    if (!proceed) return;
    setStatus(root, DECISION_STATUS[decision] || 'denied');
    // The buttons are gone: keep focus on the outcome, not on <body>.
    const result = root.querySelector('[data-bootcn-approval-result]');
    if (result) result.focus();
  }

  function init(root = document) {
    root.querySelectorAll(ROOT + ':not([data-status])').forEach((element) => {
      element.setAttribute('data-status', 'pending');
    });
    if (!listening) {
      document.addEventListener('click', onClick);
      listening = true;
    }
  }

  function destroy() {
    if (!listening) return;
    document.removeEventListener('click', onClick);
    listening = false;
  }

  ns.approval = { init: init, destroy: destroy, setStatus: setStatus };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
