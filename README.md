# aadf-docs

Project knowledge vault for AADF-managed projects.

## Structure
```
<project-name>/
  index.md          — MOC, project overview, links to all artifacts
  prd.md            — Product Requirements Document
  adr/              — Architecture Decision Records
  sprints/          — Sprint planning + status
  agents/           — Agent output logs per sprint
  security/         — SC agent reports, threat models
  qa/               — QA reports per sprint
  architecture/     — SA design artifacts
  ux/               — UX specs (if applicable)
```

## Frontmatter (required on every file)
```yaml
title:
type: prd | adr | sprint | agent-log | security | qa | architecture | ux | moc
project: <project-name>
agent: <agent-name> | human
sprint: <N>
created: YYYY-MM-DD
reviewed: false
tags: [<project>, <type>]
```

## Usage
Agents write here autonomously. Humans review and set `reviewed: true`.
Clone this repo alongside your project repos.
