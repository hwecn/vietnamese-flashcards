// Run with: node tests.js
const L = require('./leitner.js');
const { STARTER_DECK } = require('./data.js');

let passed = 0, failed = 0;
function check(name, ok) { ok ? passed++ : failed++; console.log((ok ? '  ✓ ' : '  ✗ ') + name); }
const NOW = 1_000_000_000_000;

console.log('Reviewing a card');
let s = L.newCardState();
check('new cards start in Box 1 and are due now', s.box === 1 && L.isDue(s, NOW));
s = L.review(s, true, NOW);
check('correct answer moves it to Box 2', s.box === 2);
check('Box 2 is due again in 1 day', s.nextReview === NOW + L.DAY);
check('not due before then', !L.isDue(s, NOW + L.DAY - 1) && L.isDue(s, NOW + L.DAY));
for (let i = 0; i < 10; i++) s = L.review(s, true, NOW);
check('never goes above Box 5', s.box === 5);
check('Box 5 waits 2 weeks', s.nextReview === NOW + 14 * L.DAY);
s = L.review(s, false, NOW);
check('a wrong answer drops it back to Box 1', s.box === 1 && L.isDue(s, NOW));
check('tracks review and correct counts', s.reviews === 12 && s.correct === 11);
const before = L.newCardState();
L.review(before, true, NOW);
check('review() does not modify the original state', before.box === 1 && before.reviews === 0);

console.log('Building the study queue');
const cards = [
  { id: 'a', category: 'X' }, { id: 'b', category: 'X' },
  { id: 'c', category: 'Y' }, { id: 'd', category: 'Y' },
];
const progress = {
  a: { box: 3, nextReview: NOW - 1, reviews: 2, correct: 2 },     // due
  b: { box: 2, nextReview: NOW + L.DAY, reviews: 1, correct: 1 }, // not due
  // c and d are new (Box 1, due)
};
let q = L.buildQueue(cards, progress, NOW);
check('only due cards are included', q.length === 3 && !q.some((c) => c.id === 'b'));
check('lowest box comes first', L.getState(progress, q[0].id).box === 1 && q[2].id === 'a');
q = L.buildQueue(cards, progress, NOW, 'X');
check('category filter works', q.length === 1 && q[0].id === 'a');

console.log('Counts and helpers');
const counts = L.boxCounts(cards, progress);
check('box counts', counts[1] === 2 && counts[2] === 1 && counts[3] === 1);
check('next due time is the earliest', L.nextDueTime(cards, progress, 'X') === NOW - 1);
const shuffled = L.shuffle([1, 2, 3, 4, 5]);
check('shuffle keeps every item', shuffled.slice().sort().join() === '1,2,3,4,5');

console.log('Starter deck');
const ids = STARTER_DECK.map((c) => c.id);
check(`${STARTER_DECK.length} cards with unique ids`, new Set(ids).size === ids.length);
check('every card has Vietnamese, English and a category', STARTER_DECK.every((c) => c.vi && c.en && c.category));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
