/*
 * The Leitner system: a simple spaced-repetition method.
 *
 * Every card lives in one of 5 boxes. New cards start in Box 1.
 *   - Answer correctly -> the card moves up one box and is reviewed less often.
 *   - Answer wrong     -> the card drops back to Box 1 and is reviewed again soon.
 * Cards you know well (Box 5) only come back every two weeks, so study time
 * goes to the words you actually struggle with.
 *
 * These functions don't touch the page, so they can be tested on their own (tests.js).
 */

const DAY = 24 * 60 * 60 * 1000;

// How long to wait before reviewing a card again, by box.
const BOX_INTERVALS = {
  1: 0,          // every session
  2: 1 * DAY,
  3: 3 * DAY,
  4: 7 * DAY,
  5: 14 * DAY,
};
const MAX_BOX = 5;

// A card the user hasn't studied yet.
function newCardState() {
  return { box: 1, nextReview: 0, reviews: 0, correct: 0 };
}

function getState(progress, cardId) {
  return progress[cardId] || newCardState();
}

function isDue(state, now) {
  return state.nextReview <= now;
}

// Returns a NEW state object after answering a card (doesn't modify the old one).
function review(state, wasCorrect, now) {
  const box = wasCorrect ? Math.min(state.box + 1, MAX_BOX) : 1;
  return {
    box,
    nextReview: now + BOX_INTERVALS[box],
    reviews: state.reviews + 1,
    correct: state.correct + (wasCorrect ? 1 : 0),
  };
}

// Picks the cards to study: due cards from the chosen category,
// lowest box first (hardest words first), shuffled within each box.
function buildQueue(cards, progress, now, category = 'All', random = Math.random) {
  const due = cards.filter(
    (card) => (category === 'All' || card.category === category) && isDue(getState(progress, card.id), now)
  );
  const shuffled = shuffle(due, random);
  return shuffled.sort((a, b) => getState(progress, a.id).box - getState(progress, b.id).box);
}

// Fisher-Yates shuffle: every order is equally likely.
function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// How many cards are in each box, e.g. { 1: 40, 2: 8, 3: 4, 4: 2, 5: 1 }
function boxCounts(cards, progress) {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const card of cards) counts[getState(progress, card.id).box]++;
  return counts;
}

// When the next card becomes due (for the "all caught up" message).
function nextDueTime(cards, progress, category = 'All') {
  const times = cards
    .filter((card) => category === 'All' || card.category === category)
    .map((card) => getState(progress, card.id).nextReview);
  return times.length ? Math.min(...times) : null;
}

if (typeof module !== 'undefined') {
  module.exports = { DAY, BOX_INTERVALS, newCardState, getState, isDue, review, buildQueue, shuffle, boxCounts, nextDueTime };
}
