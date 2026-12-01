# Module 1: Admin - Start Here

> **Short on time?** Use the [Admin guide, lab by lab](09-admin-lab-by-lab.md): for each lab, what to
> prepare, what to run, how to check it, and what to do if it fails. This runbook is the detailed reference.

<!-- source-only -->
[Open this as the instructor deck](https://cyberlorians.github.io/a365-hub/instructor/).
It adds what to show and say for every slide, and lab launch and recovery steps.
This Markdown file is the plain-text reference.
<!-- /source-only -->

**Goal:** Prepare the lab accounts, test sign-in, then deliver Module 1.
Complete this guide **and the Module 2 admin steps before class**.
The new scripts are a deployable package, not a claim that your tenant has been tested.

Use an authorized **dedicated lab tenant**. Never run this in production.
Keep the checkout and `.workshop` on a private, non-shared disk, not a synced/shared folder.
You need PowerShell 7.2+, Git, Azure CLI, approved Agent 365 entitlements, and
an admin authorized to create ordinary users/groups, assign the selected licenses,
and issue Temporary Access Passes (TAPs). Learners get **no admin roles**.

## Step 1: Get the files

**Do:** Open PowerShell 7 and run:

Already have the checkout? Open it in PowerShell and skip this clone block.
Do not copy the example over an existing working config.

```powershell
$ErrorActionPreference = 'Stop'
git clone https://github.com/Cyberlorians/a365-hub.git
if ($LASTEXITCODE -ne 0) { throw 'Clone failed' }
Set-Location .\a365-hub
```

From the repository root, prepare the local files:

```powershell
$ErrorActionPreference = 'Stop'
if (-not (Get-Module -ListAvailable Microsoft.Graph.Authentication)) {
  Install-Module Microsoft.Graph.Authentication -Scope CurrentUser
}
New-Item -ItemType Directory -Path .\.workshop -Force
if (-not (Test-Path .\.workshop\config.json)) {
  Copy-Item .\labs\workshop\config.example.json .\.workshop\config.json
}
$hub = (Get-Location).Path
```

**Check:** You see the scripts and a local config file. `.workshop` is excluded from Git.
Keep this PowerShell window open for the following commands.

**Next:** Step 2.

## Step 2: Set your lab values and create its group

**Do:** Replace these three values, then run:

```powershell
$tenant = '<your-tenant-guid>'
$domain = '<your-verified-tenant-domain>'
$run = 'beacon01'

.\scripts\New-WorkshopUsers.ps1 -TenantId $tenant -Domain $domain `
  -RunName $run -Stage PrepareGroup
```

Sign in as the authorized lab administrator. Review the requested Graph scopes before
consenting. The script creates one security group; it does not change any tenant policy.

**Check:** The output contains `Group ID:`. Record it privately.
An error stops the script; do not continue until it is resolved.

**Next:** Step 3.

## Step 3: Allow TAP sign-in for that group

**Do:** Open [Microsoft Entra admin center](https://entra.microsoft.com).
Go to **Entra ID -> Authentication methods -> Policies -> Temporary Access Pass**.
Enable TAP for the **A365 Hub beacon01** group from Step 2, not the entire organization.
Configure a lifetime that permits your planned 180-minute lab window and permits a
multi-use pass. Save. The actual tenant policy must allow the requested duration.

This is the one authentication-policy setup step; the script intentionally does not
weaken Conditional Access or change MFA/device-compliance requirements.

**Check:** The saved policy targets the correct group. Actual sign-in is tested in Step 5.
If you cannot edit it, have the Authentication Policy Administrator do this step.

**Next:** Step 4.

## Step 4: Create one learner and one test recipient

**Do:** List your actual license SKU IDs:

```powershell
Connect-MgGraph -TenantId $tenant -Scopes Organization.Read.All -NoWelcome
(Invoke-MgGraphRequest -Method GET `
  -Uri 'https://graph.microsoft.com/v1.0/subscribedSkus').value |
  Select-Object skuPartNumber, skuId, consumedUnits, prepaidUnits
```

Choose only the licensed services required by your tenant's Agent 365 enrollment.
The current read-only support-agent baseline review does not require Exchange mailboxes; include
a mailbox SKU only for a separately approved legacy mail exercise. Do not assume a
marketing bundle name is a Graph SKU. The retained script creates **two** accounts.

```powershell
$licenses = @('<approved-mailbox-sku-guid>', '<other-required-sku-guid>')
# If one SKU covers the approved requirements, put only that GUID in the array.
.\scripts\New-WorkshopUsers.ps1 -TenantId $tenant -Domain $domain `
  -RunName $run -Stage Provision -LearnerCount 1 `
  -SkuIds $licenses -UsageLocation US -TapLifetimeMinutes 180
```

Replace `US` if the lab's licensing location is different.

**Check:** The script reports these two accounts and a private credentials-file path:

```text
beacon01-learner01@your-domain
beacon01-recipient@your-domain
```

It records exact object IDs for later shutdown. It will not take over a same-name
account outside its manifest. It never prints TAP values to the console.

**Next:** Step 5.

## Step 5: Test Module 1 access before inviting learners

Sign in to [Microsoft 365 admin center](https://admin.microsoft.com/) in a private
browser profile using a learner account and TAP. Confirm the account, then check
**Agents > All agents > Registry** with standing read-only **AI Reader**.
If access fails, investigate before class and keep the presenter fallback available.
Module 1 does not require Outlook or an open mailbox.

The following mailbox checks are only for the **retired optional mail exercise**,
not a Module 1 or current support-agent Module 2 prerequisite:

**Do:**

1. Open the private credentials file locally, **off screen share**.
2. In a separate browser profile, open [Outlook](https://outlook.office.com/mail/).
3. Use the learner username and TAP. Follow the actual sign-in prompts.
4. Confirm the learner's mailbox opens.
5. In another isolated browser profile, repeat for the recipient account.
6. Send a training message from learner to recipient in Outlook and verify receipt.

**Check:** Both mailboxes work and the test arrives. A newly assigned license may take
time to provision a mailbox. A TAP does not bypass CA/MFA/device rules.
If any check fails, stop and resolve it with the relevant policy/license owner.

If preparation outlasts the passes, explicitly renew this run's TAPs immediately before
class, then distribute the updated private credential file:

```powershell
.\scripts\New-WorkshopUsers.ps1 -TenantId $tenant -Domain $domain `
  -RunName $run -Stage Provision -LearnerCount 1 -SkuIds $licenses `
  -TapLifetimeMinutes 180 -RenewTaps
```

Use the actual class learner count, not `1`, once additional learners exist. Renewal
invalidates the previous TAPs for those accounts; notify the affected lab users.

### Prepare the Module 1 registry review

**a-seed:** Prepare/preflight the Copilot Studio **Workshop IT Support Agent (synthetic)**
record and the separate **Project Beacon Relay Agent** record. No Academy course,
publishing, chat or knowledge test is required for Module 1. The support agent is a
private draft with one public knowledge source (learn.microsoft.com/troubleshoot/windows-client),
no write tools, Work IQ and Search all websites removed; its Data & tools shows public
sites, the windows-client source and the search_public_web tool. Assign a workshop-owned
account as its owner. If it is missing, recreate it from the Copilot Studio quickstart.

1. Open admin.microsoft.com > **Agents > All agents > Registry > Total agents**.
   Search **Workshop IT Support**, press **Enter** and open **Workshop IT Support Agent (synthetic)**.
2. Read Details **Owner**, **Created by** and **Entra agent ID**; distinguish missing
   reporting from known accountability.
3. Inspect **Data & tools** and **Permissions** as a real AI Reader learner. Learn
   guarantees full Data & tools only for AI Administrator and Global Administrator,
   so record what AI Reader sees. Blanks mean unknown; do not infer permissions,
   effective access or absence of tools.
4. **a-risk:** Open the separate Relay record (search **Project Beacon Relay**) >
   **Security > Risk details**. Verify **High** and **The agent is compromised.**
   Rehearse the existing approved training risk, not a live attack, without
   duplicate flags or changes to the useful support agent. Relay has no data or tools
   to review. Do not use the faulty **Agents at risk** count filter.
5. On the support agent, inspect **Activity** and report actual usage or its absence;
   inventory usage is not full execution traces or complete security/audit evidence.
   No Foundry or Copilot Studio Test activity is required; do not chat with the agent.
6. **a-l2:** Rehearse these registry checks in a fresh learner's read-only session,
   not chat/source tests. Orally explain a fact, gap and accountable next check.

Missing required risk uses the authorized instructor live view or remains an
unresolved access/setup issue; it is not a completed check. No maker role changes
or current Module 1 **a-publish** requirement. Prior admin observations do not
independently verify fresh learner access.

<a id="prepare-the-module-1-microsoft-helpdesk-sample"></a>
**Migration link:** The old helpdesk-preparation anchor now points to this registry
review. Academy is an instructor/Module 2 reference, not a current Module 1 gate.
The current Module 2 compares a proposed business job with this same support
record, using the [read-only baseline preflight](08-module-02-admin-runbook.md).
It requires no chat, runtime credits, new build, mail runtime or ticket tool.
Keep both modules' registry review read-only.

**Next:** Step 6, after the registry preflight checks pass.

## Step 6: Run Module 1 with the class

### Form-created learners: standing AI Reader access

The form/Logic App places users in the dynamic **A365-Workshop-Attendees** group.
That group can supply licenses and Conditional Access targeting, but a dynamic
group cannot hold an Entra directory role. Do not replace it or duplicate its
licenses/policies.

An authorized Privileged Role Administrator can run the following against the
approved lab tenant. Review the source membership first: AI Reader exposes
organization-wide agent information. This creates a separate **Assigned**,
role-assignable **A365-Workshop-AI-Readers** security group, assigns active standing
**AI Reader**, and copies enabled user members for initial backfill. Learners do not activate PIM.

Preview with `.\scripts\Sync-WorkshopAIReaders.ps1 -TenantId $tenant -WhatIf`.
Apply with `.\scripts\Sync-WorkshopAIReaders.ps1 -TenantId $tenant`.

**Normal onboarding is automatic:** the provisioner now runs **Create_user ->
Issue_TAP -> Add_AI_Reader_Group_Member -> Send_email**. New students are added
directly to the Assigned group; no PIM activation or recurring copy script is
required. The dynamic licensing/CA group remains unchanged.

The sync command above is for backfill/recovery only, not the normal onboarding
path. It does not remove members. Review removals/expiry separately.

For an existing deployment, use
[Enable-WorkshopAIReaderOnboarding.ps1](../scripts/Enable-WorkshopAIReaderOnboarding.ps1)
with the approved tenant, exact workflow resource ID and AI Reader group ID.
Preview with `-WhatIf`. It saves a private workflow backup and preserves existing
form, email, state and connection settings.

**Privilege boundary:** automatic role-assignable membership requires Graph
application permissions **GroupMember.ReadWrite.All** and
**RoleManagement.ReadWrite.Directory** on a dedicated user-assigned membership
identity attached to the provisioner. The original system-assigned identity keeps
its account/TAP/mail permissions, not these two additional grants. The latter is
tenant-wide role-management authority, not a group-scoped permission. This
explicitly approved automation is more privileged than ordinary account creation.
Restrict workflow editors and form access; do not copy this design into production
without a privileged-onboarding review. Membership failure stops the access email;
inspect the failed action rather than telling the learner their access is ready.

Verify the role is active, not eligible; then test a fresh learner session at
**Microsoft 365 admin center > Agents > All agents > Registry**. Have existing
learners sign out and back in after propagation. Use the presenter view until
the learner check passes.

See [Microsoft's role-assignable group restrictions](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/groups-concept).

**November 18 operator verification:** The separate group was created in the
authorized lab tenant with `isAssignableToRole=true` and Assigned membership.
The source contained one user; enabled source membership and an active tenant-wide
AI Reader assignment were read back successfully. A second sync passed without
requiring changes. This verifies directory configuration, not a fresh learner's
browser session. The original dynamic group was not modified. The provisioner
was subsequently updated for automatic membership as described above; cleanup
remains unchanged.

**November 18 end-to-end verification:** A synthetic form submission completed
account creation, TAP issuance, automatic AI Reader group membership, the explicit
membership-success check and the email-send action. Membership and the group's
active standing AI Reader assignment were independently verified through Graph.
The successful run was `08584065721540637307178060889CU58`.
Its membership request failed on attempt 0 during replication and succeeded on
attempt 1, demonstrating the retry path rather than just a first-attempt success.
All synthetic test users were removed afterward; the real learner remained.
Email-action success is not a claim of inbox receipt or learner browser access.

The first test exposed cached-permission behavior on the existing system identity.
The membership action now uses a dedicated user-assigned identity permissioned
before its first use. A second test exposed Graph's new-user replication delay.
The workflow retries only the observed resource-not-yet-present Graph 400 response,
up to twelve attempts/three minutes, and explicitly fails before email on other
errors or exhaustion. No perpetual retries or success-shaped fallback is used.

**Do:** Give each learner only their own lab username/TAP through an approved private
channel. Keep the recipient account with the facilitator. Then:

1. [Open Module 1 at slide 6](https://cyberlorians.github.io/a365-hub/#slide-6).
2. Have learners open the [numbered learner walkthrough](../labs/module-01-security-foundation.md).
3. Follow learner Steps 1-7 in order. **Next** moves slides; **N** opens your notes.
4. At learner Step 6, use the [answer key](../slides/module-01/exercise.md).
5. Introduce the four pillars, then conceptual evaluation/monitoring/tracing.
   Launch six-step Lab 3 after slide 11 and return to slide 12. Review the support
   agent first, then the flagged Relay record for the risk step. No student writes
   or maker-role assignments.

**Check:** Each learner orally explains an observed fact, a gap and the accountable
next check. No required copying, worksheet or submission. Lab 1 has three access
steps, Lab 2 one account check, Lab 3 six registry steps: eleven learner screens.
Plan 12 onboarding + 25 core minutes; rehearse and record actual time.

**Next:** Run the [Module 2 learner walkthrough](../labs/module-02-business-agent.md).

## Step 7: Close accounts when the workshop is over

**Do:** First preview, then disable **only this run's recorded accounts**:

```powershell
.\scripts\New-WorkshopUsers.ps1 -TenantId $tenant -Domain $domain `
  -RunName $run -Stage Close -WhatIf

# After checking the listed accounts:
.\scripts\New-WorkshopUsers.ps1 -TenantId $tenant -Domain $domain `
  -RunName $run -Stage Close
```

**Check:** Verify these accounts are disabled. The script also requests session
revocation. It does not delete mail, remove licenses, or delete users/groups.
The event owner must handle those exact objects under the retention policy and
securely remove expired TAP files. Never bulk-delete all "workshop" users.

**Next:** Follow the current Module 2 event/session close steps. Only if the retired
mail exercise was separately deployed, follow its scoped Azure cleanup reference.

<details>
<summary>Optional admin reference: roles, read-only Registry demo, onboarding alternatives, and run records</summary>

## 1. Select the run mode

Record one mode before opening any tenant portal:

| Mode | Allowed actions | Required evidence |
|---|---|---|
| Content review | Open slides/guide, discuss introductory pillars and illustrative task | Record findings; do not claim live registry access or create accounts |
| Prepared presentation | Present a preflighted read-only lab view or authorized sanitized prior run | Real target/source/time and limits; never imply prior-run data is current |
| Event onboarding + presentation | Approved form/account/sign-in flow followed by prepared presentation | Separate tested onboarding plan, support owner, credentials/privacy/expiry handling |

**Content-only mode:** skip the connected Lab 1 form and all tenant actions.
Event delivery uses a separately approved and tested form or private credential route.
Do not create a user merely to review Module 1.

## 2. Prepare the operator record

1. Assign presenter, access-support owner, evidence owner, and reset owner. One person
   may hold several responsibilities; do not confuse roles with standing admin rights.
2. Record event/run ID, content revision, mode, date/time zone, and evidence retention
   location in approved restricted records.
3. For a live view, record the authorized tenant, presenter account/role, actual feature
   entitlement, selected target's typed identifiers, and permitted scope.
4. Record what will be fictional, current, prior-run, or unavailable.
5. Confirm the blue deck is used; do not replace lesson content with an older deck.

**Checkpoint:** Mode and owners are known. Any missing live prerequisite means review/
prior-run mode, not permission escalation or a silent readiness claim.

## 3. Preflight the presentation without a tenant

1. Open [Module 1 slide 6](https://cyberlorians.github.io/a365-hub/#slide-6).
2. Click Next through slides 6-17; use Jump to return to slide 9.
3. In the separate instructor deck, confirm each show/say script matches its
   student slide. The source-only author preview retains Notes (N); students do not.
4. Open the student Labs view and the separate instructor deck; student pages do not
   contain instructor notes or an admin toggle.
5. Check the preparation matrix and confirm tenant actions remain gated by approval.
6. If printing, preview all seventeen slides; onboarding is outside the core timebox.
7. Keep the slide 16 oral discussion guide ready; no learner worksheet/submission.

**Checkpoint:** Correct slides, links, notes, and discussion guide. This is a content/browser
preflight, not a test of identity, policy, telemetry, or delivery timing.

## 4. Prepare one read-only agent view, only if approved

Skip this section for content review.

1. In a separate presenter browser profile, sign into the approved lab tenant with the
   smallest authorized role that supports the intended view. Confirm account and tenant.
2. Open Microsoft 365 admin center at `https://admin.microsoft.com`.
3. In the reviewed experience, select **Agents -> All agents -> Registry**.
   Recheck the actual tenant's navigation; do not invent a missing view.
4. Select Total agents, search Workshop IT Support, press Enter and open
   Workshop IT Support Agent (synthetic); repeat for Project Beacon Relay Agent. Read purpose, owner/publisher, available platform/
   access context, and activity/security information. Do not block, deploy, delete,
   change grants, or switch policy state.
5. Record what each field actually establishes. Verify identifiers against the real
   preparation record; display names and inventory counts alone are insufficient.
6. Prepare a sanitized authorized screenshot/prior-run record if needed, recording
   target/source/time and permission to show it.
7. Remove credentials, attendee information, unrelated tenant content, and sensitive
   prompts from any shared view.

**Checkpoint:** A legitimate view or explicitly labeled fallback exists. Slide 11
describes the prepared registry review, not a fictional card. Preflight AI Reader
for the exact run-owned learners as described in the lab-by-lab admin guide; if
blocked, use the authorized presenter view rather than a write role.
Zero risk counts, missing metadata or empty activity do not prove safety.
The separate Relay Agent's staged risk is required; no helpdesk sample is needed.
Select Total agents, search
Project Beacon Relay, press Enter, and open Security > Risk details. Verify High / The agent is
compromised. This worked in the admin view on November 19 while the risk-count
filter returned no agents. Preflight AI Reader visibility; use the live presenter
view for an access issue, never a write role. Missing profile risk blocks readiness.

Module 1 does not require opening Purview or Defender live. Slides explain those
control/evidence planes. No DLP, GSA/TLS, ISOC enrollment, connector, or query deployment
is a prerequisite.

## 5. Optional event onboarding: a separate approval gate

Skip for content review or a presentation without learner sign-in.

1. Obtain approval for the specific isolated event user lifecycle, form/data collection,
   licenses, TAP/authentication configuration, CA behavior, mailbox needs, and support.
2. Review the [existing deployment reference](05-onboarding-deployment-runbook.md) and
   the actual scripts/templates before choosing a preparation method. It is not a
   current-event readiness certificate.
3. **Do not run bulk teardown or age-based cleanup.** Local notes report automated
   cleanup disabled. Account age is not TAP expiry. Verify actual live state and
   approve a manifest-based cleanup plan independently.
4. After authorization, test one event submission end-to-end: intended identity,
   license/access, credential delivery, actual sign-in prompts, and intended app access.
   Never project TAPs or record them in public run notes.
5. Confirm configured credential lifetime/reuse rather than promise eight hours or
   no Authenticator/device prompts. Resolve restrictions with the policy owner.
6. Only then deliver slides 1-5: access process 2 minutes, submission 3, email 4,
   sign-in 4, readiness 2. Record actual timing separately.

**Checkpoint:** Explicit approval and actual end-to-end proof before enrollment is
described as working. Opening Microsoft 365 home does not prove registry visibility
or source retrieval. Both modules stay read-only; learners never inherit presenter admin roles.

## 6. Deliver the core in 25 proposed minutes

Follow the [learner guide](../labs/module-01-security-foundation.md)
and [per-slide notes](../slides/module-01/speaker-notes.md).

| Slides | Operator action | Checkpoint |
|---|---|---|
| 6-9 | Teach what an agent does, why access matters and how to verify its work through one support-ticket example | No deployed sample claim; Foundry concepts are not universal product telemetry |
| 10-11 | Explain four services; launch Lab 3 after slide 11 | Support agent first, then flagged Relay; six read-only checks |
| 12 | Return from Lab 3; map registry clues to five Entra controls | Lab fits slide 11 + 12's eight-minute internal budget; no learner duration label |
| 13-15 | Purview data protection, a wrong-ticket response and measurable value | Blank fields stay unknown; Activity is not full traces/security/audit |
| 16 | Four-question recap; discuss orally | One observed fact, one gap, one accountable next check; no written output |
| 17 | Establish normal before investigating abnormal; handoff | Same support record, proposed business boundary, read-only Agent 365 evidence; no runtime prerequisite |

No live attack, containment, tenant policy edit, or production-content demonstration.

## 7. Troubleshoot, close, and record

| Failure | Stop / recovery |
|---|---|
| Missing portal or role | Record reason, use labeled fallback; do not grant broad roles |
| Missing evidence | Mark unknown; no safety claim |
| Access/credential failure | Support owner handles approved recovery; never bypass CA |
| Wrong tenant, unsafe content, exposed secret | Stop sharing; follow authorized incident/remediation process |
| Inventory confused with complete observability | Revisit slides 9 and 14; ask what evidence is actually available |
| Time overrun | Remove extra demos, not safety caveats; record actual duration |

1. Collect only approved content feedback and instructor readiness observations;
   require no learner worksheet or submission.
2. Close presenter tenant tabs and sign out as appropriate; no deletion is required
   for a content-only walkthrough.
3. If onboarding created resources, use only its approved run manifest and verified
   cleanup process. Do not bulk-delete all `department=workshop` users.
4. Complete this run record in restricted event notes:

| Field | Record |
|---|---|
| Run ID / revision / date / operator | |
| Mode and selected actual target or fictional fixture | |
| Current/prior/synthetic/missing evidence and source/time | |
| Onboarding approved/tested or skipped, with reason | |
| Actual core minutes; independent facilitator or author-only review | |
| Knowledge-check outcome and remaining gap | |
| Error / owner / next step | |
| Reset not needed / verified / blocked, with manifest reference | |

**Release gate:** User feedback incorporated, actual chosen presentation mode prepared,
and independent timed rehearsal completed. Browser checks alone do not satisfy it.
See the [master plan](06-customer-learning-plan.md) and
[source map](../slides/module-01/sources.md).

## Content walkthrough record: October 30, 2026

The earlier browser record below predates the deployable package. Current package
checks: offline PowerShell/CLI/Graph/snippet assertions pass; all Bicep entry
templates compile; visible learner/admin steps and links pass the workshop validator.
These checks use fake services. No live tenant/user/model/mail test was run here.

| Verification | Result |
|---|---|
| Guide links cover core slides 6-18 in order | Passed static validation; proposed row timings total 25 minutes |
| All eighteen presentation slides at desktop/mobile widths | Passed browser visibility/layout and note-population checks |
| Learner/admin toolbar links, Home navigation, notes open/close | Passed browser checks |
| Restored navy/cyan branding | Verified unchanged |
| Live onboarding, real Registry/policy/evidence, reset | Not run |
| Independent facilitator and measured teaching duration | Not run; 25 minutes remains a proposed timebox |

This is an author-assisted content/browser walkthrough, not a completed event run record.

</details>
