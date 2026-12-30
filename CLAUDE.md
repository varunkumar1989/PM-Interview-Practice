# How to work with me

- I'm a product manager learning to build small web apps with AI. I'm not a developer; I'm semi-technical, so lean non-technical.
- Explain everything in plain English. Avoid jargon; if a technical term is needed, explain it in one short line.
- Ask me about the product and its users (what should happen, for whom), not about technology.
- Make sensible technical choices yourself, and tell me in one line what you chose and why.
- Keep answers short.

# Project: PM Interview Practice
A free, phone-first web app where aspiring PMs practise interview questions. They type an answer, check it against a 5-point checklist for the question type, and see a score, tips and key points. Version 1 has no AI, no sign-in and no payments; attempts are saved in this browser only. It sends users to the SkillNavora cohort (https://skillnavora.in). An AI-scored paid version may come later. See `docs/PRD.md`.

## Folders
- index.html: the front door, the page that opens first
- css/: styles (how the app looks)
- js/: JavaScript (how the app works). Questions live in `js/questions.js`.
- docs/: product documents, including PRD.md

## Rules
- Keep it simple: plain HTML, CSS and JavaScript files that open in a browser, with nothing extra to install.
- Never put passwords or secret keys in any file.
- Follow the same design rules as Split Bill (`../Split Bill/design/DESIGN.md`): navy, Inter, phone first, tap targets 44px or more.
- All questions and key points must be original. Never copy from Airtribe, AcceleratorX or other paid course material.
- Always show that the score is a self-check, not an official grade.
- Test locally with `python -m http.server 8765` in this folder (local scripts don't run from a plain file preview).
