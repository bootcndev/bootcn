---
description: 'AI UI for Bootstrap 5.3: a chat block, conversation and prompt input, and AI agent pieces (approval requests, tool calls, run timelines, plans, token usage and MCP servers), in plain HTML, CSS and JavaScript.'
title: AI
aside: false
---

# AI

<p class="bootcn-lead">Chat interfaces for AI assistants, and the screens around AI agents: what they do, what they plan, what they cost and what they need a person to approve.</p>

Install the whole panel, or only the parts you need. Everything is plain HTML,
CSS and vanilla JavaScript; connect it to your own server, which keeps the API
keys and calls your AI provider.

```bash
npx bootcn add ai-chat
```

## AI chat

The [AI chat block](../blocks/ai-chat) wires the prompt input to the
conversation: send a message, see the typing indicator, then the reply. It
answers with a sample reply until you connect it to your server.

<ComponentPreview name="ai-chat" title="AI chat" kind="blocks" bare />

## The pieces

<div class="bootcn-chart-gallery">
  <div>
    <ComponentPreview name="conversation" title="Conversation" bare />
    <a class="bootcn-chart-gallery__link" href="../components/conversation">Conversation: messages, reasoning, sources, copy and feedback</a>
  </div>
  <div>
    <ComponentPreview name="prompt-input" title="Prompt input" bare />
    <a class="bootcn-chart-gallery__link" href="../components/prompt-input">Prompt input: attachments, model choice, send and stop</a>
  </div>
  <div>
    <ComponentPreview name="code-block" title="Code block" bare />
    <a class="bootcn-chart-gallery__link" href="../components/code-block">Code block: copy and line numbers</a>
  </div>
</div>

## AI agents

The [agent session block](../blocks/agent-session) shows an agent at work:
its run, with tool calls and a request for approval, next to its plan and
token usage. Approve the refund to see the rest of the run.

```bash
npx bootcn add agent-session
```

<ComponentPreview name="agent-session" title="Agent session" kind="blocks" bare />

<div class="bootcn-chart-gallery">
  <div>
    <ComponentPreview name="approval-request" title="Approval request" bare />
    <a class="bootcn-chart-gallery__link" href="../components/approval-request">Approval request: approve, always allow or deny an action</a>
  </div>
  <div>
    <ComponentPreview name="tool-call" title="Tool call" bare />
    <a class="bootcn-chart-gallery__link" href="../components/tool-call">Tool call: status, time, input and output</a>
  </div>
  <div>
    <ComponentPreview name="agent-run" title="Agent run" bare />
    <a class="bootcn-chart-gallery__link" href="../components/agent-run">Agent run: a live timeline with Stop</a>
  </div>
  <div>
    <ComponentPreview name="agent-plan" title="Agent plan" bare />
    <a class="bootcn-chart-gallery__link" href="../components/agent-plan">Agent plan: steps and progress</a>
  </div>
  <div>
    <ComponentPreview name="token-usage" title="Token usage" bare />
    <a class="bootcn-chart-gallery__link" href="../components/token-usage">Token usage: context window and cost</a>
  </div>
  <div>
    <ComponentPreview name="mcp-servers" title="MCP servers" bare />
    <a class="bootcn-chart-gallery__link" href="../components/mcp-servers">MCP servers: status, tools, sign in and reconnect</a>
  </div>
</div>

Drive them from your agent's events (for example a server-sent events
stream): `Bootcn.agentRun.addStep()`, `Bootcn.toolCall.update()`,
`Bootcn.plan.setStep()` and `Bootcn.usage.set()`. Text is never parsed as
HTML, and each change is announced to screen readers.

## Streaming a reply

```js
const conversation = document.querySelector('[data-bootcn-conversation]');
Bootcn.conversation.setTyping(conversation, true);
const reply = Bootcn.conversation.append(conversation, { role: 'assistant', text: '' });
let text = '';
for await (const chunk of stream) {
  text += chunk;
  Bootcn.conversation.setText(reply, text);
}
Bootcn.conversation.setTyping(conversation, false);
```

Text is never parsed as HTML, and screen readers hear the finished reply once
(the log is `aria-busy` while it streams).
