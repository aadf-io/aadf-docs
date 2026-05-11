# State Machine

Every feature request moves through a defined lifecycle:

```
PENDING
  │
  ▼
PLANNING ──── Design Gate ✋ ──── APPROVED
  │                                  │
  │ (rejected)                       ▼
CANCELLED                      IMPLEMENTING
                                     │
                                     ▼
                                  QA_REVIEW
                                     │
                                     ▼
                             Deploy Gate ✋ ──── APPROVED
                                                    │
                                                    ▼
                                               DEPLOYING
                                                    │
                                                    ▼
                                                  DONE
```

## State Transitions

| From | To | Trigger |
|---|---|---|
| `PENDING` | `PLANNING` | `/feature` received |
| `PLANNING` | `CANCELLED` | Design gate rejected |
| `PLANNING` | `IMPLEMENTING` | Design gate approved |
| `IMPLEMENTING` | `QA_REVIEW` | PR opened + CI passes |
| `QA_REVIEW` | `DEPLOYING` | Deploy gate approved |
| `DEPLOYING` | `DONE` | Deploy confirmed |
| Any | `ERROR` | Retry budget exhausted |

## Error Recovery

When a state transitions to `ERROR`, the system:
1. Notifies Slack with the failed step and error message
2. Pauses all agents for that thread
3. Waits for human intervention via `/approve` or `/rollback`
