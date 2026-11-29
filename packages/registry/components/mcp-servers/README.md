# MCP servers

The MCP servers an AI agent can use: status, address, tools, a switch to turn each on or off, and Sign in or Reconnect when needed.

## Usage

List the servers your app has configured. When a person flips a switch or
presses Sign in or Reconnect, connect on your side and report the result:

```js
document.addEventListener('bootcn:mcp:toggle', async (event) => {
  const server = event.target;
  if (!event.detail.enabled) return;
  const ok = await connect(event.detail.server);
  Bootcn.mcpServers.setStatus(server, ok ? 'connected' : 'error', ok ? '' : 'Error: timed out');
});
```

## JavaScript API

- `data-bootcn-mcp` on the list; each server `data-bootcn-mcp-server="<id>"`
  with `data-status="connected" | "connecting" | "auth" | "error" | "off"`.
- Events (bubble, cancelable), `detail.server` is the id:
  `bootcn:mcp:toggle` (`detail.enabled`), `bootcn:mcp:sign-in`,
  `bootcn:mcp:reconnect`. Not cancelled, the server shows Connecting… (or
  Off); cancel `toggle` to keep the switch as it was.
- `Bootcn.mcpServers.setStatus(server, status, message?)`.
- Sign in shows for `auth`, Reconnect for `error`.
- Texts: `mcp.connected`, `mcp.connecting`, `mcp.auth`, `mcp.error`,
  `mcp.off`.

## Accessibility

- Each switch is named by its server ("Docs search, switch, on"); Sign in
  and Reconnect are described by the server's name.
- Status changes are announced; the status is in words, the dot is
  decoration.
- The tools list is a native `<details>`.

## Dependencies

- Bootstrap 5.3+ CSS and `themes/tokens/tokens.css`.
- Button (`button.css`) and Switch (`switch.css`).
