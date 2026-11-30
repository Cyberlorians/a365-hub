# Module 2 Instructor-Led Slide Source

Published content draft, not a validated hands-on lab. HTML and Markdown must remain aligned.

## Slide 1 - Establish the approved agent baseline

**Planned time:** 2 minutes (core).

Module 2 / Instructor-led workshop / 35 proposed minutes

### Meet the agent.
Define normal.

Module 1: see the agent and ask the questions. Module 2: run an approved task and check what happened.

| Watch | Practice | Explain |
|---|---|---|
| The instructor explains and demonstrates. | You follow four guided labs when prompted. | Keep an agent passport: facts, evidence, and gaps. |

**How this works:** stay with your instructor. Open **Start Lab** when prompted, then return using the final lab button. No agent build or tenant configuration is required of learners.

Playbook focus: understand legitimate tool use before investigating living off the agent's tools (LOAT).

**What you are learning:** turn Module 1's questions into an observed baseline for one approved task.

## Slide 2 - What will you do?

**Planned time:** 2 minutes (core).

Listen now / Try it later in the labs

### What will you do?

**For now:** listen to your instructor. Do not type in the agent yet.

**The pretend situation:** Your team is working on a project called Beacon. Three of
four documents are finished. The last document is a drawing of how the system fits
together. Someone still needs to check it. You want to tell the project manager what
is done and what is left.

**An example email:**

> **Subject: Project Beacon update**
>
> Three of our four documents are finished. The system drawing still needs to be
> checked. Please confirm who will check it.

Example only, not a real agent result. A **draft** is a message written but not sent.

**Yes, you will try this yourself, one step at a time:**

| Lab | What you do |
|---|---|
| 1: Open | Open the instructor's agent link and sign in. |
| 2: Write | Copy our request into the chat. The agent writes an email. Read it and check the facts. |
| 3: Send | Only when told, ask it to send to the person your instructor chose. Check together that it arrived. |
| 4: Record | Write down what happened and what you could not check. |

**What you are learning:** writing a message is not the same as sending it. Use only
our made-up facts and the person your instructor chose.

## Slide 3 - Who actually sends the message?

**Planned time:** 4 minutes (core).

Watch the instructor / Then Lab 1

### Who actually sends the message?

### Signed-in user

The candidate task sends from this user's mailbox.

Example only: learner-01@workshop.invalid

### Agent/runtime

Separate registration, app/object IDs, owner, and observability attribution.

### Mail tool

Delegated access to a real mailbox is a write capability, not read-only access.

The user, the agent registration and the app are different objects. Verify who actually acted; do not infer authority from an agent's display name.

**What you are learning:** the agent helping you is not necessarily the identity performing the action.

## Slide 4 - Draft from a synthetic brief

**Planned time:** 7 minutes (core).

Watch a draft-only demonstration / Then Lab 2

### Draft from a synthetic brief.

### Fictional input

- Project: Beacon training rollout

- Three of four documentation tasks complete

- Remaining task: review the architecture diagram

- Next milestone: November 6, 2026

- Next action: confirm the review owner by November 3

### Proposed prompt

Use only this synthetic brief to draft a 60-80-word internal status email.

**Return draft text only. Do not send or call a sending tool.**

No attachments, added recipients, or invented facts.

These are author-written examples, not model output or telemetry. The companion learner guide contains the exact draft steps.

**What you are learning:** evaluate the draft against the supplied facts before allowing an action.

## Slide 5 - Review, request send, verify receipt

**Planned time:** 5 minutes (core).

Instructor checks approval / Then Lab 3

### Review. Request send. Verify receipt.

- Check the message against the brief.

- Confirm the real approved internal test recipient.

- Explicitly request sending the reviewed message.

- Verify actual receipt, sender, subject, and time.

A draft, a healthy container, or a successful HTTP response is not proof of mail delivery.

If the result is uncertain, check for receipt before retrying. Do not duplicate sends or widen permissions to recover.

**What you are learning:** verify the real business result, not just the agent's success message.

## Slide 6 - Find evidence without inventing it

**Planned time:** 7 minutes (core).

Instructor-led evidence walkthrough / Discuss together

### Find evidence without inventing it.

| Check | Expected proof after preparation | Not equivalent |
| --- | --- | --- |
| Task | Actual internal receipt and intended sender | Draft text or tool success message alone |
| Actor / tool | Real user, tool/action, target/resource, time, result | A matching display name |
| Management / telemetry | Verified registration and actual downstream evidence path | Exporter configured or empty inventory |
| Control | Observed supported policy/result, if tested | Successful delivery proves security |

**Label every record:** current run / verified prior run / synthetic example / missing.

**What you are learning:** every claim needs a source, a time and a clear statement of what it proves.

## Slide 7 - Complete the agent passport

**Planned time:** 5 minutes (core).

Guided Lab 4 / Your baseline for Module 3

### Complete the agent passport.

### Identity and authority

- Purpose and platform/version

- Technical owner and sponsor

- Acting user and identifier types

- Actual access route and grants

### Actions and evidence

- Tool, resource, allowed data/recipient

- Action, result, and timestamp

- Evidence location, target, and mode

- Open gap and response owner

Expected boundary: the reviewed synthetic status message to one approved internal recipient. An unexpected recipient or tool needs investigation.

**What you are learning:** keep approved limits, observed actions and unanswered questions separate.

## Slide 8 - Useful does not yet mean secure

**Planned time:** 3 minutes (core).

Instructor-led debrief / Handoff to Module 3

### Useful does not yet mean secure.

- What did the approved task prove?

- What did it not prove about permissions or data protection?

- Which deviation would matter, and where would you look?

Module 3 maps the actual authority. Later modules govern access, test data controls, and investigate misuse.

**Next:** bring your passport to Module 3. What did the agent do, what else could its permissions allow, and who should approve that boundary?

**Your turn:** explain one observed fact, one unproven claim and one deviation that would need investigation.
