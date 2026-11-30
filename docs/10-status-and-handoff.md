# Status and handoff

Updated November 30, 2026, following project consolidation.

## Start here

- [Current grounding and decisions](../grounding/README.md)
- [Module 1: completed teaching baseline](../slides/module-01/README.md)
- [Module 2: instructor-led package](../slides/module-02/README.md)

The project is consolidated in one independent checkout. The previous checkout and
worktree were preserved, not deleted. Current content and uncommitted edits were
copied; Git history was retained. Older conflicting files are stored in the ignored
local `.archive/legacy-checkout/` folder rather than overwriting the current workshop.
Private `.workshop/` state is also ignored. Do not publish either folder.

Publication updates only the workshop repository and GitHub Pages. No account
provisioning, consent or tenant configuration change is part of this release.

## Module 1 stays the reference

The existing 17-slide Module 1 package, its learner labs and supporting material
remain unchanged. It introduces the Workshop IT Support Agent and uses Project
Beacon Relay only as a separate flagged registry record. It does not prove the
Module 2 mail runtime works.

Student slides and labs are separate from instructor scripts, setup and recovery.
Learners use the approved lab account and existing read-only registry access; no
new maker, administrator or log-access role is required by these content changes.

## Module 2 continues the learning

Eight teaching slides with four guided labs, a private agent passport and a separate
instructor deck. Delivery is instructor-led: explain and demonstrate, practice,
then discuss evidence. The proposed 35-minute budget includes all labs.

The selected scenario remains the prepared Project Beacon Mail Agent: draft from
synthetic facts, review, explicitly request sending to one approved internal
recipient, and verify actual receipt. This is not a new retrieval agent or a
learner build. Its delegated-user route needs its own live preflight.

The passport carries observed actor/tool/data/result evidence and an owned gap into
Module 3's actual-authority analysis. Missing records remain missing; neither a
successful draft nor delivery proves least privilege or complete policy protection.

## Rebuild and check

From the project root:

```powershell
node scripts\build-walkthroughs.mjs
node scripts\check-workshop.mjs
```

Generated pages are in ignored `_site/`:

- Module 1 student: `index.html`; instructor: `instructor/index.html`.
- Module 2 student: `module-02/index.html`; instructor:
  `module-02/instructor/index.html`.
- Student lab view: append `?view=lab` when served.

Keep editing sources in `slides/`, `labs/`, `scripts/` and `docs/`, not generated
pages. Grounding is the decision/reference index, not a duplicate build source.

## Remaining delivery gates

1. Preserve Module 1's completed content; validate any outstanding fresh-learner
   registry visibility and actual rehearsal separately.
2. Verify the approved isolated tenant, ownership, licenses, runtime, exact access
   route, controlled recipient and actual grants before running Module 2 live.
3. Prove draft-only behavior, actual correct receipt and available attributed
   tool/runtime evidence. A configured exporter does not prove downstream ingestion.
4. Rehearse with fresh learner accounts and an independent instructor, including
   sign-in failure, uncertain delivery, missing logs and the full 35-minute budget.
5. Publish only after review. Local build/browser checks do not establish live
   tenant readiness. Do not run deployment or broaden permissions just to close a lab.

The pre-existing agenda edits and rights-unconfirmed reference image are preserved.
The image is reference-only and remains excluded from the generated site.
