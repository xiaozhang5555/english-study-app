# 词阶 · English Study Lab

A dependency-free, responsive English study app for CET-6 and postgraduate English I. Practice reading comprehension, long-sentence parsing, translation, and writing; answers and explanations appear only after submission.

## Files

- `index.html` / `styles.css` / `app.js` — the static site (no build step).
- `config.js` — where the AI backend address lives. Blank means the workshop only produces a copyable prompt.
- `worker/` — optional Cloudflare Worker that turns pasted material into checked questions.
- `部署说明.md` — how to deploy the Worker, set the secret, and turn the feature on.

## Question workshop

Paste or upload English material, pick a level and question type, then press 分析出题. The Worker calls an AI model and returns structured questions with an answer, a verbatim evidence quote, and an explanation. Every quote is compared against the submitted text:

- quote found in the material → marked 依据已核对, graded normally;
- quote not found → marked 待检查, excluded from scoring and from the error-review list.

The API key stays in the Worker's secrets and never reaches the browser.

### Two output modes

- **结构化题目** (default): the Worker asks for JSON, checks every quote, and saves the result to the practice library.
- **阅读版题目**: the Worker writes the Markdown paper (材料分析 / 题目 / 答案与解析) and returns it as plain text to copy. It is not quote-checked and not saved, so it never affects scoring — use it for printing, notes, or sharing. The “复制阅读版请求” button builds the same prompt for pasting into a chat model when no backend is configured.

## Learning data

Practice attempts, streaks, the error-review list, and workshop-generated questions are stored in the browser's localStorage under `ci-jie-study-v1`. Data is local to the current browser and is not synced to an account.

Translation and writing feedback is deliberately heuristic: it helps learners inspect semantic coverage and writing criteria, but is not a definitive human or exam score.

## Self-checks

Two dependency-free Node scripts live in `tests/`:

- `node tests/worker-selftest.mjs` — quote matching (wrapping quotes stripped, short or Chinese-mixed quotes rejected), prompt rules, and the `/api/generate` handler in both modes against a stubbed model call.
- `node tests/app-selftest.mjs` — runs `app.js` with a minimal DOM stub, checks the workshop's format switch and Markdown escaping, and asserts that the three copies of the prompt (app, Worker, `提示词/出题-阅读版.md`) stay word-for-word consistent.

Run them before deploying a prompt change: the consistency check is what keeps the three copies from drifting.