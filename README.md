# Học Tiếng Việt: Vietnamese Flashcards

**A web app for learning everyday Vietnamese, using spaced repetition so you spend your time on the words you actually struggle with.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![Tests](https://img.shields.io/badge/tests-17_passing-2ea44f)
![Status](https://img.shields.io/badge/status-live-c8102e)

### ▶️ [Try the live demo](https://hwecn.github.io/vietnamese-flashcards/)

![Flashcard showing the answer side](study-back.png)
*A flipped card ("Cà phê" = Coffee) with the Leitner progress chart on the right.*

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Video Walkthrough](#video-walkthrough)
- [How It Works](#how-it-works)
- [How to Use](#how-to-use)
- [Development Process & Challenges](#development-process--challenges)
- [Reflections](#reflections)
- [Next Steps](#next-steps)

---

## Overview

I am bilingual in English and Vietnamese. I created an app for people interested in learning Vietnamese. Traditional flashcards tend to display all words with equal frequency, which is inefficient since it causes words that are already known to be drilled repeatedly. Instead, this app uses spaced repetition. If a user answers a word correctly it will appear less and less frequently. If a user answers a word incorrectly it will appear immediately again.

Flashcards from the user's perspective:
- **Display** - a Vietnamese word (or English word if user switches between languages)
- **- Flip to view** the answer and audio pronunciation
- **- Answer correctly**: (Got it) or incorrectly (Again)
- **App determines when to show** the next card depending on user's knowledge of each word

The app includes 56 common words and phrases in 5 categories: Family & People, Food & Drink, Numbers, Everyday, and Greetings. The user is also able to add their own words.

---

## Features
- Spaced repetition using the 5-box Leitner system
- Audio pronunciation using the built-in Vietnamese pronouncing support in the browser
- Two modes: English → Vietnamese or Vietnamese → English
- Filter to view cards in one of the 5 categories
- Ability to add custom cards which are persisted with user progress
- Visualization of user's progress through cards in each box
- Keyboard shortcuts: Space to flip card, 1 for Again, 2 for Got it
- Auto-save to the user's browser with no external account required
- Responsive design for use on mobile devices
- 17 automated tests for the scheduling algorithm
- No external libraries or frameworks used. Pure JavaScript, HTML and CSS

---

## Video Walkthrough

<!-- Replace with your YouTube link: [![Watch the demo](https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg)](https://www.youtube.com/watch?v=VIDEO_ID) -->
[VIDEO GOES HERE]

*A 1-minute walkthrough with narration: studying a few cards, hearing pronunciation, and watching cards move between boxes.*

---

## How It Works

### The Leitner System
![Diagram of the Leitner system](leitner-diagram.png)
*Correct answers move a card up a box and spread its reviews further apart. A miss sends it back to Box 1.*

Every card lives in one of five boxes. New words start in **Box 1** and show up every session. Each correct answer moves a card up one box, and higher boxes are reviewed less often: after 1 day, 3 days, 1 week, then 2 weeks. A wrong answer sends the card **all the way back to Box 1**, and it comes back again before the session ends.

Within a session, the app shows the hardest words first (lowest box) and shuffles cards within each box so you can't memorize the order.

### Code Structure
| File | Job |
|---|---|
| `data.js` | The 56-card starter deck |
| `leitner.js` | The scheduling logic: moving cards between boxes, deciding what's due, building the study queue |
| `app.js` | Everything on screen: the card flip, buttons, progress chart, saving |
| `tests.js` | Automated tests for `leitner.js` and the deck |

**Key design decisions:**
- **Scheduling logic has no connection to the page.** `review()` takes a card's state and returns a *new* state without changing the old one. That makes it easy to test: the tests pass in a fixed "now" time instead of waiting real days.
- **Progress lives in `localStorage`** (storage built into the browser), wrapped in error handling. If storage is blocked (some private-browsing modes), the app still works for that visit instead of crashing.
- **User input is escaped** before it goes on the page, so typing something like `<script>` into a custom card shows up as text instead of running as code.
- **Audio uses the Web Speech API**, which is built into browsers, so there are no audio files to download. If a device has no Vietnamese voice, the 🔊 button turns off and explains why.

![All caught up screen](all-caught-up.png)
*When nothing in a category is due, the app says when the next review is and offers a practice round.*

---

## How to Use

**Online:** open the **[live demo](https://hwecn.github.io/vietnamese-flashcards/)**.

1. Pick a category (or keep *All categories*).
2. Read the word and try to recall the meaning, then press **Space** or click the card to flip it.
3. Press **2 / Got it** if you knew it or **1 / Again** if you didn't.
4. Click 🔊 to hear the Vietnamese. Microsoft Edge, Safari, and Android Chrome include a Vietnamese voice; desktop Chrome usually doesn't.

**Run it locally:**
```bash
git clone https://github.com/hwecn/vietnamese-flashcards.git
cd vietnamese-flashcards
# Open index.html in any browser. No install or build step needed.
```

**Run the tests** (requires [Node.js](https://nodejs.org)):
```bash
node tests.js
```

---

## Development Process & Challenges

| Stage | Work |
|---|---|
| **1. Word list** | Chose 56 phrases and high frequency words that a novice should learn first with correct tone marks |
| **2. Scheduling logic** | Implemented all Leitner functions before designing any UI |
| **3. Interface** | Implemented card flip (3D), answer buttons, keyboard support and progress tracking |
| **4. Extras** | Pronunciation support, user created cards, two modes of studying and mobile UI |

**Challenges and decisions:**
- The answer was displayed prior to the card flip. When a card is advanced the answer would be displayed on the back of the card during the flip back, which would allow the user to see the answer. **Solution:** Update the front card immediately and after a 250ms delay, update the back.
- There is not Vietnamese support on all desktop platforms. Chrome on desktop does not support Vietnamese audio. A speaker icon would not function as intended. **Solution:** At app load a search for Vietnamese audio support is made and if no support is found the speaker icon is disabled with a helpful explanation.
- Missed cards should return relatively quickly. Within a pure Leitner system a missed card waits for the next session to return. In my implementation, missed cards are returned to the end of the current session queue allowing for more immediate practice of the missed cards.
- The word "ba" has two meanings. In Vietnamese "ba" is used as the number three and also as a southern term for father. This highlights the need for context and tone marks. This is also reflected in the notes of the deck as there are differences between the North and the South (Bố in the North and Ba in the South).

---

## Reflections

I began to think of language learning as a scheduling problem while creating this app. Spaced repetition is a form of priorities. Just as the least expensive cell is explored first in Dijkstra’s algorithm the words that are weakest are scheduled first in spaced repetition. The Leitner system simplifies the system at the cost of some accuracy. Other spaced repetition tools such as Anki use more complex algorithms that personalize each card. Five boxes provide ease of understanding, explanation and testing.

I also began to realize that small aspects can be important to end users. A quarter second display of the answer prior to the card flip, or a non functional speaker icon can cause issues with a real end user despite the algorithm working correctly.
---

## Next Steps
- Additional decks (family titles, restaurant ordering, and travel) that will use a shared list of words
- Spelling support (including tone marks) for typing
- Daily streak and reminder system

Thanks for reading! I'd love feedback, especially from other Vietnamese learners and speakers. Reach me at **huynguyen1738@gmail.com** or on [LinkedIn](https://www.linkedin.com/in/huy-nguyen-bb9632255).
