# Học Tiếng Việt: Vietnamese Flashcards

**A web app for learning everyday Vietnamese, using spaced repetition so you spend your time on the words you actually struggle with.**

[Try the live demo](https://hwecn.github.io/vietnamese-flashcards/)

![Flashcard showing the answer side](study-back.png)
*A flipped card ("Cà phê" = Coffee) with the Leitner progress chart on the right.*

---

## Overview

I am bilingual in English and Vietnamese. I created an app for people interested in learning Vietnamese. Traditional flashcards tend to display all words with equal frequency, which is inefficient since it causes words that are already known to be drilled repeatedly. Instead, this app uses spaced repetition. If a user answers a word correctly it will appear less and less frequently. If a user answers a word incorrectly it will appear immediately again.

Flashcards from the user's perspective:
- **Display** - a Vietnamese word (or English word if user switches between languages)
- ** Flip to view** the answer and audio pronunciation
- ** Answer correctly**: (Got it) or incorrectly (Again)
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
- No external account needed. Saves automatically to the user's browser
- Mobile friendly
- 17 tests for the scheduling algorithm
- No external frameworks or libraries used. Implemented using only HTML, CSS and JavaScript

---

## Video Walkthrough

<!-- Replace with your YouTube link: [![Watch the demo](https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg)](https://www.youtube.com/watch?v=VIDEO_ID) -->
[VIDEO GOES HERE]

*A 1-minute walkthrough with narration: studying a few cards, hearing pronunciation, and watching cards move between boxes.*

---

## How It Works

### The Leitner System
![Diagram of the Leitner system](leitner-diagram.png)
A correct answer moves the card up a box and spreads out the intervals at which the card will be shown again. An incorrect answer moves the card down to Box 1.

Cards are held in one of five boxes. All new cards are placed in **Box 1** and are shown in every review. Every time a card is answered correctly, it is moved up one box. The more boxes a card is in the less often it is shown. Cards in Box 4 are shown every 1 week, in Box 3 every 2 weeks, in Box 2 every 1 week, in Box 2 every 3 days, and in Box 1 every 1 day. An incorrect answer will move the card down to **Box 1** and the card will be shown before the end of the review.

During a review, cards are shown in order from the lowest box to highest box. Within each box cards are shown in a random order to avoid memorising the order in which they are shown.

Some design choices made

- Scheduling is separated from the page. The review() function receives a card and returns a card. It does not alter the card that is passed to it. This means tests can be run with "now" rather than some number of days in the future.
- User progress is stored in the user's localStorage (browser provided storage). Access to localStorage is caught and handled. If the user refuses access to localStorage then the app will continue for that session (for example in private view). If the user refuses access then the app will not crash.
- User data is escaped before being used within the app. For example if a user enters &lt;script&gt; into a user made card it will be displayed as text rather than script.
- Audio uses the Web Speech API supported by modern browsers. There are no audio files to be downloaded. If the user does not have a Vietnamese voice then they will be provided with an explanation and the 🔊 button will be disabled.

![All caught up screen](all-caught-up.png)
*When nothing in a category is due, the app says when the next review is and offers a practice round.*

---

## How to Use

**Online:** open the **[live demo](https://hwecn.github.io/vietnamese-flashcards/)**.

1. Select a group (or All categories)
2. See the word and try to guess the meaning then click the card or hit space to turn the card over
3. If you know the word hit 2 / Got it If not hit 1 / Again
4. Click 🔊 for Vietnamese. Vietnamese voice available in Android Chrome, Edge, Safari. Desktop Chrome likely does not have this voice.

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
- Solution: The answer can be shown before the card is flipped over. On flip back, the answer can be shown on the back of the card so the user can view it. Implement solution by updating the front of the card and then updating the back of the card after a 250ms delay.
- Not all desktop platforms support Vietnamese. On desktop Chrome does not support Vietnamese audio. The speaker icon would not work as intended. Solution: On app load check if support for Vietnamese audio is available. If no support is found then disable the speaker icon with an explanation.
- Missed cards should be returned fairly quickly. In a pure Leitner system missed cards are held until the next session returns them. In my implementation missed cards are returned to the end of the current session. This enables missed cards to be practiced more quickly.
- The word ba has two definitions. In Vietnamese ba can mean three or it can be used as a southern word for father. This demonstrates the importance of intonation and context. This is also evident in the notes within the deck as there is a difference between the North and South (Bố in the North and Ba in the South).

---

Let me know what you think. I would particularly appreciate input from other Vietnamese speakers and language learners. You can email me at **huynguyen1738@gmail.com** or on [LinkedIn](https://www.linkedin.com/in/huy-nguyen-bb9632255).
