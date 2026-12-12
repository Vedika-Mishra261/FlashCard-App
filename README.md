# Smart Study Deck

A polished, responsive flashcard learning app built with **HTML5, CSS3 and vanilla JavaScript**. Study 20 curated cards across HTML, CSS, JavaScript, React Basics and General Programming, flip them in 3D, track your progress and keep your favourites saved.

## Features

- **20 flashcards** with meaningful questions and answers
- **3D flip animation** using `transform-style: preserve-3d`
- **Dashboard** with total cards, completed cards, percentage and progress bar
- **Circular knowledge meter** and **daily learning goal** (10 cards/day)
- **Study streak** counter for the current session
- **Category filters** plus a **Saved cards** view
- **Bookmarks** and **theme preference** saved in `localStorage`
- **Shuffle**, **random challenge**, **restart**, **previous/next** navigation
- **Keyboard shortcuts**: `←` / `→` navigate, `Space` flip, `B` bookmark, `S` shuffle, `R` restart
- **Dark mode** toggle with system theme detection
- **Completion celebration** with confetti when all 20 cards are reviewed
- Fully responsive layout with hover states, reduced-motion support and accessible controls

## Project structure

```
flashcard-app/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run the app

No build tools or dependencies are needed.

1. Open `index.html` in any modern browser, or
2. Serve the folder locally:

```bash
# Python
python -m http.server 8000

# or Node.js
npx serve
```

Then visit `http://localhost:8000`.

## How to use

1. Pick a category (or **All subjects**).
2. Click the flashcard or press `Space` to reveal the answer. Revealed cards count toward your progress.
3. Use **Previous / Next** to move through the deck, **Shuffle** for a new order, or **Random** for a surprise question.
4. Press the bookmark icon to save a card and view it later through the **Saved** filter.
5. Toggle dark mode with the moon/sun button. Your choice is remembered.
6. Review all 20 cards to trigger the completion celebration. Use **Restart** for a fresh session.

## Notes

- Built without frameworks or libraries; only Google Fonts are loaded externally (with system font fallbacks).
- Bookmarks, theme and daily-goal progress persist in `localStorage`; session progress resets when you restart or reload.
