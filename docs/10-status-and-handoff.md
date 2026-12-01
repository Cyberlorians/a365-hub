# Status and handoff

Updated December 1, 2026 for the approved Module 1-to-2 correction.

## Current route

- [Grounding and current decisions](../grounding/README.md)
- [Module 1: preserved teaching baseline](../slides/module-01/README.md)
- [Module 2: Meet Your Business Agent](../slides/module-02/README.md)
- [Current read-only admin preflight](08-module-02-admin-runbook.md)

Module 1 retains its 17-slide structure, 12-minute onboarding, 25-minute core,
three labs and six-step registry review. Preserve those labs and the separate Relay
staged-risk exercise; do not review Relay again in Module 2.

Module 2's technical name remains **Establish the Approved Agent Baseline**.
Its distinct task is to compare a proposed business-use boundary with real Agent 365
registry evidence for the same synthetic Workshop IT Support Agent. It is not another
portal tour, runtime test or Module 4 approval/lifecycle exercise.

Exactly eight slides: Meet your business agent; What is this agent allowed to do?;
A request is not proof; Watch an Agent 365 review; Your turn: check the agent;
State the baseline and its gaps; Why E7 and Agent 365 matter; Carry the gaps into Module 3.
**23 teaching/demo/discussion + 12 guided practice = 35 minutes**, not additive.
Slide 4 demonstrates; slide 5 contains the ONLY six-step lab; return to slide 6.

The author-written request proposes Windows startup advice from an approved public
guide, with no ticket/email/device changes approved. It is not a deployed/authorized
pilot or proven technical restriction. Learners compare Details, reported Data &
tools/Permissions and Activity, optionally the reported Security list, then give one
oral "baseline/not yet verified" conclusion with observed fact, gap and next owner/check.
No passport, worksheet or mandatory written submission.

## What this documentation update establishes

The learner/admin guides, Module 2 Markdown slide package and active planning/grounding
overrides describe the registry route. Local build/browser validation passed as
recorded below. **Publication: verification/deployment pending.** Local validation
does not establish fresh learner completion, timed rehearsal or deployed public pages.

No code/HTML, tenant configuration, agent publishing/sharing, grants, consent or billing
was changed by this documentation work. The user's unrelated full-day agenda changes
are preserved. Modules 3-8 remain planned, not complete teaching packages.

## Actual prior observations, not current learner proof

Historical administrator observations identified the support agent/public guide.
On November 30, the instructor's Build view showed a private Draft, one Ready public
Windows source and no configured action tools/channels. Preview and the first question
returned `EnforcementUsageCredits` at **2026-11-30 20:27:40 UTC**. No support answer,
follow-up, actual citation or successful retrieval was verified.

The mail design and subsequent two-prompt support conversation are **superseded**.
Their runtime, scoped-chat and credit requirements are not current class prerequisites.
No Copilot Studio, Preview, prompt/model call, runtime expense or purchase is needed
for this read-only exercise.

## Admin-only live evidence - December 1, 2026

The signed-in shared account reached the exact support record in Agent 365 without
edits or model calls. Details reported **Draft**, a listed owner (name omitted),
**Copilot Studio** platform and a blank Entra agent ID. Data & tools reported
**Public sites**, https://learn.microsoft.com/troubleshoot/windows-client and
**search_public_web**. Permissions stated **"This agent doesn't have permissions
from Microsoft Entra ID"**.

This is the actual reported tab state, not proof of no effective/runtime access.
The reported public-web tool means **the proposed approved-guide-only restriction
is not verified**. The blank ID is not a no-identity/no-access finding.
Activity > Past 30 days showed **No data** for **Active users**, **Sessions**,
**Exceptions** and **Agent run-time**, with **Not enough data** for graphs.
Details showed **Last used: November 30**; that does not prove a successful task
and must not override the historical Preview failure. Fresh learner AI Reader and
timing are untested.
This sanitized admin evidence is not a prescriptive student answer key. A precise
timestamp/time zone was not supplied; retain those privately when recorded.

The December 1 read-only admin check also verified Module 1 Relay **Security > Risk details: High / The agent is compromised.**; no writes occurred and fresh learner visibility remains unverified.

## Remaining live-delivery gates

1. Retain the December 1 admin registry check's actual source/time/mode and missing
   metadata. Details, Data & tools, Permissions and Activity were checked as described
   above; do not infer runtime results or learner access.
2. Test two fresh assigned learner accounts with standing AI Reader. Full Data & tools
   access is documented for AI Administrator/Global Administrator, not guaranteed
   for AI Reader. No learner role expansion, policy bypass or alternate privileged login.
3. Rehearse missing record/tab/access recovery. Stop hands-on or follow the authorized
   presenter's **live read-only** view; keep blocked learner visibility unverified.
   Label verified prior-run/synthetic examples explicitly and never count them as
   current live learner completion.
4. Independently rehearse the Module 1-to-2 transition, exactly eight slides, six lab
   actions and return to slide 6 within 35 minutes. Fresh learner completion/timing
   remain unverified here; existing Module 1 live-visibility/rehearsal gates also remain.
5. Complete deployment and public teaching/lab/instructor-page verification against
   the locally validated source. Publication is not tenant-agent authorization
   or proof of a hands-on-ready full eight-module workshop.

Missing/hidden metadata means unknown, not no access. Usage is not an execution trace,
policy test or measured value. Reported protection is not a passed test. Actual actor,
effective grants and runtime success remain unknown unless separately shown/tested
later. Module 3 traces identity/grants; 4 approval/lifecycle; 5 data; 6 risk;
7 investigation; 8 adoption.

## E7 and Agent 365 value

The [official comparison](https://learn.microsoft.com/copilot/plan/compare-copilot-e3-e5-e7)
states that E7 includes E5 + Microsoft Copilot + full Microsoft Entra Suite +
Microsoft Agent 365. E5 already has advanced Defender/Purview protections; Agent 365
is not included in base E5. Show value through one inventory/accountability view,
visible metadata/gaps and the next accountable action, then deeper Entra, Purview
and Defender work. No automatic control configuration, universal agent coverage,
unlimited credits or measured ROI is claimed. Exact entitlements and additional
runtime costs require separate assessment; no runtime expense is needed for this lab.

## Build and publication handoff

### Local validation - December 1, 2026

- `node scripts\build-walkthroughs.mjs` and `node scripts\check-workshop.mjs` passed.
- Browser validation passed **315 screen checks**: 105 screens at each of
  **1440, 1024 and 390** pixels; zero page JavaScript errors or horizontal overflow.
- All four actual lab launch/Next/return flows passed. All eight Module 2 takeaways
  were reachable at 390 and 1024 pixels.
- Exact Module 1 comparison to HEAD found **15 of 17 teaching sections byte-identical**;
  only slide 7's capability clarification and slide 17's handoff changed.

**Publication: verification/deployment pending.** These are local package/navigation
results, not fresh learner AI Reader proof, a passed timed rehearsal or an
eight-module hands-on-readiness claim.

From the root, the maintainer runs:

```powershell
node scripts\build-walkthroughs.mjs
node scripts\check-workshop.mjs
```

Generated `_site/` pages remain ignored. Edit sources, not generated pages:
Module 1 root, Module 2 `module-02/`, separate `instructor/` pages and `?view=lab`.
Use explicit staging. Preserve the pre-existing agenda edits and the untracked,
rights-unconfirmed image; neither is part of this correction.
Close only event-owned sessions, not shared agents, sources, licenses or capacity.

## Consolidation

The active checkout retained project history and working content. Previous source
folders were preserved. Ignored `.archive/legacy-checkout/` retains conflicting
legacy files, and ignored `.workshop/` retains private local state.
Never publish either folder or treat local state as proof of deployment.
