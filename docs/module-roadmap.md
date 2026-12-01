# Module Development Roadmap

**Updated December 1, 2026.** This is the eight-module security journey, replacing
the old six-module map. The original anatomy module moves to Module 3.

| Module | Current deliverable | Remaining gate |
|---|---|---|
| [1. See It. Control It. Protect It.](../slides/module-01/README.md) | Preserved 17-slide teaching baseline: five onboarding + twelve core; three labs and six-step support/Relay registry review; oral fact/gap/next check | Fresh-learner/read-only visibility and independent 25-minute core rehearsal; do not rework its labs for Module 2 |
| [2. Establish the Approved Agent Baseline](../slides/module-02/README.md) | Customer title: Meet Your Business Agent. Same synthetic support agent; eight slides, one six-step Agent 365 comparison lab; proposed boundary versus actual registry facts; oral baseline/not yet verified, fact/gap/next owner; December 1 admin registry check recorded separately | Fresh AI Reader visibility/completion, live presenter recovery, generated/public/browser checks and independent 35-minute timing remain unverified here |
| 3. Identity, Authority, and Blast Radius | Playbook-aligned scope, output, source map, preparation needs; [four-scenario authority exercise](../grounding/reference-images.md#image-3---agent-id-scenarios) | Actual authority diagram, validated activity, image provenance/reuse approval before deck publication |
| 4. Governance and Lifecycle | Playbook-aligned scope and governance-case design | Supported roles/entitlements, actual effect, reset |
| 5. Data and Compliance Evidence | DLP/Compliance Manager activity design | Scoped supported policy/result, action record and evidence |
| 6. Compromise and Misuse | Separate GBB/identity-case design | Authorized fixture, actual observed or labeled prior-run evidence |
| 7. Investigate and Contain | Defender/ISOC investigation and response design | Source/engine/schema/keys, scope, retest/reset |
| 8. Prove Readiness and Plan Adoption | Four flags and pilot decision design | Validated earlier evidence, answer key, timing |

## Publication versus readiness

- **Public draft:** reviewable content exists at stable module URLs.
- **Content-ready:** feedback incorporated, sources/supporting surfaces aligned.
- **Hands-on-ready:** actual task, supported controls/evidence, fresh accounts, explicit
  error recovery, safe reset, and independent timed rehearsal pass.

No tenant provisioning, test-user creation, GBB execution, or data generator deployment
was performed for the current publication. Automation candidates for all eight modules
are recorded in the [master plan](06-customer-learning-plan.md#16-per-module-data-and-automation-preparation).

The approved Module 2 correction is source authoring, not a new publication or tenant
readiness claim. It is **23 teaching/demo/discussion + 12 practice = 35 total**, with
slide 4 demonstration, ONLY lab on slide 5 and return to slide 6. Standing AI Reader
or live read-only presenter; full Data & tools visibility is not guaranteed for learners.
Missing metadata is unknown, not no access. Prior-run/synthetic examples never count
as current live learner completion. No role expansion, edits, chat, runtime test or
purchase is required. The earlier mail/conversation designs and historical chat credit
gate are superseded; preserve Module 1 and do not repeat Relay risk.

E7 includes E5 + Microsoft Copilot + full Entra Suite + Agent 365; base E5 already
has advanced Defender/Purview protections but not Agent 365. Show inventory/accountability
and next-action value, not automatic controls or measured ROI. Exact entitlements and
extra runtime costs remain separately assessed; this registry lab needs no runtime expense.

## Platform state

Existing managed-identity onboarding/deployment scripts remain in the repository.
Historical successful runs do not establish this event's live state. Local operational
notes report cleanup disabled. Verify TAP expiry, CA, licenses, mailbox/UI access, and
controlled cleanup. Never infer TAP expiry from account age.

No broad learner admin roles; presenter access stays presenter-only. XDR/Sentinel
read access, tenant changes, and entitlement details require per-event validation.

## Detection workstream

The [detection pack](../detections/README.md) remains a backlog, not tested production
rules. Candidate cases include blueprint credential changes, excessive grants, TAP
creation, secret-authenticating blueprints, and activity attribution. Validate current
`AgentsInfo`, relevant activity/behavior/alert tables, engines, keys, history, roles,
license, expected output, tuning, and response. New identities do not have a
fourteen-day baseline by default.

## Definition of done

Each module needs objectives, prerequisites, timed slide flow, sources, instructions,
checkpoint/answer key, actual role/control/evidence validation, error recovery, scoped
reset, and independent rehearsal. A source guide or README checkbox is not proof.
No secrets, live tenant identifiers, real attendee data, or unapproved third-party
content belongs in public packages.

Near term: preserve Module 1 -> align Module 2 with the registry comparison ->
verify actual visibility/recovery -> test fresh learners -> rehearse -> verify publication.
Then author Modules 3-8 against the same customer case
and playbook focus. See the [master plan](06-customer-learning-plan.md).
