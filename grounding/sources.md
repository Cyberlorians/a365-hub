# Grounding and Source Index

For the current instructor-led delivery decisions, Module 1/2 continuity and
consolidated project map, start with the [grounding guide](README.md).
The product-source review dates below remain historical; consolidation is not a
fresh verification of Microsoft product behavior.

## Current Module 2 operator/source-boundary story - December 1, 2026

The earlier mail and two-prompt support conversation designs are **superseded**.
**Meet Your Business Agent** (technical name: **Establish the Approved Agent Baseline**)
puts learners in the operator role: match a useful support job to actual source/tool
metadata for Module 1's synthetic Workshop IT Support Agent and assign an owned next
check. Preserve Module 1/labs;
do not repeat its tour or Relay risk and do not perform Module 4 approval/lifecycle changes.
Exactly eight slides, ONLY lab on slide 5 after a live slide 4 demonstration, return
to slide 6; **23 teaching/demo/discussion + 12 practice = 35 total**.

Eight lessons: Meet your business agent (2); Watch a normal support task (4); Your
job: check the fit (3); Find the gap that matters (5); Your turn: check one source
boundary (12); Explain the gap and next step (3); Why E7 and Agent 365 matter (3);
Carry the gaps into Module 3 (3). The lab title is **Check one source boundary**.
Six actions: supplied job/limits; same record/Data & tools; actual knowledge/tool
comparison; concrete follow-up; Details > Owner/team; oral **Job + Saw + Need +
Next owner/check**. No mandatory Activity/Permissions/Security tour.

Slide 2 is **AUTHORED WORKED EXAMPLE**, not a live agent answer, recording, retrieval
result or tenant evidence. Instructor reads it; learners do not type/chat/test.
User: "My Windows laptop will not start. What should I check first?"
Expected helpful reply: "Make sure the power cable is connected. If it still will not start, contact IT support."
Proposed usefulness is a quick, safe first step, not successful runtime.
Slide 3 distinguishes user (wants help), builder (connects sources/tools) and operator
(checks fit with owner-confirmed job); supplied intent awaits owner confirmation.

Reference-only supplied accelerator: **02. Observability.pptx**, slides 5-6 (personas/
control planes), 21-25 (user/builder/operator, risk-to-action, outcomes), 54 (staged
adoption); **01. Kickoff.pptx**, slides 15-20; **08. Closeout.pptx**, slides 9-10.
Use its presenter-led L200 roles/operator/outcomes approach in original teaching,
not copied text/artwork/whole slides, every portal or builder setup. Originals are
not redistributed or linked as tracked Markdown dependencies.

| Current source, reviewed December 1 | Use and boundary |
|---|---|
| [Agent registry overview](https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview) | Central inventory/accountability and exact record selection; not runtime/approval or all-agent coverage proof |
| [Agent details and Data & tools](https://learn.microsoft.com/microsoft-agent-365/admin/agent-details#agent-data-and-tools) | Platform-reported metadata. Full Data & tools access is documented for AI Administrator/Global Administrator, not guaranteed for AI Reader. Empty metadata can be unconfigured, unsupported or unsynced; it is not proof of no access |
| [Current E3/E5/E7 comparison](https://learn.microsoft.com/copilot/plan/compare-copilot-e3-e5-e7) | E7 includes E5 + Microsoft Copilot + full Entra Suite + Agent 365. E5 already has advanced Defender/Purview protections; Agent 365 is not in base E5. Exact entitlement/product terms still need assessment |
| [Module 2 source/evidence map](../slides/module-02/sources.md) | Distinguishes official documentation, author-written training intent, prior admin observations and missing live learner proof |

Use standing AI Reader or an authorized **live read-only presenter view**. Missing
record/tab/access must be reported; stop hands-on or follow the live presenter
without broadening roles. Prior-run/synthetic examples never count as current live
learner completion. Say **Job + Saw + Need + Next owner/check** with an actionable
follow-up; no passport, worksheet, quiz or submission.

The proposed request does not deploy/authorize a pilot or prove a technical control.
It stays Windows startup advice from the approved public guide only, no tickets/
email/device changes. On slide 4 confirm the same agent/owner and compare actual
Data & tools. If no fresh presenter view, label **December 1 prior admin observation**:
Public sites; https://learn.microsoft.com/troubleshoot/windows-client; search_public_web.
Not current learner evidence. A guide listing does not establish guide-only enforcement.
A public-web tool raises a question, not proof it searched elsewhere or violated policy.
Ask owner/builder to verify supported configuration and arrange a scoped test before
the pilot; instructions alone are not verified enforcement. Details owner/team receives
the follow-up, not necessarily builds or acts. Use actual facts if different; no
invented tools/screenshots/transcripts. Carry same job/source boundary into Module 3
actual identity/access; Module 4 approval/lifecycle later.
Actual actor, effective grants and runtime success remain unknown unless shown/tested
later. Usage is not a trace, policy test or measured value; reported protection is not
a passed control test. **Observe, Govern, Secure:** find record -> owned gap -> next control check,
then deeper Entra control, Purview data and Defender investigation.

The historical `EnforcementUsageCredits` error is from the removed chat path, not a
current prerequisite. No Copilot Studio/Preview, chat, prompts/model calls, runtime
expense or purchase is needed. No automatic controls, unlimited runtime, universal
coverage or measured ROI is claimed. Assess additional runtime costs separately.
The December 1 admin registry check is recorded in the runbook/handoff; fresh learner completion and timing
remain unverified in this documentation update.
Later measure helpful answers, time per request and cost, not claimed measured savings.
Final sharpened-content browser/deployment verification by the parent is pending;
prior release evidence in the handoff is dated history.

## Historical baseline source register

**Updated November 21, 2026.** Product behavior comes from Microsoft Learn.
The Cloud-Architekt Agent Identities chapter is the required security spine in every
module. A reviewed source does not prove a deployment, entitlement, or reuse permission.

The baseline **39-entry source register**, immutable reviewed revisions, and product
boundaries are in the [master plan](../docs/06-customer-learning-plan.md#14-grounding-and-traceability).
The [integration map](integration-map.md) explains exactly what we reuse, adapt, or author.
Supplemental user-supplied visual grounding is cataloged below and in the
[reference-image notes](reference-images.md).

| Source family | Role |
|---|---|
| [Cloud-Architekt Agent Identities](https://github.com/Cloud-Architekt/AzureAD-Attack-Defense/blob/09e9d2365e89c1eedb36c8a01ac0a3dcbb229a27/AgentIdentities.md) | Dual attack surfaces, objects/authority, management and ownership risks, LOAT, investigation, mitigations |
| [Microsoft Learn Agent 365](https://learn.microsoft.com/microsoft-agent-365/overview) | Current supported platform behavior and prerequisites |
| [Microsoft Foundry observability](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability) | Evaluation, monitoring and tracing across the AI lifecycle; official grounding for operational/quality visibility, with Foundry-specific integration and consumption-cost boundaries |
| [Entra governance](https://learn.microsoft.com/entra/id-governance/agent-id-governance-overview), [CA](https://learn.microsoft.com/entra/identity/conditional-access/agent-id), [agent risk](https://learn.microsoft.com/entra/id-protection/concept-risky-agents) | Five-pillar control structure, flow/role/licensing boundaries |
| [Purview for Agent 365](https://learn.microsoft.com/purview/ai-agent-365), [DLP](https://learn.microsoft.com/purview/dlp-learn-about-dlp), [Compliance Manager](https://learn.microsoft.com/purview/compliance-manager) | Supported data controls and owned improvement evidence |
| [Defender agent investigation](https://learn.microsoft.com/defender-xdr/security-for-ai/ai-agent-detection-protection), [ISOC](https://learn.microsoft.com/defender-xdr/isoc-overview) | Evidence, response, operating model and eligibility |
| [Stefano's a365-lab-toolkit](https://github.com/stefanpems/a365-lab-toolkit/tree/1a1d3f5253771a20915fa519aaaa58f576a5cf35) | Retired optional mail runtime/UI; not current Module 2. Later governance/observability use needs separate selection and proof |
| [GBBLabs](https://github.com/mcaps-microsoft/GBBLabs) | Selected approved SDK/setup, workload case and hunting patterns; authorization may be required |
| [Blue16 Secure AI](https://blue16.nl/secure-ai-explainer.html#why) and [ISOC Explained](https://blue16.nl/isoc-explainer.html) | Inspiration for original explanations, not copied code/artwork or pricing authority |
| [Reference-only four-pillar provenance](reference-images.md#images-4-7---ai-observability-overview-four-pillars) | Informal conceptual reference; screenshots are not redistributed. Module 1 uses original support-task explanations and visuals, not copied course material or verified product behavior |
| [Explore Microsoft Agent 365 (Learn learning path)](https://learn.microsoft.com/en-us/training/paths/agent-365-solutions/) | Official three-module path; see the [module mapping](#microsoft-learn-learning-path-explore-microsoft-agent-365) below. Cite and paraphrase; do not copy its text, screenshots or exercises |

## Prior research retained for context

- [Datadog Agent ID series](datadog-agent-id-series.md)
- [Compass ownership/consent research](compass-agent-id-security.md)
- [Object-scoped disable research](ms-learn-disable-agent-identities.md)
- [Reference-image notes](reference-images.md)
- [Module 1 direction, registry and admin seeding](module-1-direction-and-registry.md)

## Curriculum grounding

### Microsoft Learn learning path: Explore Microsoft Agent 365

**Reviewed November 23, 2026:** [Explore Microsoft Agent 365](https://learn.microsoft.com/en-us/training/paths/agent-365-solutions/),
three modules and 37 units. Microsoft owns this content; this note records structure
and paraphrased takeaways only. The unit text was read from a local copy kept outside
the repository.

| Learn module | Units | Takeaways used here | Workshop placement |
|---|---|---|---|
| [Get started with Microsoft Agent 365](https://learn.microsoft.com/en-us/training/modules/agent-365-get-started/) (beginner) | 9 | Agent 365 is a control plane framed as Observe, Govern and Secure; it extends the admin center, Entra, Purview and Defender to agents; Copilot Studio agents integrate automatically | Module 1: matches slide 6 (See, Control, Protect) and slide 10 (four services) |
| [Monitor and manage agents with Microsoft Agent 365](https://learn.microsoft.com/en-us/training/modules/agent-365-monitor-manage/) (intermediate; AI Administrator and an Agent 365 license) | 12 | Overview page, registry indicators (total agents, agents at risk, agents without owners, unmanaged agents, connected platforms), agent map, exceptions, adoption and usage measures | Module 1 lab context; Module 8 value. Ownerless and unmanaged agents support the slide 12 accountability point |
| [Govern agents using Agent 365](https://learn.microsoft.com/en-us/training/modules/agent-365-govern/) (intermediate; AI Administrator and an Agent 365 license) | 16 | Agent settings, policy templates, access packages, onboarding, owners, blocking, rules that expire or flag agents, tools, audit logs | Modules 4 and 5 (access, lifecycle, tools) |

**Where the [Entra Agent ID introduction unit](https://learn.microsoft.com/en-us/training/modules/agent-365-monitor-manage/introduction-agent-identity)
and the beginner-level ideas belong (paraphrased):**

| Idea from the Learn path | Workshop module | Use |
|---|---|---|
| Observe, Govern, Secure as the three jobs of a control plane | 1 | Already framed as See, Control, Protect (slide 6) |
| Agents built in Copilot Studio, Foundry or Agent Builder register automatically and receive an agent identity; agents built elsewhere must be registered | 1 (one line, slide 10), 3 (the deep dive) | Explains why the support agent and the command-line-registered Relay differ in Data & tools |
| An agent identity is a unique, persistent enterprise identity separate from people and generic app registrations | 1 (slide 12 row 1), 3 | Plain-language definition; Module 3 covers identity types and objects |
| Registry counts: total agents, agents at risk, agents without owners | 1 (lab step 1, slide 12) | Read-only orientation; the at-risk filter has a known bug, so read the counts and do not click them |
| Shadow AI: unmanaged agents or AI apps deployed without the organization's awareness, versus intentionally chosen developer "local agents". The admin center's Agents > Shadow AI page checks known platforms (20 listed, none detected in the workshop tenant on November 23, 2026) and Learn's [Local agents (preview)](https://learn.microsoft.com/microsoft-agent-365/admin/agent-local) page covers detected developer tools | 1 (one sentence, slide 6), 4 (discovery and lifecycle opener), 6 (an exposure path), 8 (is discovery coverage ready?) | Beginner definition now; the discovery and governance work belongs in Module 4. Local agents is a Frontier preview that needs an E3 license, Intune-enrolled Windows devices and a qualifying role, so do not promise it. AI Reader visibility of the Shadow AI page is unverified |
| Assistive, autonomous and user-like agents need purpose-built identity | 3 | Identity types and authority tracing |
| Policy templates, access packages, owners, blocking, auto-expiry rules, audit logs | 4 | Administrator exercises for access and lifecycle |
| Tools and MCP servers an agent can use | 5 | Data and tool controls |
| Observability data handling, residency and compliance | 5 and 8 | Data handling and readiness questions |
| Agent effectiveness: adoption, active users, run time | 8 | Value measurement beyond usage counts |
| Exceptions (missing owner or platform, security risk, not required) and agent map | 4 and 7 | Lifecycle hygiene; investigation context |

**Learner-facing "learn more" links (optional reading, linked from Module 1 slide 17 and the
learner guide):** the [Monitor and manage agents unit](https://learn.microsoft.com/en-us/training/modules/agent-365-monitor-manage/monitor-agent)
(overview page, registry and agent map) and the [learning path](https://learn.microsoft.com/en-us/training/paths/agent-365-solutions/).
The [registry inventory exercise](https://learn.microsoft.com/en-us/training/modules/agent-365-monitor-manage/exercise-explore-agents-inventory)
is an optional administrator follow-up only; it covers the same ground as Lab 3.

**Boundaries:** The Monitor and Govern modules are administrator exercises, including
blocking agents and changing policy. Workshop learners hold read-only AI Reader, so use
them as instructor or later-module grounding, not Module 1 learner steps. The
Monitor module's example uses the Microsoft Researcher agent with data sources
shown; in the workshop tenant on November 23, 2026 Researcher showed no knowledge
sources, no tools and no owner, so do not assume the course's example screens match
the tenant.

### Foundry observability: source grounding and placement

**Reviewed November 21, 2026:** [Observability in Generative AI - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability).
The source describes three complementary capabilities:

- **Evaluation:** Assess task/output quality, safety and reliability using suitable
  tests and evaluators; one successful response is not comprehensive validation.
- **Monitoring:** Watch operational and quality signals over time, such as latency,
  errors and token consumption, where the application is integrated and configured.
- **Tracing:** Follow recorded execution steps across model calls, tools and services.
  A trace is execution evidence, not a complete account of internal model reasoning.

These are technical capabilities, not replacements for the four introductory
management, governance, security and business-value lenses in the supplied screenshots.

| Module | Placement | Scope |
|---|---|---|
| 1: See It. Control It. Protect It. | After explaining agent capabilities and least privilege through one support job; teach concrete evidence before naming observability concepts | Check the actual ticket, recorded tool steps and reliability across requests. No Foundry setup, evaluator configuration or external lab |
| 2: Meet Your Business Agent | Proposed-use versus registry-evidence check | Compare intended advice-only use with platform-reported metadata and state missing proof; no runtime test, trace or evaluator is required |
| 6: Recognize Risky AI Behavior | Quality/safety versus suspicious behavior | A poor answer, an evaluator score and a security detection are different evidence; adversarial testing stays approved and isolated |
| 7: Investigate and Contain | Runtime/tool evidence in the investigation timeline | Correlate validated traces with identity and data/security evidence; use prepared, labeled evidence where live integration is absent |
| 8: Prove It and Plan Adoption | Operational readiness and business value | Relate measured usage/performance/cost to an outcome; token counts alone do not establish value or total cost |

**Product and delivery boundaries:** The article describes Microsoft Foundry and its
Azure Monitor Application Insights/OpenTelemetry integrations. It does not establish
automatic Foundry telemetry for every Copilot Studio, Agent 365 or externally hosted
agent. Check instrumentation, collection, roles, regional support and applicable costs
before promising a live view. Foundry evaluations can incur consumption charges,
including playground evaluations described as enabled by default in the source.
Do not run evaluations or enable new instrumentation merely to teach the overview.
This grounding addition does not deploy anything or revise the published decks.

- [Customer-ready eight-module outline and Module 1 alignment review](workshop-customer-outline.md)
  - Brooke's pilot framing plus the supplied Agent ID scenarios; curriculum direction,
  not product documentation or evidence of live readiness.

Historical notes can contain obsolete portal, table, integration, or licensing statements.
Use current Microsoft Learn and actual tenant validation before delivery. No raw GBB extract or unrelated external source-code/screenshot collection is
redistributed here. The four AI Observability Overview screenshots were informal
conceptual references, not redistribution permission; their reproduced files have
been removed. See the reference-only provenance note.

Cloud-Architekt contributor-owned material is MIT; preserve notices when reusing it.
Third-party assets and toolkit/GBB material need separate rights review.
