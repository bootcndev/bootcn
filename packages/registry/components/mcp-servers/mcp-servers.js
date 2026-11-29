(function () {
  'use strict';

  const ns = (window.Bootcn = window.Bootcn || {});
  if (ns.mcpServers) return; // already loaded: idempotent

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

  const SERVER = '[data-bootcn-mcp-server]';
  const LABELS = {
    connected: () => t('mcp.connected', 'Connected'),
    connecting: () => t('mcp.connecting', 'Connecting…'),
    auth: () => t('mcp.auth', 'Needs sign-in'),
    error: () => t('mcp.error', 'Error'),
    off: () => t('mcp.off', 'Off'),
  };
  let listening = false;

  function nameOf(server) {
    const name = server.querySelector('.bootcn-mcp__name');
    return name ? name.textContent.trim() : '';
  }

  /**
   * A server's status: 'connected', 'connecting', 'auth', 'error' or 'off'.
   * `message` replaces the label (for example "Error: timed out").
   */
  function setStatus(server, status, message) {
    const focused = server.contains(document.activeElement) ? document.activeElement : null;
    server.setAttribute('data-status', status);
    const label = server.querySelector('[data-bootcn-mcp-status]');
    const text = message || (LABELS[status] ? LABELS[status]() : status);
    if (label) label.textContent = text;
    const toggle = server.querySelector('[data-bootcn-mcp-toggle]');
    if (toggle) toggle.checked = status !== 'off';
    // A button that just disappeared had focus: keep it on the switch.
    if (focused && focused.offsetParent === null && toggle) toggle.focus();
    const root = server.closest('[data-bootcn-mcp]');
    const region = root && root.querySelector('[data-bootcn-mcp-announce]');
    if (region) region.textContent = nameOf(server) + ': ' + text;
  }

  function emit(server, type, detail) {
    return server.dispatchEvent(
      new CustomEvent('bootcn:mcp:' + type, {
        bubbles: true,
        cancelable: true,
        detail: Object.assign({ server: server.getAttribute('data-bootcn-mcp-server') }, detail),
      }),
    );
  }

  function onChange(event) {
    const toggle = event.target.closest('[data-bootcn-mcp-toggle]');
    const server = toggle && toggle.closest(SERVER);
    if (!server) return;
    // Cancelable: preventDefault() keeps the old state (the switch flips back).
    if (!emit(server, 'toggle', { enabled: toggle.checked })) {
      toggle.checked = !toggle.checked;
      return;
    }
    setStatus(server, toggle.checked ? 'connecting' : 'off');
  }

  function onClick(event) {
    const button = event.target.closest('[data-bootcn-mcp-action]');
    const server = button && button.closest(SERVER);
    if (!server) return;
    const action = button.getAttribute('data-bootcn-mcp-action');
    // Your code connects (or opens the sign-in) and then calls setStatus().
    if (emit(server, action, {})) setStatus(server, 'connecting');
  }

  function init() {
    if (listening) return;
    document.addEventListener('change', onChange);
    document.addEventListener('click', onClick);
    listening = true;
  }

  function destroy() {
    if (!listening) return;
    document.removeEventListener('change', onChange);
    document.removeEventListener('click', onClick);
    listening = false;
  }

  ns.mcpServers = { init: init, destroy: destroy, setStatus: setStatus };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
