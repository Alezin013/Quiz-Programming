# QuizProgramming

A small web-based multiple-choice quiz built with plain HTML, CSS and JavaScript.

## Overview

This project presents a 20-question programming quiz. Questions and answers are defined in `JS/questions.js`. The UI uses simple HTML pages under `html/` and styles in `css/`.

## Features

- 20 multiple-choice questions
- Visual feedback on answers (correct/incorrect)
- Tracks final score and displays a completion message
- Uses existing HTML elements for options to preserve styling

## Project Structure

- css/
  - questions.css — styles for quiz page
  - start.css, style.css — other pages styles
- html/
  - home.html — entry page
  - start.html — start page
  - questions.html — quiz page
- JS/
  - questions.js — main quiz logic and question data
  - start.js, script.js — scripts for other pages
- imgs/ — images used by the pages

## Getting Started

No build tools required. To try the quiz locally:

1. Open `html/home.html` in your browser to enter a username and navigate to the quiz.
2. Or open `html/questions.html` directly to jump to the quiz page.

Note: Ensure the files are served with the same relative paths (open the HTML files from the repository folder).

## How to Use / Play

- Click one of the four option boxes to answer.
- The selected option will be colored green (correct) or red (incorrect).
- After answering, the quiz advances to the next question automatically.
- At the end, the title shows a congratulations message and the question text shows your final score.
- The first option box becomes a "Return" button to go back to `home.html`.

## Development / Editing Questions

- Edit or add questions in `JS/questions.js`. Each question is an object with `titleText`, `question`, and `answers` (array of `{text, correct}` entries).
- The quiz logic is implemented in `JS/questions.js`. Keep the HTML element IDs (`btnOption1`..`btnOption4`, `titleText`, `question`) for the script to work.

## Styling

- The visual button styles are defined in `css/questions.css` (selectors `#btnOption1`..`#btnOption4`).
- To change the look of the Return button at the end, edit the same CSS rules — the script reuses `btnOption1` so existing styles apply.

## Notes

- This project uses plain client-side JavaScript and is intended for local demonstration or classroom use.
- No backend or persistence; refreshing the page restarts the quiz.

## License

No license specified. Feel free to add one (e.g., MIT) if you plan to publish the project.

---

Thank you for reading this.