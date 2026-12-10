# 词阶 · English Study Lab

A dependency-free, responsive English study MVP for CET-6 and postgraduate English I. The current bank contains original exercises across reading comprehension, long-sentence parsing, translation, and writing; there is no daily practice limit, and exercises can be repeated. Objective questions have a keyed answer and explanation. Open-ended translation and writing feedback is explicitly heuristic, not a guarantee of authoritative grading. The source directory links to official exam-information portals across all verifiable years without reproducing past papers.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. No build step or package installation is required.

## Learning data

Practice attempts, streaks, and the error-review list are stored in the browser's localStorage under `ci-jie-study-v1`. Data is local to the current browser and is not synced to an account.

The question workshop accepts pasted text or local `.txt`/`.md` files and creates a review-focused analysis prompt for the assistant. The static site has no AI backend: the learner copies the prompt into chat to receive analysis and questions. Uploaded material is read in the browser and is not uploaded or stored by the app.

Translation and writing feedback is deliberately heuristic: it helps learners inspect semantic coverage and writing criteria, but is not a definitive human or exam score. Original question content is finite and manually curated; no daily limit does not mean new questions are generated automatically. The official resource directory points to exam notices, outlines, and policy pages; it does not claim that those sites publish complete historical exam texts.
