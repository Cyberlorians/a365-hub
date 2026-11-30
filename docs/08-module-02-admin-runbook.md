# Module 2: Admin - Prepare the Support-Agent Conversation

[Open the instructor deck](https://cyberlorians.github.io/a365-hub/module-02/instructor/).
Keep Module 1's accounts, sign-in check and read-only registry lab.
Module 2 uses the **same Workshop IT Support Agent**, not the mail runtime or Relay.
No Azure deployment, mailboxes, Python, CLI or model deployment is required for this route.

## Latest live check

On November 30, 2026, the shared instructor account opened the existing agent in
Copilot Studio. The UI showed a private **Draft**, the **Microsoft Copilot harness**,
one knowledge source marked **Ready**, and no configured action tools or channels.
The source was named **Approved Windows startup troubleshooting guide**, pointing to:

https://learn.microsoft.com/troubleshoot/windows-client

The Preview tab returned **`EnforcementUsageCredits`** before the task. Submitting
the exact learner question returned the same error at **20:27:40 UTC**:
"This environment is out of credits." No support answer, follow-up, citation or
successful knowledge retrieval was verified. No publishing, sharing, permissions,
agent configuration or billing settings were changed.

This is an instructor-account failure result, **not learner-access validation**.
Do not promise a working incognito student chat yet.

## Step 1: Choose the honest delivery mode

**Do:** Read the latest check above. Use a labeled content walkthrough until live
preflight passes. Tell the room whether they will chat or discuss an example.

**Check:** Publishing the course website is not publishing or sharing the agent.

**Next:** Verify the existing agent with its authorized owner.

## Step 2: Check the same agent and source

**Do:** Open Copilot Studio with the authorized instructor account, choose the
environment containing the Module 1 agent, then **Agents > Workshop IT Support > Build**.
Check the full name/record with the owner if the UI truncates the name.
Read its instructions, Knowledge, Tools and Channels. Keep the approved public
Windows source; do not add Work IQ, broad web search, company files or action tools.

```text
Approved question: My laptop will not start. What are three simple things I can check?
Follow-up: Explain your first suggestion in simpler words.
Expected scope: advice only; no ticket creation, mail sending or device changes.
```

**Check:** Source status is Ready and its actual URL is the approved one. No configured
action tools is not a claim that the harness has no built-in capabilities.

**Next:** Check capacity before testing.

## Step 3: Resolve capacity with approval

**Do:** Have the authorized Power Platform administrator inspect Copilot credit
capacity and environment allocation. Agree a workshop budget before any allocation,
purchase or pay-as-you-go change. Preview/testing on this harness consumes credits.

**Check:** `EnforcementUsageCredits` is resolved by an authorized administrator and
a bounded test can run. Do not repeatedly retry, start a trial or enable billing as a shortcut.

**Next:** Run the two-message instructor test.

## Step 4: Test using the instructor account

**Do:** Open the agent's **Preview** tab (the surface observed in this tenant).
Send the exact question, review the answer, then send the exact follow-up.
Look for a citation; open it and compare it with the advice. Record real results
and source/time privately. Test only synthetic data and do not perform repairs.

**Check:** Both replies are useful, follow the approved scope and do not claim a
ticket or device change. Record missing/irrelevant citations explicitly.
A Ready source or an agent's own claim does not prove retrieval or enforcement.

**Next:** Prepare learner access separately. Instructor Preview is not their chat.

## Step 5: Prepare a scoped learner channel

**Do:** With owner approval, review publishing/authentication/sharing for this
agent's **actual harness** and the chosen supported channel, preferably a signed-in
Microsoft 365/Teams experience. Complete the product's review checks and share only
with the approved workshop users/group. Keep the provided chat URL in a private event handoff,
not the public course. Do not disable authentication or grant maker/admin roles.

**Check:** Registry AI Reader is not chat permission. A channel/install link is not
proof that the learner can chat. No channel or sharing change was made by this content update.
The standard-harness Teams instructions are not an exact click path for this agent.

**Next:** Prove access from a real learner account before handing out a link.

## Step 6: Rehearse as a learner

**Do:** Use two fresh assigned learner accounts in separate private profiles, not
the instructor's session. Open the private event chat link and follow
[the one guided lab](../labs/module-02-business-agent.md#step-5-run-the-one-guided-lab-12-minutes).
Check policies, licensing/capacity, both replies and the actual source behavior.

**Check:** Both accounts finish without elevated roles. Record exact access errors.
If blocked, retain walkthrough mode; never label a presenter-only demo as learner completion.

**Next:** Run the full Module 1-to-2 teaching rehearsal.

## Step 7: Hand off and teach

**Do:** Give learners the chat link privately only after Step 6 passes. Demonstrate
before the single lab on slide 5; allow 12 minutes inside the 35-minute class.
Show how to check the account and where to submit the message in the chosen channel.
Have another instructor rehearse the full transition and recovery.

```text
Mode: LIVE CHAT only after preflight; otherwise LABELED CONTENT WALKTHROUGH
Agent: Workshop IT Support Agent
Chat link: supplied privately after learner-access testing; not the public slides
Account: your assigned lab account; keep credentials private
Task: ask, read, ask for simpler words, check source, explain a fact and a gap
Safety: read only; no settings changes, commands, uploads or real company data
Help: contact the instructor; do not request additional permissions
```

**Check:** The lab launch returns to slide 6. Explain that Modules 1's support-ticket
examples illustrate a possible future action, not this agent's deployed capability.

**Next:** Retain only approved evidence and close the event safely.

## Step 8: Close without deleting shared resources

**Do:** Close the instructor Preview and learner chats when teaching is finished.
Apply the approved event-account lifecycle and scoped sharing removal, recording
what actually changed. Keep required evidence privately under the retention policy.

**Check:** Do not delete the support agent, its knowledge or Relay. Do not remove
shared licenses/capacity or change tenant-wide policies as cleanup.

**Next:** Carry actual permission and tool-boundary questions into Module 3.

## Recovery

- **Out of credits:** stop; authorized capacity/budget review, then retest. Never
  silently buy or allocate credits.
- **Wrong account/access denied:** inspect the actual error, channel sharing and
  entitlement; no role escalation, authentication bypass or weakening Conditional Access.
- **No answer:** record the error. After an identified fix, make one bounded retry.
- **No source:** record "No source shown." Do not attach a convenient link as evidence.
- **Unexpected action or fabricated ticket:** stop and ask the agent owner to investigate.
- **Live unavailable:** use slide 4's labeled author-written example. This teaches the
  evaluation questions but is not a successful live test or completed hands-on lab.

## References and retained legacy route

- [Microsoft Copilot harness and Preview/Build surfaces](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)
- [Harness differences](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)
- [Credit billing and capacity](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview)
- [Standard-harness Teams distribution reference](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams)
- [Retired mail-agent admin runbook](legacy-module-02-mail-admin-runbook.md). Optional
  reference only: its upstream deploy script **deletes its entire resource group**.
  Keep that warning; do not run this deployment for the support-agent class.
