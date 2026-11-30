# Module 2: Establish the Approved Agent Baseline

**Status:** Instructor-led content package; live delivery not yet validated. This update
does not validate a runtime, test user, receipt, or downstream evidence.
**Duration:** 35 proposed minutes / eight slides, including demonstrations, four guided
labs and debrief. Not a self-paced course or an agent-building lab.

[Open Module 2 slides](https://cyberlorians.github.io/a365-hub/module-02/#slide-1) |
[Labs](https://cyberlorians.github.io/a365-hub/module-02/?view=lab) |
[Instructor deck](https://cyberlorians.github.io/a365-hub/module-02/instructor/) |
[Open Module 1](https://cyberlorians.github.io/a365-hub/#slide-6)

## Outcome

The published module has a student deck (slides and numbered labs) and a separate
instructor deck. Build with
`node scripts/build-walkthroughs.mjs` from the repository root before local preview.
The Markdown guides are the plain-text reference; their copy-and-run snippets are used
in the labs and the instructor deck.

Define useful approved behavior, identify actual actor/authority/tool/data boundaries,
and record evidence before later modules investigate LOAT. The candidate is Stefano's
documented delegated-user internal-mail task, not a new retrieval system.

## Teaching flow

Module 1 introduces the questions and reviews registry facts and gaps. Here, use the
separate **Project Beacon Mail Agent**, not the support agent or flagged Relay record.
The instructor demonstrates before learners practice, then leads evidence review.
Learners carry their passport into Module 3 to compare observed behavior with actual
granted authority. Do not promise this mail runtime is deployed because it is registered.

| File | Use |
|---|---|
| [index.html](index.html) | Separate standalone eight-slide deck with built-in presenter notes |
| [slides.md](slides.md) | Aligned slide source |
| [speaker-notes.md](speaker-notes.md) | Timing, prompts, caveats, transition |
| [facilitator-guide.md](facilitator-guide.md) | Setup gates, failures, reset, answers |
| [sources.md](sources.md) | Actual runtime route and supporting sources |
| [Learner guide](../../labs/module-02-business-agent.md) | Synthetic brief, proposed prompts, checkpoints, passport, recovery |
| [Admin runbook](../../docs/08-module-02-admin-runbook.md) | Copy/paste agent registration, safe API/UI deployment, HTTP/live tests, handoff and cleanup |

| Step | Instructor teaching/demo/discussion | Guided practice | Total |
|---|---:|---:|---:|
| Module 1 bridge and outcome | 2 | 0 | 2 |
| Pretend project story, example email and when learners participate | 2 | 0 | 2 |
| Actual actor/route; Lab 1 sign-in | 1 | 3 | 4 |
| Draft demo; Lab 2 draft/review | 2 | 5 | 7 |
| Send explanation; Lab 3 receipt | 1 | 4 | 5 |
| Instructor-led evidence walkthrough | 7 | 0 | 7 |
| Lab 4 passport and owned gap | 0 | 5 | 5 |
| Debrief and Module 3 handoff | 3 | 0 | 3 |
| **Total minutes** | **18** | **17** | **35** |

Lab time is included, not added to the slide budget. Pre-class setup, sign-in recovery
and delayed delivery may require separate remediation. Rehearse before promising timing.

**Completion:** an approved task with checked receipt and attributed evidence, plus a
passport recording purpose, owner, actor, tool/data boundary, result/source/time/mode
and an owned next question. Missing evidence is a gap; a failed task is blocked, not
passed. A labeled content walkthrough can teach the concepts but is not live completion.

The draft contains no connected send button. `.invalid` addresses are non-routable
examples; replace them only after approved isolated preparation.

The sample's ACA-OBO name is not proof of OAuth OBO: its documented web UI uses
`MAIL_TOKEN_MODE=direct`. Mail sender and configured agent telemetry ID are distinct.
The source setup includes a blueprint secret and powerful instructor consents; no
end-to-end secretless/least-privilege claim is established.

Review content first. Then approve initial test identity/mailbox, internal recipient,
runtime/permissions, synthetic fixture, evidence path, cost bounds, and cleanup.
Validate two fresh learners and an independent timed rehearsal before hands-on release.
See the [master plan](../../docs/06-customer-learning-plan.md).
