# Reviewed workspace updates

Refreshing the ignored public cache and applying changes to a private
workspace are separate operations. The current public
[Update Review skill](../Seed/Agent-Instructions/Skills/Update-Review/SKILL.md)
owns the procedure.

```mermaid
flowchart TD
  Request["Owner requests update or approves a scoped review"] --> Helper{"Verified current updater?"}
  Helper -- "No" --> Preserve
  Helper -- "Yes" --> Check{"Cache status"}
  Check -- "Missing" --> Clone["Clone public source"]
  Check -- "Verified clean" --> Fetch["Fetch default branch and fast-forward only"]
  Check -- "Unexpected, broken or edited" --> Preserve["Keep original and compare in a separate checkout"]
  Fetch -- "Failure" --> Preserve
  Clone --> Review["Read changelog and inspect actual differences"]
  Fetch -- "Success" --> Review
  Preserve --> Review
  Review --> Need{"Useful change?"}
  Need -- "No" --> Stop["Finish without a log or workspace edit"]
  Need -- "Yes" --> Owner{"What would change?"}
  Owner -- "Private content or custom job" --> Keep["Keep local version"]
  Owner -- "Missing skill" --> Names["Check names, existing workflows and both links"]
  Owner -- "Shipped file or shared rules" --> Compare["Compare original, installed and proposed files"]
  Compare --> Proposal["Explain effect and preserve local edits"]
  Names --> Proposal
  Proposal --> Approval{"Required approval in scope?"}
  Approval -- "No" --> Keep
  Approval -- "Yes" --> Apply["Preserve prior version and apply only agreed changes"]
  Apply --> Test["Verify both paths and retry a familiar job"]
  Test -- "Failure" --> Restore["Restore affected edit and report limitation"]
  Test -- "Success" --> Save["Record applied changes and save local checkpoint"]
```

The [preparation helper](../scripts/prepare-workspace.mjs) has two narrow
operations. Fresh setup requires an empty destination. Adding Skill Creator
copies only its missing folder. Both preview by default. Any merge into
shared rules or a customized workflow remains a separate reviewed edit.
