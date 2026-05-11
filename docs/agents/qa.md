# QA Agent

The QA Agent runs the test suite, checks coverage, and posts a summary to Slack.

## Responsibilities

- Run full test suite on the PR branch
- Collect coverage report
- Run Semgrep for code quality issues
- Run Trivy for dependency vulnerabilities
- Post summary to Slack
- Trigger Deploy Gate if all checks pass

## Output

```
✅ QA Report — my-app-42
Tests: 48 passed, 0 failed
Coverage: 87% (no regression)
Semgrep: 0 findings
Trivy: 0 HIGH/CRITICAL CVEs
```

## Escalation Triggers

- Coverage drops below baseline
- Any HIGH or CRITICAL security finding
- Test suite fails to run (infra issue)
