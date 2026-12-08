import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { buildView, buildModule, views, urlFor } from "./build-walkthroughs.mjs";
import { codeBlocks, esc, labMeta, labSlides, setupSlides } from "./workshop-lab-content.mjs";
import { teachingSlides, instructorSlides, module2Delivery } from "./workshop-instructor-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = name => fs.readFileSync(path.join(root, name), "utf8").replace(/\r\n/g, "\n");
for (const module of [1, 2]) {
  for (const html of [buildModule(module), buildView({ module, role: "instructor" }).html]) {
    assert(!/aka\.ms\/a365hub|forms\.cloud\.microsoft\/r\/D7rdszaW2Z/.test(html), "Paused access-form addresses must not appear in published HTML");
  }
}
assert.equal((buildView({ module: 1, role: "learner" }).body.match(/disabled aria-label="Access form temporarily unavailable"/g) ?? []).length, 2, "Both form buttons must remain as disabled placeholders");
for (const name of ["provisioner-forms.template.json", "provisioner.template.json", "provisioner.workflow.json"]) {
  const template = JSON.parse(read(`labs/logic-app/${name}`));
  const workflow = template.resources.find(resource => resource.type === "Microsoft.Logic/workflows");
  const definition = workflow.properties.definition;
  const actions = definition.actions;
  const welcome = actions.Send_email.inputs.body.Body;
  assert(welcome.includes("https://cyberlorians.github.io/a365-hub/") && welcome.includes("https://admin.microsoft.com/") && !/outlook\.office|>Outlook</i.test(welcome), `${name}: welcome email must link directly to the admin center, not Outlook`);
  assert(welcome.includes("lifetimeInMinutes") && welcome.includes("Agents &gt; All agents &gt; Registry"), `${name}: actual TAP lifetime and registry route`);
  assert(!/no phone needed|Start building|copilotstudio\.microsoft\.com|security\.microsoft\.com|office365\.us|graph\.microsoft\.us/i.test(welcome), `${name}: no unrelated lab links or sign-in guarantees`);
  assert.equal(template.parameters.aiReaderGroupId.minLength, 36, `${name}: require explicit target group`);
  assert.equal(definition.parameters.aiReaderGroupId.defaultValue, "[parameters('aiReaderGroupId')]");
  assert.deepEqual(actions.Issue_TAP.runAfter, { Create_user: ["Succeeded"] });
  assert.deepEqual(actions.Add_AI_Reader_Group_Member.runAfter, { Issue_TAP: ["Succeeded"] });
  assert.deepEqual(actions.Send_email.runAfter, { Confirm_AI_Reader_Membership: ["Succeeded"] }, `${name}: no success email if group membership fails`);
  assert.deepEqual(actions.Confirm_AI_Reader_Membership.runAfter, { Add_AI_Reader_Group_Member: ["Succeeded"] });
  assert.equal(actions.Confirm_AI_Reader_Membership.else.actions.Fail_AI_Reader_Membership.inputs.runStatus, "Failed");
  assert.equal(actions.Add_AI_Reader_Group_Member.operationOptions, "FailWhenLimitsReached");
  assert.equal(actions.Add_AI_Reader_Group_Member.limit.count, 12);
  assert.equal(actions.Add_AI_Reader_Group_Member.limit.timeout, "PT3M");
  const inputs = actions.Add_AI_Reader_Group_Member.actions.Add_AI_Reader_Membership_Request.inputs;
  assert.equal(inputs.method, "POST");
  assert.equal(inputs.authentication.type, "ManagedServiceIdentity");
  assert.equal(inputs.authentication.audience, "https://graph.microsoft.com");
  assert.equal(inputs.authentication.identity, "@parameters('membershipIdentityResourceId')");
  assert(template.resources.some(resource => resource.type === "Microsoft.ManagedIdentity/userAssignedIdentities"), `${name}: dedicated membership identity`);
  assert.equal(inputs.uri, "@concat('https://graph.microsoft.com/v1.0/groups/', parameters('aiReaderGroupId'), '/members/$ref')");
  assert.equal(inputs.body["@@odata.id"], "@concat('https://graph.microsoft.com/v1.0/directoryObjects/', body('Create_user')?['id'])", `${name}: escape literal @odata.id for Logic Apps`);
}
let brandPalette;
const markdownFiles = [
  "README.md", "docs/00-project-outline.md", "docs/01-full-day-workshop.md",
  "docs/02-baseline-agenda.md", "docs/module-roadmap.md", "docs/06-customer-learning-plan.md",
  "grounding/sources.md", "grounding/integration-map.md", "detections/README.md",
  "slides/module-01-what-is-agent-id.md", "labs/module-02-business-agent.md",
  "labs/module-01-security-foundation.md", "docs/07-module-01-admin-runbook.md",
  "docs/09-admin-lab-by-lab.md", "grounding/workshop-customer-outline.md", "grounding/reference-images.md",
  "docs/08-module-02-admin-runbook.md", "docs/05-onboarding-deployment-runbook.md",
  "grounding/README.md", "docs/10-status-and-handoff.md",
  "docs/legacy-admin-lab-by-lab.md", "docs/legacy-module-02-mail-admin-runbook.md",
  "labs/module-02-mail-reference.md"
];
for (const id of [1, 2]) {
  const directory = `slides/module-0${id}`;
  const html = read(`${directory}/index.html`);
  const slides = [...html.matchAll(/<section class="slide" data-title="([^"]+)" data-minutes="([\d.]+)" data-phase="([^"]+)"/g)];
  assert.equal(slides.length, id === 1 ? 17 : 8, `Module ${id} slide count`);
  assert.equal([...html.matchAll(/<div class="module" data-module=/g)].length, 1, "Each page contains exactly one deck");
  assert.equal([...html.matchAll(/<template class="speaker-notes">/g)].length, slides.length, "Every slide has notes");
  const sum = entries => entries.reduce((total, match) => total + Number(match[2]), 0);
  assert.equal(sum(slides.filter(slide => slide[3] === "core")), id === 1 ? 25 : 35);
  if (id === 1) assert.equal(sum(slides.filter(slide => slide[3] === "onboarding")), 12);
  for (const [index, script] of [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].entries())
    new vm.Script(script[1], { filename: `module-${id}-inline-${index + 1}.js` });
  assert(html.includes('href="https://cyberlorians.github.io/a365-hub/#slide-6"'));
  assert(html.includes('href="https://cyberlorians.github.io/a365-hub/module-02/#slide-1"'));
  assert(html.includes(`href="${urlFor({ module: id, role: "learner" })}">Labs</a>`), "Each teaching deck must open its labs");
  assert(!html.includes("Instructor guide") && !html.includes("view=admin"), "The student deck must not link to instructor material");
  assert(html.includes(id === 1 ? "Published content draft" : "Instructor-led content update") && html.includes("--cp-bg: #f7f4ef;"));
  assert(html.includes('<html lang="en" data-brand="a365">'), "A365 branding must be active");
  const palette = html.match(/html\[data-brand="a365"\] \{([\s\S]*?)\n    \}/)?.[1];
  assert(palette, "A365 navy/cyan palette is required");
  for (const token of ["--cp-bg: #07111f;", "--cp-bg-elevated: #102640;", "--cp-accent: #56d7ff;", "--cp-text: #f5f8ff;", "--cp-text-muted: #a9bad1;"])
    assert(palette.includes(token), `Original Module 1 brand token missing: ${token}`);
  if (brandPalette) assert.equal(palette, brandPalette, "Both decks must use the same brand palette");
  brandPalette = palette;
  const themeScript = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  for (const [search, expected] of [["", "dark"], ["?scoutTheme=light", "light"], ["?scoutTheme=dark", "dark"], ["?scoutTheme=invalid", "dark"]]) {
    let theme;
    vm.runInNewContext(themeScript, {
      URLSearchParams,
      window: { location: { search }, matchMedia: () => ({ matches: false }) },
      document: { documentElement: { setAttribute: (name, value) => { if (name === "data-theme") theme = value; } } }
    });
    assert.equal(theme, expected, `Module ${id} theme selection for "${search}"`);
  }
  assert(!/<(?:form|iframe)\b|<script\s+src=/i.test(html), "No connected forms or external runtime");
  assert(!/fetch\(|XMLHttpRequest|sendBeacon|localStorage/.test(html), "No tenant API or stored attendee data");
  const source = read(`${directory}/slides.md`);
  const notes = read(`${directory}/speaker-notes.md`);
  slides.forEach((slide, index) => {
    const heading = `## Slide ${index + 1} - ${slide[1]}`;
    assert(source.includes(heading), `Slide source mismatch: ${heading}`);
    assert(notes.includes(heading), `Notes mismatch: ${heading}`);
  });
  const names = ["README.md", "slides.md", "speaker-notes.md", "facilitator-guide.md", "sources.md"];
  if (id === 1) names.push("exercise.md", "taxonomy-handout.md", "permissions-preflight.md", "interactive-guide.md");
  markdownFiles.push(...names.map(name => `${directory}/${name}`));
}
const module1 = read("slides/module-01/index.html");
const scenarioSlide = module1.match(/<section class="slide" data-title="What does an agent do\?"[\s\S]*?<\/section>/)?.[0];
assert(scenarioSlide, "Module 1 needs a simple agent-task illustration");
assert(scenarioSlide.includes("no ticket tool") && scenarioSlide.includes("Module 2"), "Say plainly that the lab's real support agent has no ticket tool");
for (const label of ["Management", "Governance", "Security", "Business value", "Evaluation", "Monitoring", "Tracing"])
  assert(module1.includes(label) && read("slides/module-01/slides.md").toLowerCase().includes(label.toLowerCase()), `Introductory concept missing: ${label}`);
assert(module1.includes("https://learn.microsoft.com/en-us/azure/foundry/concepts/observability"), "Ground observability in the official Foundry source");
assert(module1.includes("No Foundry setup") && module1.includes("actual runtime and integrations"), "Keep observability conceptual and integration-specific");
assert(!module1.includes("https://microsoft.github.io/agent-academy/"), "Do not send Module 1 learners to an external maker course");
assert(!module1.includes("three of four documentation tasks") && !scenarioSlide.includes("Mail Agent"), "Do not reintroduce the retired mail task into the support story");
assert(!module1.includes("An agent has four parts") && !module1.includes("UserAuthMethod-TAP.ReadWrite.All"), "Detailed identity/credential-abuse mechanics belong in later modules");
const handoffSlide = module1.match(/<section class="slide" data-title="Establish normal before investigating abnormal"[\s\S]*?<\/section>/)?.[0];
assert(handoffSlide && handoffSlide.includes("agent-365-monitor-manage/monitor-agent") && handoffSlide.includes("agent-365-solutions") && handoffSlide.includes('rel="noopener noreferrer"') && handoffSlide.includes("not part of the workshop"), "Slide 17 offers the Microsoft Learn reading as optional external links");
assert(!module1.includes("exercise-explore-agents-inventory"), "Microsoft's administrator exercise is not a learner step");
const openingSlide = module1.match(/<section class="slide" data-title="See It\. Control It\. Protect It\."[\s\S]*?<\/section>/)?.[0];
assert(openingSlide && openingSlide.includes("shadow AI"), "Slide 6 introduces shadow AI in one plain sentence");
assert(scenarioSlide.includes("Knowledge supplies information") && scenarioSlide.includes("Tools perform actions") && scenarioSlide.includes("permission"), "Define information, actions and required access before security jargon");
assert(!scenarioSlide.includes("Two attack surfaces"), "Teach agent basics before attack terminology");
for (const concept of ["Entra Agent ID", "Identity Governance", "Entitlement management", "Conditional Access / ID Protection", "Global Secure Access", "Spot it", "Find who", "Investigate", "Contain", "Check it worked", "Fix the gap"])
  assert(module1.includes(concept), `Preserve introductory control/response teaching: ${concept}`);
assert(module1.includes("an event, alert and incident") && module1.includes("The ISOC preview is not required"), "Keep connected operations distinct from a promised preview integration");
const accessSlide = module1.match(/<section class="slide" data-title="Why does agent access matter\?"[\s\S]*?<\/section>/)?.[0];
assert(accessSlide && accessSlide.includes("access-boundary"), "Show the same task's needed versus unrelated access on Slide 8");
for (const boundary of ["Needed for this job", "Not needed for this job", "least privilege", "accountable owner"])
  assert(accessSlide.includes(boundary), `Missing access lesson: ${boundary}`);
const evidenceSlide = module1.match(/<section class="slide" data-title="How do we know what an agent did\?"[\s\S]*?<\/section>/)?.[0];
assert(evidenceSlide && evidenceSlide.includes("real ticket") && evidenceSlide.includes("recorded steps") && evidenceSlide.includes("Watch over time"), "Teach result, steps and reliability through the same ticket task");
assert(evidenceSlide.includes("A registry is a list of agents"), "Define registry before bridging from the task lesson to inventory");
for (const slide of [scenarioSlide, accessSlide, evidenceSlide])
  assert(slide.includes("What you are learning:"), "Each introductory slide needs a plain-language learning goal");
const slideByTitle = title => module1.match(new RegExp(`<section class="slide" data-title="${title.replace(/[?.]/g, "\\$&")}"[\\s\\S]*?</section>`))?.[0];
const visible = html => html.replace(/<template[\s\S]*?<\/template>/g, "");
const ownerSlide = slideByTitle("Who owns it and what can it reach?");
const dataSlide = slideByTitle("What data can it touch?");
const wrongSlide = slideByTitle("What if the agent gets it wrong?");
const valueSlide = slideByTitle("Is the agent worth it?");
const recapSlide = slideByTitle("What can you now say about an agent?");
for (const slide of [ownerSlide, dataSlide, wrongSlide, valueSlide, recapSlide])
  assert(slide && visible(slide).includes("What you are learning:") || slide?.includes("Your turn:"), "Every core slide after the lab needs a plain-language takeaway");
assert(ownerSlide.includes("Agent 365 shows clues. Entra holds the controls behind each one.") && ownerSlide.includes("Details: Entra agent ID") && ownerSlide.includes("Details: Owner, Created by") && ownerSlide.includes("Permissions tab"), "Slide 12 must show how Agent 365 relates to each Entra control");
assert(!visible(ownerSlide).includes('class="small"') && !visible(ownerSlide).includes("Modules 3-5"), "Slide 12 must not carry small-print notes");
assert(!visible(dataSlide).includes("Module 5") && !visible(dataSlide).includes('class="small"'), "Slide 13 must not carry a later-module note");
assert(dataSlide.includes("Microsoft Purview protections") && visible(dataSlide).includes("support agent"), "Slide 13 must connect Purview to the support agent and the registry");
assert(visible(wrongSlide).includes("Our support agent") && visible(wrongSlide).includes("wrong queue") && !/misdirected/i.test(wrongSlide), "Slide 14 must define the support-ticket story instead of assuming it");
assert(valueSlide.includes("Measure:") && valueSlide.includes("Activity tab: shows usage, not value") && !visible(valueSlide).includes('class="small"'), "Slide 15 must give concrete measures tied to the support agent and registry Activity");
for (const pillar of ["Management", "Governance", "Security", "Business value"])
  assert(recapSlide.includes(pillar), `Recap needs the ${pillar} question`);
assert(recapSlide.includes("Your turn:") && !visible(recapSlide).includes('class="small"'), "Recap must end with the oral prompt and no small print");
assert(!module1.includes("source-visuals") && !module1.includes("assets/ai-observability-"), "Do not embed source-course screenshots or a source gallery");
for (const pillar of ["management", "governance", "security", "business-value"]) {
  const filename = `ai-observability-${pillar}.png`;
  for (const directory of ["grounding/images", "slides/assets", "_site/assets"])
    assert(!fs.existsSync(path.join(root, directory, filename)), `Do not redistribute the ${pillar} course screenshot in ${directory}`);
}
assert(!module1.includes("Agents at risk</strong> shows 1"), "Do not guarantee a staged registry risk count");
const registrySteps = labSlides(1).filter(step => step.lab === 3);
assert(read("labs/module-02-business-agent.md").includes("Workshop IT Support Agent") && labMeta(2).length === 1, "Continue with the same support agent and one guided lab");
assert.deepEqual(registrySteps.map(step => step.key), ["r3-open", "r3-owner", "r3-reach", "r3-registry", "r3-evidence", "r3-watch"], "Follow one prepared registry record through six read-only steps");
assert(registrySteps.every(step => !step.snippet), "No mandatory copy exercise in the registry lab");
assert(registrySteps[0].link.href.includes("admin.microsoft.com") && registrySteps[0].doItems.some(item => item.includes("Opening the record does not run an agent")), "Begin with inventory review, not a chat/runtime test");
assert(registrySteps.every(step => !/agent-academy|copilotstudio|foundry/i.test(step.link?.href ?? "")), "No external course or maker/runtime detour in the student lab");
assert(registrySteps.find(step => step.key === "r3-owner").doItems.some(item => item.includes("Do not guess")), "Report missing ownership honestly");
assert(registrySteps.find(step => step.key === "r3-evidence").doneWhen.includes("not a full execution trace"), "Registry Activity is not runtime tracing or safety proof");
const setup1 = setupSlides(1);
for (const key of ["a-seed", "a-risk"])
  assert(setup1.some(step => step.key === key), `Missing instructor registry preparation: ${key}`);
assert(!setup1.some(step => step.key === "a-publish"), "Module 1 must not require publishing a new sample");
assert(setup1.find(step => step.key === "a-seed").doneWhen.includes("Runtime availability is not required or claimed"), "Inventory review does not prove a working runtime");
assert(read("slides/module-01/sources.md").includes("Microsoft Learn MCP"), "Keep the research provenance and official source map");
const signInCheck = labMeta(1).find(lab => lab.n === 2);
assert.equal(signInCheck.minutes, 1, "Do not budget a full lab for the sign-in check");
assert.equal(labSlides(1).filter(step => step.lab === 2).length, 1, "Do not repeat the Slide 4 sign-in walkthrough");
const riskStep = registrySteps.find(step => step.key === "r3-registry");
assert(registrySteps[0].doItems.some(item => item.includes("Total agents") && item.includes("Enter")), "Find Relay through the unfiltered registry search once");
assert(riskStep.doItems.some(item => item.includes("Security") && item.includes("Risk details")), "Open the working agent-profile risk view");
assert(registrySteps[0].doItems.some(item => item.includes("Workshop IT Support")) && registrySteps[0].link.href.includes("Workshop%20IT%20Support"), "Lab 3 starts on the same support agent the slides teach");
assert(registrySteps.find(step => step.key === "r3-reach").doItems.some(item => item.includes("Knowledge") && item.includes("Tools")), "Lab 3 reads the real Data & tools sections");
assert(riskStep.doItems.some(item => item.includes("second record") && item.includes("Project Beacon Relay")), "The risk step must introduce Relay as a separate second record");
assert(registrySteps.find(step => step.key === "r3-evidence").doItems.some(item => /support agent/i.test(item)), "Activity is read on the support agent");
assert(riskStep.doneWhen.includes("High") && riskStep.doneWhen.includes("The agent is compromised."), "Require the live staged risk, not an empty result");
assert(riskStep.doItems.some(item => item.includes("this step is not complete")), "Missing risk must be reported, not accepted as completion");
assert(riskStep.link.href.includes("search=Project%20Beacon%20Relay") && !riskStep.link.href.includes("statCard=risky"), "Risk shortcut must bypass the broken registry filter");
assert(registrySteps.find(step => step.key === "r3-reach").doItems.some(item => item.includes("continue")), "Missing reach metadata must not block completion");
assert(!module1.includes("Sell the outcome. Validate the fit.") && !/ON MONDAY/.test(module1), "Remove the sales slide and unexplained incident labels");
assert(teachingSlides(1).at(-1).title === "Establish normal before investigating abnormal", "Renumber the handoff after removing the sales slide");
for (const location of ["Monitoring &amp; health", "Application Insights", "Solutions", "Audit", "Incidents &amp; alerts"])
  assert(module1.includes(location), `Evidence map needs concrete navigation: ${location}`);
assert(registrySteps.at(-1).doneWhen.includes("one thing you still cannot verify"), "End with a simple observation, not a written assignment");
assert(!registrySteps.at(-1).link, "Lab 3 must return to the remaining Module 1 lessons, not bypass them for Module 2");
for (const role of ["learner", "instructor"]) {
  const html = buildView({ module: 1, role }).html;
  assert(html.includes("Risk details") && html.includes("The agent is compromised.") && html.includes("staged training"), `Module 1 ${role}: required profile risk and labeled training example`);
  assert(!/Agents at risk (?:shows|is|=) 1|the Monday story|one stolen blueprint secret|Activity starts to fill in|Labs 1 to 6/i.test(html), `Module 1 ${role}: stale attack/sync promises`);
}
const plan = read("docs/06-customer-learning-plan.md");
assert.equal([...plan.matchAll(/^### Module \d+:/gm)].length, 8);
assert.equal([...plan.matchAll(/^\| [HTGBLC]\d+ \|/gm)].length, 39);
assert(plan.includes("## 16. Per-module data and automation preparation"));
assert(plan.includes("Review-first gate") && plan.includes("R0: public content draft"));
const module2Steps = [...read("labs/module-02-business-agent.md").matchAll(/^\| \[Slide (\d+)\].* \| ([\d.]+) \|$/gm)];
assert.deepEqual(module2Steps.map(match => Number(match[1])), Array.from({ length: 8 }, (_, index) => index + 1), "Learner guide must cover all eight Module 2 slides in order");
assert.equal(module2Steps.reduce((total, match) => total + Number(match[2]), 0), 35, "Module 2 walkthrough timing");
assert(read("docs/legacy-module-02-mail-admin-runbook.md").includes("deletes its entire resource"), "Retain the upstream deployment deletion warning with the retired mail exercise");
for (const [file, count, firstSlide] of [
  ["labs/module-01-security-foundation.md", 7, 6],
  ["labs/module-02-business-agent.md", 8, 1],
  ["docs/07-module-01-admin-runbook.md", 7, null],
  ["docs/08-module-02-admin-runbook.md", 8, null]
]) {
  const content = read(file);
  assert.equal((content.match(/<details>/g) ?? []).length, (content.match(/<\/details>/g) ?? []).length, `Unclosed optional reference in ${file}`);
  const quick = content.replace(/<details>[\s\S]*?<\/details>/g, "");
  const steps = [...quick.matchAll(/^## Step (\d+):[^\n]*/gm)];
  assert.deepEqual(steps.map(step => Number(step[1])), Array.from({ length: count }, (_, index) => index + 1), `Simple numbered path in ${file}`);
  const stepText = quick.slice(steps[0].index);
  steps.forEach((step, index) => {
    const body = quick.slice(step.index, steps[index + 1]?.index ?? quick.length);
    for (const label of ["**Do:**", "**Check:**", "**Next:**"])
      assert(body.includes(label), `Step ${index + 1} needs ${label} in ${file}`);
  });
  if (firstSlide !== null) {
    const slideNumbers = [...stepText.matchAll(/\[Slide (\d+)\]/g)].map(match => Number(match[1]));
    assert.deepEqual(slideNumbers, Array.from({ length: firstSlide === 6 ? 12 : 8 }, (_, index) => index + firstSlide), `Visible walkthrough slide coverage in ${file}`);
    if (firstSlide === 6) assert(!/^## Step .*minutes?/m.test(stepText), "Do not put timing estimates on Module 1 lab steps");
    else {
      const minutes = [...stepText.matchAll(/^## Step \d+:.*\((\d+) minutes?\)/gm)].reduce((sum, match) => sum + Number(match[1]), 0);
      assert.equal(minutes, 35, `Visible walkthrough timing in ${file}`);
    }
  }
}
const liveLearner = read("labs/module-02-business-agent.md").split("<details>")[0];
assert(/proposed/i.test(liveLearner) && /registry/i.test(liveLearner), "Explain the proposed business request and actual read-only surface");
assert(!/copilotstudio\.microsoft\.com|My laptop will not start\.|Explain your first suggestion/.test(liveLearner), "Do not retain a maker/chat prerequisite or obsolete prompts");
const templates = ["infrastructure.bicep", "model-access.bicep", "model-account.bicep", "applications.bicep", "ui.Dockerfile", "config.example.json"];
templates.forEach(file => assert(fs.existsSync(path.join(root, "labs/workshop", file))));
const deploy = read("scripts/Deploy-Workshop.ps1");
assert(!deploy.includes("deploy-aca.ps1") && !deploy.includes("'group', 'delete'"), "Deployment must not call the destructive upstream script or delete a group");
assert(deploy.includes("git") && deploy.includes("archive") && deploy.includes("ZeroFreeBSTR"), "Build tracked source only and clear the marshalled secret");
const workflow = read(".github/workflows/module-01-pages.yml");
assert(workflow.includes("node scripts/build-walkthroughs.mjs"), "Pages must build the four walkthrough presentations");
assert(!workflow.includes("cp slides/module-01/index.html") && !workflow.includes("cp slides/module-02/index.html"), "Do not overwrite the built modules with the teaching-only source");
for (const module of [1, 2]) {
  const html = buildModule(module);
  if (module === 1) {
    assert(!/outlook\.office|lab1-07-privacy-prompt|lab1-08-inbox-open/i.test(html + buildView({ module: 1, role: "learner" }).html), "Module 1 students must sign into the admin center without mailbox steps");
    for (const page of [html, buildView({ module: 1, role: "learner" }).html, buildView({ module: 1, role: "instructor" }).html]) {
      assert(!/GCC High|US Government|AzureUSGovernment|office365\.us|graph\.microsoft\.us/i.test(page), "Module 1 must use only this workshop's sign-in route");
    }
  }
  assert(!/<title>[^<]*(?:draft|reworked)/i.test(html), "Student page titles must use release-facing names");
  assert(!/>Module [12] - (?:Reworked|Rough draft)<\/a>/.test(html), "Student navigation must use clean module names");
  assert(html.includes('id="view-lab"') && !html.includes('id="view-admin"'), "The student page contains only the labs view");
  assert(html.includes('<button hidden type="button" id="notesToggle"') && html.includes(module === 2 ? "One instructor-led Agent 365 lab" : "Slides with a hands-on lab after each lesson"), "Hide presenter tools and describe the actual learner flow");
  assert(!html.includes("Instructor guide") && !html.includes("facilitator-note") && !html.includes('=== "n"'), "No instructor material or presenter shortcuts on the student page");
  for (const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(script[1]);
  for (const lab of labMeta(module))
    assert.equal((html.match(new RegExp(`>Start Lab ${lab.n}</a>`, "g")) ?? []).length, 1, `Module ${module} lessons must start Lab ${lab.n} exactly once`);
  for (const callout of html.matchAll(/<p class="lab-callout">[\s\S]*?<\/p>/g))
    assert(!/\bminutes?\b/i.test(callout[0]), `Module ${module}: no timing labels on student lab callouts`);
}
const adminGuides = { 1: ["docs/07-module-01-admin-runbook.md", /<details>\n<summary>Optional admin reference:/], 2: ["docs/08-module-02-admin-runbook.md", /<details>\n<summary>Optional technical reference:/] };
for (const config of views) {
  const { html, slides } = buildView(config);
  const label = `Module ${config.module} ${config.role}`;
  assert(html.includes(brandPalette), `${label} must preserve the original blue branding`);
  assert(!html.includes("<script src=") && !/fetch\(|localStorage|sendBeacon/.test(html), `${label} must remain self-contained and cannot call tenant APIs`);
  for (const [index, script] of [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].entries())
    new vm.Script(script[1], { filename: `${config.role}-${config.module}-inline-${index}.js` });
  assert(!/data-lesson|data-reference|Open Slide|\[Slide \d/.test(html), `${label} must not send learners off to other slides`);
  assert(html.includes("data-copy") && html.includes('id="next"') && html.includes('id="jump"'));
  assert(config.role === "learner" ? html.includes("1. Slides") && html.includes("2. Labs") : html.includes("Student slides") && html.includes("Student labs"), `${label} navigation`);
  for (const match of html.matchAll(/src="(assets\/[^"]+)"/g))
    assert(fs.existsSync(path.join(root, "slides", match[1])), `${label}: missing screenshot ${match[1]}`);
  assert.equal(new Set(slides.map(slide => slide.key)).size, slides.length, `${label} slide keys must be unique`);
  for (const slide of slides) {
    assert(slide.doItems.length >= 1 && slide.doItems.length <= 5, `${label} / ${slide.key}: use one to five short actions`);
    assert(slide.doneWhen && (slide.visual || slide.snippet || slide.score), `${label} / ${slide.key}: needs a done-when line and a visual or copy box`);
  }
  if (config.role === "learner") {
    const steps = slides.filter(slide => slide.number);
    assert.equal(steps.length, labSlides(config.module).length, `${label} step count`);
    for (const lab of labMeta(config.module)) {
      const inLab = steps.filter(slide => slide.lab === lab.n);
      const expectedRange = config.module === 1 && lab.n === 2 ? [1, 1] : config.module === 1 && lab.n === 3 ? [6, 6] : [3, 6];
      assert(inLab.length >= expectedRange[0] && inLab.length <= expectedRange[1], `${label} Lab ${lab.n} step count`);
      assert(inLab.at(-1).links.some(link => link.href === `./#slide-${lab.back}`), `${label} Lab ${lab.n} must lead back to its lesson`);
    }
    assert(steps.every(slide => slide.visual && slide.note), `${label} steps each need a picture and a cue for the instructor deck`);
    assert(slides.every(slide => !/\bminutes?\b/i.test(slide.title + (slide.lead ?? ""))), `${label}: no timing labels on student lab titles or introductions`);
    assert(!/\bAbout \d+ minutes?\b/i.test(slides[0].visual), `${label}: no duration labels in the lab overview`);
    assert(!html.includes("About 1 minute.") && !html.includes("About 8 minutes."), `${label}: no generated lab duration badges`);
    if (config.module === 1) assert(!html.includes('<div class="snippet">'), "No worksheet copy boxes in Module 1 labs");
    assert(!/facilitator-note|Instructor only|Instructor notes|data-instructor-only|Instructor guide/.test(html), "Student labs must not contain instructor material");
    assert(!html.includes('id="notesMode"'), "Student labs must not offer an instructor toggle");
  } else {
    const [file, marker] = adminGuides[config.module];
    for (const [key, block] of Object.entries(codeBlocks(file, marker)))
      assert(html.includes(esc(block.code)), `${label}: guide snippet ${key} is missing from the instructor deck`);
    const teaching = teachingSlides(config.module);
    for (const slide of teaching)
      assert(slides.some(item => item.key === `t${slide.n}`), `${label}: missing run-of-show slide for teaching slide ${slide.n}`);
    for (const lab of labMeta(config.module)) {
      assert(slides.some(item => item.key === `lab${lab.n}-run`) && slides.some(item => item.key === `lab${lab.n}-cues`), `${label}: Lab ${lab.n} needs launch and cue slides`);
      const cues = slides.find(item => item.key === `lab${lab.n}-cues`);
      for (const step of labSlides(config.module).filter(item => item.lab === lab.n && item.snippet))
        assert(cues.snippet.code.includes(step.snippet.code), `${label}: Lab ${lab.n} snippet bundle is missing "${step.title}"`);
    }
    assert(html.includes("Show") && html.includes("Say") && !html.includes('id="notesMode"'));
  }
}
const learnerGuide2 = codeBlocks("labs/module-02-business-agent.md", /<details>\n<summary>Optional reference:/);
const labHtml2 = buildView({ module: 2, role: "learner" }).html;
assert(labHtml2.includes(esc(learnerGuide2["5.1"].code)), "Module 2 lab must contain the supplied business request exactly");
assert.equal(learnerGuide2["5.1"].code, "Help a small IT pilot answer Windows startup questions using the approved public troubleshooting guide. No ticket creation, email sending or device changes are approved.");
const supportSteps = labSlides(2);
assert.deepEqual(labMeta(2).map(({ n, after, back, minutes }) => ({ n, after, back, minutes })), [{ n: 1, after: 5, back: 6, minutes: 12 }], "One guided lab follows the demonstration and returns to the operator handoff");
assert.deepEqual(supportSteps.map(step => step.key), ["s1-purpose", "s1-open", "s1-boundary", "s1-evidence", "s1-owner", "s1-return"], "Read the job, compare the source, identify the check, then route it to the owner");
const openSupport = supportSteps.find(step => step.key === "s1-open");
assert(openSupport.doItems.some(item => item.includes("do not repeat sign-in")), "Do not repeat onboarding for an already correct account");
assert(openSupport.link.href.includes("admin.microsoft.com") && openSupport.link.href.includes("Workshop%20IT%20Support"), "The lab opens the actual same-agent registry route, not a runtime");
assert(supportSteps.find(step => step.key === "s1-purpose").doneWhen.includes("not owner approval"), "A proposed request cannot masquerade as approval");
assert(supportSteps.find(step => step.key === "s1-boundary").doneWhen.includes("does not prove no access"), "Do not treat a metadata gap as least-privilege proof");
assert(supportSteps.find(step => step.key === "s1-evidence").doneWhen.includes("execution trace") && supportSteps.at(-1).doneWhen.includes("not current hands-on completion"), "Separate inventory evidence and presenter/prior-run modes from runtime and learner proof");
assert(openSupport.doItems.some(item => item.includes("Data & tools")) &&
  !supportSteps.some(step => step.doItems.some(item => /Open \*\*(?:Activity|Permissions|Security)\*\*/.test(item))), "Focus on the source boundary, not another required inventory/Activity tour");
assert(supportSteps.find(step => step.key === "s1-evidence").doItems.some(item => item.includes("supported source configuration") && item.includes("scoped test")) &&
  supportSteps.at(-1).doItems.some(item => item.includes("Job + Saw + Need + Next owner/check")), "Turn the finding into a specific, owned follow-up rather than generic unknowns");
const delivery2 = teachingSlides(2);
const instructor2 = instructorSlides(2);
const supportDeck = buildModule(2);
const story2 = supportDeck.match(/<section class="slide" data-title="Watch a normal support task"[\s\S]*?<\/section>/)?.[0];
assert(story2?.includes("My Windows laptop will not start.") && story2.includes("Make sure the power cable is connected.") &&
  story2.includes("Authored worked example, not a live answer or recording") && story2.includes("do not type"), "Show a useful task while keeping the authored example distinct from actual runtime evidence");
const roles2 = supportDeck.match(/<section class="slide" data-title="Your job: check the fit"[\s\S]*?<\/section>/)?.[0];
assert(roles2?.includes("Business owner") && roles2.includes("Builder") && roles2.includes("You: the operator") &&
  roles2.includes("not a deployed pilot") && roles2.includes("No tickets, email or device changes"), "Teach operator responsibility against a proposed, limited job without claiming approval");
const comparison2 = supportDeck.match(/<section class="slide" data-title="Find the gap that matters"[\s\S]*?<\/section>/)?.[0];
assert(comparison2?.includes("windows-client") && comparison2.includes("search_public_web") &&
  comparison2.includes("not current learner evidence") && comparison2.includes("does not establish that limit"), "Use the dated source/tool observation without claiming a tested restriction or current learner result");
assert(!story2.includes("Start Lab") && !roles2.includes("Start Lab"), "Do not launch a lab before explaining the task");
for (const match of read("slides/module-02/index.html").matchAll(/<section class="slide"[\s\S]*?<\/section>/g))
  assert(match[0].includes("What you are learning:") || match[0].includes("Your turn:"), "Module 2 must follow Module 1's plain-language takeaways");
assert.equal(module2Delivery.reduce((sum, item) => sum + item.teach, 0), 23, "Module 2 teaching/demo/discussion budget");
assert.equal(module2Delivery.reduce((sum, item) => sum + item.practice, 0), 12, "Module 2 guided-practice budget");
for (const [index, delivery] of module2Delivery.entries()) {
  const slide = delivery2[index];
  const lab = labMeta(2).find(item => item.after === slide.n);
  assert.equal(delivery.teach + delivery.practice, slide.minutes, `Module 2 slide ${slide.n}: labs must fit inside the slide budget`);
  assert.equal(delivery.practice, lab?.minutes ?? 0, `Module 2 slide ${slide.n}: lab metadata must match practice time`);
  const instructor = instructor2.find(item => item.key === `t${slide.n}`);
  assert(instructor.doItems.some(item => item.includes("inside this")), "Instructor must not add lab minutes twice");
}
assert(labHtml2.includes("Not verified") && labHtml2.includes("No worksheet or passport form"), "Keep gaps honest and remove the unnecessary passport exercise");
const supportInstructor = buildView({ module: 2, role: "instructor" }).html;
for (const html of [supportDeck, labHtml2, supportInstructor]) {
  assert(!/Project Beacon Mail Agent|approved-real-internal-recipient|MAIL_TOKEN_MODE|Start Lab [234]|copilotstudio\.microsoft\.com|EnforcementUsageCredits|My laptop will not start\./.test(html), "No retired mail/chat route, runtime-credit gate or extra lab launches in active Module 2");
  assert(/blocked|Blocked/.test(html) && /not.*(?:completion|complete)/i.test(html), "Keep blocked versus completed review explicit");
}
assert(supportDeck.includes("Author-written training request") && supportDeck.includes("not a deployed pilot"), "The proposed business request must not masquerade as operational evidence");
assert(supportDeck.includes("No agent chat, runtime credits or Copilot Studio access is required"), "Remove the runtime dependency rather than replacing one blocked conversation with another");
assert(supportInstructor.includes("source/time") && supportInstructor.includes("admin success is not learner proof"), "Retain private evidence provenance and separate admin observation from learner authorization");
assert(supportDeck.includes("Microsoft Entra Suite") && supportDeck.includes("not all new or exclusive to E7") && supportDeck.includes("compare-copilot-e3-e5-e7"), "Show current sourced E7 value without misrepresenting existing E5 security");
assert(supportDeck.includes("license does not configure controls") && supportDeck.includes("owner must confirm"), "Do not confuse licensing or a slide's request with configured policy or owner approval");
assert(supportDeck.includes("When prompted:") && handoffSlide.includes("same support agent"), "Preserve the same-agent Module 1 handoff and instructor-led lab launch");
const labHtml1 = buildView({ module: 1, role: "learner" }).html;
assert(labHtml1.includes('data-key="r3-open"') && labHtml1.includes("search=Project%20Beacon%20Relay"), "Module 1 lab must contain the working prepared-record shortcut");
assert(!buildView({ module: 1, role: "learner" }).html.includes('class="quiz"') && !buildView({ module: 2, role: "learner" }).html.includes('class="quiz"'), "Labs must be real actions, not quizzes");
assert(workflow.includes("name: github-pages-${{ github.run_attempt }}") &&
  workflow.includes("artifact_name: github-pages-${{ github.run_attempt }}"), "Pages upload/deploy must select the same retry-specific artifact");
for (const name of markdownFiles) {
  const content = read(name);
  assert(!/[A-Za-z]:[\\/](?:Users|tools)[\\/]|file:\/\/\/|session-state[\\/]/i.test(content), `Private machine path in ${name}`);
  for (const match of content.matchAll(/\]\(([^)]+)\)/g)) {
    const target = match[1].replace(/^<|>$/g, "");
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    const file = decodeURIComponent(target.split("#")[0]);
    assert(fs.existsSync(path.resolve(root, path.dirname(name), file)), `Broken local link in ${name}: ${target}`);
  }
  for (const match of content.matchAll(/https:\/\/cyberlorians\.github\.io\/a365-hub\/(module-02\/)?#slide-(\d+)/g))
    assert(Number(match[2]) >= 1 && Number(match[2]) <= (match[1] ? 8 : 17), `Invalid slide link in ${name}: ${match[0]}`);
}
console.log("PASS: Two blue modules with 17/8 teaching slides, introductory four-pillar Module 1, grounded evaluation/monitoring/tracing, six-step read-only registry lab, required Relay profile risk, no external maker lab or runtime prerequisite, untimed student labs without worksheets, instructor setup, source alignment and documentation links.");
