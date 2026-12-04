const levels = ["National 3", "National 4", "National 5", "Higher"];
const categories = ["Styles", "Melody & harmony", "Rhythm & tempo", "Form & texture", "Timbre & instruments", "Music literacy"];
const eras = [...new Set(starterCards.map(card => card.era))].sort((a, b) =>
  a === "Across eras" ? -1 : b === "Across eras" ? 1 :
    ["Medieval", "Baroque", "Classical", "Romantic", "Late 19th & early 20th century", "20th century & later",
      "Jazz, blues & gospel", "Scottish & Gaelic traditions", "Other regional traditions"].indexOf(a) -
    ["Medieval", "Baroque", "Classical", "Romantic", "Late 19th & early 20th century", "20th century & later",
      "Jazz, blues & gospel", "Scottish & Gaelic traditions", "Other regional traditions"].indexOf(b));
const key = "musicrecall.v1";
const minute = 60000;
const day = 1440;
const ratings = ["Again", "Hard", "Good", "Easy"];
const $ = id => document.getElementById(id);
const recording = $("recording");
let accountUserId = null;
let accountLoading = false;
let ratingInFlight = false;
let state = { cards: starterCards, progress: {}, theme: "" };
let storageError = false;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && Array.isArray(saved.cards) && saved.progress) state = saved;
} catch {
  storageError = true;
}
let category = "";
let tab = "study";
let current = null;
let revealed = false;
let editing = null;
let pendingAudio = 0;
let audioContext;
let playingNodes = [];
let playbackTimer;
let dueTimer;

function notify(message) {
  $("notice").textContent = message + (storageError ? " Browser storage is unavailable. Export your cards before closing." : "");
}
function save() {
  try {
    localStorage.setItem(accountUserId ? key + "." + accountUserId : key, JSON.stringify(state));
    storageError = false;
  } catch {
    storageError = true;
  }
}
function setOptions(id, values, placeholder) {
  const options = values.map(value => new Option(value, value));
  if (placeholder) options.unshift(new Option(placeholder, ""));
  $(id).replaceChildren(...options);
}
setOptions("level", levels, "All levels");
setOptions("era", eras, "All eras & traditions");
setOptions("editLevel", levels);
setOptions("editCategory", categories);
setOptions("editEra", eras);

function applyTheme() {
  const dark = state.theme ? state.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("theme").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
$("theme").onclick = () => {
  state.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme();
  save();
  if (storageError) notify("");
};
applyTheme();

const readingKey = "musicrecall.dyslexia-mode";
const readingToggle = $("dyslexiaMode");
function setDyslexiaMode(enabled) {
  document.documentElement.toggleAttribute("data-dyslexia", enabled);
  readingToggle.setAttribute("aria-pressed", String(enabled));
}
try {
  setDyslexiaMode(localStorage.getItem(readingKey) === "true");
} catch {
  setDyslexiaMode(false);
}
readingToggle.onclick = () => {
  const enabled = readingToggle.getAttribute("aria-pressed") !== "true";
  setDyslexiaMode(enabled);
  try { localStorage.setItem(readingKey, String(enabled)); } catch {}
};

const readingFontKey = "musicrecall.reading-font";
const readingFont = $("readingFont");
function setReadingFont(value) {
  readingFont.value = value;
  document.documentElement.dataset.readingFont = readingFont.value;
}
try {
  setReadingFont(localStorage.getItem(readingFontKey) ?? "");
} catch {
  setReadingFont("");
}
readingFont.onchange = () => {
  setReadingFont(readingFont.value);
  try { localStorage.setItem(readingFontKey, readingFont.value); } catch {}
};

function filtered(includeCategory = true) {
  const search = $("search").value.trim().toLowerCase();
  return state.cards.filter(card =>
    (!includeCategory || !category || card.category === category) &&
    (!$("level").value || card.level === $("level").value) &&
    (!$("era").value || card.era === $("era").value) &&
    [card.front, card.back, card.level, card.category, card.era].some(field => field.toLowerCase().includes(search)));
}
function due(card) {
  return (state.progress[card.id]?.due ?? 0) <= Date.now();
}
function queue(cards) {
  if ($("reviewMode").value === "all") return cards;
  return cards.filter(due).sort((a, b) =>
    (state.progress[a.id]?.due ?? Infinity) - (state.progress[b.id]?.due ?? Infinity));
}
function intervalFor(previous, rating) {
  const last = previous?.interval || 0;
  const intervals = [1, Math.max(10, last * 1.2),
    Math.max(day, last * 2.5), Math.max(4 * day, last * 3.5)];
  return Math.min(365 * day, Math.round(intervals[rating]));
}
function formatInterval(minutes) {
  if (minutes < 60) return minutes + " min";
  if (minutes < day) return Math.round(minutes / 60) + " h";
  return Math.round(minutes / day) + " d";
}
function button(label, fn) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = label;
  element.onclick = fn;
  return element;
}
function renderCategories(base) {
  const parent = $("categories");
  if (!parent.childElementCount) {
    for (const value of ["", ...categories]) {
      const element = button(value || "All cards", () => {
        category = value;
        resetCard();
      });
      element.className = "category";
      element.dataset.category = value;
      const count = document.createElement("span");
      count.className = "count";
      element.append(count);
      parent.append(element);
    }
  }
  for (const element of parent.children) {
    const value = element.dataset.category;
    element.setAttribute("aria-pressed", String(category === value));
    element.lastElementChild.textContent = value ? base.filter(card => card.category === value).length : base.length;
  }
}
function render() {
  const isStats = tab === "stats";
  const isReview = tab === "review";
  const isManageClass = tab === "manageClass";
  $("main").classList.toggle("stats-view", isStats || isReview || isManageClass);
  $("deckSidebar").hidden = $("studyWorkspace").hidden = isStats || isReview || isManageClass;
  $("statsPage").hidden = !isStats;
  $("reviewPage").hidden = !isReview;
  $("manageClassPage").hidden = !isManageClass;
  for (const item of ["study", "library", "review", "stats", "manageClass"]) {
    if (item === tab) $(item + "Tab").setAttribute("aria-current", "page");
    else $(item + "Tab").removeAttribute("aria-current");
  }
  clearTimeout(dueTimer);
  if (isReview) { renderPersonalReview(); return; }
  if (isStats || isManageClass) return;
  const cards = filtered();
  const isStudy = tab === "study";
  $("study").hidden = !isStudy;
  $("library").hidden = isStudy;
  $("title").textContent = isStudy ? "Study flashcards" : "Card library";
  $("subtitle").textContent = isStudy ? "Recall the concept, then reveal the answer and rate how well you remembered it." : "Browse concepts and edit your own copy of the deck.";
  $("ready").textContent = cards.filter(due).length;
  $("reviewed").textContent = cards.filter(card => state.progress[card.id]).length;
  $("total").textContent = cards.length;
  renderCategories(filtered(false));
  if (isStudy) renderStudy(cards);
  else renderLibrary(cards);
  const nextDue = Math.min(...cards.map(card => state.progress[card.id]?.due ?? 0).filter(time => time > Date.now()));
  if (Number.isFinite(nextDue)) dueTimer = setTimeout(render, Math.min(2147483647, Math.max(50, nextDue - Date.now() + 20)));
}
function renderStudy(cards) {
  const pending = queue(cards);
  if (!pending.some(card => card.id === current?.id)) {
    current = pending[0];
    revealed = false;
    $("recallAttempt").value = "";
  }
  $("studyCard").hidden = !current;
  $("empty").hidden = Boolean(current);
  if (!current) {
    $("videoExamples").replaceChildren();
    delete $("videoExamples").dataset.card;
    $("emptyTitle").textContent = cards.length ? "You’re caught up" : "No matching cards";
    const nextDue = Math.min(...cards.map(card => state.progress[card.id]?.due ?? Infinity));
    $("emptyDetail").textContent = cards.length && Number.isFinite(nextDue)
      ? "Next review: " + new Date(nextDue).toLocaleString() + ". Switch to Browse all cards to keep practising."
      : "Try another search or filter, or add a card.";
    return;
  }
  $("cardLevel").textContent = current.level;
  $("cardCategory").textContent = current.category;
  $("cardEra").textContent = current.era;
  $("front").textContent = current.front;
  $("back").textContent = revealed ? current.back : "";
  $("back").hidden = !revealed;
  $("recallInput").hidden = revealed;
  const attempt = revealed ? $("recallAttempt").value.trim() : "";
  $("recallComparison").hidden = !attempt;
  $("recallResponse").textContent = attempt;
  $("faceLabel").textContent = revealed ? "Answer" : "What does this mean?";
  $("flip").textContent = revealed ? "Hide answer" : "Show answer";
  $("narrate").hidden = !revealed;
  $("example").hidden = !Object.hasOwn(examples, current.front);
  const examplesSlot = $("videoExamples");
  const listeningKey = revealed ? "" : current.id + ":" + current.front;
  if (examplesSlot.dataset.card !== listeningKey) {
    const videos = listeningKey ? listeningPanel(current, false) : null;
    examplesSlot.dataset.card = listeningKey;
    examplesSlot.hidden = !videos;
    examplesSlot.replaceChildren(...(videos ? [videos] : []));
  }
  $("ratings").hidden = !revealed;
  $("previous").hidden = $("next").hidden = pending.length < 2;
  const previous = state.progress[current.id];
  $("ratings").replaceChildren(...ratings.map((label, index) => {
    const element = button(label, () => rate(index));
    const time = document.createElement("small");
    time.textContent = formatInterval(intervalFor(previous, index));
    element.style.setProperty("--grade", ["#be5476", "#b88735", "#428577", "#7061ce"][index]);
    element.append(time);
    return element;
  }));
}
function listeningPanel(card, showCue = true) {
  const selections = Object.hasOwn(listeningExamples, card.front) && listeningExamples[card.front];
  if (!selections) return null;
  const panel = document.createElement(showCue ? "section" : "details");
  panel.className = "video-examples";
  const heading = document.createElement(showCue ? "h3" : "summary");
  heading.textContent = showCue ? "YouTube listening examples" : "♫ Listen";
  panel.append(heading);
  const list = document.createElement("ul");
  const player = document.createElement("div");
  const canEmbed = ["https:", "http:"].includes(window.location.protocol);
  if (!canEmbed) {
    const help = document.createElement("p");
    help.textContent = "Use Start MusicRecall on Windows or open a hosted copy to play videos here.";
    panel.append(help);
  }
  for (const { title, cue, video } of selections) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const fallback = document.createElement("a");
    const note = document.createElement("p");
    link.href = "https://www.youtube.com/watch?v=" + video;
    link.textContent = "Open " + title + " on YouTube";
    link.onclick = stopAudio;
    fallback.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(title);
    fallback.textContent = "Find another recording";
    fallback.onclick = stopAudio;
    note.textContent = cue;
    if (canEmbed) {
      item.append(button("▶ Play " + title, () => playYouTube(player, title, video)));
    }
    item.append(link);
    if (showCue) item.append(note);
    item.append(fallback);
    list.append(item);
  }
  panel.append(list, player);
  if (!showCue) panel.ontoggle = () => {
    if (!panel.open) player.replaceChildren();
  };
  return panel;
}
function playYouTube(player, title, video) {
  stopAudio();
  const frame = document.createElement("iframe");
  frame.className = "youtube-player";
  frame.title = "YouTube video: " + title;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.src = "https://www.youtube-nocookie.com/embed/" + video + "?autoplay=1&playsinline=1";
  player.replaceChildren(frame);
}
function renderLibrary(cards) {
  $("cardList").replaceChildren(...cards.map(card => {
    const row = document.createElement("li");
    const entry = document.createElement("details");
    entry.className = "entry";
    const title = document.createElement("summary");
    const answer = document.createElement("p");
    const meta = document.createElement("small");
    title.textContent = card.front;
    answer.textContent = card.back;
    meta.textContent = [card.level, card.category, card.era].join(" · ");
    entry.append(title, meta, answer, button("▶ Read answer", () => narrate(card)));
    if (Object.hasOwn(examples, card.front)) entry.append(button("♫ Play example", () => playExample(card)));
    entry.append(button("Stop audio", stopAudio));
    const videos = listeningPanel(card);
    if (videos) {
      entry.append(videos);
      entry.ontoggle = () => {
        if (!entry.open) videos.querySelector(".youtube-player")?.remove();
      };
    }
    const edit = button("Edit", () => openEditor(card));
    edit.setAttribute("aria-label", "Edit " + card.front);
    const remove = button("Delete", () => {
      if (!confirm("Delete “" + card.front + "” and its review progress?")) return;
      state.cards = state.cards.filter(item => item.id !== card.id);
      delete state.progress[card.id];
      save();
      resetCard("Card deleted.");
      $("libraryTab").focus();
    });
    remove.setAttribute("aria-label", "Delete " + card.front);
    row.append(entry, edit, remove);
    return row;
  }));
  if (!cards.length) {
    const entry = document.createElement("li");
    entry.textContent = "No matching cards. Try another search or filter.";
    $("cardList").append(entry);
  }
}
function resetCard(message = "") {
  stopAudio();
  current = null;
  revealed = false;
  $("recallAttempt").value = "";
  notify(message);
  render();
}
function flip() {
  if (!current) return;
  if (revealed) stopAudio();
  revealed = !revealed;
  renderStudy(filtered());
}
function move(step) {
  const cards = queue(filtered());
  if (cards.length < 2) return;
  const index = cards.findIndex(card => card.id === current?.id);
  current = cards[(index + step + cards.length) % cards.length];
  revealed = false;
  $("recallAttempt").value = "";
  stopAudio();
  renderStudy(filtered());
  $("flip").focus();
}
async function rate(index) {
  if (!current || !revealed || ratingInFlight || accountLoading) return;
  const card = current;
  const user = accountUserId;
  const oldIndex = queue(filtered()).findIndex(item => item.id === card.id);
  const interval = intervalFor(state.progress[card.id], index);
  let review = { interval, due: Date.now() + interval * minute };
  if (user) {
    ratingInFlight = true;
    $("ratings").setAttribute("aria-busy", "true");
    notify("Saving review…");
    try {
      review = await recordAccountReview(user, card.id, index);
    } catch {
      if (accountUserId === user) notify("Review could not be saved. Reconnect and try the rating again.");
      return;
    } finally {
      ratingInFlight = false;
      $("ratings").removeAttribute("aria-busy");
    }
  }
  if (accountUserId !== user) return;
  state.progress[card.id] = review;
  save();
  const message = card.front + " · next review in " + formatInterval(review.interval) + ".";
  if (current !== card || tab !== "study") {
    notify(message);
    render();
    return;
  }
  if ($("reviewMode").value === "all") {
    const cards = queue(filtered());
    current = cards[(oldIndex + 1) % cards.length];
    revealed = false;
    $("recallAttempt").value = "";
    stopAudio();
    notify(message);
    render();
  } else resetCard(message);
  (current ? $("flip") : $("reviewMode")).focus();
}
$("studyTab").onclick = () => { tab = "study"; resetCard(); };
$("libraryTab").onclick = () => { tab = "library"; resetCard(); };
$("flip").onclick = flip;
$("recallAttempt").onkeydown = event => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && !event.isComposing && !event.repeat) {
    event.preventDefault();
    flip();
    $("flip").focus();
  }
};
$("previous").onclick = () => move(-1);
$("next").onclick = () => move(1);
for (const id of ["level", "era", "reviewMode"]) $(id).onchange = () => resetCard();
$("search").oninput = () => resetCard();
$("resetFilters").onclick = () => {
  for (const id of ["search", "level", "era"]) $(id).value = "";
  category = "";
  resetCard();
};
document.addEventListener("keydown", event => {
  if (tab !== "study" || document.querySelector("dialog[open]") ||
    event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.repeat ||
    !current || event.target.closest("input,select,textarea,a,summary,[contenteditable]")) return;
  if (event.code === "Space" && !event.target.closest("button")) {
    event.preventDefault();
    flip();
  }
  if (revealed && /^[1-4]$/.test(event.key)) rate(Number(event.key) - 1);
});

function openEditor(card) {
  stopAudio();
  editing = card?.id ?? null;
  $("editTitle").textContent = editing ? "Edit card" : "Add card";
  $("editFront").value = card?.front ?? "";
  $("editBack").value = card?.back ?? "";
  $("editLevel").value = card?.level ?? ($("level").value || "Higher");
  $("editCategory").value = card?.category ?? (category || categories[0]);
  $("editEra").value = card?.era ?? ($("era").value || "Across eras");
  $("editor").showModal();
}
function newId() {
  return globalThis.crypto?.randomUUID?.() ?? "local-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}
$("add").onclick = () => openEditor();
$("editForm").onsubmit = event => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(event.target));
  fields.front = fields.front.trim();
  fields.back = fields.back.trim();
  if (!fields.front || !fields.back) {
    const field = !fields.front ? $("editFront") : $("editBack");
    field.setCustomValidity("Enter a value with at least one non-space character.");
    field.reportValidity();
    return;
  }
  const card = { id: editing ?? newId(), ...fields };
  state.cards = editing ? state.cards.map(item => item.id === editing ? card : item) : [...state.cards, card];
  save();
  $("editor").close();
  resetCard(editing ? "Card updated." : "Card added.");
  if (editing && tab === "library") $("libraryTab").focus();
};
$("editForm").oninput = event => event.target.setCustomValidity("");
$("shareOpen").onclick = () => {
  stopAudio();
  const count = filtered().length;
  $("shareSummary").textContent = "Export the " + count + " cards in your current filters.";
  $("export").disabled = !count;
  $("shareStatus").textContent = "";
  $("share").showModal();
};
document.querySelectorAll("[data-close]").forEach(element => {
  element.onclick = () => $(element.dataset.close).close();
});
function exportDeck(cards) {
  return JSON.stringify({ format: "MusicRecall", version: 1, cards: cards.map(({ front, back, level, category, era }) =>
    ({ front, back, level, category, era })) }, null, 2);
}
function parseDeck(raw) {
  const deck = JSON.parse(raw);
  if (deck?.format !== "MusicRecall" || deck.version !== 1 || !Array.isArray(deck.cards) ||
      deck.cards.length < 1 || deck.cards.length > 3000) throw new Error("Choose a MusicRecall deck with 1–3,000 cards.");
  return deck.cards.map(card => {
    if (!card || typeof card.front !== "string" || !card.front.trim() || card.front.length > 200 ||
        typeof card.back !== "string" || !card.back.trim() || card.back.length > 2000 ||
        !levels.includes(card.level) || !categories.includes(card.category) || !eras.includes(card.era ?? "Across eras"))
      throw new Error("This deck contains a card with missing or invalid fields.");
    return { front: card.front.trim(), back: card.back.trim(), level: card.level, category: card.category,
      era: card.era ?? "Across eras" };
  });
}
function signature(card) {
  return JSON.stringify([card.front, card.back, card.level, card.category, card.era]);
}
const originalRecordings = new Map(starterCards.map(card => [signature(card), card.id]));
function mergeDeck(existing, incoming) {
  const seen = new Set(existing.map(signature));
  const additions = [];
  for (const card of incoming) {
    const key = signature(card);
    if (seen.has(key)) continue;
    seen.add(key);
    additions.push({ id: newId(), ...card });
  }
  return additions;
}
$("export").onclick = () => {
  const url = URL.createObjectURL(new Blob([exportDeck(filtered())], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "musicrecall-deck.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  $("shareStatus").textContent = "Deck file downloaded.";
};
$("import").onclick = () => $("importFile").click();
$("importFile").onchange = async ({ target }) => {
  const file = target.files[0];
  target.value = "";
  if (!file) return;
  try {
    if (file.size > 9000000) throw new Error("Choose a deck file smaller than 9 MB.");
    const incoming = parseDeck(await file.text());
    const additions = mergeDeck(state.cards, incoming);
    state.cards = [...state.cards, ...additions];
    save();
    resetCard();
    $("shareStatus").textContent = "Added " + additions.length + " cards. Skipped " +
      (incoming.length - additions.length) + " exact duplicates." + (storageError ? " Browser storage is unavailable." : "");
  } catch (error) {
    $("shareStatus").textContent = error instanceof SyntaxError ? "This file is not valid JSON." : error.message;
  }
};
function stopAudio() {
  document.querySelectorAll(".youtube-player").forEach(player => player.remove());
  pendingAudio++;
  recording.pause();
  try { recording.currentTime = 0; } catch {}
  window.speechSynthesis?.cancel();
  for (const node of playingNodes) {
    try { node.stop(); } catch {}
  }
  playingNodes = [];
  clearTimeout(playbackTimer);
  $("stop").hidden = true;
}
function speak(card, request) {
  if (request !== pendingAudio) return;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    stopAudio();
    notify("Spoken audio for this card needs a browser with a text-to-speech voice.");
    return;
  }
  const voiceLine = new SpeechSynthesisUtterance(card.front + ". " + card.back);
  voiceLine.lang = "en-GB";
  voiceLine.rate = 0.92;
  voiceLine.onend = () => { if (request === pendingAudio) $("stop").hidden = true; };
  voiceLine.onerror = () => {
    if (request === pendingAudio) {
      $("stop").hidden = true;
      notify("The browser could not play spoken audio. Check that a text-to-speech voice is installed.");
    }
  };
  window.speechSynthesis.speak(voiceLine);
}
async function narrate(card) {
  stopAudio();
  const request = pendingAudio;
  $("stop").hidden = false;
  const id = originalRecordings.get(signature(card));
  if (id && typeof recordedStarterAudio !== "undefined" && recordedStarterAudio) {
    recording.src = "audio/" + id + ".wav";
    try {
      await recording.play();
      return;
    } catch {}
  }
  speak(card, request);
}
recording.onended = () => { $("stop").hidden = true; };
$("narrate").onclick = () => { if (current && revealed) narrate(current); };
$("example").onclick = () => { if (current) playExample(current); };
$("stop").onclick = stopAudio;
async function playExample(card) {
  stopAudio();
  const request = pendingAudio;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) { notify("This browser cannot play synthesized examples."); return; }
  try {
    audioContext ??= new Audio();
    await audioContext.resume();
    if (request !== pendingAudio) return;
    const notes = examples[card.front];
    const start = audioContext.currentTime + 0.06;
    let end = 0;
    for (const { pitch, at, length, volume = 0.11, wave = "triangle" } of notes) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = wave;
      oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
      const on = start + at;
      oscillator.connect(gain).connect(audioContext.destination);
      gain.gain.setValueAtTime(0, on);
      gain.gain.linearRampToValueAtTime(volume, on + 0.01);
      gain.gain.setValueAtTime(volume, on + length - 0.03);
      gain.gain.linearRampToValueAtTime(0, on + length);
      oscillator.start(on);
      oscillator.stop(on + length);
      playingNodes.push(oscillator);
      end = Math.max(end, at + length);
    }
    $("stop").hidden = false;
    playbackTimer = setTimeout(() => { $("stop").hidden = true; playingNodes = []; }, (end + 0.1) * 1000);
  } catch {
    stopAudio();
    notify("The browser could not play this example.");
  }
}
notify("");
render();
