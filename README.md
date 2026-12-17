# Studia

Studia is a self-paced Next.js app for Indian Law and MS Psychology. It offers two independent 12-week introductions. It awards no credit or degree. The coursework uses fictional exercises. Daily stories summarise historical judgments, research and learning principles. The materials are for education only.

## Today’s stories

[Open today’s four stories](https://sha1999.github.io/learning-app/#daily) or [explore all 56](https://sha1999.github.io/learning-app/#stories). Each day pairs two Indian Supreme Court cases with two psychology examples. Choose a prediction to see the outcome, follow the source and write a reflection. Use left or right swipes or arrow keys to move through them. Listen uses a local English speech voice when your browser provides one.

The set changes by local calendar day. The 14-day collection repeats with new pairings. Each prediction counts once toward the day’s reading goal and supports your study streak. Weekly grades remain separate. The story library has its own Saved filter. Reflections also appear in Notebook and in your portfolio export.

The case summaries describe rulings at the time of the decision. Later legislation or judgments may change the legal position. The psychology stories distinguish observations in particular studies from everyday examples. [Story illustration sheets and prompts](docs/story-art.md) document the covers.

## Start the app

Use Node.js 22.15 or newer and npm. This project was tested with Node 22.15 on Windows. On the first run from a fresh checkout, run `npm ci`. Then run `npm run dev` and open [Studia](http://127.0.0.1:3050). On PowerShell, use `npm.cmd` if script execution is restricted.

Keep the same browser and address for your study history. Your work lives in local storage for that origin. Clearing the site data removes it. Use **Assignments → Export portfolio** to save a readable text copy of your work. Accounts, cloud sync and remote grading are outside this version.

## Your first week

| Day | Session | Time |
| --- | --- | --- |
| Monday | Explore court levels, watch the explainer, choose a forum and take the quiz | 12 min |
| Tuesday | Define attention, try a target detection task and take the quiz | 12 min |
| Thursday | Write a client note for a disputed delivery | 15 min |
| Friday | Specify a hypothetical experiment on reading | 15 min |
| Sunday | Retrieve missed answers and revise your notes | 15 min |

Each estimate includes practice. Allow extra time to read the linked sources. **Plan study sessions** downloads 60 local-time calendar events starting on the Monday you select. The [included calendar](docs/Studia-12-weeks.ics) starts 21 December 2026 at 7 pm local time. Import one version into your calendar. The included calendar links to GitHub Pages. Calendars exported in the app use the address where you generated them.

## The sequence

| Week | Indian Law | MS Psychology |
| --- | --- | --- |
| 1 | Courts and jurisdiction | Operational definitions |
| 2 | Reading judgments | Reliability and validity |
| 3 | Offer and acceptance | Ethics and sampling |
| 4 | Damages and mitigation | Correlation and causation |
| 5 | Negligence | Descriptive statistics |
| 6 | Elements of theft | Neurons and behaviour |
| 7 | Burden of proof | Memory and retrieval |
| 8 | Sale and property | Developmental designs |
| 9 | Article 14 and classification | Social influence |
| 10 | Writ remedies | Individual differences |
| 11 | Arguing from precedent | Qualitative coding |
| 12 | Written moot submissions | Research proposal |

Every lesson links to a reading and contains a worked example, a scenario and three scored questions. Answer two correctly to pass. You can retake a quiz and retain your best score. Missed questions turn into review cards on the dashboard. Use the self-review checklist after reaching the writing minimum. A completed assignment and a passed quiz each add one task to weekly progress.

## Design and sources

The sequencing adapts selected topics from [NLSIU](https://www.nls.ac.in/programme/3-year-llb-hons/), [University of Delhi](https://www.du.ac.in/uploads/RevisedSyllabi1/Annexure-73.%20LLB_1.pdf), [UCL](https://www.ucl.ac.uk/prospective-students/graduate/taught-degrees/psychological-sciences-msc-2026) and [CHRIST University](https://ncr.christuniversity.in/uploads/cmsmenu/MSc%20Psychology%20%28Clinical%29%20%281%29_20231229010023.pdf). The sequence and homework are original study materials. No university affiliation is implied.

The [Institute of Education Sciences study guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) informs the use of retrieval practice, spacing and worked examples. The feedback appears immediately so you can revisit the reasoning before starting a writing task. Primary legal sources are linked in individual units. Psychology readings include [OpenStax](https://openstax.org/books/psychology-2e/pages/preface) and [Research Methods in Psychology](https://opentextbc.ca/researchmethods/).

## Development

- `npm run check` checks TypeScript. `npm run build` creates an optimised Next.js build.
- `npm test` runs the Playwright suite using Google Chrome. Use `BROWSER_CHANNEL=msedge` for Edge or set `STUDIA_URL` to test a running instance.
- Lesson data lives in `app/courses.ts` and `app/psychology.ts`. The app combines the tracks by week in `app/study.ts`.
- The two Week 1 videos in `public` include English narration. Each line in `app/narration.json` corresponds to one six-second slide. The voice tracks in `scripts/audio` were recorded with Microsoft Heera (English, India). Keep the tracks and transcripts in sync when editing a lesson.
- To rebuild the videos from the slides and audio, run `node scripts/render.mjs` with an H.264-enabled FFmpeg executable on PATH or set `FFMPEG_PATH`.
- [Artwork prompts and asset locations](docs/artwork.md) document the illustrated banners.
