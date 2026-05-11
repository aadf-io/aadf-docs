# Deploy Agent

The Deploy Agent handles production release after the Deploy Gate is approved.

## Responsibilities

- Merge the PR (squash merge)
- Tag the release (`v{semver}`)
- Trigger CI/CD pipeline
- Monitor rollout health for 5 minutes
- Report result to Slack

## Success Notification

```
✅ Deployed — my-app-42
Version: v1.4.2
PR #17 merged and live
Rollout healthy — no errors in 5min window
```

## Rollback

If health check fails within the monitoring window:
1. Auto-rollback to previous version
2. Notify Slack with error summary
3. Transition state to `ERROR`
4. Wait for human decision
