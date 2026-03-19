const samplePreset = {
  goal: "Clarify the homepage, improve lead quality, and get stronger demo conversion before the next campaign cycle.",
  champion: "Head of Growth",
  approver: "CEO",
  blocker: "Operations lead worried about bandwidth",
  offer: "Homepage rewrite plus conversion messaging sprint",
  proof: "Similar SaaS messaging project that improved demo quality before launch",
  concern: "Whether the team can absorb the project this month",
  nextStep: "Send a decision-ready summary and hold a short approver review",
  tone: "clear"
};

const toneMap = {
  clear: {
    angle: "Help the champion carry the case without adding explanation work.",
    opener: "I wanted to make the internal path clearer"
  },
  strategic: {
    angle: "Frame each stakeholder around the part of the decision they care about most.",
    opener: "Here is the clearest buying-group read from my side"
  },
  supportive: {
    angle: "Reduce internal friction with language the champion can forward directly.",
    opener: "I put this into a simpler format to help the internal conversation"
  },
  executive: {
    angle: "Compress the path to champion, approver, blocker, proof, and next move.",
    opener: "I wanted to summarize the decision path in one short note"
  }
};

const form = document.getElementById("stakeholderForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const stakeholderMap = document.getElementById("stakeholderMap");
const championBrief = document.getElementById("championBrief");
const approverNote = document.getElementById("approverNote");
const blockerResponse = document.getElementById("blockerResponse");
const proofAngle = document.getElementById("proofAngle");
const pathNote = document.getElementById("pathNote");
const followupEmail = document.getElementById("followupEmail");

function clean(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function getValues() {
  const data = new FormData(form);
  return {
    goal: clean(data.get("goal")),
    champion: clean(data.get("champion")),
    approver: clean(data.get("approver")),
    blocker: clean(data.get("blocker")),
    offer: clean(data.get("offer")),
    proof: clean(data.get("proof")),
    concern: clean(data.get("concern")),
    nextStep: clean(data.get("nextStep")),
    tone: clean(data.get("tone"))
  };
}

function buildFollowupEmail(values, tone) {
  const lines = [
    `${tone.opener}.`,
    ``,
    `My read is that ${values.champion.toLowerCase()} is the likely champion, ${values.approver.toLowerCase()} is the approval gate, and ${values.blocker.toLowerCase()} is the main friction point.`,
    ``,
    `The core reason to move is still to ${values.goal.toLowerCase()}, using ${values.offer.toLowerCase()}.`,
    ``,
    `If helpful, the cleanest internal case is to arm the champion with proof like ${values.proof.toLowerCase()} and answer the concern around ${values.concern.toLowerCase()} directly.`,
    ``,
    `From here, I would suggest we ${values.nextStep.toLowerCase()}.`
  ];

  return lines.join("\n");
}

function render() {
  const values = getValues();
  const tone = toneMap[values.tone];

  setActive(
    stakeholderMap,
    `Map: champion is ${values.champion}, approver is ${values.approver}, blocker is ${values.blocker}.`
  );
  setActive(
    championBrief,
    `Champion brief: help ${values.champion.toLowerCase()} carry the case that ${values.offer.toLowerCase()} is the path to ${values.goal.toLowerCase()}.`
  );
  setActive(
    approverNote,
    `Approver note: frame the decision for ${values.approver.toLowerCase()} around business outcome, proof, and the next clear step.`
  );
  setActive(
    blockerResponse,
    `Blocker response: answer the concern around ${values.concern.toLowerCase()} before it turns into a quiet no.`
  );
  setActive(
    proofAngle,
    `Proof angle: use ${values.proof.toLowerCase()} as the evidence that this is not just a good idea, but a lower-risk decision.`
  );
  setActive(
    pathNote,
    `${tone.angle} Current best path: ${values.nextStep}.`
  );
  setActive(followupEmail, buildFollowupEmail(values, tone));
}

function resetOutput() {
  setMuted(stakeholderMap, "The stakeholder map will appear here.");
  setMuted(championBrief, "The champion brief will appear here.");
  setMuted(approverNote, "The approver note will appear here.");
  setMuted(blockerResponse, "The blocker response will appear here.");
  setMuted(proofAngle, "The proof angle will appear here.");
  setMuted(pathNote, "The path note will appear here.");
  setMuted(followupEmail, "The follow-up email will appear here.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });

  render();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = idleLabel;
  }, 1400);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const payload = [
    "StakeholderPath Lab",
    "",
    `Stakeholder map: ${stakeholderMap.textContent}`,
    "",
    `Champion brief: ${championBrief.textContent}`,
    "",
    `Approver note: ${approverNote.textContent}`,
    "",
    `Blocker response: ${blockerResponse.textContent}`,
    "",
    `Proof angle: ${proofAngle.textContent}`,
    "",
    `Path note: ${pathNote.textContent}`,
    "",
    "Follow-up email:",
    followupEmail.textContent
  ].join("\n");

  copyText(payload, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
