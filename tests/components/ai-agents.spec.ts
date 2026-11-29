/**
 * Registry 0.46, AI agents: approval request, tool call, agent run, agent
 * plan, token usage, MCP servers and the agent session block.
 */
import { expect, test } from '@playwright/test';

import { collectErrors, expectNoAxeViolationsExceptFirefox, openPreview } from './helpers.js';

/** Firefox crashes inside axe on CI (see the helper); behaviour is still tested there. */
const AXE_CRASH = 'axe crashes this page in Firefox on CI; covered in Chromium and WebKit';

type Api = (...args: unknown[]) => unknown;
type BootcnWindow = {
  Bootcn: {
    approval: { setStatus: Api };
    toolCall: { update: Api };
    agentRun: { addStep: Api };
    plan: { setStep: Api };
    usage: { set: Api };
  };
};

test.describe('approval request', () => {
  test('a decision hides the buttons, moves focus to the outcome and fires an event', async ({
    page,
    browserName,
  }) => {
    const errors = collectErrors(page);
    await openPreview(page, 'approval-request');
    const card = page.getByRole('article', { name: 'Refund €240.00 to a customer?' });
    await expect(card).toHaveAccessibleDescription(/refund order #10482 in full/);
    await expect(card).toHaveAttribute('data-status', 'pending');

    const decided = page.evaluate(
      () =>
        new Promise<string>((resolve) =>
          document.addEventListener(
            'bootcn:approval:decide',
            (event) => resolve((event as CustomEvent<{ decision: string }>).detail.decision),
            { once: true },
          ),
        ),
    );
    await card.getByRole('button', { name: 'Always allow' }).click();
    expect(await decided).toBe('always');
    const result = card.getByRole('status');
    await expect(result).toHaveText('Always allowed.');
    await expect(result).toBeFocused();
    await expect(card.getByRole('button')).toHaveCount(0);
    await expectNoAxeViolationsExceptFirefox(page, browserName, AXE_CRASH);
    expect(errors).toEqual([]);
  });

  test('a cancelled decision waits for setStatus', async ({ page }) => {
    await openPreview(page, 'approval-request');
    await page.evaluate(() =>
      document.addEventListener('bootcn:approval:decide', (event) => event.preventDefault()),
    );
    const card = page.locator('[data-bootcn-approval]');
    await card.getByRole('button', { name: 'Deny' }).click();
    await expect(card).toHaveAttribute('data-status', 'pending');
    await expect(card.getByRole('button', { name: 'Approve' })).toBeVisible();
    await page.evaluate(() => {
      const root = document.querySelector('[data-bootcn-approval]');
      (window as unknown as BootcnWindow).Bootcn.approval.setStatus(root, 'denied');
    });
    await expect(card.getByRole('status')).toHaveText('Denied.');
  });
});

test.describe('tool call', () => {
  test('the header shows the status in words and opens the input and output', async ({
    page,
    browserName,
  }) => {
    await openPreview(page, 'tool-call');
    const done = page.getByRole('button', { name: /search_orders.*Done/ });
    await expect(done).toHaveAttribute('aria-expanded', 'false');
    await done.click();
    await expect(done).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#bootcn-tool-call-search')).toContainText('"order": "#10482"');
    await expectNoAxeViolationsExceptFirefox(page, browserName, AXE_CRASH);

    const running = page.locator('[data-bootcn-tool-call]').nth(1);
    await expect(running.getByRole('button')).toHaveAccessibleName(/payments\.refund.*Running/);
    await page.evaluate(() => {
      const row = document.querySelectorAll('[data-bootcn-tool-call]')[1];
      (window as unknown as BootcnWindow).Bootcn.toolCall.update(row, {
        status: 'failed',
        summary: 'Card declined',
        duration: 1240,
        output: '<b>declined</b>',
      });
    });
    await expect(running).toHaveAttribute('data-status', 'failed');
    await expect(running.getByRole('button')).toHaveAccessibleName(
      /payments\.refund Card declined Failed 1\.2 s/,
    );
    await running.getByRole('button').click();
    // Output is text, not HTML.
    await expect(running.locator('[data-bootcn-tool-call-output]')).toHaveText('<b>declined</b>');
  });
});

test.describe('agent run', () => {
  test('steps are added and announced; Stop ends the run', async ({ page, browserName }) => {
    const errors = collectErrors(page);
    await openPreview(page, 'agent-run');
    const run = page.getByRole('region', { name: 'Refund for order #10482' });
    const steps = run.getByRole('listitem');
    await expect(steps).toHaveCount(4);
    await expect(steps.first()).toContainText(/Done:\s*Read the customer's message/);

    await page.evaluate(() => {
      const root = document.querySelector('[data-bootcn-agent-run]');
      (window as unknown as BootcnWindow).Bootcn.agentRun.addStep(root, {
        kind: 'tool',
        title: 'Sending the <b>reply</b>',
      });
    });
    await expect(steps).toHaveCount(5);
    await expect(steps.last()).toContainText(/In progress:\s*Sending the <b>reply<\/b>/);
    await expect(run.getByRole('status')).toHaveText('Sending the <b>reply</b>');

    await run.getByRole('button', { name: 'Stop' }).click();
    await expect(run).toHaveAttribute('data-status', 'stopped');
    await expect(run.getByRole('button', { name: 'Stop' })).toBeHidden();
    await expect(run.getByRole('heading', { name: 'Refund for order #10482' })).toBeFocused();
    // Steps still running when it stopped are not running any more.
    await expect(run.locator('[data-status="running"]')).toHaveCount(0);
    await expectNoAxeViolationsExceptFirefox(page, browserName, AXE_CRASH);
    expect(errors).toEqual([]);
  });
});

test.describe('agent plan', () => {
  test('setStep updates the count, the bar and the current step', async ({ page, browserName }) => {
    await openPreview(page, 'agent-plan');
    const plan = page.getByRole('region', { name: 'Plan' });
    await expect(plan.getByText('2 of 5 done')).toBeVisible();
    await expect(plan.locator('[aria-current="step"]')).toContainText('Get approval');
    await page.evaluate(() => {
      const root = document.querySelector('[data-bootcn-plan]');
      const api = (window as unknown as BootcnWindow).Bootcn.plan;
      api.setStep(root, 2, 'done');
      api.setStep(root, 3, 'active');
    });
    await expect(plan.getByText('3 of 5 done')).toBeVisible();
    await expect(plan.locator('[aria-current="step"]')).toContainText('Refund €240.00');
    await expect(plan.getByRole('status')).toHaveText('In progress: Refund €240.00');
    await expect(plan.locator('[data-bootcn-plan-fill]')).toHaveAttribute('style', /width: 60%/);
    await expectNoAxeViolationsExceptFirefox(page, browserName, AXE_CRASH);
  });
});

test.describe('token usage', () => {
  test('formats the numbers and names the meter; over 80% turns the total red', async ({
    page,
    browserName,
  }) => {
    await openPreview(page, 'token-usage');
    const meter = page.getByRole('meter', { name: 'Context window' });
    await expect(meter).toHaveAttribute('aria-valuetext', '48,200 of 200,000 tokens (24%)');
    await expect(page.getByText('48.2K of 200K tokens')).toBeVisible();
    await expect(page.getByText('$0.42')).toBeVisible();
    await page.evaluate(() => {
      const root = document.querySelector('[data-bootcn-usage]');
      (window as unknown as BootcnWindow).Bootcn.usage.set(root, { input: 150000, cost: 2.5 });
    });
    await expect(page.locator('[data-bootcn-usage]')).toHaveAttribute('data-level', 'high');
    await expect(page.getByText('166.8K of 200K tokens')).toBeVisible();
    await expect(page.getByText('$2.50')).toBeVisible();
    await expectNoAxeViolationsExceptFirefox(page, browserName, AXE_CRASH);
  });
});

test.describe('MCP servers', () => {
  test('switches are named by their server; turning one on connects it', async ({
    page,
    browserName,
  }) => {
    const errors = collectErrors(page);
    await openPreview(page, 'mcp-servers');
    const design = page.getByRole('switch', { name: 'Design files' });
    await expect(design).not.toBeChecked();
    await design.check();
    const server = page.locator('[data-bootcn-mcp-server="design"]');
    await expect(server).toHaveAttribute('data-status', 'connecting');
    await expect(page.locator('[data-bootcn-mcp-announce]')).toHaveText(
      'Design files: Connecting…',
    );
    // The preview's demo connects it.
    await expect(server).toHaveAttribute('data-status', 'connected');
    await expect(server.getByText('Connected')).toBeVisible();

    const errored = page.locator('[data-bootcn-mcp-server="errors"]');
    const reconnect = errored.getByRole('button', { name: 'Reconnect' });
    await expect(reconnect).toHaveAccessibleDescription('Error monitor');
    await reconnect.click();
    await expect(errored).toHaveAttribute('data-status', 'connecting');
    // The button went away: focus stays in the row, on its switch.
    await expect(errored.getByRole('switch')).toBeFocused();

    await page.getByRole('switch', { name: 'Docs search' }).uncheck();
    await expect(page.locator('[data-bootcn-mcp-server="docs"]')).toHaveAttribute(
      'data-status',
      'off',
    );
    await expectNoAxeViolationsExceptFirefox(page, browserName, AXE_CRASH);
    expect(errors).toEqual([]);
  });

  test('a cancelled toggle flips the switch back', async ({ page }) => {
    await openPreview(page, 'mcp-servers');
    await page.evaluate(() =>
      document.addEventListener('bootcn:mcp:toggle', (event) => event.preventDefault()),
    );
    const docs = page.getByRole('switch', { name: 'Docs search' });
    await docs.click();
    await expect(docs).toBeChecked();
    await expect(page.locator('[data-bootcn-mcp-server="docs"]')).toHaveAttribute(
      'data-status',
      'connected',
    );
  });
});

test.describe('agent session block', () => {
  test('approving plays the rest of the run across the timeline, plan and usage', async ({
    page,
    browserName,
  }) => {
    const errors = collectErrors(page);
    await openPreview(page, 'agent-session', 'blocks');
    const run = page.locator('[data-bootcn-agent-run]');
    await page.getByRole('button', { name: 'Approve' }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Approved once.' })).toBeFocused();
    await expect(run).toHaveAttribute('data-status', 'done', { timeout: 8000 });
    await expect(run.getByRole('listitem').filter({ hasText: 'Refunded €240.00' })).toBeVisible();
    await expect(page.getByText('5 of 5 done')).toBeVisible();
    await expect(page.getByText('$0.51')).toBeVisible();
    await expectNoAxeViolationsExceptFirefox(page, browserName, AXE_CRASH);
    expect(errors).toEqual([]);
  });

  test('stopping the run expires the pending approval', async ({ page }) => {
    await openPreview(page, 'agent-session', 'blocks');
    await page.getByRole('button', { name: 'Stop' }).click();
    const approval = page.locator('[data-bootcn-approval]');
    await expect(approval).toHaveAttribute('data-status', 'expired');
    await expect(approval.getByRole('status')).toHaveText('The run was stopped.');
    await expect(approval.getByRole('button')).toHaveCount(0);
  });
});
