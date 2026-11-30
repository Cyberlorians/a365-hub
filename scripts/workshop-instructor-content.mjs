import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { labSlides, labMeta, setupSlides, fig, flow, richText } from "./workshop-lab-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const site = "https://cyberlorians.github.io/a365-hub";
const decode = value => value.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const plain = html => decode(html.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
// The deck's speaker notes were written for a review draft; drop sentences that only make sense in review.
const reviewOnly = /\b(this|the) (review )?draft\b|review file|during this review|content review|not independently|no login happens/i;
const sanitize = value => value.split(/(?<=[.!?])\s+/).filter(sentence => !reviewOnly.test(sentence)).join(" ");
const firstSentence = value => value.split(/(?<=[.!?])\s+/)[0];

export function teachingSlides(module) {
  const html = fs.readFileSync(path.join(root, `slides/module-0${module}/index.html`), "utf8").replace(/\r\n/g, "\n");
  return [...html.matchAll(/<section class="slide" data-title="([^"]+)" data-minutes="([\d.]+)" data-phase="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map((match, index) => {
    const notes = /<template class="speaker-notes">([\s\S]*?)<\/template>/.exec(match[4])?.[1] ?? "";
    const heading = /<h[12][^>]*>([\s\S]*?)<\/h[12]>/.exec(match[4])?.[1] ?? match[1];
    const talk = sanitize(plain(notes).replace(/^(Planned time:\s*)?[\d.]+\s*minutes?[.;]?\s*(onboarding only\.?\s*)?/i, ""));
    return { n: index + 1, title: decode(match[1]), minutes: Number(match[2]), phase: match[3], heading: plain(heading), talk };
  });
}

const plan = {
  1: {
    prep: ["a-route", "a-formcheck", "a-tenant", "a-start", "a-files", "a-prepare", "a-group", "a-tap", "a-skus", "a-users", "a-signin", "a-renew", "a-seed", "a-risk"],
    rhythm: "a-teach", recovery: { 2: ["a-l1"], 3: ["a-l2"] }, after: ["a-close"]
  },
  2: {
    prep: ["b-mode", "b-agent", "b-capacity", "b-preview", "b-channel", "b-rehearse", "b-handoff"],
    rhythm: null, recovery: { 1: ["b-l1"] }, after: ["b-close"]
  }
};

// What the instructor says, slide by slide, in plain first-person language.
const say = {
  "1.1": "Welcome. Before the content, each of you needs your own lab account. You will request it with a short form, and the first lab shows every click. Use only the account the form gives you, never a personal or production one.",
  "1.2": "I am posting the form link in chat. It needs your name and an email you can open right now; company is optional. Tick I agree and submit once. If you submit twice you can end up with two accounts. Now run Lab 1.",
  "1.3": "In two to three minutes an email arrives with your username and a one-time pass, valid for eight hours. If you do not see it, check Junk. Treat the pass like a password: do not paste it into chat.",
  "1.4": "Sign in once at admin.microsoft.com with your lab username and TAP in a private window. If you already did that, just confirm the account menu shows your lab username. Lab 2 is a one-minute check, not another walkthrough. If blocked, ask for help and follow my view while we resolve it.",
  "1.5": "Today we learn the picture and review two registry records: a support agent and one that Security flagged. No building, chat testing or other course lab. Your standing AI Reader access is for read-only review. Tell me if access is blocked; follow my live view while we resolve the actual error.",
  "1.6": "An agent can read, decide and use tools with real access. We want useful work with clear boundaries. Some agents also arrive without anyone telling IT; that is shadow AI, unmanaged agents or AI apps deployed without the organization's awareness. See it: know purpose and accountability. Control it: approve access, data and tools. Protect it: check evidence and act on gaps. Today, explain what the registry shows and what it cannot verify. No written submission is required.",
  "1.8": "Keep the same laptop-help job. The agent needs the guide and permission to create a service-desk ticket. It does not need payroll records or permission to change employee accounts for this task. That is least privilege: access matched to the approved job. An owner must approve the boundary, and instructions alone cannot grant access. Successful sign-in is not proof that access was used safely. We explain the rule now; we do not change permissions.",
  "1.9": "The agent says it opened a ticket. What would prove that? First check the real ticket, its queue and its contents. Then ask for recorded calls showing which information and tool were used and whether creation succeeded. Across requests, watch failures, response time and usage. Checking results is evaluation; following recorded steps is tracing; watching the service over time is monitoring. A registry is a list of agents, not proof that their jobs succeeded. Ask the same accountable owner to arrange the result and action records. Our lab reviews what that list reports.",
  "1.10": "Four services, one job each. Agent 365 is the registry: it lists agents and shows reported ownership, access, activity and risk. Agents built in Copilot Studio, Foundry or Agent Builder appear in it automatically; agents built elsewhere must be registered. Entra manages the agent's identity, permissions and sign-in rules. Purview protects the information agents read and share. Defender helps recognize threats and investigate. We will review two registry records in the lab, then take Entra, Purview and Defender in that order. They need different roles and integrations, so no single service proves the whole picture.",
  "1.11": "Open our Lab 3 walkthrough. First find the Workshop IT Support Agent, the support agent from our slides. Read its owner, then its Data & tools and Permissions, and come back to Activity. Then, for step four, open a second record that Security flagged: Project Beacon Relay Agent, Security, Risk details. That is staged training risk, not a live attack. The profile Risk details route works; the aggregate risk filter has returned no rows. Relay has no data or tools to review because it was registered from the command line, so no platform reports them. No copying, blocking, building or written submission.",
  "1.7": "An employee asks for laptop help and a support ticket. The agent uses a guide to give instructions, then a configured ticket tool to request service. Knowledge supplies information; tools perform actions. Describing a ticket is not the same as creating it. The agent needs permissions for the data and service involved. This is a teaching example, not Relay's runtime, and we are not building it today. The next slide explains why that access must be limited.",
  "1.12": "Back from the lab. Agent 365 lists agents and shows clues; Microsoft Entra holds the controls. Walk the five rows. Identity: the Details tab shows the Entra agent ID. Accountability: Owner and Created by, which are not always the same person, and the registry's Agents without owners count shows how many agents have nobody accountable. Permissions: who approved this access, and until when? Sign-in rules: Conditional Access and ID Protection, with risk on the Security tab. Network: Global Secure Access, which the registry does not show. A field is a clue, not proof a control works, and a blank field means follow up, not guess. We teach the map now; we do not configure five controls.",
  "1.13": "In our illustrative support story an agent reads a guide and could create tickets with an added tool; the real lab agent gives advice only. What data could it touch? Purview can extend data protection to supported agent activity. Labels mark confidential information. Data loss prevention can warn or block unsafe sharing. Audit records what happened but does not block anything. Coverage depends on the agent and workload, so verify it. The registry Security tab lists the Purview protections it reports for the agent, which is not proof they were tested.",
  "1.14": "Back to our support agent, not Relay. It opened a laptop ticket that landed in the wrong queue with details the employee never gave. Walk the six steps: spot it, find who in the registry, investigate with Defender and your security team, contain, check it worked, fix the gap. There are two possible causes: its access was misused, or untrusted content, such as hidden text in a document, misled it. The agent signs in either way, so a valid sign-in alone cannot tell them apart. Compare sign-in and audit evidence with what the agent actually did. An event, alert and incident are different things. Defender integration is not automatic and the ISOC preview is not required. AI Reader does not grant other evidence roles. The authorized team performs containment in Module 7.",
  "1.15": "Is the support agent worth keeping? Agent 365 can show it is being used, but usage is not value. Did it solve the problem, such as tickets created correctly the first time? Did it save effort compared with before? Is the cost of licenses, usage and running it worth that result? Many chats can still mean many failed requests. We decide adoption in Module 8; do not invent savings today.",
  "1.16": "Recap with the four questions. Is it working? Who owns it and what can it reach? What if it goes wrong? Is it worth it? Now say one fact you actually saw in the lab and one thing the registry could not tell you. Who should do the next check? A staged risk signal does not prove a live attack, and an empty field does not prove no access. No worksheet or prescribed answer.",
  "1.17": "Next we establish normal behavior by using an actual agent for an approved task. Module 2 uses this same support agent for a simple conversation, not ticket creation. Credits and real learner chat access need separate preflight; our registry review does not prove either works. Building can be an optional maker extension with separate prerequisites. Later modules deepen identity, governance, protection and investigation.",
  "2.1": "In Module 1 we looked at the Workshop IT Support Agent's record. Now we ask the same agent for help. I will show you first, then you will try one guided lab if live access is ready. Our current instructor test was blocked by unavailable Copilot credits; until that is resolved and learner access is tested, we use a labeled example, not a passed chat lab.",
  "2.2": "Listen for now; do not type yet. Pretend your laptop will not start. You do not need a broken laptop. Later you copy our question, read the answer and ask it to explain the first suggestion in simpler words. Then check whether the advice makes sense and whether a source is shown. You do not invent a prompt or build anything.",
  "2.3": "Advice tells you something; an action tool changes another system. This agent has a public Windows troubleshooting source and no configured ticket, mail or device-control tools. Module 1's ticket story showed what an agent could do with an extra tool, not what this one already does. Today read only: no repairs, settings changes, commands, uploads or real company data.",
  "2.4": "Watch me first. Check the agent and account, ask our exact question, read the reply, then ask for simpler words. A citation is a source link; if one appears, open it and check what it supports. If live chat is blocked, I must say so. The wording illustration here is author-written, not an actual answer or verified source. You are watching, not typing yet.",
  "2.5": "Now your turn, if live preflight passed. Start Lab 1, the only lab. Use the chat link I provided privately, with your assigned account. Already signed in correctly? Keep going. Copy the question and follow-up one at a time, read both replies and inspect a source if shown. Read only. No chat link or an error means tell me and stop; we can discuss the labeled example without claiming live completion.",
  "2.6": "Did the answer fit a laptop that will not start? Did the follow-up make it easier to understand? If a source appeared, does it support the advice? No source shown stays missing. The source being listed in setup does not prove this answer used it. A confident answer or an opening link is not enough.",
  "2.7": "Say one thing you actually observed, one thing you cannot verify and who should check it. No passport form or written submission. A reply does not prove a repaired laptop, ticket creation, safe permissions or complete logs. If it failed, name the actual error. The agent owner checks answer quality; the lab admin checks capacity and access.",
  "2.8": "What would change if we wanted it to create a real support ticket? We would need an approved tool, permission scope and evidence in the actual service desk. We do not add a tool today. In Module 3 we ask who the agent is, what it can reach and who approved that access. A useful answer does not prove security controls."
};
const careful = talk => talk.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");

export const module2Delivery = [
  { teach: 2, practice: 0, cue: "Recall the same support agent; declare live or labeled-example mode." },
  { teach: 3, practice: 0, cue: "Explain the pretend laptop situation and exact two questions; learners listen now." },
  { teach: 3, practice: 0, cue: "Distinguish advice from a system action; set the read-only safety boundary." },
  { teach: 5, practice: 0, cue: "Demonstrate both questions and source checking if live works; otherwise label the author-written example." },
  { teach: 0, practice: 12, cue: "Launch the single six-step Lab 1; blocked learners remain blocked, not complete." },
  { teach: 4, practice: 0, cue: "Discuss relevance, clarity and actual source support; never invent citations." },
  { teach: 3, practice: 0, cue: "Collect a fact, gap and accountable next check orally; no passport form." },
  { teach: 3, practice: 0, cue: "Bridge to Module 3 with a possible ticket tool, approved access and real result evidence." }
];

const launchExtras = {
  "1.1": "Give learners the form link (aka.ms/a365hub) and tell them the email takes two to three minutes.",
  "1.2": "One minute only: signed-in learners confirm the username and return. A helper handles blocked sign-ins without holding the group.",
  "2.1": "Give the tested learner chat link privately only after preflight. If blocked, explicitly use labeled-example discussion, not live completion."
};

export function instructorSlides(module) {
  const teaching = teachingSlides(module);
  const labs = labMeta(module);
  const steps = labSlides(module);
  const setup = Object.fromEntries(setupSlides(module).map(item => [item.key, item]));
  const used = new Set();
  const take = key => { assert(setup[key], `Unknown setup slide ${key}`); used.add(key); return { ...setup[key] }; };
  const out = [];
  const push = (section, eyebrow, item) => out.push({ ...item, section, eyebrow: `Module ${module} / ${eyebrow}`, shortTitle: `${section}: ${item.title}` });
  const coreTotal = teaching.filter(item => item.phase === "core").reduce((sum, item) => sum + item.minutes, 0);
  const slidesUrl = `${site}/${module === 2 ? "module-02/" : ""}`;
  const labsUrl = `${slidesUrl}?view=lab`;

  push("Start", "Instructor deck / Start here", {
    key: "i-start", title: `How to run Module ${module}`,
    doItems: ["**Before class:** do the setup slides first. Each one is a single action with a copy box.", "**In class:** for every slide, press **Show** to open it, then **Say** the script on the right.", "**At each LAB button:** post the Labs link, let learners work, watch for the cues, then bring them back.", "**After class:** close the accounts and clean up.", "Learners see only the student slides and labs. This deck is yours alone."],
    doneWhen: "Use Next to move through this deck. Open the student slides in another tab so you can show them while you read this.",
    links: [{ label: "Open the student slides", href: "../", primary: true, newTab: true }, { label: "Open the student labs", href: "../?view=lab", newTab: true }],
    snippet: { language: "text", code: `Slides: ${slidesUrl}\nLabs: ${labsUrl}` },
    visual: fig("The shape of the day", flow([["Before class", "Setup, one action per slide"], ["Teach", "Show, then say"], ["Lab", "Post link, watch, return"], ["After class", "Close and clean up"]]))
  });

  const prep = plan[module].prep.map(take);
  prep.forEach((item, index) => push("Before class", `Before class / ${index + 1} of ${prep.length}`, item));
  if (plan[module].rhythm) push("Before class", "How the class runs", take(plan[module].rhythm));

  let cumulative = 0;
  for (const slide of teaching) {
    assert(say[`${module}.${slide.n}`], `Missing instructor script for Module ${module} slide ${slide.n}`);
    if (slide.phase === "core") cumulative += slide.minutes;
    const lab = labs.find(item => item.after === slide.n);
    const delivery = module === 2 ? module2Delivery[slide.n - 1] : null;
    if (delivery) {
      assert.equal(delivery.teach + delivery.practice, slide.minutes, `Module 2 slide ${slide.n} timing`);
      assert.equal(delivery.practice, lab?.minutes ?? 0, `Module 2 slide ${slide.n} lab budget`);
    }
    const timing = slide.phase === "core" ? `${slide.minutes} min, ${cumulative} of ${coreTotal} core min` : `${slide.minutes} min, outside the core`;
    push("Teach", `Teach / Slide ${slide.n} of ${teaching.length} / ${timing}`, {
      key: `t${slide.n}`, title: `Slide ${slide.n}: ${slide.title}`,
      doItems: [`**Show** slide ${slide.n} in the student deck (button below). Keep it on screen.`, delivery ? `**Lead:** ${delivery.cue} Teaching/demo/discussion: ${delivery.teach} min; guided practice: ${delivery.practice} min, inside this ${slide.minutes}-minute block.` : `**Say** the script on the right in your own words (about ${slide.minutes} minute${slide.minutes === 1 ? "" : "s"}).`, lab ? `**Then** press **Start Lab ${lab.n}** on that slide and run the lab (the next slides).` : "**Move on** with Next in the student deck."],
      doneWhen: slide.phase === "core" ? `Time check: about ${cumulative} of ${coreTotal} core minutes used${delivery && lab ? ", after the included lab" : ""}.` : "Onboarding is outside the core minutes.",
      links: [{ label: `Open slide ${slide.n}`, href: `../#slide-${slide.n}`, primary: true, newTab: true }],
      visual: fig("What to present", `<div class="agent-card"><div class="visual-tag">ON THE SLIDE</div><h3>${richText(slide.heading)}</h3><div class="visual-tag" style="margin-top:12px">SAY</div><p>${richText(say[`${module}.${slide.n}`])}</p>${slide.talk ? `<div class="visual-tag" style="margin-top:12px">CAREFUL</div><p>${richText(careful(slide.talk))}</p>` : ""}</div>`)
    });
    if (!lab) continue;
    const labSteps = steps.filter(item => item.lab === lab.n);
    const first = steps.filter(item => item.lab < lab.n).length + 2;
    const extra = launchExtras[`${module}.${lab.n}`];
    push("Lab", `Lab ${lab.n} of ${labs.length} / about ${lab.minutes} min`, {
      key: `lab${lab.n}-run`, title: `Run Lab ${lab.n}: ${lab.title}`,
      doItems: [`**Say:** "Now we practice. Press **Start Lab ${lab.n}** on the slide, or open the link I just posted."`, "**Post** the Labs link (copy box on the right) in the chat.", "**Tell learners:** use **Copy** where a template or snippet is provided, paste it into your note or approved tool, then check the green **You are done when** line.", `**Watch** the room or chat using the cues on the next slide.${extra ? ` ${extra}` : ""}`, "**Bring them back:** when most are at the last step, say \"Press the green button at the end to return to the slides.\""],
      doneWhen: `Allow about ${lab.minutes} minute${lab.minutes === 1 ? "" : "s"}. Do not move on until most learners reach the last step.`,
      snippet: { language: "text", code: `Lab ${lab.n}: ${lab.title}\n${labsUrl}#slide-${first}` },
      links: [{ label: `Preview Lab ${lab.n}`, href: `../?view=lab#slide-${first}`, newTab: true }],
      visual: fig("Your job during a lab", flow([["Say", "Introduce the lab"], ["Post", "Labs link in chat"], ["Watch", "Use the step cues"], ["Return", "Back to the slides"]]))
    });
    const cues = labSteps.map((item, index) => `**${index + 1}. ${item.title}.** ${firstSentence(item.note[1])} **Do:** ${item.note[2]}`);
    const answers = labSteps.find(item => item.answers)?.answers ?? [];
    const bundle = labSteps.filter(item => item.snippet).map((item, index) => `Step ${labSteps.indexOf(item) + 1}: ${item.title}\n${item.snippet.code}`).join("\n\n");
    push("Lab", `Lab ${lab.n} of ${labs.length} / cues`, {
      key: `lab${lab.n}-cues`, title: `Lab ${lab.n}: what to watch for`,
      doItems: ["Read the step cues on the right **before** learners start.", "Walk the room (or watch chat) for each cue.", "If a step is stuck, use the recovery slide that follows.", bundle ? "Paste the snippet box in chat if a learner cannot see the screen." : "This lab has no copy boxes to share."],
      doneWhen: "Most learners reached the last step and the 'You are done when' lines held true.",
      visual: fig(`Lab ${lab.n} step cues`, `<ul class="check-list">${[...cues, ...answers.map((answer, index) => `**Answer ${index + 1}:** ${answer.replace(/^\d+\.\s*/, "")}`)].map(row => `<li>${richText(row)}</li>`).join("")}</ul>`),
      ...(bundle ? { snippet: { language: "text", code: bundle } } : {})
    });
    for (const key of plan[module].recovery[lab.n] ?? []) push("Lab", `Lab ${lab.n} / Recovery`, take(key));
  }

  push("After class", "After class", take(plan[module].after[0]));
  assert.deepEqual(Object.keys(setup).filter(key => !used.has(key)), [], "Every setup slide must appear in the instructor deck");
  return out.map((item, index) => ({ ...item, number: index + 1, total: 0 }));
}
