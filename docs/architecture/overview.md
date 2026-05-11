# Architecture Overview

AADF is a multi-repo, multi-agent system. Each repository has a single responsibility.

```
┌─────────────────────────────────────────────────┐
│                   CLIENT                        │
│            (Slack workspace)                    │
└────────────────────┬────────────────────────────┘
                     │ /feature command
                     ▼
┌─────────────────────────────────────────────────┐
│              aadf-slack                         │
│   Slack Bolt bot — commands, gates, notifier    │
└────────────────────┬────────────────────────────┘
                     │ publishes task to Redis
                     ▼
┌─────────────────────────────────────────────────┐
│              aadf-core                          │
│  State machine, contracts, retry, cost guard    │
└──────────┬──────────────────────────────────────┘
           │ orchestrates
           ▼
┌──────────────────────┐
│     aadf-github      │
│  Issues, PRs, labels │
└──────────────────────┘
```

## Services

| Service | Role | Language |
|---|---|---|
| `aadf-slack` | Client interface — Slack commands & notifications | Python / Slack Bolt |
| `aadf-core` | Orchestration — state machine, contracts, retry | Python / LangGraph |
| `aadf-github` | GitHub ops — issues, PRs, labels, branches | Python / PyGithub |
| Redis | State broker between services | — |

## Data Flow

1. User sends `/feature` in Slack
2. `aadf-slack` validates input, publishes `FeatureRequest` contract to Redis
3. `aadf-core` picks up, transitions state: `PENDING → PLANNING`
4. PM Agent creates GitHub issue via `aadf-github`
5. TL Agent produces design → Design Gate sent to Slack ✋
6. On approval: `PLANNING → IMPLEMENTING`
7. Dev Agent opens branch + PR
8. QA Agent runs tests
9. Deploy Gate sent to Slack ✋
10. On approval: `IMPLEMENTING → DEPLOYING → DONE`
