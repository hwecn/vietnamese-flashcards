/*
 * Vietnamese Flashcards: user interface.
 * Uses the Leitner functions in leitner.js to decide which cards to show,
 * and saves progress in the browser's localStorage.
 */

const STORAGE_KEY = 'vi-flashcards-v1';
const BOX_LABELS = ['Every session', '1 day', '3 days', '1 week', '2 weeks'];
const $ = (id) => document.getElementById(id);

// ---------- Saved state ----------
let saved = load();
let progress = saved.progress;         // { cardId: { box, nextReview, reviews, correct } }
let customCards = saved.customCards;   // cards the user added
let direction = saved.direction;       // 'vi' (Vietnamese on front) or 'en'

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (data) return { progress: {}, customCards: [], direction: 'vi', ...data };
  } catch (e) {
    // Storage can be unavailable (private browsing) or corrupted; start fresh.
  }
  return { progress: {}, customCards: [], direction: 'vi' };
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ progress, customCards, direction }));
  } catch (e) {
    // If saving fails, the app still works for this visit.
  }
}

const allCards = () => [...STARTER_DECK, ...customCards];

// ---------- Session state ----------
let queue = [];          // cards left to study this session
let current = null;      // card on screen
let flipped = false;
let practiceMode = false;
let session = { reviewed: 0, correct: 0 };

// ---------- Audio pronunciation ----------
let vietnameseVoice = null;

function findVoice() {
  if (!('speechSynthesis' in window)) return;
  vietnameseVoice = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('vi')) || null;
  const button = $('speak');
  button.disabled = !vietnameseVoice;
  button.title = vietnameseVoice
    ? 'Hear the Vietnamese pronunciation'
    : 'No Vietnamese voice is installed on this device';
}

function speak(text) {
  if (!vietnameseVoice) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = vietnameseVoice;
  utterance.lang = vietnameseVoice.lang;
  utterance.rate = 0.85; // a little slower than normal, easier for learners
  speechSynthesis.speak(utterance);
}

// ---------- Studying ----------
function startSession(practiceAll = false) {
  practiceMode = practiceAll;
  const category = $('category').value;
  if (practiceAll) {
    // Ignore due dates and study every card in the category.
    queue = shuffle(allCards().filter((c) => category === 'All' || c.category === category));
  } else {
    queue = buildQueue(allCards(), progress, Date.now(), category);
  }
  nextCard();
}

function nextCard() {
  current = queue.shift() || null;
  flipped = false;
  $('card').classList.remove('flipped');
  $('study').hidden = !current;
  $('done').hidden = !!current;

  if (!current) {
    showDone();
  } else {
    // The front is hidden while the card flips back, so it can change right away.
    // The back (the answer) waits until the flip finishes, so the next answer never flashes.
    renderFront();
    setTimeout(renderBack, 250);
  }
  updateButtons();
  updateCounter();
}

function renderFront() {
  if (!current) return;
  $('frontText').textContent = direction === 'vi' ? current.vi : current.en;
  $('frontTag').textContent = current.category;
  const state = getState(progress, current.id);
  $('boxInfo').textContent = state.reviews === 0
    ? 'New word'
    : `Box ${state.box} of 5 · answered correctly ${state.correct} of ${state.reviews} times`;
}

function renderBack() {
  if (!current) return;
  $('backText').textContent = direction === 'vi' ? current.en : current.vi;
  $('backSub').textContent = direction === 'vi' ? current.vi : current.en;
  $('backTag').textContent = current.category;
}

function flip() {
  if (!current) return;
  flipped = !flipped;
  $('card').classList.toggle('flipped', flipped);
  // Speak the Vietnamese when it appears (on the back in English → Vietnamese mode).
  if (flipped && direction === 'en') speak(current.vi);
  updateButtons();
}

function answer(wasCorrect) {
  if (!current || !flipped) return;
  progress[current.id] = review(getState(progress, current.id), wasCorrect, Date.now());
  session.reviewed++;
  if (wasCorrect) session.correct++;
  else queue.push(current); // missed cards come back later in the same session
  save();
  renderProgress();
  nextCard();
}

function updateButtons() {
  $('flip').hidden = flipped;
  $('again').hidden = !flipped;
  $('gotIt').hidden = !flipped;
}

function updateCounter() {
  $('counter').textContent = current
    ? `${queue.length + 1} card${queue.length ? 's' : ''} left${practiceMode ? ' (practice)' : ''}`
    : '';
}

function showDone() {
  const { reviewed, correct } = session;
  $('doneSummary').textContent = reviewed
    ? `You reviewed ${reviewed} card${reviewed === 1 ? '' : 's'} and marked ${Math.round((correct / reviewed) * 100)}% as "Got it."`
    : 'No cards are due in this category right now.';
  const next = nextDueTime(allCards(), progress, $('category').value);
  $('nextDue').textContent = next && next > Date.now()
    ? `Next review: ${formatWait(next - Date.now())}`
    : '';
}

function formatWait(ms) {
  const hours = Math.round(ms / (60 * 60 * 1000));
  if (hours < 1) return 'in less than an hour';
  if (hours < 24) return `in about ${hours} hour${hours === 1 ? '' : 's'}`;
  const days = Math.round(hours / 24);
  return `in about ${days} day${days === 1 ? '' : 's'}`;
}

// ---------- Progress panel ----------
function renderProgress() {
  const cards = allCards();
  const counts = boxCounts(cards, progress);
  const max = Math.max(1, ...Object.values(counts));
  $('boxes').innerHTML = [1, 2, 3, 4, 5].map((box) => `
    <div class="box">
      <span class="count">${counts[box]}</span>
      <div class="bar" style="height:${(counts[box] / max) * 100}px; background:var(--box${box})"></div>
      <span class="label">Box ${box}<br>${BOX_LABELS[box - 1]}</span>
    </div>`).join('');
  $('masteredCount').textContent = counts[5];
  $('totalCount').textContent = cards.length;
  $('sessionReviewed').textContent = session.reviewed;
  $('sessionAccuracy').textContent = session.reviewed
    ? Math.round((session.correct / session.reviewed) * 100) + '%'
    : '–';
}

function renderCategories() {
  const categories = [...new Set(allCards().map((c) => c.category))];
  const selected = $('category').value || 'All';
  $('category').innerHTML = ['All', ...categories]
    .map((c) => `<option value="${escapeHtml(c)}">${c === 'All' ? 'All categories' : escapeHtml(c)}</option>`)
    .join('');
  $('category').value = categories.includes(selected) ? selected : 'All';
  $('categoryList').innerHTML = categories.map((c) => `<option value="${escapeHtml(c)}">`).join('');
}

function renderCustomCards() {
  $('customList').innerHTML = customCards.map((c) => `
    <li><span><strong>${escapeHtml(c.vi)}</strong> · ${escapeHtml(c.en)}</span>
    <button data-id="${c.id}" aria-label="Delete ${escapeHtml(c.vi)}">✕</button></li>`).join('');
}

// User-typed text is escaped before it goes into HTML, so it can't inject markup.
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ---------- Events ----------
$('card').addEventListener('click', (e) => {
  if (e.target.closest('#speak')) return;
  flip();
});
$('speak').addEventListener('click', () => current && speak(current.vi));
$('flip').addEventListener('click', flip);
$('again').addEventListener('click', () => answer(false));
$('gotIt').addEventListener('click', () => answer(true));
$('practiceAll').addEventListener('click', () => startSession(true));
$('category').addEventListener('change', () => startSession());

function setDirection(dir) {
  direction = dir;
  $('dirVi').classList.toggle('active', dir === 'vi');
  $('dirEn').classList.toggle('active', dir === 'en');
  save();
  if (current) {
    flipped = false;
    $('card').classList.remove('flipped');
    renderFront();
    renderBack();
    updateButtons();
  }
}
$('dirVi').addEventListener('click', () => setDirection('vi'));
$('dirEn').addEventListener('click', () => setDirection('en'));

document.addEventListener('keydown', (e) => {
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!flipped) flip(); }
  else if (e.key === '1') answer(false);
  else if (e.key === '2') answer(true);
});

$('addForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const vi = $('newVi').value.trim();
  const en = $('newEn').value.trim();
  if (!vi || !en) return;
  const card = { id: 'c' + Date.now(), vi, en, category: $('newCategory').value.trim() || 'My Words' };
  customCards.push(card);
  save();
  $('addForm').reset();
  renderCategories();
  renderCustomCards();
  renderProgress();
  if (!current) startSession(); else queue.push(card); // new cards are due right away
  updateCounter();
});

$('customList').addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  customCards = customCards.filter((c) => c.id !== id);
  delete progress[id];
  queue = queue.filter((c) => c.id !== id);
  save();
  renderCategories();
  renderCustomCards();
  renderProgress();
  if (current && current.id === id) nextCard();
  updateCounter();
});

$('reset').addEventListener('click', () => {
  if (!confirm('Reset all progress? Your custom cards will be kept.')) return;
  progress = {};
  session = { reviewed: 0, correct: 0 };
  save();
  renderProgress();
  startSession();
});

// ---------- Start ----------
findVoice();
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = findVoice;
renderCategories();
renderCustomCards();
renderProgress();
setDirection(direction);
startSession();
