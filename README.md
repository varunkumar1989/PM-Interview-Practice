# PM Interview Practice

A free, phone-first web app for practising product manager interview questions.

Pick a question, type your answer, then check it against a 5-point checklist for that question type. The app pre-ticks the points your answer seems to mention, you confirm each tick, and you get a score out of 5, a tip for every point you missed and the key points a strong answer includes.

- 36 original questions: 6 each for product design, metrics, root cause analysis, guesstimate, strategy and behavioural.
- No sign-in. Attempts are saved in this browser only.
- Scores are a self-check, not an official grade.

## Run it on your computer
The app is plain HTML, CSS and JavaScript, so nothing needs installing. Open a terminal in this folder and run:

```
python -m http.server 8765
```

Then open http://localhost:8765 in your browser.

## Files
- `index.html`: the page that opens first
- `css/styles.css`: how it looks
- `js/questions.js`: the questions, checklists, tips and key points
- `js/check.js`: pre-ticks, score and word count
- `js/store.js`: saving attempts in the browser
- `js/app.js`: the screens and navigation
- `docs/PRD.md`: the product requirements

## Adding or editing questions
Open `js/questions.js`. Each question has an `id`, a `type`, the question `text` and 3–4 `keys` (key points). Write new questions yourself; don't copy them from paid courses.
