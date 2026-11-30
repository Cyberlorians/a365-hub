# Status and handoff

Updated November 30, 2026 after the approved support-agent pivot.

## Current route

- [Grounding and current decisions](../grounding/README.md)
- [Module 1: preserved teaching baseline](../slides/module-01/README.md)
- [Module 2: same support agent, one guided conversation](../slides/module-02/README.md)
- [Current admin preflight](08-module-02-admin-runbook.md)

Module 1 retains its 17-slide structure, 12-minute onboarding, 25-minute core,
three labs and six-step registry review. Only tightly related capability/story
clarifications, usage caveats and the Module 2 handoff are adjusted.
Relay remains the separate staged-risk record; no agent is newly flagged.

Module 2 retains the established teaching/lab/instructor layout with eight teaching
slides. New flow: watch the support conversation, do one six-step lab, then discuss
relevance, simpler wording, actual sources and a fact/gap/owner. No mail workflow,
new build, passport form, written submission or computer repair.
Proposed 35 minutes: 23 teaching/demo/discussion + 12 practice; lab returns to slide 6.

## Actual shared-account test

The shared instructor account opened the existing Copilot Studio support agent.
Build showed the Microsoft Copilot harness, a private Draft, one Ready public
Windows troubleshooting source and no configured action tools or channels.

Preview initialization and the exact first learner question returned
`EnforcementUsageCredits`: "This environment is out of credits."
The submitted question failed at **2026-11-30 20:27:40 UTC**. No support answer,
follow-up, actual citation or successful retrieval was verified. Do not claim a
full successful conversation or working incognito student access.

No tenant agent configuration, publishing/sharing, grants, consent or billing was
changed. Publishing the course site is not publishing the tenant agent.

## Remaining live-delivery gates

1. Authorized administrator checks environment credit capacity/allocation with an
   approved budget. No silent purchase, trial or pay-as-you-go enablement.
2. Retest exact question and follow-up in instructor Preview; inspect actual sources
   if shown, preserving missing citations as gaps.
3. With owner approval, prepare a supported authenticated channel and scoped sharing
   for this agent's actual harness. Do not give learners maker/admin rights.
4. Test two fresh learner accounts through the actual learner chat URL. AI Reader,
   an installation link and incognito are not chat authorization.
5. Independently rehearse the Module 1-to-2 transition, the 35-minute module and errors.
   Existing Module 1 fresh-learner registry/risk visibility gates remain.

Until then, use the explicitly **author-written classroom example**. It teaches
evaluation questions, not successful live output, verified knowledge retrieval
or completed hands-on chat. A credit error remains blocked.

## Build and publication

From the root:

```powershell
node scripts\build-walkthroughs.mjs
node scripts\check-workshop.mjs
```

Generated `_site/` pages remain ignored. Edit the sources, not generated pages:
Module 1 root, Module 2 `module-02/`, separate `instructor/` pages and `?view=lab`.
Use explicit staging. Preserve the pre-existing agenda edits and the untracked,
rights-unconfirmed image; neither belongs in this publication.

The retired mail learner/admin references and existing deployment tooling remain
available but are not current class prerequisites. Older planning text describing
mail reflects the prior design and is superseded by this handoff and grounding.

## Consolidation

The active checkout retained project history and working content. Previous source
folders were preserved. Ignored `.archive/legacy-checkout/` retains conflicting
legacy files, and ignored `.workshop/` retains private local state.
Never publish either folder or treat local state as proof of deployment.
