# A365 Hub

## Adopt AI. Govern Agents. Protect the Business.

An open, attack-informed security workshop connecting Microsoft Entra, Agent 365,
Microsoft Purview, and Defender / integrated security operations.

**Current project map:** [Grounding and agreed delivery](grounding/README.md).
Module 1 remains the completed teaching reference; Module 2 follows its student
slides, guided labs and separate instructor-deck pattern. See the
[current handoff](docs/10-status-and-handoff.md) for validation and remaining gates.

**A correctly authenticated agent can still be manipulated into misusing legitimate
access.** Every module follows **risk -> control -> evidence -> decision**, anchored
in the Cloud-Architekt Agent Identities chapter and grounded in Microsoft Learn.

## Open the slides

| Module | Public presentation | Supporting material | Status |
|---|---|---|---|
| 1. See It. Control It. Protect It. | [Open Module 1](https://cyberlorians.github.io/a365-hub/#slide-6) | [Package and notes](slides/module-01/README.md) | Reworked content draft: 25-minute core; five separate onboarding slides |
| 2. Establish the Approved Agent Baseline | [Open Module 2](https://cyberlorians.github.io/a365-hub/module-02/#slide-1) | [Package and notes](slides/module-02/README.md), [lab](https://cyberlorians.github.io/a365-hub/module-02/?view=lab) | Same support agent as Module 1; eight teaching slides, one guided conversation lab; instructor Preview currently credit-blocked |

These are **separate, independently addressable slide decks**, not a combined local
review file. Press **N** for per-slide presenter notes. Use the module links in either
deck to switch presentations. Each HTML file also works offline for its own slides.

> Public course publication is not a hands-on readiness claim or tenant-agent
> publication. The November 30 instructor-account test reached the support agent
> but failed with `EnforcementUsageCredits`. No answer or citation was verified.
> No tenant configuration, sharing, permissions or billing was changed.
> Learner chat access still needs its own preflight.

## Deploy and run Modules 1-2

Each module has **two separate decks**, both in the original blue style:

Module 2 is an **instructor-led workshop with one guided hands-on lab**: explain and
demonstrate, practice, then review evidence together. Its proposed 35-minute budget
includes all teaching and labs; it is not a self-paced agent-building course.

**Student deck** (the main page, safe to project and share):
1. **Slides** - the teaching slides. After the lessons that need practice, a
   **Start Lab** button appears (Module 1 has three labs, Module 2 has one).
2. **Labs** - each lab is a handful of tiny steps: numbered "Do this" actions, a picture
   or real screenshot, copy boxes where needed, and a "You are done when" line. Module 1
   has no required copying or written submission. The last step of each
   lab sends you back to the next slide. No instructor material is in this deck.

**Instructor deck** (separate link, for the presenter only):
- **Before class:** one action per slide with copy boxes (accounts, deployment, tests).
- **Teach:** one slide per teaching slide. It says what to **show**, the exact words to
  **say**, a caution, and a running time check.
- **Labs:** how to launch each lab, the link to paste in chat, what to watch for at each
  step, a bundle of the lab's snippets to paste if a learner cannot see the screen, and
  what to do manually when something goes wrong.
- **After class:** closing accounts and cleanup.

Start here:

1. **Instructor:** [Module 1 instructor deck](https://cyberlorians.github.io/a365-hub/instructor/).
2. **Instructor:** [Module 2 instructor deck](https://cyberlorians.github.io/a365-hub/module-02/instructor/).
3. **Learners:** [Module 1 slides](https://cyberlorians.github.io/a365-hub/#slide-1) and
   [Module 2 slides](https://cyberlorians.github.io/a365-hub/module-02/#slide-1), using the
   instructor-provided account and tested support-agent chat link. If live access
   is blocked, discuss the labeled classroom example without claiming live completion.

Module 1 keeps its existing account/sign-in/registry flow. Module 2 uses the same
support agent: ask for simple laptop help, ask for simpler words, then check the
answer and any source shown. No mail runtime, recipient mailbox, new Azure/model
deployment, passport form or learner build. Students read only and do not perform repairs.
See the [current admin runbook](docs/08-module-02-admin-runbook.md) for capacity and
separately scoped learner chat access. Existing [deployment files](labs/workshop/)
and [scripts](scripts/) are retained for the [optional retired mail exercise](labs/module-02-mail-reference.md),
not required for this class.

## Decks and labs

| Module | Student slides | Student labs | Instructor deck |
|---|---|---|---|
| 1 | [Slides](https://cyberlorians.github.io/a365-hub/#slide-1) | [Labs](https://cyberlorians.github.io/a365-hub/?view=lab) | [Instructor deck](https://cyberlorians.github.io/a365-hub/instructor/) |
| 2 | [Slides](https://cyberlorians.github.io/a365-hub/module-02/#slide-1) | [Labs](https://cyberlorians.github.io/a365-hub/module-02/?view=lab) | [Instructor deck](https://cyberlorians.github.io/a365-hub/module-02/instructor/) |

Both decks have a progress bar, Next/Previous, a jump list, fullscreen, print and Copy.
Pictures marked "Illustration" are not live screens or evidence. The instructor deck is
public like everything else here, so it must never contain credentials or private
tenant/attendee information. No Copy button executes code or stores attendee data.

> **Verified so far (Module 1, Labs 1-2):** a test learner submitted the live access form
> (https://aka.ms/a365hub), the provisioner Logic App created the account and emailed the
> access details about two minutes later, and that test user signed in to Outlook with the
> Temporary Access Pass. That was a historical sign-in test, not the current learner
> route. Module 1 now uses the admin center directly, and Lab 2 is a one-screen,
> simple account check. Current Module 1 introduces four pillars and conceptual
> observability, then reviews a Copilot Studio support agent and the separate Project
> Beacon Relay Agent read-only.
> No new helpdesk deployment, Academy lab, agent build, chat or knowledge test is
> required. Use the [registry preflight](docs/07-module-01-admin-runbook.md#prepare-the-module-1-registry-review).
> On November 19, the
> staged Relay risk showed High / compromised in the agent's Security > Risk details.
> The registry risk-count filter returned no agents; Lab 3 uses the working profile route.
> Fresh-learner visibility of those details still needs validation. Module 2's
> shared instructor Preview showed a Ready Windows source and no configured action
> tools, but the exact question was credit-blocked. Both replies, citations and
> real learner-channel access remain unverified. Instructor scripts have not been
> rehearsed with a live class.

Module 1 uses generic illustrative IT support, not a deployed sample claim.
Slides 7-9 explain what an agent does, why its access matters and what proves its
work through one laptop-help/ticket example. Concrete checks introduce evaluation,
tracing and monitoring grounded in [Foundry observability](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability).
Management, governance, security and business value connect across the remaining core lessons.
Foundry specifics do not guarantee Copilot Studio/Agent 365 telemetry.
The [four-pillar reference](grounding/reference-images.md#images-4-7---ai-observability-overview-four-pillars)
informs original support-task teaching, not redistributed course screenshots
or artwork. The old Agent ID scenarios image remains rights-unconfirmed.
Lab 1 has three access steps, Lab 2 one sign-in check, Lab 3 six read-only checks
of the support agent plus the flagged Relay record: eleven learner screens. Lab 3 launches after slide 11
and returns to slide 12; learners orally explain a fact, gap and accountable next
check. Missing required staged profile risk is unresolved, not complete; blank
metadata is unknown and Activity is not full traces/security/audit evidence.
Module 2 now continues with the same support agent for advice only. Module 1's
structure, timing and labs are preserved; capability clarification, activity caveats
and the handoff are aligned. A future ticket tool needs separate approval and proof.

The Markdown guides remain a plain-text reference and the source of every copy-and-run
snippet used in the slides (a check fails if they drift):
[Module 1 learner](labs/module-01-security-foundation.md),
[Module 2 learner](labs/module-02-business-agent.md),
[Module 1 admin](docs/07-module-01-admin-runbook.md),
[Module 2 admin](docs/08-module-02-admin-runbook.md).
**New for admins:** [Admin guide, lab by lab](docs/09-admin-lab-by-lab.md): for every lab, what to prepare, what to run, how to check it, and what to do if it fails.
Build the decks locally with `node scripts/build-walkthroughs.mjs`; output is in ignored
`_site/` (student: `index.html` and `module-02/index.html`; instructor: `instructor/` and
`module-02/instructor/`). Edit teaching slides in `slides/module-01/index.html` and
`slides/module-02/index.html`; edit lab and setup steps and pictures in
`scripts/workshop-lab-content.mjs`; edit the instructor scripts in
`scripts/workshop-instructor-content.mjs`; page layout is in `scripts/build-walkthroughs.mjs`.
Use this same slides -> numbered labs -> separate instructor deck pattern for future modules.

## Complete eight-module story

See the [customer-facing module outlines](docs/01-full-day-workshop.md#customer-facing-outline)
for the proposed remote pilot series, guided activities, learner outputs, and the
four Agent ID scenario lenses. The table below retains current technical package names.

| # | Module | Learner output | Minutes |
|---|---|---|---:|
| 1 | See It. Control It. Protect It. | Registry review and discussion | 25 |
| 2 | Establish the Approved Agent Baseline | Same support agent: ask, simplify, check source; fact/gap/owner | 35 |
| 3 | Understand Identity, Authority, and Blast Radius | Authority diagram and justified boundary | 35 |
| 4 | Govern Creators, Access, and Lifecycle | Ownership/access/lifecycle decision | 40 |
| 5 | Protect Data and Record Control Evidence | Supported DLP result and owned Compliance Manager action | 40 |
| 6 | Recognize Agent Compromise and Misuse | Attributed identity/AI-native scenario evidence | 40 |
| 7 | Investigate and Contain in Defender / ISOC | Timeline, scoped response, retest/reset | 75 |
| 8 | Prove Readiness and Plan Adoption | Four findings and a 30-day pilot decision | 40 |

Proposed instruction: **330 minutes**. Onboarding 15 + lunch 45 + breaks 30 =
**420 minutes / seven hours**. Modules 1-2 alone: 60 instructional minutes plus
15 onboarding. Modules 3-8 are planned, not complete teaching packages.
That full-day proposal retains its onboarding allowance; the current Module 1
instructor budget is 12 onboarding + 25 core minutes, subject to rehearsal.

## Start here

| Goal | Link |
|---|---|
| Read the whole story and first-release plan | [Master learning plan](docs/06-customer-learning-plan.md) |
| See what each module needs for data/automation | [Per-module preparation matrix](docs/06-customer-learning-plan.md#16-per-module-data-and-automation-preparation) |
| Understand source contributions | [Integration map](grounding/integration-map.md), [grounding index](grounding/sources.md) |
| Follow the customer/security pitch | [Delivery playbook](docs/02-baseline-agenda.md) |
| Plan the full day | [Agenda](docs/01-full-day-workshop.md) |
| Check actual package status | [Roadmap](docs/module-roadmap.md) |
| Review the existing onboarding code | [Logic App quick start](labs/logic-app/README.md), [deployment runbook](docs/05-onboarding-deployment-runbook.md) |

## What we incorporate

- **Cloud-Architekt Agent Identities:** security spine in all eight modules.
- **Microsoft Learn:** supported behavior, roles, schemas, licensing, prerequisites, and limits.
- **Stefano's a365-lab-toolkit:** candidate shared UI/runtime and documented internal-mail task.
- **Approved GBB material:** selected setup explanation, AI-workload cases, and hunting patterns.
- **Blue16 explainers:** inspiration for original secure-AI/ISOC explanations, not copied implementation.
- **New A365 Hub authoring:** customer activities, passports, evidence records, answer keys, reset, and pilot assessment.

The original anatomy module becomes **Module 3**. The first new Module 2 establishes
approved behavior before later modules investigate misuse. The maker-heavy
"Agent in a Day" path is an optional extension, not four extra builds in the core day.

## Safety and readiness

Use a **dedicated authorized lab environment**, never production. The repository
contains existing identity-provisioning and access automation; its presence is not
proof that the current event deployment works. Local operational notes report
cleanup disabled. Verify actual state, expiry, roles, CA, licensing, and teardown;
do not enable account-age deletion as a shortcut.

The candidate Mail task uses delegated-user authority; its sample name does not prove
OAuth OBO. Its documented setup includes a blueprint secret and powerful instructor
consents. Do not promise secretless workload authentication or proven least privilege.
TAP-based attendee onboarding is a different authentication claim.

E7 is a connected value/entitlement discussion after identifying the gap. Basic DLP,
ordinary XDR, and ISOC are not all E7-exclusive. Additional Azure, ingestion, retention,
and capacity costs require assessment.

No raw GBB extraction, credentials, tenant IDs, attendee data, or third-party assets
without confirmed reuse rights belong in this repository.

## Publishing

The [Pages workflow](.github/workflows/module-01-pages.yml) validates both packages
and publishes Module 1 at the existing root and Module 2 under `/module-02/`.
Published status is visible in the repository's Actions and Pages deployment.

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [LICENSE](LICENSE).
