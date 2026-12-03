const homeworkSelections = new Set();
let studentHomeworkRequest = 0;
let teacherHomeworkRequest = 0;
let reviewModeBeforeHomework = "due";

function homeworkText(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function homeworkDue(date) {
  return date ? " · Due " + new Intl.DateTimeFormat("en-GB",{dateStyle:"medium",timeZone:"UTC"}).format(new Date(date)) : "";
}

function homeworkLink(label, value) {
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) return null;
    const link = homeworkText("a", label);
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  } catch {
    return null;
  }
}

function sampleCards(count, random = Math.random) {
  const ids = starterCards.map(card => card.id);
  for (let i = 0; i < count; i++) {
    const chosen = i + Math.floor(random() * (ids.length - i));
    [ids[i], ids[chosen]] = [ids[chosen], ids[i]];
  }
  return ids.slice(0, count);
}

function renderHomeworkChoices() {
  const query = $("homeworkSearch").value.trim().toLowerCase();
  const choices = starterCards.filter(card => [card.front, card.level, card.category]
    .some(value => value.toLowerCase().includes(query)));
  $("homeworkSelected").textContent = homeworkSelections.size + " cards selected.";
  $("homeworkCardChoices").replaceChildren(...choices.map(card => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = homeworkSelections.has(card.id);
    checkbox.onchange = () => {
      if (checkbox.checked) homeworkSelections.add(card.id);
      else homeworkSelections.delete(card.id);
      $("homeworkSelected").textContent = homeworkSelections.size + " cards selected.";
    };
    label.append(checkbox, document.createTextNode(card.front + " · " + card.level));
    return label;
  }));
}

function renderHomeworkForm() {
  const kind = $("homeworkKind").value;
  const specific = $("homeworkCardMode").value === "select";
  $("homeworkInstructionsLabel").textContent = kind === "questions" ? "Questions" : "Instructions (optional)";
  $("homeworkInstructions").required = kind === "questions";
  $("homeworkPaperFields").hidden = kind !== "paper";
  for (const id of ["homeworkPaper", "homeworkAudio"]) {
    $(id).disabled = kind !== "paper";
    $(id).required = kind === "paper";
  }
  $("homeworkCardFields").hidden = kind !== "cards";
  $("homeworkCountFields").hidden = specific;
  $("homeworkCount").disabled = kind !== "cards" || specific;
  $("homeworkPicker").hidden = !specific;
  if (kind === "cards" && specific) renderHomeworkChoices();
}
$("homeworkKind").onchange = renderHomeworkForm;
$("homeworkCardMode").onchange = renderHomeworkForm;
$("homeworkSearch").oninput = renderHomeworkChoices;

function startCardHomework(homework) {
  if (ratingInFlight || accountLoading) {
    accountStatus("Wait for your account to finish saving or loading.");
    return;
  }
  if (!homeworkCardIds) reviewModeBeforeHomework = $("reviewMode").value;
  homeworkCardIds = new Set(homework.card_ids.filter(id => !homework.done_card_ids.includes(id)));
  $("reviewMode").value = "all";
  $("reviewMode").disabled = true;
  tab = "study";
  $("homeworkSessionTitle").textContent = homework.title + " · " + homework.class_name;
  $("homeworkSession").hidden = false;
  $("accountDialog").close();
  resetCard();
  $("flip").focus();
}

function endCardHomework() {
  if (!homeworkCardIds) return;
  homeworkCardIds = null;
  $("reviewMode").disabled = false;
  $("reviewMode").value = reviewModeBeforeHomework;
  $("homeworkSession").hidden = true;
  resetCard();
}

$("finishHomework").onclick = () => {
  if (ratingInFlight) { notify("Wait for your review to finish saving."); return; }
  endCardHomework();
  $("accountOpen").click();
};

async function loadStudentHomework() {
  const request = ++studentHomeworkRequest;
  const target = $("studentHomeworkList");
  if (!accountUserId) { target.replaceChildren(); return; }
  target.textContent = "Loading homework…";
  const { data, error } = await accountClient.rpc("mr_student_homework");
  if (request !== studentHomeworkRequest) return;
  if (error || !data.length) {
    target.textContent = error ? "Homework is unavailable. Check the homework database setup." : "No homework assigned yet.";
    return;
  }
  target.replaceChildren(...data.map(homework => {
    const item = document.createElement("details");
    item.className = "homework-item";
    const complete = homework.kind === "cards"
      ? homework.done_card_ids.length === homework.card_ids.length
      : Boolean(homework.submitted_at);
    item.append(homeworkText("summary", homework.title + (complete ? " · Complete" : "")));
    item.append(homeworkText("p", homework.class_name + homeworkDue(homework.due_on)));
    if (homework.instructions) item.append(homeworkText("p", homework.instructions));
    if (homework.kind === "cards") {
      item.append(homeworkText("p", homework.done_card_ids.length + " of " + homework.card_ids.length + " cards reviewed."));
      if (!complete) item.append(button("Start flashcards", () => startCardHomework(homework)));
      return item;
    }
    if (homework.kind === "paper") {
      for (const [label, url] of [["Open past paper", homework.paper_url], ["Play audio", homework.audio_url]]) {
        const link = homeworkLink(label, url);
        if (link) { const line = document.createElement("p"); line.append(link); item.append(line); }
      }
    }
    const form = document.createElement("form");
    const answer = document.createElement("textarea");
    const label = homeworkText("label", homework.kind === "paper" ? "Answers or notes (optional)" : "Your written answers");
    answer.id = "response-" + homework.id;
    label.htmlFor = answer.id;
    answer.rows = 4;
    answer.maxLength = 10000;
    answer.required = homework.kind === "questions";
    answer.value = homework.response ?? "";
    const submit = homeworkText("button", complete ? "Update submission" : "Submit to teacher");
    submit.type = "submit";
    form.append(label, answer, submit);
    form.onsubmit = async event => {
      event.preventDefault();
      submit.disabled = true;
      const user = accountUserId;
      try {
        const response = await accountClient.rpc("mr_submit_homework",{p_homework:homework.id,p_response:answer.value.trim()});
        if (user !== accountUserId) return;
        accountStatus(response.error ? response.error.message : "Homework submitted.");
        if (!response.error) await loadStudentHomework();
      } finally { submit.disabled = false; }
    };
    item.append(form);
    return item;
  }));
}

async function loadTeacherHomework() {
  const request = ++teacherHomeworkRequest;
  const classId = $("classSelect").value;
  const panel = $("teacherHomework");
  const target = $("teacherHomeworkList");
  panel.hidden = !accountUserId || $("teacherPanel").hidden || !classId;
  if (panel.hidden) { target.replaceChildren(); return; }
  target.textContent = "Loading homework…";
  const {data,error} = await accountClient.rpc("mr_teacher_homework",{p_class:classId});
  if (request !== teacherHomeworkRequest) return;
  if (error || !data.length) {
    target.textContent = error ? "Homework is unavailable. Check the homework database setup." : "No homework assigned yet.";
    return;
  }
  target.replaceChildren(...data.map(homework => {
    const item = document.createElement("details");
    item.className = "homework-item";
    const finished = student => homework.kind === "cards" ? student.reviewed >= homework.total_cards : Boolean(student.submitted_at);
    const completed = homework.students.filter(finished).length;
    item.append(homeworkText("summary", homework.title + " · " + completed + "/" + homework.students.length + " complete"));
    if (homework.due_on) item.append(homeworkText("p", homeworkDue(homework.due_on).slice(3)));
    for (const student of homework.students) {
      const status = homework.kind === "cards" ? student.reviewed + "/" + homework.total_cards + " cards reviewed" :
        finished(student) ? "Submitted" : "Not submitted";
      item.append(homeworkText("p", student.nickname + " · " + status));
      if (student.response) item.append(homeworkText("blockquote", student.response));
    }
    return item;
  }));
}

$("assignHomework").onsubmit = async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const kind = $("homeworkKind").value;
  const title = $("homeworkTitle").value.trim();
  const instructions = $("homeworkInstructions").value.trim();
  const classId = $("classSelect").value;
  if (!classId || !title || (kind === "questions" && !instructions)) {
    accountStatus("Choose a class and enter the title and any questions.");
    return;
  }
  const paper = kind === "paper" ? homeworkLink("Paper", $("homeworkPaper").value.trim()) : null;
  const audio = kind === "paper" ? homeworkLink("Audio", $("homeworkAudio").value.trim()) : null;
  if (kind === "paper" && (!paper || !audio)) { accountStatus("Enter a valid paper link and audio link."); return; }
  let cardIds = [];
  if (kind === "cards") {
    if ($("homeworkCardMode").value === "select") cardIds = [...homeworkSelections];
    else {
      const count = $("homeworkCount").valueAsNumber;
      if (!Number.isInteger(count) || count < 1 || count > starterCards.length) {
        accountStatus("Choose an amount between 1 and " + starterCards.length + ".");
        return;
      }
      cardIds = sampleCards(count);
    }
    if (!cardIds.length) { accountStatus("Select at least one flashcard."); return; }
  }
  const submit = event.submitter;
  submit.disabled = true;
  const user = accountUserId;
  try {
    const {error} = await accountClient.rpc("mr_assign_homework",{
      p_class:classId,p_kind:kind,p_title:title,p_instructions:instructions,
      p_paper:paper?.href ?? null,p_audio:audio?.href ?? null,p_cards:cardIds,p_due:$("homeworkDue").value || null
    });
    if (user !== accountUserId) return;
    accountStatus(error ? error.message : "Homework assigned.");
    if (!error) {
      form.reset();
      homeworkSelections.clear();
      renderHomeworkForm();
      await loadTeacherHomework();
    }
  } finally { submit.disabled = false; }
};

document.addEventListener("musicrecall-classes-loaded", () => {
  loadStudentHomework().catch(() => accountStatus("Could not load your homework."));
});
document.addEventListener("musicrecall-class-selected", () => {
  loadTeacherHomework().catch(() => accountStatus("Could not load class homework."));
});
document.addEventListener("musicrecall-account-changed", () => {
  ++studentHomeworkRequest;
  ++teacherHomeworkRequest;
  endCardHomework();
  $("studentHomeworkList").replaceChildren();
  $("teacherHomework").hidden = true;
  $("teacherHomeworkList").replaceChildren();
  $("assignHomework").reset();
  homeworkSelections.clear();
  renderHomeworkForm();
});
renderHomeworkForm();
