# PM Agent

The PM Agent translates a Slack `/feature` command into a structured GitHub issue.

## Responsibilities

- Parse the feature request text
- Identify acceptance criteria
- Create GitHub issue with labels (`aadf`, `ai-generated`)
- Assign the thread ID (`{project}-{issue_number}`)
- Hand off to TL Agent

## Output Contract

```python
class FeatureIssue(BaseModel):
    thread_id: str        # e.g. "my-app-42"
    issue_number: int
    title: str
    acceptance_criteria: list[str]
    estimated_complexity: Literal["XS", "S", "M", "L", "XL"]
```

## Rules Loaded

- `00-identity.md` (PM role)
- `01-format.md`
- `04-escalation.md`

## Escalation Triggers

- Feature request is too vague (< 10 words with no actionable noun)
- Feature conflicts with an existing open issue
