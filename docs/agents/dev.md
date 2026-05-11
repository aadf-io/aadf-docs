# Dev Agent

The Dev Agent writes the code, creates the branch, and opens the pull request.

## Responsibilities

- Create feature branch: `aadf/{thread-id}`
- Implement changes per acceptance criteria
- Write or update tests (minimum coverage: no regression)
- Open PR with description linking to the issue
- Request QA review

## Rules Loaded

- `00-identity.md` (Dev role)
- `01-format.md`
- `04-escalation.md`
- `05-cost-guard.md`

## Escalation Triggers

- Implementation requires > 500 lines of new code (complexity flag)
- Cannot determine correct approach from acceptance criteria
- Detects a security implication in the change

## Branch Convention

```
aadf/{project-name}-{issue-number}
# e.g. aadf/my-app-42
```
