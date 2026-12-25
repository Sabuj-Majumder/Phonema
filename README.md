# Phonema – English listening practice

A listening practice website for adult learners of English (B1–B2). Each of the four lessons has two
recordings with a vocabulary stage in between. After submitting, learners see their score, an overview of
every question, advice on what to work on, the correct answers with explanations, and a button that replays
the part of the recording where each answer is given. They finish with a reflection and a printable learning
summary. There is also a guide for teachers.

The site is static: no server, database or accounts. Progress is saved in each learner's own browser
(`localStorage`).

## Requirements

Node.js 20.19 or newer.

## Commands

| Command           | What it does                                                                |
| ----------------- | --------------------------------------------------------------------------- |
| `npm install`     | Install dependencies (first time only).                                     |
| `npm run dev`     | Start a local development server (usually http://localhost:5173).           |
| `npm run check`   | Type-check, lint, check formatting and run the tests. Run before deploying. |
| `npm test`        | Run the tests only.                                                         |
| `npm run format`  | Format all files with Prettier.                                             |
| `npm run build`   | Build the site into `dist/`.                                                |
| `npm run preview` | Serve the built site at http://localhost:4173.                              |
| `npm run deploy`  | Check, build and upload the site to Cloudflare Pages.                       |

## Deploying to Cloudflare Pages

First time only:

1. Create a free account at https://dash.cloudflare.com/sign-up.
2. Run `npx wrangler login` and approve the sign-in in your browser.

Then, every time you want to publish:

```bash
npm run deploy
```

The first deploy creates a Pages project called `phonema`, and the site is served at
`https://phonema.pages.dev` (or a similar address if that name is taken). A custom domain can be added in the
Cloudflare dashboard under **Workers & Pages → phonema → Custom domains**.

`public/_headers` sets the response headers on Cloudflare: a strict Content-Security-Policy and other security
headers, a one-year cache for the built scripts and styles (their file names change when they change), and a
one-week cache for recordings and images.

The build is plain static files, so any static host works. The host must support HTTP range requests
(all major ones do), so the "Play from" buttons can start a recording in the middle.

## Before going live

- `REVIEW_MODE` in `src/config.ts` must be `false`. When `true`, every lesson stage can be opened directly
  and a "Review tools" panel fills a lesson with sample answers. This is useful for checking the site, but it
  must not be on for learners. When it is `false`, the review code is left out of the build.

## Project structure

| What                                                         | Where                                          |
| ------------------------------------------------------------ | ---------------------------------------------- |
| Lesson content: questions, answers, explanations, vocabulary | `src/content/lessons/test-1.ts` … `test-4.ts`  |
| Content format (what each lesson must contain)               | `src/content/types.ts`                         |
| List of lessons and number of locked Premium cards           | `src/content/index.ts`                         |
| Lesson stages and suggested timings                          | `src/content/lessonPlan.ts`                    |
| Transcripts and answer times (results page only)             | `src/content/recordings.ts` and its JSON files |
| Answer checking and scoring                                  | `src/lib/scoring.ts`                           |
| Feedback advice per question type, suggested next steps      | `src/lib/insights.ts`                          |
| Reflection questions                                         | `src/lib/feedback.ts`                          |
| Saved progress                                               | `src/lib/progress.ts`                          |
| Pages and components                                         | `src/pages/`, `src/components/`                |
| Styles, one file per area, loaded in order by `index.css`    | `src/styles/`                                  |
| Audio, map images and logo                                   | `public/media/`, `public/brand/`               |
| Cloudflare headers                                           | `public/_headers`                              |
| Tool that finds the answer times in the recordings           | `tools/timestamps/`                            |
| Project brief                                                | `docs/project-brief.md`                        |
| Source material and answer key notes (not published)         | `source/`                                      |

Tests sit next to the code they check (`*.test.ts`).

## Adding or changing a lesson

1. Copy an existing file in `src/content/lessons/` and change the text, questions and answers.
   - `accept` lists every accepted form of an answer. Text answers are checked without case or spaces, so add
     only real alternatives (for example `'20%', '20 percent'`).
   - Each explanation should quote the speaker in “curly quotes”. The answer times are found from these quotes.
   - Mark questions written for this website with `adapted: true`.
   - Vocabulary: six `key` words and six `everyday` words, all heard in the second recording.
2. Put the audio (and any map image) in `public/media/` and point `audio` / `image` to it. Add the transcript
   to `src/content/transcripts.json`.
3. Make the answer times with `tools/timestamps/` (see its README).
4. Add the lesson to the `lessons` list in `src/content/index.ts`, and reduce `lockedLessonCount` by one if it
   replaces a Premium card.
5. Run `npm run check`. The tests confirm that every recording has 10 questions with answers, the media files
   exist, every vocabulary word is in the second recording, and every answer has a time in its recording.

## Content status

- Recordings, questions and transcripts come from Cambridge IELTS 13 (Test 1), 14 (Test 2), 15 (Test 2) and
  18 (Test 2), via Engnovate. The project owner has confirmed permission to use them.
- The answer keys were worked out from the transcripts. On 25 December 2026 the project owner checked all of
  them against the official Cambridge keys, and they all match. The transcript evidence for every answer is in
  `source/answers/derived-answer-key.md`. For a new lesson whose answers have not been checked yet, set
  `answerKeyStatus: 'provisional'`. The results page then shows learners a note saying so.
- Three questions were rewritten for this website (Test 2 Q2 and Q6, Test 4 Q31). These are listed in the
  answer key file.
- The vocabulary (meanings, examples, synonyms) was written for this website. Pronunciation uses the browser's
  built-in voice. To use recorded audio, add an `audio` file to any vocabulary item.
- The Premium cards on the home page have no "Get Premium" button yet. Add one when there is a page to link to.
