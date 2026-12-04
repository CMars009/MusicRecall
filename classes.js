const baseClassCards = new Map(starterCards.map(card => [card.id,card]));
const pickedClassCards = new Set();
let learningClasses = [];
let classData = null;
let classVersion = 0;
let learningRequest = 0;
let classPreview = "";
let sessionCards = [];
let sessionTask = null;
let classBusy = false;

const learnStatus = text => { $("learningStatus").textContent = text; };
const canEditClass = () => classPreview ? classPreview === "teacher" : Boolean(activeClass()?.teacher);
const activeClass = () => learningClasses.find(item=>item.id === $("learningClass").value);

function effectiveClassDeck(changes, level = "higher") {
  const cards = new Map([...baseClassCards].filter(([,card]) => level !== "nat5" || card.level !== "Higher"));
  for (const [id,change] of Object.entries(changes)) {
    if (baseClassCards.has(id) && !cards.has(id)) continue;
    if (change === null) cards.delete(id);
    else cards.set(id,{...cards.get(id),id,front:change.front,back:change.back});
  }
  return cards;
}

function resetClassSession() {
  sessionCards = [];
  sessionTask = null;
  for (const id of ["classTasks","classDeckCards","classFeedback"]) $(id).hidden = false;
  $("classFeedback").hidden = adminTeacherMode && !classPreview;
  $("classPractice").hidden = true;
}

function renderClassChoices(preferred = $("learningCard").value) {
  const q = $("classCardSearch").value.trim().toLowerCase();
  $("learningCard").replaceChildren(...[...classData.values()].filter(card =>
    [card.front,card.back,card.level ?? ""].some(value=>value.toLowerCase().includes(q))
  ).map(card=>new Option(card.front,card.id)));
  if ([...$("learningCard").options].some(option=>option.value===preferred)) $("learningCard").value=preferred;
  editSelectedClassCard();
}

function editSelectedClassCard() {
  const card = classData?.get($("learningCard").value);
  $("classCardFront").value = card?.front ?? "";
  $("classCardBack").value = card?.back ?? "";
  $("classRemoveCard").disabled = $("classPractise").disabled = !card;
}

function updateClassPickCount() {
  const count = pickedClassCards.size;
  $("classPickCount").value = count + (count === 1 ? " card selected" : " cards selected");
  $("classClearPicks").disabled = count === 0;
}

function renderAssignmentChoices() {
  const query = $("classTaskSearch").value.trim().toLowerCase();
  const cards = [...(classData?.values() ?? [])].filter(card =>
    [card.front, card.back, card.level ?? ""].some(text => text.toLowerCase().includes(query))
  );
  const choices = $("classTaskChoices");
  choices.replaceChildren(...cards.map(card => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = pickedClassCards.has(card.id);
    input.onchange = () => {
      if (input.checked) pickedClassCards.add(card.id);
      else pickedClassCards.delete(card.id);
      updateClassPickCount();
    };
    label.append(input, document.createTextNode(card.front + (card.level ? " · " + card.level : "")));
    return label;
  }));
  if (!cards.length) choices.textContent = "No matching cards.";
  updateClassPickCount();
}

function beginClassPractice(cards, task = null) {
  if (!cards.length) return;
  sessionCards = cards;
  sessionTask = task;
  for(const id of ["classTasks","classDeckCards","classFeedback"]) $(id).hidden = true;
  $("classPractice").hidden = false;
  showClassPractice();
}

function showClassPractice() {
  const card = sessionCards[0];
  $("classPracticeFront").textContent = card?.front ?? "Revision complete";
  $("classPracticeBack").textContent = card?.back ?? "";
  $("classPracticeBack").hidden = $("classRatings").hidden = true;
  $("classReveal").hidden = !card;
  $("classReveal").textContent = "Show answer";
}
$("classReveal").onclick = () => {
  const hidden = !$("classPracticeBack").hidden;
  $("classPracticeBack").hidden = $("classRatings").hidden = hidden;
  $("classReveal").textContent = hidden ? "Show answer" : "Hide answer";
};
$("classRatings").replaceChildren(...ratings.map((label,index)=>button(label,async()=>{
  if (classBusy || !sessionCards.length) return;
  const card = sessionCards[0];
  const key = sessionTask ? "task:" + sessionTask.id + ":" + card.id : "class:" + activeClass()?.id + ":" + card.id;
  classBusy = true;
  try {
    if (!classPreview) await recordAccountReview(accountUserId,key,index);
    if (sessionCards[0] !== card) return;
    if (sessionTask) sessionTask.done = [...new Set([...sessionTask.done,card.id])];
    sessionCards.shift();
    learnStatus("Review saved.");
    showClassPractice();
  } catch { learnStatus("Could not save the review. Try again."); }
  finally { classBusy = false; }
})));
$("classStopPractice").onclick = () => { resetClassSession(); if (!classPreview) loadLearning(); };
$("classPractise").onclick = () => {
  const card = classData?.get($("learningCard").value);
  if (card) beginClassPractice([card]);
};

function renderTasks(tasks) {
  $("classTaskList").replaceChildren(...tasks.map(task=>{
    const row = document.createElement("article");
    const cards = Object.entries(task.cards);
    const label = document.createElement("p");
    label.textContent = task.title + " · Due " + new Intl.DateTimeFormat("en-GB",{dateStyle:"medium",timeZone:"UTC"}).format(new Date(task.due_on)) +
      (canEditClass() ? " · " + cards.length + " cards" : " · " + task.done.length + "/" + cards.length + " reviewed");
    row.append(label);
    const remaining = cards.filter(([id])=>!task.done.includes(id)).map(([id,card])=>({...card,id}));
    if (!canEditClass() && remaining.length) row.append(button("Start revision",()=>beginClassPractice(remaining,task)));
    return row;
  }));
  if (!tasks.length) $("classTaskList").textContent = "No revision tasks yet.";
}

function renderFeedback(data) {
  $("classFeedbackForm").hidden = !canEditClass() || !data.students.length;
  $("feedbackStudent").replaceChildren(...data.students.map(item=>new Option(item.nickname,item.id)));
  $("classFeedbackList").replaceChildren(...data.messages.map(item=>{
    const row = document.createElement("li");
    const date = new Date(item.sent_at).toLocaleDateString("en-GB");
    row.textContent = (canEditClass() ? "To " + item.nickname : "From your class teacher") + " · " + date + ": " + item.message;
    return row;
  }));
  if (!data.messages.length) $("classFeedbackList").textContent = "No feedback yet.";
}

function sampleClass() {
  classData = effectiveClassDeck({});
  classVersion = 0;
  $("classTeacherTools").hidden = !canEditClass();
  $("classDeckCards").hidden = false;
  renderClassChoices();
  renderAssignmentChoices();
  renderTasks([{id:"sample",title:"Practise cadences",due_on:"2026-12-15",
    cards:{"seed-1":baseClassCards.get("seed-1")},done:[]}]);
  renderFeedback({students:[{id:"sample",nickname:"Sample student"}],messages:[
    {nickname:"Sample student",sent_at:"2026-12-04",message:"Try singing the bass notes before you answer."}
  ]});
}

async function loadLearning() {
  const request = ++learningRequest;
  resetClassSession();
  pickedClassCards.clear();
  classData = null;
  $("classTaskSearch").value = "";
  renderAssignmentChoices();
  $("classTeacherTools").hidden = true;
  $("classFeedbackForm").hidden = true;
  $("classDeckCards").hidden = true;
  $("classTaskList").replaceChildren();
  $("classFeedbackList").replaceChildren();
  if (classPreview) { sampleClass(); learnStatus(""); return; }
  const item = activeClass();
  if (!item) { learnStatus("Create or join a class in Account to get started."); return; }
  learnStatus("Loading class deck…");
  try {
    const [deck,feedback] = await Promise.all([
      accountClient.rpc("mr_class_learning",{p_class:item.id}),
      adminTeacherMode ? null : accountClient.rpc("mr_read_class_feedback",{p_class:item.id})
    ]);
    if (request !== learningRequest) return;
    if (deck.error) throw deck.error;
    classVersion = deck.data.version;
    classData = effectiveClassDeck(deck.data.changes,item.level);
    $("classTeacherTools").hidden = !canEditClass();
    $("classDeckCards").hidden = false;
    renderClassChoices();
    if (canEditClass()) renderAssignmentChoices();
    renderTasks(deck.data.tasks);
    if (feedback && !feedback.error) renderFeedback(feedback.data);
    else if (feedback) $("classFeedbackList").textContent = "Could not load private feedback.";
    learnStatus("");
  } catch { if (request === learningRequest) learnStatus("Could not load the class deck. Try reopening it."); }
}

async function writeClass(name, fields, success) {
  if (classBusy || (!classPreview && !activeClass()?.teacher)) return;
  if (classPreview) { learnStatus("Preview only. Nothing was sent or saved."); return; }
  const item = activeClass();
  const user = accountUserId;
  classBusy = true;
  try {
    const {error} = await accountClient.rpc(name,{p_class:item.id,...fields});
    if (user !== accountUserId || activeClass()?.id !== item.id) return;
    if (error) { learnStatus(error.message); return; }
    await loadLearning();
    learnStatus(success);
    return true;
  } catch { learnStatus("Could not save the change. Try again."); }
  finally { classBusy = false; }
}

$("classCardForm").onsubmit = event => {
  event.preventDefault();
  const id = $("learningCard").value || "extra-" + crypto.randomUUID();
  const front = $("classCardFront").value.trim();
  const back = $("classCardBack").value.trim();
  if (!front || !back) { learnStatus("Enter the front and answer."); return; }
  writeClass("mr_save_class_card",{p_card:id,p_version:classVersion,p_value:{front,back}},"Class card saved.");
};
$("classNewCard").onclick = () => {
  $("learningCard").selectedIndex = -1;
  editSelectedClassCard();
  $("classCardFront").focus();
};
$("classRemoveCard").onclick = () => {
  const id = $("learningCard").value;
  if (id && confirm("Remove this card from the shared class deck?")) {
    writeClass("mr_save_class_card",{p_card:id,p_version:classVersion,p_value:null},"Card removed from the class deck.");
  }
};
$("classTaskSearch").oninput = renderAssignmentChoices;
$("classClearPicks").onclick = () => {
  pickedClassCards.clear();
  renderAssignmentChoices();
  $("classTaskSearch").focus();
};
$("classTaskForm").onsubmit = event => {
  event.preventDefault();
  if (!pickedClassCards.size) { learnStatus("Add at least one card to the task."); return; }
  const cards = Object.fromEntries([...pickedClassCards].map(id=>{
    const {front,back}=classData.get(id);
    return [id,{front,back}];
  }));
  writeClass("mr_create_class_task",{p_title:$("classTaskName").value.trim(),p_due:$("classTaskDue").value,p_cards:cards},"Revision assigned.");
};
$("classFeedbackForm").onsubmit = async event => {
  event.preventDefault();
  const message = $("teacherFeedback").value.trim();
  const recipient = $("feedbackStudent").value;
  const nickname = $("feedbackStudent").selectedOptions[0]?.textContent;
  if (!message || !recipient) return;
  if (!classPreview && !confirm("Send this private feedback to " + nickname + "?")) return;
  if (await writeClass("mr_send_class_feedback",{p_student:recipient,p_message:message},"Private feedback sent.")) {
    $("teacherFeedback").value = "";
  }
};

function openClassDeck(role = "") {
  classPreview = role;
  stopAudio();
  $("classDeckDialog").append($("classLearning"));
  $("classPreviewNotice").hidden = !role;
  populateLearningClasses(false);
  $("classDeckDialog").showModal();
  $("learningClass").disabled = Boolean(role);
  loadLearning();
}

function populateLearningClasses(teacher) {
  const prior = $("learningClass").value;
  const classes = learningClasses.filter(item => item.teacher === teacher);
  $("learningClass").replaceChildren(...classes.map(item =>
    new Option(item.name + " · " + (item.level === "nat5" ? "National 5" : "Higher"),item.id)
  ));
  if (classes.some(item => item.id === prior)) $("learningClass").value = prior;
}

$("updatesOpen").onclick = () => $("updatesDialog").showModal();
$("classDeckOpen").onclick = () => openClassDeck();
$("manageClassTab").onclick = () => {
  if (!accountUserId || $("manageClassTab").hidden) return;
  classPreview = "";
  $("manageClassPage").append($("classLearning"));
  $("learningClass").disabled = false;
  populateLearningClasses(true);
  if (tab === "stats" && $("statsClass").value) $("learningClass").value = $("statsClass").value;
  tab = "manageClass";
  resetCard();
  loadLearning();
};
$("previewTeacher").onclick = () => { $("accountDialog").close(); openClassDeck("teacher"); };
$("previewStudent").onclick = () => { $("accountDialog").close(); openClassDeck("student"); };
$("learningClass").onchange = () => { $("teacherFeedback").value=""; loadLearning(); };
$("learningCard").onchange = editSelectedClassCard;
$("classCardSearch").oninput = () => { if (classData) renderClassChoices(); };
$("classDeckDialog").addEventListener("close",()=>{
  ++learningRequest;
  $("teacherFeedback").value="";
  resetClassSession();
  if (tab === "manageClass") $("manageClassTab").click();
});

document.addEventListener("musicrecall-account-changed",()=>{
  ++learningRequest;
  learningClasses = [];
  $("classDeckOpen").hidden = true;
  $("manageClassTab").hidden = true;
  $("adminPreview").hidden = true;
  if ($("classDeckDialog").open) $("classDeckDialog").close();
});
document.addEventListener("musicrecall-classes-loaded",async event=>{
  const user = accountUserId;
  if (!user) return;
  const {is_teacher,teaching,joined} = event.detail;
  learningClasses = [...teaching.map(item=>({...item,teacher:true})),...joined.map(item=>({...item,teacher:false}))];
  $("classDeckOpen").hidden = adminTeacherMode || !joined.length;
  $("manageClassTab").hidden = !is_teacher;
  if (tab === "manageClass" && !$("classDeckDialog").open) {
    populateLearningClasses(true);
    loadLearning();
  }
  try {
    const {data,error}=await accountClient.rpc("mr_is_admin");
    if(user===accountUserId) $("adminPreview").hidden=Boolean(error || !data);
  } catch {}
});
