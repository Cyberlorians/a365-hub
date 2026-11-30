# Workshop grounding and current decisions

Updated November 30, 2026. This is the starting point for the consolidated project.
Grounding explains the curriculum and evidence behind it; teaching files stay in
their existing folders so builds, links and publishing continue to work.

## What to use now

| Need | Current source |
|---|---|
| Completed Module 1 content and delivery pattern | [Module 1 package](../slides/module-01/README.md) |
| Module 2 following that pattern | [Module 2 package and timing](../slides/module-02/README.md) |
| Learner steps and passport | [Module 2 learner guide](../labs/module-02-business-agent.md) |
| Instructor preparation and delivery | [Module 2 facilitator guide](../slides/module-02/facilitator-guide.md), [admin runbook](../docs/08-module-02-admin-runbook.md) |
| Current status and remaining release checks | [Status and handoff](../docs/10-status-and-handoff.md) |
| Product sources and reviewed limitations | [Source index](sources.md), [integration map](integration-map.md) |
| Earlier customer framing | [Customer outline](workshop-customer-outline.md) |
| Reference-image provenance | [Image notes](reference-images.md) |

## Agreed delivery

**Instructor-led workshop with guided hands-on labs**, not a self-paced course.
Use Module 1 as the reference: student teaching slides, numbered step-by-step labs
with a return to the lesson, and a separate instructor deck containing scripts,
setup, cues and recovery. Do not mix instructor material into the learner view.
Keep the established workshop appearance and navigation.

Module 1 is the completed teaching baseline and was not rewritten during this
consolidation. Content completion is distinct from live delivery readiness:
fresh-learner permissions and rehearsal still require validation.

## Module 2 follows Module 1

1. Recall one fact and one gap from Module 1's registry review.
2. Introduce the separate **Project Beacon Mail Agent** and approve one task:
   draft, review and send a synthetic status email to one approved internal recipient.
3. Instructor demonstrates; learners sign in and draft using the supplied brief.
4. Learners explicitly request the reviewed send; instructor verifies actual receipt.
5. Instructor leads evidence review; learners need no administrator-log access.
6. Learners complete a private passport: purpose, owner, actor, runtime/authority,
   tool/data boundary, observed result, evidence source/time/mode, and an owned gap.
7. Carry that passport into Module 3: what did the agent do versus what could its
   permissions allow?

The support agent, flagged Relay identity and useful mail agent are separate.
No new document-retrieval agent, learner build, extra data source or policy change
was introduced. A single correct run does not prove a technically enforced boundary.

Eight teaching slides and four guided labs fit a **proposed 35-minute budget**:
18 minutes teaching/demo/discussion and 17 minutes practice, not additive lab time.
Actual runtime, mail receipt and downstream evidence remain unvalidated by this
content work. If preflight fails, teach a labeled content walkthrough, not a passed
hands-on lab. Never fill gaps with invented logs, identities or capabilities.

## Consolidation boundaries

The active project is now the folder containing this file's parent project.
Git history, the current workshop branch, uncommitted content and reference images
were preserved. Older source folders were left intact.

Conflicting or legacy-only files from the older checkout are retained privately
under `.archive/legacy-checkout/`, excluded from Git and workshop publication.
This includes local third-party reference material; retention is not redistribution
permission. Existing `.workshop/` local state remains ignored and is not evidence
that any environment has been deployed or tested.

The supplied Agent ID scenarios image remains rights-unconfirmed: keep it out of
published decks. Older dated notes remain historical; prefer current packages,
this decision record and actual product/tenant validation for delivery.
