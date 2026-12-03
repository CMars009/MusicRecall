let accountClient;
let authGeneration = 0;
let reportGeneration = 0;
const pendingReviews = new Map();

const accountStatus = message => { $("accountStatus").textContent = message; };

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
  return { interval: row.interval_minutes, due: Date.parse(row.due_at) };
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
      .select("card_id,interval_minutes,due_at").eq("user_id", user).order("card_id")
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    for (const row of data) progress[row.card_id] = reviewFromRow(row);
    if (data.length < pageSize) return progress;
  }
}

async function showAccount(session) {
  const user = session?.user?.id ?? null;
  $("authForm").hidden = Boolean(user);
  $("signedIn").hidden = !user;
  $("accountEmail").textContent = session?.user?.email ?? "";
  if (user === accountUserId) return;

  const generation = ++authGeneration;
  ++reportGeneration;
  accountUserId = user;
  document.dispatchEvent(new Event("musicrecall-account-changed"));
  accountLoading = Boolean(user);
  state = loadScopedState(user);
  applyTheme();
  for (const id of ["search", "level", "era"]) $(id).value = "";
  category = "";
  $("teacherPanel").hidden = true;
  $("classReport").replaceChildren();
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
  if (generation === authGeneration && $("accountDialog").open) await loadClasses();
}

async function loadClasses() {
  const user = accountUserId;
  if (!user) return;
  const { data, error } = await accountClient.rpc("mr_class_overview");
  if (user !== accountUserId) return;
  if (error) { accountStatus("Could not load classes. Check the connection and database setup."); return; }
  const priorClass = $("classSelect").value;
  $("teacherPanel").hidden = !data.is_teacher;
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
  document.dispatchEvent(new Event("musicrecall-classes-loaded"));
}

async function loadReport() {
  const request = ++reportGeneration;
  const select = $("classSelect");
  const classId = select.value;
  document.dispatchEvent(new Event("musicrecall-class-selected"));
  const target = $("classReport");
  target.replaceChildren();
  $("classCode").textContent = classId ? "Class code: " + select.selectedOptions[0].dataset.code : "";
  $("refreshClass").hidden = !classId;
  if (!classId) return;
  target.textContent = "Loading class progress…";
  const { data, error } = await accountClient.rpc("mr_class_progress", { p_class: classId });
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
$("authForm").onsubmit = async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  const creating = event.submitter?.value === "signup";
  if (creating && password.length < 8) { accountStatus("Use at least eight characters for your password."); return; }
  const submits = form.querySelectorAll("button");
  submits.forEach(item => { item.disabled = true; });
  accountStatus(creating ? "Creating your account…" : "Signing in…");
  try {
    const result = creating
      ? await accountClient.auth.signUp({email, password, options:{emailRedirectTo:window.location.origin + "/"}})
      : await accountClient.auth.signInWithPassword({email, password});
    if (result.error) { accountStatus(result.error.message); return; }
    $("authPassword").value = "";
    if (!result.data.session) accountStatus("Check your inbox for the confirmation link, then sign in.");
  } catch {
    accountStatus("Accounts could not be reached. Try again.");
  } finally {
    submits.forEach(item => { item.disabled = false; });
  }
};
$("accountDialog").addEventListener("close", () => { $("authPassword").value = ""; });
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
    if (await classAction("mr_create_class", { p_name: name }, "Class created. Choose it to see the code.")) $("createClass").reset();
  } finally {
    submit.disabled = false;
  }
};
$("classSelect").onchange = loadReport;
$("refreshClass").onclick = loadReport;
connectAccounts();
