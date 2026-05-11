# Human-in-the-Loop Gates

AADF requires human approval at exactly **two points**. Everything else is autonomous.

## Gate 1 — Design Approval

**When**: After PM + TL agents produce the feature plan  
**What you see in Slack**:

```
✋ Design Gate — my-app-42
Feature: Add dark mode to dashboard
Plan: 3 components, 2 API changes, ~4h estimate
[Approve] [Reject]
```

**Timeout**: 60 minutes. On timeout → re-notify every 30 minutes until acted on.

## Gate 2 — Production Deploy

**When**: After QA passes  
**What you see in Slack**:

```
✋ Deploy Gate — my-app-42
PR #17 ready for production
Tests: 42 passed, 0 failed — 89% coverage
[Approve] [Reject]
```

**Timeout**: 60 minutes.

## Why Only Two Gates?

More gates = more interruptions = defeats the purpose. AADF is designed for async, low-touch oversight. Trust the agents on implementation details; review at strategic points only.
