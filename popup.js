// ============================================================
// STATE
// ============================================================
let meta = {
  xp: 0,
  currentStreak: 0,
  lastActivityDate: null,
  longestStreak: 0,
};

// cardMastery: { [cardId]: 0-5 }
let cardMastery = {};

// Active session state
let session = null;
let currentQuestion = null;

// ============================================================
// CHROME STORAGE HELPERS
// ============================================================

/** Load all progress from storage in one call. */
async function loadProgress() {
  const cardKeys = ALL_CARDS.map(c => "card_" + c.id);
  return new Promise(resolve => {
    chrome.storage.local.get(["meta", ...cardKeys], result => {
      if (result.meta) {
        meta = Object.assign(meta, result.meta);
      }
      for (const card of ALL_CARDS) {
        const key = "card_" + card.id;
        cardMastery[card.id] = result[key] !== undefined ? result[key] : 0;
      }
      resolve();
    });
  });
}

/** Save a single card's mastery level. */
function saveCardMastery(cardId) {
  chrome.storage.local.set({ ["card_" + cardId]: cardMastery[cardId] });
}

/** Save meta (XP, streak…). */
function saveMeta() {
  chrome.storage.local.set({ meta });
}

// ============================================================
// STREAK LOGIC
// ============================================================

function updateStreak() {
  const today = todayStr();
  const last = meta.lastActivityDate;
  const yesterday = dayBefore(today);

  if (last === today) {
    // Already practiced today — no change
  } else if (last === yesterday) {
    meta.currentStreak += 1;
  } else {
    meta.currentStreak = 1;
  }

  if (meta.currentStreak > meta.longestStreak) {
    meta.longestStreak = meta.currentStreak;
  }

  meta.lastActivityDate = today;
  saveMeta();
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function dayBefore(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

// ============================================================
// UNIT HELPERS
// ============================================================

/** Compute mastery % for a unit (0–100). */
function unitMastery(unit) {
  const total = unit.cards.reduce((sum, c) => sum + (cardMastery[c.id] || 0), 0);
  return Math.round((total / (unit.cards.length * 5)) * 100);
}

/** Return all units that are currently unlocked (in order). */
function unlockedUnits() {
  const result = [];
  for (let i = 0; i < UNITS.length; i++) {
    if (i === 0) {
      result.push(UNITS[i]);
    } else {
      const prev = UNITS[i - 1];
      if (unitMastery(prev) >= prev.unlockThreshold || prev.unlockThreshold === 0) {
        result.push(UNITS[i]);
      } else {
        break;
      }
    }
  }
  return result;
}

/** The "active" unit: last unlocked one. */
function activeUnit() {
  const ul = unlockedUnits();
  return ul[ul.length - 1];
}

// ============================================================
// SESSION — card selection (weighted draw)
// ============================================================

const SESSION_SIZE = 10;

/**
 * Pick SESSION_SIZE cards from all unlocked units.
 * Cards with lower mastery have a higher weight, ensuring they
 * appear more often, while mastered cards still show up occasionally.
 */
function pickSessionCards() {
  const pool = [];
  for (const unit of unlockedUnits()) {
    for (const card of unit.cards) {
      const mastery = cardMastery[card.id] || 0;
      const weight = Math.max(1, 6 - mastery); // 0→6, 5→1
      for (let w = 0; w < weight; w++) pool.push(card);
    }
  }

  // Weighted shuffle (Fisher-Yates on pool, collect unique by id)
  const shuffled = pool.slice().sort(() => Math.random() - 0.5);
  const seen = new Set();
  const selected = [];
  for (const card of shuffled) {
    if (!seen.has(card.id)) {
      seen.add(card.id);
      selected.push(card);
    }
    if (selected.length >= SESSION_SIZE) break;
  }
  return selected;
}

// ============================================================
// QUESTION GENERATION
// ============================================================

/**
 * Build a MCQ question for a card.
 * For consonants/vowels: show the Hangul char → choose romanization.
 * For other types: 50/50 between K→FR and FR→K.
 */
function buildQuestion(card) {
  const isAlphabet = card.type === "consonant" || card.type === "vowel";

  if (isAlphabet) {
    return buildAlphabetQuestion(card);
  }

  return Math.random() < 0.5
    ? buildKoreanToMeaning(card)
    : buildMeaningToKorean(card);
}

function buildAlphabetQuestion(card) {
  const distractors = pickDistractors(card, "meaning", 3);
  const options = shuffle([card.meaning, ...distractors]);
  return {
    type: "alphabet",
    promptText: card.korean,
    promptClass: "prompt-lg",
    labelText: "Quelle est la romanisation ?",
    hintText: "",          // hint hidden during question to avoid spoil
    hint: card.hint || "", // shown in feedback after answering
    options,
    correct: card.meaning,
    card,
  };
}

function buildKoreanToMeaning(card) {
  const distractors = pickDistractors(card, "meaning", 3);
  const options = shuffle([card.meaning, ...distractors]);
  const promptClass = card.korean.length <= 3 ? "prompt-md" : "prompt-sm";
  return {
    type: "k2m",
    promptText: card.korean,
    promptClass,
    labelText: card.romanization,
    hintText: "",
    options,
    correct: card.meaning,
    card,
  };
}

function buildMeaningToKorean(card) {
  const distractors = pickDistractors(card, "korean", 3);
  const options = shuffle([card.korean, ...distractors]);
  const promptClass = card.meaning.length <= 20 ? "prompt-md" : "prompt-sm";
  return {
    type: "m2k",
    promptText: card.meaning,
    promptClass,
    labelText: "Choisissez le mot coréen",
    hintText: "",
    options,
    correct: card.korean,
    card,
  };
}

/**
 * Pick `n` distractor values.
 * Prefer same type, fall back to same unit, then any card.
 * field is "meaning" or "korean".
 */
function pickDistractors(targetCard, field, n) {
  const pool = (candidates) =>
    candidates
      .filter(c => c.id !== targetCard.id && c[field] !== targetCard[field])
      .sort(() => Math.random() - 0.5)
      .slice(0, n)
      .map(c => c[field]);

  // Try same type first
  let picks = pool(ALL_CARDS.filter(c => c.type === targetCard.type));
  if (picks.length >= n) return picks.slice(0, n);

  // Fall back to all cards
  picks = pool(ALL_CARDS);
  return picks.slice(0, n);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============================================================
// ANSWER CHECKING
// ============================================================

function handleAnswer(chosen) {
  const isCorrect = chosen === currentQuestion.correct;
  const cardId = currentQuestion.card.id;

  // Update mastery
  if (isCorrect) {
    cardMastery[cardId] = Math.min(5, (cardMastery[cardId] || 0) + 1);
    session.correct++;
  } else {
    cardMastery[cardId] = Math.max(0, (cardMastery[cardId] || 0) - 1);
  }

  saveCardMastery(cardId);

  // Mark the option buttons
  const btns = document.querySelectorAll(".option-btn");
  btns.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.value === currentQuestion.correct) {
      btn.classList.add("is-correct");
    } else if (btn.dataset.value === chosen && !isCorrect) {
      btn.classList.add("is-wrong");
    }
  });

  // Show feedback
  const fb = document.getElementById("feedback-box");
  fb.classList.remove("hidden", "correct", "incorrect");
  fb.textContent = "";

  const mainLine = document.createElement("div");
  if (isCorrect) {
    fb.classList.add("correct");
    mainLine.textContent = "✓ Correct !";
  } else {
    fb.classList.add("incorrect");
    mainLine.textContent = "✗ Réponse : " + currentQuestion.correct;
  }
  fb.appendChild(mainLine);

  // Reveal the mnemonic hint for alphabet cards after answering
  if (currentQuestion.hint) {
    const hintLine = document.createElement("div");
    hintLine.style.cssText = "font-size: 11px; font-weight: 400; margin-top: 3px; opacity: 0.8;";
    hintLine.textContent = currentQuestion.hint;
    fb.appendChild(hintLine);
  }

  // Advance after short delay
  setTimeout(() => {
    session.index++;
    if (session.index >= session.cards.length) {
      finishSession();
    } else {
      renderQuestion();
    }
  }, 1400);
}

// ============================================================
// SESSION FLOW
// ============================================================

function startSession() {
  const cards = pickSessionCards();
  if (cards.length === 0) return;

  session = { cards, index: 0, correct: 0 };
  showScreen("exercise");
  renderQuestion();
}

function renderQuestion() {
  const card = session.cards[session.index];
  currentQuestion = buildQuestion(card);

  // Progress bar & counter
  const pct = (session.index / session.cards.length) * 100;
  document.getElementById("ex-progress-bar").style.width = pct + "%";
  document.getElementById("ex-counter").textContent =
    (session.index + 1) + " / " + session.cards.length;

  // Prompt
  const promptEl = document.getElementById("question-prompt");
  promptEl.className = currentQuestion.promptClass;
  promptEl.textContent = currentQuestion.promptText;

  document.getElementById("question-label").textContent = currentQuestion.labelText;
  document.getElementById("question-hint").textContent = currentQuestion.hintText;

  // Hide feedback
  const fb = document.getElementById("feedback-box");
  fb.classList.add("hidden");
  fb.classList.remove("correct", "incorrect");

  // Options layout: 2-col if all options short, else 1-col
  const wrap = document.getElementById("options-wrap");
  wrap.innerHTML = "";
  const maxLen = Math.max(...currentQuestion.options.map(o => o.length));
  wrap.className = "options-wrap " + (maxLen <= 14 ? "grid-2" : "grid-1");

  for (const opt of currentQuestion.options) {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.dataset.value = opt;
    btn.addEventListener("click", () => handleAnswer(opt));
    wrap.appendChild(btn);
  }
}

function finishSession() {
  const xpEarned = session.correct * 10;
  meta.xp += xpEarned;
  updateStreak();
  saveMeta();

  const total = session.cards.length;
  const pct = Math.round((session.correct / total) * 100);

  showScreen("results");

  document.getElementById("results-pct").textContent = pct + "%";
  document.getElementById("results-detail").textContent =
    session.correct + " / " + total + " correctes";
  document.getElementById("results-xp").textContent = "+" + xpEarned + " XP";

  let msg;
  if (pct === 100) msg = "완벽해요! 🎉";
  else if (pct >= 80) msg = "잘했어요! 👏";
  else if (pct >= 60) msg = "괜찮아요! 😊";
  else msg = "계속해요! 💪";
  document.getElementById("results-message").textContent = msg;
}

// ============================================================
// HOME SCREEN
// ============================================================

function renderHome() {
  showScreen("home");

  document.getElementById("home-xp").textContent = meta.xp;
  document.getElementById("home-streak").textContent = meta.currentStreak;

  const unit = activeUnit();
  const mastery = unitMastery(unit);
  const ul = unlockedUnits();

  document.getElementById("unit-emoji").textContent = unit.emoji;
  document.getElementById("unit-title").textContent = unit.title;
  document.getElementById("unit-subtitle").textContent = unit.subtitle;
  document.getElementById("unit-bar").style.width = mastery + "%";
  document.getElementById("unit-pct").textContent = mastery + "%";
  document.getElementById("units-info").textContent =
    ul.length + " / " + UNITS.length + " unités débloquées";
}

// ============================================================
// PROGRESS SCREEN
// ============================================================

function renderProgress() {
  showScreen("progress");

  const ul = new Set(unlockedUnits().map(u => u.id));
  const list = document.getElementById("prog-list");
  list.innerHTML = "";

  for (const unit of UNITS) {
    const isUnlocked = ul.has(unit.id);
    const mastery = isUnlocked ? unitMastery(unit) : 0;

    const div = document.createElement("div");
    div.className = "prog-unit" + (isUnlocked ? "" : " locked");

    const header = document.createElement("div");
    header.className = "prog-unit-header";

    const name = document.createElement("div");
    name.className = "prog-unit-name";
    name.textContent = unit.emoji + " " + unit.title;

    const badge = document.createElement("div");
    badge.className = "prog-badge" + (isUnlocked ? "" : " locked-badge");
    badge.textContent = isUnlocked ? mastery + "%" : "🔒";

    header.appendChild(name);
    header.appendChild(badge);

    const track = document.createElement("div");
    track.className = "prog-mini-track";

    const fill = document.createElement("div");
    fill.className = "prog-mini-fill";
    fill.style.width = mastery + "%";
    track.appendChild(fill);

    div.appendChild(header);
    div.appendChild(track);
    list.appendChild(div);
  }
}

// ============================================================
// SCREEN MANAGEMENT
// ============================================================

const ALL_SCREENS = ["home", "exercise", "results", "progress"];

function showScreen(name) {
  for (const id of ALL_SCREENS) {
    const el = document.getElementById("screen-" + id);
    if (id === name) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  }
}

// ============================================================
// INIT
// ============================================================

document.addEventListener("DOMContentLoaded", async () => {
  await loadProgress();
  renderHome();

  document.getElementById("btn-practice").addEventListener("click", startSession);
  document.getElementById("btn-progress").addEventListener("click", renderProgress);
  document.getElementById("btn-back-prog").addEventListener("click", renderHome);
  document.getElementById("btn-home-from-results").addEventListener("click", () => {
    renderHome();
  });
  document.getElementById("btn-again").addEventListener("click", startSession);
  document.getElementById("btn-exit-ex").addEventListener("click", () => {
    renderHome();
  });
});
