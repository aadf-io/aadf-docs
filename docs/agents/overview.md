# Agents Overview

AADF uses specialized agents, each with a narrow role. No agent does everything.

| Agent | Role | When Active |
|---|---|---|
| **PM** | Writes GitHub issue with acceptance criteria | PLANNING |
| **TL** | Reviews design feasibility, estimates effort | PLANNING |
| **Dev** | Implements code, opens PR | IMPLEMENTING |
| **QA** | Runs tests, checks coverage, posts report | QA_REVIEW |
| **Security** | Scans for vulnerabilities (Semgrep, Trivy) | QA_REVIEW |
| **Deploy** | Handles release, monitors rollout | DEPLOYING |

## Agent Rules

Each agent loads small rule files from `.claude/rules/` at runtime:

- `00-identity.md` — agent role and boundaries
- `01-format.md` — output format (Slack message limits, emoji conventions)
- `04-escalation.md` — when to pause and ask for help
- `05-cost-guard.md` — check budget before expensive calls

Rules are **distributed and small** — not one monolithic system prompt.
This keeps token cost low and makes rules easy to update per-agent.

## Escalation Policy

Agents escalate (pause + notify Slack) when:
- Retry budget exhausted
- Ambiguous requirement with no safe default
- Cost cap reached
- Security finding of HIGH or CRITICAL severity
