# Secure AI Agents Workshop

**Current delivery decision - December 1, 2026:** instructor-led workshop with
guided hands-on labs. Module 1 is the completed teaching reference; Module 2 follows
its student slides, numbered lab and separate instructor-deck pattern. Preserve
Module 1 and its labs. Module 2 now puts learners in the operator role: match a useful
support job to its source/tool boundary and assign an owned next check, not a chat/
build or another Module 1 portal tour.
Both earlier mail and two-prompt support conversation designs are superseded. See the
[current grounding guide](README.md) and [Module 2 package](../slides/module-02/README.md).
The dated outline and alignment assessments below are retained as history, not a
request to rewrite the completed Module 1.

## See It. Control It. Protect It.

**A hands-on learning series helping security teams understand, govern, protect, and
investigate AI agents.**

Saved November 13, 2026, from the November 12 customer-facing outline. This is
curriculum grounding based on Brooke's proposed framing and the supplied
[Agent ID scenarios image](reference-images.md#image-3---agent-id-scenarios), not
an independent source of product behavior or a claim of delivery readiness.
The [delivery agenda](../docs/01-full-day-workshop.md#customer-facing-outline)
contains the expanded activities and proposed timing.

## What the workshop is

- **Hands-on learning.** Short teaching segments introduce each topic, followed by
  guided exercises using a sample business agent and prepared investigation evidence.
- **Modular and virtual.** Eight modules delivered as a series of remote sessions,
  with a practical outcome from each.
- **Shaped by your feedback.** Bechtel would be our proposed pilot customer, with
  feedback after each module helping refine the next session.
- **A controlled lab environment.** Exercises are planned for a dedicated
  Microsoft-hosted environment using synthetic business data. An approved Bechtel
  development tenant or subscription could also let your team retain selected work
  and build on it afterward.

## Proposed modules

### 1. See It. Control It. Protect It.

Understand why AI agents need governance and how Agent 365, Entra, Purview, and
Defender fit together. Explore agents running on Microsoft platforms, externally
hosted agents calling Microsoft APIs, and cross-cloud workflows. Identify what an
agent does, who owns it, what it can access, and where evidence should appear.

**Takeaway:** An agent-security readiness worksheet.

### 2. Meet Your Business Agent

**Current approved correction:** Technical name **Establish the Approved Agent
Baseline**. Act as an operator matching a useful Windows startup-advice job to actual
knowledge/tools for the same synthetic Workshop IT Support Agent. The request
uses the approved public troubleshooting guide and does not approve ticket creation,
email sending or device changes. It is author-written training intent, not an
authorized/deployed pilot or proven technical control.

Slide 2 shows **AUTHORED WORKED EXAMPLE**: user "My Windows laptop will not start.
What should I check first?"; expected helpful reply "Make sure the power cable is
connected. If it still will not start, contact IT support." Instructor reads it;
learners do not type/chat/test. Not a live agent answer, recording, retrieval result
or tenant evidence. Proposed usefulness is a quick, safe first step, not runtime proof.
User wants help; builder connects sources/tools; operator checks fit with the
owner-confirmed job. Supplied training intent awaits that confirmation.

Watch the focused live Data & tools comparison on slide 4: same agent and owner,
actual knowledge/tools against guide-only boundary. Then do the ONLY six-step lab,
**Check one source boundary**, on slide 5: supplied job/limits; same record/Data &
tools; actual knowledge/tool comparison; concrete follow-up; Details > Owner/team;
oral handoff. No mandatory Activity/Permissions/Security tour. Return to slide 6.
Exactly eight slides; **23 teaching/demo/discussion + 12 practice = 35 minutes**.
No Copilot Studio/Preview, chat, prompts/model calls, runtime expense, purchase or edits.

Eight lessons: Meet your business agent (2); Watch a normal support task (4); Your job:
check the fit (3); Find the gap that matters (5); Your turn: check one source boundary
(12); Explain the gap and next step (3); Why E7 and Agent 365 matter (3); Carry the gaps
into Module 3 (3).

If no fresh presenter view, label **December 1 prior admin observation**: Public sites;
https://learn.microsoft.com/troubleshoot/windows-client; search_public_web. Not current
learner evidence. Listing a guide does not establish guide-only enforcement; a
public-web tool raises a question, not proof of outside searching or policy violation.
Ask owner/builder to verify supported configuration and arrange a scoped test before
the pilot; do not assume instructions enforce it. Owner receives the follow-up, not
necessarily builds or acts. Other fields may differ; use actual facts, never invented
tools, screenshots or transcripts.

**Takeaway:** One actionable oral **Job + Saw + Need + Next owner/check** handoff.
No passport, worksheet, quiz or submission.
Missing metadata is unknown, not no access. Actual actor/grants/runtime success remain
unverified unless shown/tested later. Carry the same proposed approved job/source
boundary into Module 3 actual identity/access; Module 4 handles
actual approval/lifecycle changes. Do not repeat Relay risk.

Use standing AI Reader or an authorized live read-only presenter. Full Data & tools
visibility is not guaranteed for AI Reader; no broader roles or bypasses. Label
prior/synthetic examples and never count them as current live learner completion.
Fresh learner completion/timing remain unverified. Final sharpened-content browser/
deployment verification is pending with the parent; prior release evidence is history.

E7 includes E5 + Microsoft Copilot + full Entra Suite + Agent 365. E5 already has
advanced Defender/Purview protections; Agent 365 is not in base E5. Demonstrate
**Observe, Govern, Secure:** find record -> owned gap -> next control check, not
automatic controls, all-agent coverage or unlimited runtime. Later measure helpful
answers, time per request and cost; no measured savings or ROI.
Exact entitlements and additional runtime costs need separate assessment.

Reference-only supplied presenter-led L200 accelerator: **02. Observability.pptx**,
slides 5-6, 21-25 and 54; **01. Kickoff.pptx**, slides 15-20; **08. Closeout.pptx**,
slides 9-10. Original role/operator/outcome teaching, not copied text/artwork/whole
slides, every portal or builder setup. Originals are not redistributed.

### 3. Understand Agent Identity

Trace whose authority an agent uses, how it authenticates, and which permissions
determine its potential impact. Compare Microsoft-hosted, externally hosted, and
federated scenarios to understand what changes and what still needs protection.

**Takeaway:** An identity, authority, and access-boundary diagram.

### 4. Govern Access and Lifecycle

Explore ownership, sponsorship, approvals, access reviews, renewal, and retirement.
Review a sample governance case and decide whether an agent's access should be
retained, restricted, renewed, or removed.

**Takeaway:** A governance decision with an accountable owner and review date.

### 5. Protect Data and Tools

Examine how to keep agents within approved data and action boundaries. Test a
supported control using synthetic information, review the result, and identify
gaps requiring further action.

**Takeaway:** A documented control result and an owned improvement action.

### 6. Recognize Risky AI Behavior

Learn to distinguish identity compromise from misuse of legitimate agent capabilities.
Examine suspicious activity, compare it with expected behavior, and identify the
evidence and visibility gaps that should guide an investigation.

**Takeaway:** An evidence-backed finding and a clear investigation question.

### 7. Investigate and Contain in Defender XDR

Triage and hunt for agent-related activity, correlate evidence, and build an
investigation timeline. Choose a scoped containment action and verify its effect,
incorporating Sentinel and integrated security operations where supported.

**Takeaway:** An investigation timeline and a containment and verification plan.

### 8. Prove It and Plan Adoption

Apply the learning in a capture-the-flag challenge covering agent authority,
governance, data protection, and investigation. Turn the findings into a proposed
30-day Bechtel pilot with owners, success measures, and rollout boundaries.

**Takeaway:** Challenge findings and a practical adoption plan.

*Proposed pilot outline. Lab exercises, environment availability, licensing, and
supported capabilities will be validated before each module is delivered.*

## Module 1 alignment review - November 13, 2026

**Historical assessment before the November 13 alignment edits:** The module aligned with the purpose and main learner output,
but is not yet fully aligned with the revised scope and supporting references.
This assessment does not change the teaching deck or claim a fresh live tenant test.

| Updated outline expectation | Current evidence | Assessment |
|---|---|---|
| Explain why agents need governance | HTML slides 6-9 introduce agents, ownership/credential abuse, and dual attack surfaces | Aligned in purpose; the current opening is more attack-led than the broad outline |
| Connect Agent 365, Entra, Purview, and Defender | HTML slides 10 and 12-15 map visibility, identity controls, data protection, and investigation | Aligned |
| Explore the image's four overlapping scenario lenses | Facilitator guide includes a brief orientation; HTML has no explicit four-scenario comparison | Partial: guidance exists, but learner-facing teaching still needs the overview |
| Identify purpose, owner/actor, reach, and evidence | HTML slides 7 and 11 and the registry activity use these four questions | Aligned |
| Produce a readiness worksheet and next action | Learner guide, readiness check, and closing handoff retain the four answers, risk explanation, and next action | Aligned intent; plain-text references need to match the current live-registry route |
| Keep the first module introductory | HTML slide 8 introduces blueprint/principal/identity/user; slide 9 and its notes go into credential-abuse mechanics | Needs a scope pass: keep a brief orientation here, with detailed authority and attack-path teaching in Modules 3 and 6 |
| Make evidence gaps explicit, not guaranteed successes | HTML slide 11 says the registry risk count shows 1 after manual flagging | Needs correction: November 5 grounding records Entra risk while the registry remained 0 after more than three hours |

### Supporting-reference gaps

- The [HTML teaching deck](../slides/module-01/index.html) now opens with the
  Monday incident story and a real registry review. The
  [Markdown slide source](../slides/module-01/slides.md) and
  [learner guide](../labs/module-01-security-foundation.md) still describe the
  earlier synthetic-mail introduction and fictional teaching card. These should be
  reconciled before treating the package as aligned.
- The [facilitator guide](../slides/module-01/facilitator-guide.md) already places
  the scenario orientation in Module 1 and authority tracing in Module 3. That is
  guidance, not proof the overview is present in the student deck.
- Use the [November 5 registry findings](module-1-direction-and-registry.md)
  when correcting the staged-risk promise. Demonstrate confirmed risk in Entra
  where available and describe missing registry risk as a visibility/sync gap.

### Recommended alignment work

1. Add a concise learner-facing four-scenario orientation using original text;
   do not publish the supplied image until provenance/reuse is resolved.
2. Keep the four-question registry review and readiness worksheet as the core
   activity; move detailed authority/attack mechanics to the later modules.
3. Remove the guaranteed registry risk count and distinguish Entra's observed
   risk from Agent 365's registry visibility.
4. Align the HTML, Markdown, learner guide, and instructor scripts to the same
   story, evidence mode, and actual access prerequisites; then rehearse timing.

### Implemented alignment - November 13, 2026

The teaching deck now leads with the useful synthetic-mail case, includes the four
scenario lenses in original text, and keeps detailed identity/credential-abuse mechanics
for Modules 3 and 6. The registry lab, learner guide, notes and instructor scripts use
the same four-question readiness worksheet, including source/time, unknowns, one gap
and one owned next action. Staged risk is optional; no registry count or sync is promised.
AI Reader access is preflighted or replaced with labeled presenter/prior-run evidence.
The 18-slide structure and proposed 25-minute core remain; Lab 3 fits the existing
review/control-map segment. Fresh-learner live checks and independent timing remain
release gates, not outcomes established by content alignment.
