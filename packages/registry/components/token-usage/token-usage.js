(function () {
  'use strict';

  const ns = (window.Bootcn = window.Bootcn || {});
  if (ns.usage) return; // already loaded: idempotent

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

  const ROOT = '[data-bootcn-usage]';
  const KEYS = ['input', 'output', 'cached'];

  function locale(root) {
    const owner = root.closest('[lang]');
    return (owner && owner.getAttribute('lang')) || 'en';
  }

  function number(root, name) {
    const value = Number(root.getAttribute('data-' + name));
    return Number.isFinite(value) && value >= 0 ? value : 0;
  }

  /** Draws the numbers, the meter and the cost from the data-* attributes. */
  function render(root) {
    const lang = locale(root);
    const compact = new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 });
    const full = new Intl.NumberFormat(lang);
    const limit = number(root, 'limit');
    const values = {};
    KEYS.forEach((key) => {
      values[key] = number(root, key);
    });
    const used = values.input + values.output + values.cached;
    const share = limit > 0 ? Math.min(used / limit, 1) : 0;
    root.setAttribute('data-level', share > 0.8 ? 'high' : 'normal');

    KEYS.forEach((key) => {
      const cell = root.querySelector('[data-bootcn-usage-value="' + key + '"]');
      if (cell) cell.textContent = compact.format(values[key]);
      const segment = root.querySelector('.bootcn-usage__segment--' + key);
      if (segment) segment.style.width = (limit > 0 ? (values[key] / limit) * 100 : 0) + '%';
    });

    const total = root.querySelector('[data-bootcn-usage-total]');
    if (total) {
      total.textContent = t('usage.total', '{used} of {limit} tokens', {
        used: compact.format(used),
        limit: compact.format(limit),
      });
    }
    const meter = root.querySelector('[data-bootcn-usage-meter]');
    if (meter) {
      meter.setAttribute('aria-valuemax', String(limit));
      meter.setAttribute('aria-valuenow', String(Math.min(used, limit)));
      meter.setAttribute(
        'aria-valuetext',
        t('usage.meter', '{used} of {limit} tokens ({percent})', {
          used: full.format(used),
          limit: full.format(limit),
          percent: new Intl.NumberFormat(lang, { style: 'percent' }).format(share),
        }),
      );
    }

    const cost = root.querySelector('[data-bootcn-usage-cost]');
    if (cost && root.hasAttribute('data-cost')) {
      cost.textContent = new Intl.NumberFormat(lang, {
        style: 'currency',
        currency: root.getAttribute('data-currency') || 'USD',
        maximumFractionDigits: 2,
      }).format(number(root, 'cost'));
    }
  }

  /** Updates the numbers: { input, output, cached, limit, cost, currency }. */
  function set(root, values) {
    Object.keys(values || {}).forEach((key) => {
      root.setAttribute('data-' + key, String(values[key]));
    });
    render(root);
  }

  function init(root = document) {
    root.querySelectorAll(ROOT).forEach(render);
  }

  function destroy() {}

  ns.usage = { init: init, destroy: destroy, set: set };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
