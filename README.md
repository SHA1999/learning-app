# Studia

Studia is a self-paced Next.js app for Indian Law and MS Psychology. It offers two independent 12-week introductions. It awards no credit or degree. The coursework uses fictional exercises. Daily stories summarise historical judgments, research and learning principles. The materials are for education only.

## Today’s stories

[Open today’s four stories](https://sha1999.github.io/learning-app/#daily) or [explore all 56](https://sha1999.github.io/learning-app/#stories). Each day pairs two Indian Supreme Court cases with two psychology examples. Choose a prediction to see the outcome, follow the source and write a reflection. Use left or right swipes or arrow keys to move through them. Listen uses a local English speech voice when your browser provides one.

The set changes by local calendar day. The 14-day collection repeats with new pairings. Each prediction counts once toward the day’s reading goal and supports your study streak. Weekly grades remain separate. The story library has its own Saved filter. Reflections also appear in Notebook and in your portfolio export.

The case summaries describe rulings at the time of the decision. Later legislation or judgments may change the legal position. The psychology stories distinguish observations in particular studies from everyday examples. [Story illustration sheets and prompts](docs/story-art.md) document the covers.

## Start the app

Use Node.js 22.15 or newer and npm. This project was tested with Node 22.15 on Windows. On the first run from a fresh checkout, run `npm ci`. Then run `npm run dev` and open [Studia](http://127.0.0.1:3050). On PowerShell, use `npm.cmd` if script execution is restricted.

Without Supabase configuration, your work lives in local storage for the current browser and origin. Use **Assignments → Export portfolio** to save a readable text copy of your work.

## Supabase accounts and cloud progress

1. Create a Supabase project or open your existing project. In its SQL Editor, run [`supabase/migrations/202612190001_study_progress.sql`](supabase/migrations/202612190001_study_progress.sql) once.
2. Create `.env.local` in the project root with the project's URL and public publishable key (a legacy anon key also works):

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLIC_KEY
   ```

3. In Supabase Authentication settings, enable email/password sign-ins. Set the Site URL to the deployed app and allow `http://127.0.0.1:3050/` and `https://sha1999.github.io/learning-app/` as redirect URLs for email confirmation and password recovery.
4. Restart `npm run dev`, create an account, confirm your email if required, and sign in. To transfer existing browser progress, open **Study profile → Import previous browser progress** and confirm.
5. For GitHub Pages, add the two environment names above as repository Actions variables. They are public build-time values. Redeploy after changing them.

For email confirmation and password recovery outside the Supabase organization team, configure a custom SMTP provider in Supabase Authentication. The [default email service](https://supabase.com/docs/guides/auth/auth-smtp) is intended for development and limits recipients to project team members.

Supabase Auth handles account registration, login, email verification and password recovery. The app stores its existing learning state per authenticated account and queues unsynced changes in account-specific browser storage. It retries when the connection returns. You can see sync status in Study profile. Changes saved from another device are loaded on the next sign-in or page refresh. Concurrent edits to the same field use the latest saved value, while quiz passes and best scores are preserved by the database.

The migration creates three tables with row-level security:

| Table | Data |
| --- | --- |
| `study_progress` | Display name, selected week and subject, lesson and assignment visits, quiz progress and best results, notes, drafts, submissions, reviews, bookmarks, video progress, interactive exercise results, story answers and reflections, and study days. |
| `study_activity` | Timestamped learning changes (including drafts and reflections). Autosave batches nearby changes. |
| `course_completions` | First completion date for each track, earned when all 12 lesson quizzes are passed and all 12 assignments are marked complete. |

The browser uses the public Supabase key and the signed-in user's session. The database accepts updates through its authenticated save function and allows users to read only their own records. Completion is based on the app's self-paced coursework rules, so it is a personal progress milestone.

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
- Weeks 2 to 12 use animated explainers instead of video files. Each lesson's scenes live in `app/explainers.ts`: one narration line and one diagram per scene. Each scene's narration is a recorded file in `public/explain`, named after the lesson and scene. It was made with the open-source Kokoro voice (af_heart) using `scripts/narrate.py`; re-record a lesson after editing its lines. Captions show either way.
- To rebuild the videos from the slides and audio, run `node scripts/render.mjs` with an H.264-enabled FFmpeg executable on PATH or set `FFMPEG_PATH`.
- [Artwork prompts and asset locations](docs/artwork.md) document the illustrated banners.
