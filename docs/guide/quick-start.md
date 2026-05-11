# Quick Start

## Prerequisites

- Docker & Docker Compose
- GitHub organization (or personal account)
- Slack workspace with admin access (optional for local testing)

## 1. Clone the infra repo

```bash
git clone https://github.com/aadf-io/aadf-infra
cd aadf-infra
```

> Note: The infra repo is private. Contact the maintainers for access.

## 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
# Required
GITHUB_TOKEN=ghp_your_token_here
GITHUB_ORG=your-org-name

# Add when Slack is ready
SLACK_BOT_TOKEN=xoxb-...
SLACK_APP_TOKEN=xapp-...
SLACK_SIGNING_SECRET=...
```

## 3. Start the stack

```bash
make up
make logs
```

## 4. Trigger a feature (once Slack is connected)

In your Slack workspace:
```
/feature Add user export to CSV
```

That's it. Watch the agents work.

## Runtime Config

Edit `conf/settings.yaml` to tune behavior without rebuilding:

```yaml
core:
  max_retries: 3
  cost_daily_cap_usd: 10.0

slack:
  notify_channel: "#aadf-updates"
  gate_timeout_minutes: 60
```

## Add Slack Tokens Later

AADF is designed so Slack tokens are runtime config — no rebuild needed:

```bash
# Add tokens to .env, then:
make restart
```
