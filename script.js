/* ============================================================
   Smart Study Deck — application logic
   Written in plain, modular JavaScript (no frameworks).
   ============================================================ */

/* ------------------------------------------------------------
   1. FLASHCARD DATA
   20 flashcards spread across five categories.
   ------------------------------------------------------------ */
const cards = [
  // ---------- HTML ----------
  {
    id: 1,
    category: "HTML",
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language — the standard language used to structure content on the web."
  },
  {
    id: 2,
    category: "HTML",
    question: "Which HTML element creates a hyperlink?",
    answer: "The anchor element: <a href=\"https://example.com\">Visit</a>. Its href attribute defines where the link goes."
  },
  {
    id: 3,
    category: "HTML",
    question: "What is the difference between a <section> and a <div>?",
    answer: "Both are containers, but <section> is semantic: it represents a thematic group of content. A <div> has no meaning and is used purely for layout or styling."
  },
  {
    id: 4,
    category: "HTML",
    question: "What is the purpose of the alt attribute on an image?",
    answer: "It provides a text alternative for screen readers and appears if the image fails to load. Describe the image's meaning instead of repeating \"image of\"."
  },

  // ---------- CSS ----------
  {
    id: 5,
    category: "CSS",
    question: "What are the four parts of the CSS box model?",
    answer: "Content, padding, border and margin — from the inside out. Together they define an element's total size and spacing."
  },
  {
    id: 6,
    category: "CSS",
    question: "What is the difference between margin and padding?",
    answer: "Padding is space inside the border, around the content. Margin is space outside the border, between the element and its neighbours."
  },
  {
    id: 7,
    category: "CSS",
    question: "When should you use CSS Flexbox?",
    answer: "For laying out items in one dimension — a row or a column. It is ideal for navigation bars, toolbars, card rows and simple alignment tasks."
  },
  {
    id: 8,
    category: "CSS",
    question: "What does position: sticky do?",
    answer: "It behaves like position: relative until the element reaches a scroll threshold, then it sticks like fixed within its container. Great for headers that stay visible."
  },

  // ---------- JavaScript ----------
  {
    id: 9,
    category: "JavaScript",
    question: "What is the difference between let and const?",
    answer: "Both are block-scoped. A let variable can be reassigned, while a const binding cannot. Objects declared with const can still have their properties changed."
  },
  {
    id: 10,
    category: "JavaScript",
    question: "What is a closure in JavaScript?",
    answer: "A function that remembers the variables from the scope where it was created, even after that outer function has finished running."
  },
  {
    id: 11,
    category: "JavaScript",
    question: "What is the difference between == and ===?",
    answer: "== compares values after type coercion, while === compares both value and type without coercion. Prefer === for predictable results."
  },
  {
    id: 12,
    category: "JavaScript",
    question: "What does the array map() method do?",
    answer: "It creates a new array by applying a callback to every element of the original array. The original array is not modified."
  },
  {
    id: 13,
    category: "JavaScript",
    question: "How do you attach a click event to a button?",
    answer: "Select the button, then call addEventListener(\"click\", handler). Example: button.addEventListener(\"click\", () => console.log(\"Clicked\"));"
  },

  // ---------- React Basics ----------
  {
    id: 14,
    category: "React Basics",
    question: "What is JSX?",
    answer: "A syntax extension for JavaScript that looks like HTML. It lets you describe UI elements inside JavaScript, and tools compile it into React.createElement calls."
  },
  {
    id: 15,
    category: "React Basics",
    question: "What are props in React?",
    answer: "Read-only data passed from a parent component to a child component. Props make components reusable and flow in one direction: parent to child."
  },
  {
    id: 16,
    category: "React Basics",
    question: "What is the virtual DOM?",
    answer: "A lightweight in-memory copy of the UI. React compares it with the previous version and updates only the parts of the real DOM that actually changed."
  },
  {
    id: 17,
    category: "React Basics",
    question: "What is the useState hook used for?",
    answer: "It adds local state to a function component. It returns the current value and a setter that triggers a re-render. Example: const [count, setCount] = useState(0);"
  },

  // ---------- General Programming ----------
  {
    id: 18,
    category: "General Programming",
    question: "What is an algorithm?",
    answer: "A finite, step-by-step set of instructions for solving a problem or completing a task. It should be clear, unambiguous and produce a result."
  },
  {
    id: 19,
    category: "General Programming",
    question: "What is a variable in programming?",
    answer: "A named storage location that holds a value which can be read or changed while a program runs. The kind of value it stores depends on the language."
  },
  {
    id: 20,
    category: "General Programming",
    question: "What does the DRY principle mean?",
    answer: "Don't Repeat Yourself: avoid duplicating logic by extracting reusable functions, components or data. Less repetition makes code easier to maintain."
  }
];

/* ------------------------------------------------------------
   2. CONSTANTS & STORAGE KEYS
   ------------------------------------------------------------ */
const DAILY_GOAL = 10;
const CATEGORY_FILTERS = ["All", "HTML", "CSS", "JavaScript", "React Basics", "General Programming"];
const STORAGE_KEYS = {
  bookmarks: "smartStudyDeck.bookmarks",
  theme: "smartStudyDeck.theme",
  daily: "smartStudyDeck.daily"
};
const METER_CIRCUMFERENCE = 2 * Math.PI * 52; // matches the SVG circle radius

/* ------------------------------------------------------------
   3. APPLICATION STATE
   ------------------------------------------------------------ */
const state = {
  deck: [...cards],       // cards currently being studied
  index: 0,               // position inside the deck
  flipped: false,         // is the current card showing its answer?
  filter: "All",          // active category filter
  bookmarks: new Set(),   // ids of saved cards
  reviewed: new Set(),    // ids of cards reviewed this session
  sessionStudied: 0,      // study streak for this session
  daily: { date: todayKey(), count: 0 },
  celebrationOpen: false,
  celebrationShown: false
};

/* ------------------------------------------------------------
   4. ELEMENT REFERENCES
   ------------------------------------------------------------ */
const el = {
  // Dashboard
  statTotal: document.getElementById("statTotal"),
  statCompleted: document.getElementById("statCompleted"),
  statPercent: document.getElementById("statPercent"),
  progressBar: document.getElementById("progressBar"),
  progressFill: document.getElementById("progressFill"),
  meterRing: document.getElementById("meterRing"),
  meterValue: document.getElementById("meterValue"),
  meterCaption: document.getElementById("meterCaption"),
  goalBadge: document.getElementById("goalBadge"),
  goalFill: document.getElementById("goalFill"),
  goalCaption: document.getElementById("goalCaption"),
  streakValue: document.getElementById("streakValue"),

  // Theme & bookmarks
  themeToggle: document.getElementById("themeToggle"),
  savedBtn: document.getElementById("savedBtn"),
  savedCount: document.getElementById("savedCount"),
  bookmarkBtn: document.getElementById("bookmarkBtn"),

  // Categories
  categoryChips: document.getElementById("categoryChips"),

  // Flashcard
  flashcard: document.getElementById("flashcard"),
  deckTitle: document.getElementById("deckTitle"),
  cardCount: document.getElementById("cardCount"),
  frontCategory: document.getElementById("frontCategory"),
  backCategory: document.getElementById("backCategory"),
  frontNumber: document.getElementById("frontNumber"),
  backNumber: document.getElementById("backNumber"),
  frontQuestion: document.getElementById("frontQuestion"),
  backAnswer: document.getElementById("backAnswer"),
  emptyState: document.getElementById("emptyState"),
  emptyReset: document.getElementById("emptyReset"),

  // Controls
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  flipBtn: document.getElementById("flipBtn"),
  flipLabel: document.querySelector("#flipBtn .btn-text"),
  shuffleBtn: document.getElementById("shuffleBtn"),
  randomBtn: document.getElementById("randomBtn"),
  restartBtn: document.getElementById("restartBtn"),

  // Feedback
  toast: document.getElementById("toast"),
  celebration: document.getElementById("celebration"),
  celebrationCount: document.getElementById("celebrationCount"),
  celebrateRestart: document.getElementById("celebrateRestart"),
  celebrateClose: document.getElementById("celebrateClose"),
  confetti: document.getElementById("confetti")
};

/* ------------------------------------------------------------
   5. SMALL HELPERS
   ------------------------------------------------------------ */

// Local date as YYYY-MM-DD (used for the daily goal).
function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Safe JSON read from localStorage.
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

// Safe JSON write to localStorage.
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage can be unavailable in private mode — the app still works.
  }
}

function getCurrentCard() {
  return state.deck[state.index] || null;
}

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function deckTitle() {
  if (state.filter === "All") return "All subjects";
  if (state.filter === "Saved") return "Saved cards";
  return state.filter;
}

/* ------------------------------------------------------------
   6. THEME
   ------------------------------------------------------------ */
function getInitialTheme() {
  const stored = readStorage(STORAGE_KEYS.theme, null);
  if (stored === "light" || stored === "dark") return stored;

  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function applyTheme(theme, persist) {
  document.documentElement.dataset.theme = theme;
  el.themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  el.themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute("content", theme === "dark" ? "#070a17" : "#f5f2ff");
  }

  if (persist) writeStorage(STORAGE_KEYS.theme, theme);
}

function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme, true);
}

/* ------------------------------------------------------------
   7. PERSISTENCE: BOOKMARKS & DAILY GOAL
   ------------------------------------------------------------ */
function persistBookmarks() {
  writeStorage(STORAGE_KEYS.bookmarks, [...state.bookmarks]);
}

function loadDailyGoal() {
  const stored = readStorage(STORAGE_KEYS.daily, null);
  if (stored && stored.date === todayKey() && Number.isFinite(stored.count)) {
    return stored;
  }

  const fresh = { date: todayKey(), count: 0 };
  writeStorage(STORAGE_KEYS.daily, fresh);
  return fresh;
}

function bumpDailyGoal() {
  if (state.daily.date !== todayKey()) {
    state.daily = { date: todayKey(), count: 0 };
  }
  state.daily.count += 1;
  writeStorage(STORAGE_KEYS.daily, state.daily);
}

/* ------------------------------------------------------------
   8. DECK MANAGEMENT
   ------------------------------------------------------------ */
function buildDeck() {
  if (state.filter === "All") {
    state.deck = [...cards];
  } else if (state.filter === "Saved") {
    state.deck = cards.filter((card) => state.bookmarks.has(card.id));
  } else {
    state.deck = cards.filter((card) => card.category === state.filter);
  }
}

function setFilter(filter) {
  state.filter = filter;
  state.index = 0;
  state.flipped = false;
  buildDeck();
  render();

  if (filter === "Saved" && state.deck.length === 0) {
    showToast("No saved cards yet. Bookmark a card first.");
  }
}

function moveCard(step) {
  if (state.deck.length < 2) return;

  // Wrap around so studying never hits a dead end.
  state.index = (state.index + step + state.deck.length) % state.deck.length;
  state.flipped = false;
  render();
}

function flipCard() {
  const card = getCurrentCard();
  if (!card) return;

  state.flipped = !state.flipped;

  // Flipping to the answer counts the card as reviewed.
  if (state.flipped) markReviewed(card);

  render();
}

function markReviewed(card) {
  if (!state.reviewed.has(card.id)) {
    state.reviewed.add(card.id);
    state.sessionStudied += 1;
    bumpDailyGoal();
  }

  renderDashboard();

  // Show the celebration once, after every card has been reviewed.
  if (!state.celebrationShown && state.reviewed.size === cards.length) {
    window.setTimeout(() => {
      if (state.reviewed.size === cards.length && !state.celebrationOpen) {
        openCelebration();
      }
    }, 650);
  }
}

function shuffleDeck() {
  if (state.deck.length < 2) return;

  // Fisher-Yates shuffle.
  for (let i = state.deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.deck[i], state.deck[j]] = [state.deck[j], state.deck[i]];
  }

  state.index = 0;
  state.flipped = false;
  render();
  showToast("Deck shuffled. Fresh eyes, fresh order.");
}

function randomCard() {
  if (state.deck.length < 2) return;

  let randomIndex = state.index;
  while (randomIndex === state.index) {
    randomIndex = Math.floor(Math.random() * state.deck.length);
  }

  state.index = randomIndex;
  state.flipped = false;
  render();
  showToast(`Challenge accepted: ${getCurrentCard().category}. You've got this!`);
}

function toggleBookmark() {
  const card = getCurrentCard();
  if (!card) return;

  const wasSaved = state.bookmarks.has(card.id);

  if (wasSaved) {
    state.bookmarks.delete(card.id);
  } else {
    state.bookmarks.add(card.id);
  }

  persistBookmarks();

  // If we are viewing saved cards, rebuild that deck after the change.
  if (state.filter === "Saved") {
    buildDeck();
    state.index = state.deck.length === 0 ? 0 : Math.min(state.index, state.deck.length - 1);
    state.flipped = false;
  }

  render();
  showToast(wasSaved ? "Removed from saved cards." : "Card saved to your collection.");
}

function restartSession() {
  const wasCelebrating = state.celebrationOpen;

  state.reviewed.clear();
  state.sessionStudied = 0;
  state.filter = "All";
  state.index = 0;
  state.flipped = false;
  state.celebrationShown = false;
  state.deck = [...cards];

  if (wasCelebrating) closeCelebration(false);

  render();

  // Keep keyboard users anchored to the study area after a celebration.
  if (wasCelebrating) el.flashcard.focus();

  showToast("Progress reset. A clean slate — let's go!");
}

/* ------------------------------------------------------------
   9. RENDERING
   ------------------------------------------------------------ */
function countForFilter(filter) {
  if (filter === "All") return cards.length;
  if (filter === "Saved") return state.bookmarks.size;
  return cards.filter((card) => card.category === filter).length;
}

function renderChips() {
  const filters = [...CATEGORY_FILTERS, "Saved"];

  el.categoryChips.innerHTML = filters
    .map((filter) => {
      const label = filter === "All" ? "All subjects" : filter;
      const active = state.filter === filter;
      return `
        <button class="chip${active ? " is-active" : ""}" type="button" data-filter="${filter}" aria-pressed="${active}">
          <span class="cat-dot" aria-hidden="true"></span>
          <span>${label}</span>
          <span class="chip-count">${countForFilter(filter)}</span>
        </button>
      `;
    })
    .join("");
}

function renderCard() {
  const card = getCurrentCard();
  const hasCards = Boolean(card);

  el.emptyState.hidden = hasCards;
  el.flashcard.hidden = !hasCards;
  el.deckTitle.textContent = deckTitle();
  el.cardCount.textContent = hasCards ? `${state.index + 1} / ${state.deck.length}` : "0 / 0";

  if (!hasCards) {
    el.flashcard.classList.remove("is-flipped");
    el.prevBtn.disabled = true;
    el.nextBtn.disabled = true;
    el.flipBtn.disabled = true;
    el.shuffleBtn.disabled = true;
    el.randomBtn.disabled = true;
    el.bookmarkBtn.disabled = true;
    el.bookmarkBtn.classList.remove("is-active");
    el.bookmarkBtn.setAttribute("aria-pressed", "false");
    el.flipLabel.textContent = "Flip card";
    return;
  }

  const number = `Card ${padNumber(state.index + 1)}`;

  el.frontCategory.textContent = card.category;
  el.frontCategory.dataset.category = card.category;
  el.backCategory.textContent = card.category;
  el.backCategory.dataset.category = card.category;
  el.frontNumber.textContent = number;
  el.backNumber.textContent = number;
  el.frontQuestion.textContent = card.question;
  el.backAnswer.textContent = card.answer;

  el.flashcard.classList.toggle("is-flipped", state.flipped);
  el.flashcard.setAttribute(
    "aria-label",
    state.flipped
      ? `Answer: ${card.answer} Press space to see the question.`
      : `Question: ${card.question} Press space to reveal the answer.`
  );

  el.prevBtn.disabled = state.deck.length < 2;
  el.nextBtn.disabled = state.deck.length < 2;
  el.flipBtn.disabled = false;
  el.shuffleBtn.disabled = state.deck.length < 2;
  el.randomBtn.disabled = state.deck.length < 2;
  el.bookmarkBtn.disabled = false;

  el.flipLabel.textContent = state.flipped ? "Show question" : "Flip card";

  const isSaved = state.bookmarks.has(card.id);
  el.bookmarkBtn.classList.toggle("is-active", isSaved);
  el.bookmarkBtn.setAttribute("aria-pressed", String(isSaved));
  el.bookmarkBtn.setAttribute("aria-label", isSaved ? "Remove this card from bookmarks" : "Bookmark this card");
}

function meterMessage(percent) {
  if (percent === 0) return "Flip a card to get started.";
  if (percent < 34) return "Nice start — keep the momentum.";
  if (percent < 67) return "You're on a roll. Halfway there!";
  if (percent < 100) return "Almost there — one more push!";
  return "Deck mastered. You're unstoppable!";
}

function renderDashboard() {
  const total = cards.length;
  const completed = state.reviewed.size;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  // Welcome stats & progress bar.
  el.statTotal.textContent = total;
  el.statCompleted.textContent = completed;
  el.statPercent.textContent = `${percent}%`;
  el.progressFill.style.width = `${percent}%`;
  el.progressBar.setAttribute("aria-valuenow", String(percent));

  // Circular knowledge meter.
  el.meterRing.style.strokeDashoffset = String(METER_CIRCUMFERENCE * (1 - percent / 100));
  el.meterValue.textContent = `${percent}%`;
  el.meterCaption.textContent = meterMessage(percent);

  // Daily learning goal.
  const dailyCount = state.daily.count;
  const dailyPercent = Math.min(100, (dailyCount / DAILY_GOAL) * 100);
  el.goalBadge.textContent = `${Math.min(dailyCount, DAILY_GOAL)} / ${DAILY_GOAL}`;
  el.goalFill.style.width = `${dailyPercent}%`;
  el.goalCaption.textContent =
    dailyCount >= DAILY_GOAL
      ? "Today's goal complete. Enjoy the momentum!"
      : `${DAILY_GOAL - dailyCount} more card${DAILY_GOAL - dailyCount === 1 ? "" : "s"} to reach today's goal.`;

  // Session study streak.
  el.streakValue.textContent = state.sessionStudied;

  // Saved cards button.
  el.savedCount.textContent = state.bookmarks.size;
  const savedActive = state.filter === "Saved";
  el.savedBtn.classList.toggle("is-active", savedActive);
  el.savedBtn.setAttribute("aria-pressed", String(savedActive));
}

function render() {
  renderChips();
  renderCard();
  renderDashboard();
}

/* ------------------------------------------------------------
   10. FEEDBACK: TOAST & CELEBRATION
   ------------------------------------------------------------ */
let toastTimer = null;

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add("is-visible");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.toast.classList.remove("is-visible");
  }, 2200);
}

function buildConfetti() {
  const colors = ["#7c5cff", "#4f7cff", "#38bdf8", "#f472b6", "#fbbf24", "#34d399"];
  el.confetti.innerHTML = "";

  for (let i = 0; i < 42; i += 1) {
    const piece = document.createElement("i");
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.width = `${5 + Math.random() * 6}px`;
    piece.style.height = `${8 + Math.random() * 8}px`;
    piece.style.animationDelay = `${Math.random() * 0.9}s`;
    piece.style.animationDuration = `${2 + Math.random() * 1.4}s`;
    piece.style.setProperty("--x", `${(Math.random() - 0.5) * 170}px`);
    piece.style.setProperty("--r", `${Math.random() * 720 - 360}deg`);
    el.confetti.appendChild(piece);
  }
}

function openCelebration() {
  state.celebrationOpen = true;
  state.celebrationShown = true;

  el.celebrationCount.textContent = String(cards.length);
  buildConfetti();
  el.celebration.classList.add("is-open");
  el.celebration.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  window.setTimeout(() => el.celebrateRestart.focus(), 180);
}

function closeCelebration(restoreFocus = true) {
  state.celebrationOpen = false;

  el.celebration.classList.remove("is-open");
  el.celebration.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  el.confetti.innerHTML = "";

  if (restoreFocus) el.flipBtn.focus();
}

/* ------------------------------------------------------------
   11. EVENT LISTENERS
   ------------------------------------------------------------ */
function bindEvents() {
  // Navigation controls
  el.nextBtn.addEventListener("click", () => moveCard(1));
  el.prevBtn.addEventListener("click", () => moveCard(-1));
  el.flipBtn.addEventListener("click", flipCard);
  el.shuffleBtn.addEventListener("click", shuffleDeck);
  el.randomBtn.addEventListener("click", randomCard);
  el.restartBtn.addEventListener("click", restartSession);

  // Flip the card by clicking or tapping it
  el.flashcard.addEventListener("click", flipCard);

  // Bookmark + saved filter
  el.bookmarkBtn.addEventListener("click", toggleBookmark);
  el.savedBtn.addEventListener("click", () => setFilter(state.filter === "Saved" ? "All" : "Saved"));

  // Theme toggle
  el.themeToggle.addEventListener("click", toggleTheme);

  // Category chips (event delegation keeps this light)
  el.categoryChips.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (chip) setFilter(chip.dataset.filter);
  });

  // Empty saved-deck shortcut
  el.emptyReset.addEventListener("click", () => setFilter("All"));

  // Celebration buttons
  el.celebrateRestart.addEventListener("click", restartSession);
  el.celebrateClose.addEventListener("click", () => closeCelebration());
  el.celebration.addEventListener("click", (event) => {
    if (event.target.classList.contains("celebration-backdrop")) {
      closeCelebration();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", handleKeydown);
}

function handleKeydown(event) {
  // Escape always closes the celebration.
  if (event.key === "Escape") {
    if (state.celebrationOpen) closeCelebration();
    return;
  }

  if (state.celebrationOpen) return;

  const target = event.target;
  if (target instanceof HTMLElement) {
    if (target.matches("input, textarea, select") || target.isContentEditable) return;
  }

  const focusIsInteractive = target instanceof HTMLElement && Boolean(target.closest("button, a"));

  switch (event.key) {
    case "ArrowRight":
      event.preventDefault();
      moveCard(1);
      break;
    case "ArrowLeft":
      event.preventDefault();
      moveCard(-1);
      break;
    case " ":
    case "Spacebar":
      // Let a focused button handle its own space activation.
      if (focusIsInteractive) return;
      event.preventDefault();
      flipCard();
      break;
    case "Enter":
      if (focusIsInteractive) return;
      if (event.target === el.flashcard) {
        event.preventDefault();
        flipCard();
      }
      break;
    case "b":
    case "B":
      toggleBookmark();
      break;
    case "s":
    case "S":
      shuffleDeck();
      break;
    case "r":
    case "R":
      restartSession();
      break;
    default:
      break;
  }
}

/* ------------------------------------------------------------
   12. INITIALISE THE APP
   ------------------------------------------------------------ */
function init() {
  // Restore theme, bookmarks and today's goal from localStorage.
  applyTheme(getInitialTheme(), false);

  const savedIds = readStorage(STORAGE_KEYS.bookmarks, []);
  if (Array.isArray(savedIds)) {
    state.bookmarks = new Set(savedIds.filter((id) => cards.some((card) => card.id === id)));
  }

  state.daily = loadDailyGoal();

  // Prepare the circular progress ring.
  el.meterRing.style.strokeDasharray = `${METER_CIRCUMFERENCE} ${METER_CIRCUMFERENCE}`;
  el.meterRing.style.strokeDashoffset = String(METER_CIRCUMFERENCE);

  buildDeck();
  bindEvents();
  render();
}

init();
