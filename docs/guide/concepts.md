# Core Concepts

## Thread ID

Every feature request gets a unique thread ID:

```
{project-name}-{issue-number}
```

e.g. `my-app-42`

All agents use this ID to coordinate. Never use bare issue numbers.

## Contracts

Agent-to-agent handoffs go through **Pydantic contracts** (defined in `aadf-core`).
Breaking a contract field = major version bump. This prevents silent failures.

## Retry Budget

Each agent operation has a `RetryBudget`:
- Max attempts: 3 (configurable)
- Backoff: exponential with jitter
- On exhaustion: escalate to Slack, do not crash

## Cost Guard

A daily USD cap is enforced via Redis. Agents check remaining budget before expensive LLM calls.
When cap is hit: pause all agents, notify Slack.

## HITL Gates

Two mandatory human approval points:
1. **Design Gate** — after PM+TL produce the plan, before Dev starts coding
2. **Deploy Gate** — after QA passes, before production push

Gates time out after 60 minutes (configurable). On timeout: agents pause and re-notify.

## Distributed Rules

Each agent loads small Markdown rule files from `.claude/rules/` based on its role.
No single giant system prompt. This keeps context lean and token cost low.
