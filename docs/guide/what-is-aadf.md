# What is AADF?

AADF (Autonomous Agent Development Framework) is an AI-native SDLC framework where a team of specialized AI agents handles the full software delivery lifecycle — from requirement to deployed feature.

## The Problem

Traditional development workflows require constant human context-switching: write ticket → assign dev → review PR → approve deploy. Each handoff loses time and context.

## The AADF Answer

You interact via **Slack**. Agents do the rest.

```
/feature Add dark mode to the dashboard
```

What happens next:
1. **PM Agent** creates a GitHub issue with acceptance criteria
2. **TL Agent** reviews design — sends you a Slack gate for approval ✋
3. **Dev Agent** branches, implements, opens a PR
4. **QA Agent** runs tests, posts coverage report
5. **Deploy Agent** stages the build — sends you a Slack gate for prod approval ✋
6. 🚀 Feature is live

You approved twice. Agents did everything else.

## What AADF is NOT

- Not a no-code tool
- Not a magic button — agents follow rules you define
- Not autonomous without guardrails — cost caps, retry budgets, and HITL gates are mandatory
