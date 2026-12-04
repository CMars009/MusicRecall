let accountClient;
let adminTeacherMode = false;
let authGeneration = 0;
let reportGeneration = 0;
let statsGeneration = 0;
let classStats = [];
const pendingReviews = new Map();

const accountStatus = message => { $("accountStatus").textContent = message; };
const usernamePattern = /^[a-z0-9_]{3,24}$/;
const usernameSuffix = "@id.musicrecall.invalid";

function loadScopedState(userId) {
  const empty = { cards: starterCards, progress: {}, theme: state.theme };
  try {
    const saved = JSON.parse(localStorage.getItem(userId ? key + "." + userId : key));
    return saved && Array.isArray(saved.cards) && saved.progress ? saved : empty;
  } catch {
    return empty;
  }
}

function reviewFromRow(row) {
  return { interval: row.interval_minutes, due: Date.parse(row.due_at), rating: row.last_rating };
}

async function recordAccountReview(user, card, rating) {
  const pendingKey = JSON.stringify([user, card]);
  const request = pendingReviews.get(pendingKey) ?? { id: crypto.randomUUID(), rating };
  pendingReviews.set(pendingKey, request);
  const { data, error } = await accountClient.rpc("mr_record_review", {
    p_user: user, p_card: card, p_rating: request.rating, p_request: request.id
  });
  const row = Array.isArray(data) ? data[0] : data;
  if (error || !row) throw error ?? new Error("Missing review result.");
  pendingReviews.delete(pendingKey);
  return reviewFromRow(row);
}

async function syncedProgress(user) {
  const progress = Object.create(null);
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await accountClient.from("mr_progress")
      .select("card_id,interval_minutes,due_at,last_rating").eq("user_id", user).order("card_id")
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    for (const row of data) progress[row.card_id] = reviewFromRow(row);
    if (data.length < pageSize) return progress;
  }
}

async function showAccount(session) {
  const user = session?.user?.id ?? null;
  $("main").inert = !user;
  $("welcome").hidden = Boolean(user);
  document.body.classList.toggle("locked-study", !user);
  $("authForm").hidden = Boolean(user);
  $("signedIn").hidden = !user;
  $("contactGuest").hidden = Boolean(user);
  $("contactForm").hidden = !user;
  const address = session?.user?.email ?? "";
  const usernameAccount = address.endsWith(usernameSuffix);
  $("accountEmail").textContent = usernameAccount ? address.slice(0, -usernameSuffix.length) : address;
  $("homeAccount").hidden = !user;
  $("homeUsername").textContent = !user ? "" : usernameAccount
    ? "Signed in as " + address.slice(0, -usernameSuffix.length)
    : "Signed in";
  $("changePassword").hidden = !usernameAccount;
  if (user === accountUserId) return;

  const generation = ++authGeneration;
  ++reportGeneration;
  ++statsGeneration;
  $("contactMessage").value = "";
  $("contactStatus").textContent = "";
  $("statsTab").hidden = true;
  $("reviewTab").hidden = true;
  $("statsClass").replaceChildren();
  $("statsContent").hidden = true;
  classStats = [];
  if (tab === "stats" || tab === "review" || tab === "manageClass") tab = "study";
  accountUserId = user;
  document.dispatchEvent(new Event("musicrecall-account-changed"));
  accountLoading = Boolean(user);
  state = loadScopedState(user);
  applyTheme();
  for (const id of ["search", "level", "era"]) $(id).value = "";
  category = "";
  $("teacherPanel").hidden = true;
  $("classReport").replaceChildren();
  $("revisionDetails").replaceChildren();
  $("usernameResult").textContent = "";
  $("deleteAccountDetails").open = false;
  $("deleteAccountForm").reset();
  $("joinedClasses").replaceChildren();
  $("progressStorage").textContent = user ? "Loading account progress…" : "Progress is saved in this browser.";
  accountStatus(user ? "Loading your account…" : "");
  resetCard();
  if (!user) return;

  const reviewsBeforeLoad = state.progress;
  try {
    const progress = await syncedProgress(user);
    if (generation !== authGeneration) return;
    state.progress = { ...progress };
    save();
    $("progressStorage").textContent = "Reviews are saved to your account.";
    accountStatus("");
    resetCard();
  } catch {
    if (generation !== authGeneration) return;
    state.progress = reviewsBeforeLoad;
    $("progressStorage").textContent = "Could not load account progress. Sign out and try signing in again.";
    accountStatus("Check that the Supabase setup has been completed.");
  } finally {
    if (generation === authGeneration) accountLoading = false;
  }
  if (generation === authGeneration) await loadClasses();
}

async function loadClasses() {
  const user = accountUserId;
  if (!user) return;
  const { data, error } = await accountClient.rpc("mr_class_overview");
  if (user !== accountUserId) return;
  if (error) { accountStatus("Could not load classes. Check the connection and database setup."); return; }
  adminTeacherMode = data.admin_teacher_mode === true;
  $("toggleAdminTeacherMode").hidden = $("adminModeDescription").hidden = typeof data.admin_teacher_mode !== "boolean";
  $("toggleAdminTeacherMode").setAttribute("aria-pressed", String(adminTeacherMode));
  $("toggleAdminTeacherMode").textContent = adminTeacherMode ? "Turn off teacher mode" : "Turn on teacher mode";
  const priorClass = $("classSelect").value;
  $("teacherPanel").hidden = !data.is_teacher;
  document.dispatchEvent(new CustomEvent("musicrecall-classes-loaded",{detail:data}));
  $("statsTab").hidden = !data.is_teacher;
  $("reviewTab").hidden = data.is_teacher;
  const priorStats = $("statsClass").value;
  $("statsClass").replaceChildren(...data.teaching.map(item => new Option(item.name, item.id)));
  if (data.teaching.some(item => item.id === priorStats)) $("statsClass").value = priorStats;
  $("manageUsernames").hidden = !data.is_teacher || adminTeacherMode;
  $("joinedClasses").replaceChildren(...data.joined.map(item => {
    const row = document.createElement("li");
    row.append(document.createTextNode(item.name + " · " + item.nickname + " "));
    row.append(button("Leave class", async () => {
      if (!confirm("Leave “" + item.name + "”? Its teacher will stop seeing your progress.")) return;
      await classAction("mr_leave_class", { p_class: item.id }, "Left " + item.name + ".");
    }));
    return row;
  }));
  $("classSelect").replaceChildren(new Option("Choose a class", ""), ...data.teaching.map(item => {
    const option = new Option(item.name, item.id);
    option.dataset.code = item.code;
    return option;
  }));
  $("classSelect").value = data.teaching.some(item => item.id === priorClass) ? priorClass : "";
  await loadReport();
  if (tab === "stats") await loadStats();
}

const statsNames = new Map(starterCards.map(card => [card.id, card]));
function statsElement(tag, text, className) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function renderChart(id, field) {
  const sorted = classStats.filter(card => card[field] > 0).sort((a, b) =>
    b[field] - a[field] || b[field] / b.ratings - a[field] / a.ratings || a.name.localeCompare(b.name)
  ).slice(0, 6);
  $(id).replaceChildren(...sorted.map(card => {
    const ratio = Math.round(card[field] / card.ratings * 100);
    const row = statsElement("li");
    const label = statsElement("div", "", "chart-label");
    label.append(statsElement("span", card.name), statsElement("span", card[field] + "/" + card.ratings + " · " + ratio + "%"));
    const track = statsElement("div", "", "chart-track");
    track.setAttribute("aria-hidden", "true");
    const bar = statsElement("div", "", "chart-bar");
    bar.style.width = ratio + "%";
    track.append(bar);
    row.append(label, track);
    return row;
  }));
  if (!sorted.length) $(id).append(statsElement("li", "No matching ratings yet."));
}

function renderStatsRows() {
  const term = $("statsSearch").value.trim().toLowerCase();
  const rows = classStats.filter(card => [card.name, card.level, card.category].some(value => value.toLowerCase().includes(term)));
  $("statsRows").replaceChildren(...rows.map(card => {
    const row = document.createElement("tr");
    const name = statsElement("th", card.name);
    name.scope = "row";
    row.append(name, ...[card.learners, card.needs_practice, card.confident, card.learners - card.ratings]
      .map(value => statsElement("td", String(value))));
    return row;
  }));
  if (!rows.length) {
    const row = document.createElement("tr");
    const empty = statsElement("td", term ? "No reviewed cards match your search." : "No starter cards reviewed yet.");
    empty.colSpan = 5;
    row.append(empty);
    $("statsRows").append(row);
  }
}

async function loadStats() {
  const request = ++statsGeneration;
  const classId = $("statsClass").value;
  $("statsContent").hidden = true;
  $("refreshStats").disabled = !classId;
  if (!accountUserId || $("statsTab").hidden) return;
  if (!classId) {
    $("statsStatus").textContent = "Create a class in Account to see its revision stats here.";
    return;
  }
  $("statsStatus").textContent = "Loading class stats…";
  try {
    const { data, error } = await accountClient.rpc("mr_class_stats", { p_class: classId });
    if (request !== statsGeneration) return;
    if (error || !data) { $("statsStatus").textContent = "Could not load class stats. Try refreshing."; return; }
    classStats = data.cards.map(card => {
      const source = statsNames.get(card.card_id);
      return { ...card, name: source?.front ?? card.card_id, level: source?.level ?? "", category: source?.category ?? "" };
    }).sort((a, b) => a.name.localeCompare(b.name));
    $("classSummary").replaceChildren(...[
      ["Students who revised", data.active_students + "/" + data.students],
      ["Starter cards covered", classStats.length + "/" + starterCards.length],
      ["Total reviews", String(data.reviews)]
    ].map(([label, value]) => {
      const tile = document.createElement("div");
      tile.append(statsElement("span", label), statsElement("strong", value));
      return tile;
    }));
    $("statsStatus").textContent = data.students ? "" : "No students have joined this class yet.";
    renderChart("practiceChart", "needs_practice");
    renderChart("confidenceChart", "confident");
    renderStatsRows();
    $("statsContent").hidden = false;
  } catch {
    if (request === statsGeneration) $("statsStatus").textContent = "Could not load class stats. Try refreshing.";
  }
}

$("statsTab").onclick = () => {
  if ($("statsTab").hidden || !accountUserId) return;
  tab = "stats";
  resetCard();
  loadStats();
};
$("statsClass").onchange = loadStats;
$("refreshStats").onclick = loadStats;
$("statsSearch").oninput = renderStatsRows;

function personalReviewQueue(cards, progress, now) {
  return cards.flatMap(card => {
    const item = progress[card.id];
    if (!item) return [];
    const dueNow = Number.isFinite(item.due) && item.due <= now;
    const needsPractice = item.rating === 0 || item.rating === 1;
    return dueNow || needsPractice ? [{card, dueNow, needsPractice, rating:item.rating, due:item.due}] : [];
  }).sort((a,b) => Number(b.needsPractice) - Number(a.needsPractice) || a.due - b.due || a.card.front.localeCompare(b.card.front));
}

function renderPersonalReview() {
  const items = personalReviewQueue(state.cards, state.progress, Date.now());
  $("reviewSummary").replaceChildren(...[
    ["Needs practice", items.filter(item => item.needsPractice).length],
    ["Due now", items.filter(item => item.dueNow).length]
  ].map(([label,count]) => {
    const tile = document.createElement("div");
    tile.append(statsElement("span",label), statsElement("strong",String(count)));
    return tile;
  }));
  $("personalReviewCards").replaceChildren(...items.map(item => {
    const row = statsElement("li");
    const info = statsElement("div");
    const name = statsElement("strong",item.card.front);
    const status = [item.needsPractice ? "Last rating: " + ratings[item.rating] : "", item.dueNow ? "Due now" : ""].filter(Boolean);
    info.append(name, statsElement("p", status.join(" · ")));
    const practice = button("Practise", () => {
      category = "";
      for (const id of ["search","level","era"]) $(id).value = "";
      $("reviewMode").value = "all";
      tab = "study";
      stopAudio();
      current = item.card;
      revealed = false;
      $("recallAttempt").value = "";
      render();
      $("flip").focus();
    });
    practice.setAttribute("aria-label","Practise " + item.card.front);
    row.append(info,practice);
    return row;
  }));
  if (!items.length) $("personalReviewCards").append(statsElement("li","No cards need review yet. Study a few cards to get started."));
}
$("reviewTab").onclick = () => {
  if ($("reviewTab").hidden || !accountUserId) return;
  tab = "review";
  resetCard();
};
$("motivationAlbum").ontoggle = () => {
  if ($("motivationAlbum").open && !$("reviewAlbum").childElementCount) {
    $("reviewAlbum").append($("motivationPhotos").content.cloneNode(true));
  }
};

async function loadReport() {
  const request = ++reportGeneration;
  const select = $("classSelect");
  const classId = select.value;
  const target = $("classReport");
  target.replaceChildren();
  $("revisionDetails").replaceChildren();
  $("classCode").textContent = classId ? "Class code: " + select.selectedOptions[0].dataset.code : "";
  $("refreshClass").hidden = !classId;
  $("deleteClassDetails").hidden = !classId;
  $("deleteClassDetails").open = false;
  $("deleteClassConfirm").value = "";
  if (!classId) return;
  target.textContent = "Loading class progress…";
  const [{ data, error }, revision] = await Promise.all([
    accountClient.rpc("mr_class_progress", { p_class: classId }),
    accountClient.rpc("mr_class_revision", { p_class: classId })
  ]);
  if (request !== reportGeneration) return;
  if (error || !data.length) {
    target.textContent = error ? "Could not load class progress." : "No students have joined yet.";
    return;
  }
  const table = document.createElement("table");
  const heading = table.createTHead().insertRow();
  for (const label of ["Student nickname", "Cards reviewed", "Total reviews", "Reviewed cards due", "Last reviewed"]) {
    const header = document.createElement("th");
    header.scope = "col";
    header.textContent = label;
    heading.append(header);
  }
  const body = table.createTBody();
  for (const student of data) {
    const row = body.insertRow();
    const date = student.last_reviewed ? new Date(student.last_reviewed).toLocaleDateString("en-GB") : "—";
    for (const value of [student.nickname, student.cards_reviewed, student.reviews, student.due_cards, date]) {
      row.insertCell().textContent = value;
    }
  }
  target.replaceChildren(table);
  renderRevisionDetails(revision);
}

function renderRevisionDetails({ data, error }) {
  const target = $("revisionDetails");
  const heading = document.createElement("h3");
  heading.textContent = "Concepts revised";
  target.replaceChildren(heading);
  if (error || !Array.isArray(data)) {
    const message = document.createElement("p");
    message.textContent = "Concept details are unavailable. Check the revision database setup.";
    target.append(message);
    return;
  }
  const concepts = new Map(starterCards.map(card => [card.id, card.front]));
  for (const student of data) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = student.nickname + " · " + student.cards.length + " concepts";
    details.append(summary);
    const list = document.createElement("ul");
    for (const card of student.cards) {
      const item = document.createElement("li");
      const date = new Date(card.last_reviewed).toLocaleDateString("en-GB");
      item.textContent = (concepts.get(card.card_id) ?? "Custom card") + " · " +
        card.review_count + (card.review_count === 1 ? " review" : " reviews") + " · " + date;
      list.append(item);
    }
    if (student.cards.length) details.append(list);
    target.append(details);
  }
}

async function classAction(name, fields, success) {
  const user = accountUserId;
  if (!user) return false;
  const { error } = await accountClient.rpc(name, fields);
  if (user !== accountUserId) return false;
  if (error) { accountStatus(error.message); return false; }
  accountStatus(success);
  await loadClasses();
  return true;
}

async function connectAccounts() {
  const config = musicRecallAccountConfig;
  if (!config.url || !config.publishableKey) {
    accountStatus("Accounts are available once the website owner connects Supabase. You can study as a guest meanwhile.");
    return;
  }
  if (!config.url.startsWith("https://") || !config.publishableKey.startsWith("sb_publishable_")) {
    accountStatus("Account setup requires an HTTPS project URL and a Supabase publishable key.");
    return;
  }
  if (window.location.protocol === "file:") {
    accountStatus("Open the hosted site or use Start MusicRecall to sign in.");
    return;
  }
  accountStatus("Connecting to accounts…");
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  try {
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    accountClient = window.supabase.createClient(config.url, config.publishableKey);
    accountClient.auth.onAuthStateChange((event, session) => {
      if (["INITIAL_SESSION", "SIGNED_IN", "SIGNED_OUT"].includes(event)) {
        setTimeout(() => { showAccount(session).catch(() => accountStatus("Could not load the account.")); }, 0);
      }
    });
    accountStatus("");
  } catch {
    accountStatus("Could not connect to accounts. Check your connection and reload the page.");
  }
}

$("accountOpen").onclick = () => {
  stopAudio();
  $("accountDialog").showModal();
  if (accountUserId) loadClasses().catch(() => accountStatus("Could not load classes."));
};
$("welcomeAccount").onclick = () => $("accountOpen").click();
$("contactOpen").onclick = () => {
  stopAudio();
  $("contactStatus").textContent = "";
  $("contactDialog").showModal();
};
$("contactForm").onsubmit = async event => {
  event.preventDefault();
  const user = accountUserId;
  const field = $("contactMessage");
  const message = field.value.trim();
  const status = $("contactStatus");
  if (!user || !message) { status.textContent = "Sign in and enter a message."; return; }
  const submit = event.submitter;
  submit.disabled = true;
  try {
    const { error } = await accountClient.rpc("mr_submit_feedback", {p_message:message});
    if (accountUserId !== user) return;
    status.textContent = error ? error.message : "Your feedback was sent.";
    if (!error) field.value = "";
  } catch {
    if (accountUserId === user) status.textContent = "Could not send feedback. Try again.";
  } finally {
    submit.disabled = false;
  }
};
$("authForm").onsubmit = async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const login = $("authEmail").value.trim().toLowerCase();
  const creating = event.submitter?.value === "signup";
  if (creating && !usernamePattern.test(login)) {
    accountStatus("Choose a username with 3–24 letters, numbers or underscores.");
    return;
  }
  if (!login.includes("@") && !usernamePattern.test(login)) {
    accountStatus("Enter the username your teacher gave you.");
    return;
  }
  const email = login.includes("@") ? login : login + usernameSuffix;
  const password = $("authPassword").value;
  const role = $("registerRole").value;
  const phrase = role === "teacher" ? $("teacherInvite").value.trim() : "";
  if (creating && role === "teacher" && !phrase) {
    accountStatus("Enter the teacher invite phrase to create a teacher account.");
    return;
  }
  if (creating && (password.length < 12 || new TextEncoder().encode(password).length > 72)) {
    accountStatus("Choose a password with at least 12 characters and at most 72 bytes.");
    return;
  }
  const submits = form.querySelectorAll("button");
  submits.forEach(item => { item.disabled = true; });
  accountStatus(creating ? "Creating your account…" : "Signing in…");
  try {
    if (creating) {
      const reply = await fetch("/api/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: login, password, role, phrase })
      });
      if (!reply.ok) {
        const data = await reply.json().catch(() => ({}));
        accountStatus(data.error ?? "Account creation is unavailable. Try again.");
        return;
      }
    }
    const result = await accountClient.auth.signInWithPassword({email, password});
    if (result.error) { accountStatus(result.error.message); return; }
    $("authPassword").value = "";
    $("teacherInvite").value = "";
  } catch {
    accountStatus("Accounts could not be reached. Try again.");
  } finally {
    submits.forEach(item => { item.disabled = false; });
  }
};
$("registerRole").onchange = () => {
  const teacher = $("registerRole").value === "teacher";
  $("teacherInviteFields").hidden = !teacher;
  if (!teacher) $("teacherInvite").value = "";
};
$("accountDialog").addEventListener("close", () => {
  $("authPassword").value = "";
  $("newUsernamePassword").value = "";
  $("usernameResult").textContent = "";
  $("deleteAccountDetails").open = false;
  $("deleteAccountForm").reset();
  $("deleteClassDetails").open = false;
  $("deleteClassConfirm").value = "";
});
$("deleteAccountForm").onsubmit = async event => {
  event.preventDefault();
  const user = accountUserId;
  if (!user || ratingInFlight) {
    accountStatus("Wait for your review to finish saving.");
    return;
  }
  const confirmText = $("deleteAccountConfirm").value.trim();
  if (confirmText !== "DELETE") {
    accountStatus("Type DELETE to confirm.");
    return;
  }
  const password = $("deleteAccountPassword");
  const submit = event.submitter;
  submit.disabled = true;
  try {
    const { data } = await accountClient.auth.getSession();
    if (!data.session || user !== accountUserId) return;
    const response = await fetch("/api/delete-account", {
      method:"POST", headers:{"Content-Type":"application/json",Authorization:"Bearer " + data.session.access_token},
      body:JSON.stringify({confirmation:confirmText,password:password.value})
    });
    const result = await response.json().catch(() => ({}));
    if (user !== accountUserId) return;
    if (!response.ok) { accountStatus(result.error ?? "Could not delete the account."); return; }
    try { localStorage.removeItem(key + "." + user); } catch {}
    try { await accountClient.auth.signOut({scope:"local"}); } catch {}
    await showAccount(null);
    accountStatus("Your account was deleted.");
  } catch {
    if (user === accountUserId) accountStatus("Could not verify the account deletion. Check your connection and sign in again.");
  } finally {
    submit.disabled = false;
    password.value = "";
  }
};
$("deleteClassForm").onsubmit = async event => {
  event.preventDefault();
  const select = $("classSelect");
  const selected = select.selectedOptions[0];
  const name = $("deleteClassConfirm").value.trim();
  if (!select.value || name !== selected?.textContent) {
    accountStatus("Type the selected class name exactly as shown.");
    return;
  }
  const submit = event.submitter;
  submit.disabled = true;
  try {
    await classAction("mr_delete_class", {p_class:select.value,p_confirmation:name}, "Class deleted.");
  } catch {
    accountStatus("Could not verify the class deletion. Refresh the class list.");
  } finally {
    submit.disabled = false;
  }
};
$("toggleAdminTeacherMode").onclick = async event => {
  const control = event.currentTarget;
  control.disabled = true;
  try {
    if (await classAction("mr_set_admin_teacher_mode", { p_enabled: !adminTeacherMode }, "Teacher mode updated.")) {
      if (!adminTeacherMode && $("statsTab").hidden && ["stats", "manageClass"].includes(tab)) {
        tab = "study";
        resetCard();
      }
    }
  } catch {
    accountStatus("Could not change teacher mode. Try again.");
  } finally {
    control.disabled = false;
  }
};
$("changeUsernamePassword").onsubmit = async event => {
  event.preventDefault();
  const field = $("newUsernamePassword");
  const submit = event.submitter;
  const user = accountUserId;
  submit.disabled = true;
  try {
    const { error } = await accountClient.auth.updateUser({ password: field.value });
    if (user === accountUserId) accountStatus(error ? "Could not change the password. Try again." : "Password changed.");
  } catch {
    if (user === accountUserId) accountStatus("Could not change the password. Try again.");
  } finally {
    field.value = "";
    submit.disabled = false;
  }
};
$("manageUsernameForm").onsubmit = async event => {
  event.preventDefault();
  const user = accountUserId;
  const username = $("studentUsername").value.trim().toLowerCase();
  const action = event.submitter.value;
  if (!usernamePattern.test(username)) { accountStatus("Use 3–24 letters, numbers or underscores."); return; }
  if (action === "reset" && !confirm("Reset the password for " + username + "? Their old password will stop working.")) return;
  const submit = event.submitter;
  const target = $("usernameResult");
  target.textContent = "";
  submit.disabled = true;
  try {
    const { data } = await accountClient.auth.getSession();
    if (!data.session || user !== accountUserId) return;
    const response = await fetch("/api/student-username", {
      method:"POST", headers:{"Content-Type":"application/json",Authorization:"Bearer " + data.session.access_token},
      body:JSON.stringify({action, username})
    });
    const result = await response.json();
    if (user !== accountUserId || !$("accountDialog").open) return;
    target.textContent = response.ok
      ? "Username: " + result.username + " · Temporary password: " + result.password + ". Give it to the student privately."
      : result.error;
  } catch {
    if (user === accountUserId) target.textContent = "Username setup is unavailable. Try again or check the server setup.";
  } finally { submit.disabled = false; }
};
$("signOut").onclick = async () => {
  if (ratingInFlight) { accountStatus("Wait for your review to finish saving before signing out."); return; }
  const { error } = await accountClient.auth.signOut({ scope: "local" });
  if (error) accountStatus("Could not sign out. Try again.");
};
$("joinClass").onsubmit = async event => {
  event.preventDefault();
  const code = $("joinCode").value.trim();
  const nickname = $("classNickname").value.trim();
  if (!/^[A-F0-9]{16}$/i.test(code) || !nickname) { accountStatus("Enter a 16-character class code and a nickname."); return; }
  const saved = await classAction("mr_join_class", { p_code: code, p_nickname: nickname }, "Joined class.");
  if (saved) $("joinClass").reset();
};
$("createClass").onsubmit = async event => {
  event.preventDefault();
  const name = $("className").value.trim();
  if (!name) { accountStatus("Enter a class name."); return; }
  const submit = event.submitter;
  submit.disabled = true;
  try {
    if (await classAction("mr_create_class", { p_name: name, p_level: $("classLevel").value }, "Class created. Choose it to see the code.")) $("createClass").reset();
  } finally {
    submit.disabled = false;
  }
};
$("classSelect").onchange = loadReport;
$("refreshClass").onclick = loadReport;
connectAccounts();
