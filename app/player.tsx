import {
  BookOpen,
  PenLine,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Bookmark,
  RotateCcw,
  NotebookPen,
  ChevronRight,
  Clock3,
} from "lucide-react";
import { type Question } from "./courses";
import { type Lesson, type Study, type Update, passed, byId } from "./study";
import { SubjectBadge, Source, Meter, NoteBox } from "./shared";
import { Activity } from "./activity";

export type StudyProps = { study: Study; update: Update };
export type DetailProps = StudyProps & { l: Lesson; back: string };
export function Back({ back }: { back: string }) {
  return (
    <a className="back" href={"#" + back}>
      <ArrowLeft size={17} />
      Back to {back}
    </a>
  );
}
const stages = ["Explore", "Apply", "Quiz", "Results"];
function QuestionCard({
  data,
  sequence,
  answer,
  onPick,
}: {
  data: Question;
  sequence: number;
  answer?: number;
  onPick: (a: number) => void;
}) {
  const layout = [
    [1, 2, 3],
    [2, 3, 1],
    [3, 1, 2],
    [2, 1, 3],
    [3, 2, 1],
    [1, 3, 2],
  ][sequence % 6];
  return (
    <>
      <h3 className="question">{data[0]}</h3>
      <div className="options">
        {layout.map((n, i) => {
          const picked = answer === n;
          const state =
            answer == null ? "" : n === 1 ? "right" : picked ? "wrong" : "";
          return (
            <button
              className={state}
              key={n}
              onClick={() => onPick(n)}
              disabled={answer != null}
            >
              <span>{String.fromCharCode(i + 65)}</span>
              {data[n]}
              {state === "right" ? <Check /> : state === "wrong" ? <X /> : null}
            </button>
          );
        })}
      </div>
      {answer != null && (
        <div
          role="status"
          className={"feedback " + (answer === 1 ? "success" : "")}
        >
          <b>{answer === 1 ? "That’s right." : "Take another look."}</b>{" "}
          {data[4]}
        </div>
      )}
    </>
  );
}
export function Player({
  l,
  study,
  update,
  back,
  change,
}: DetailProps & { change: (v: Partial<Study>) => void }) {
  const w = study.work[l.id] || {};
  const step = w.step ?? 0;
  const answers = w.answers || [];
  const score = answers.filter((n) => n === 1).length;
  const success = score >= 2;
  const stage = step < 2 ? step : step === 5 ? 3 : 2;
  const quiz = step - 2;
  const seed = l.week + (l.subject === "law" ? 1 : 3) + (w.attempt || 0);
  const next = byId(l.subject + "-" + (l.week + 1));
  const move = (s: number) => {
    update(l, { step: s });
    window.scrollTo(0, 0);
  };
  const retry = (s: number) => {
    update(l, {
      step: s,
      attempt: (w.attempt || 0) + 1,
      answers: [],
      choice: s === 0 ? undefined : w.choice,
    });
    window.scrollTo(0, 0);
  };
  function continueLesson() {
    if (step === 4) {
      const reviews = { ...w.reviews };
      answers.forEach((answer, i) => {
        if (answer !== 1) reviews[i] = 0;
      });
      update(l, {
        step: 5,
        reviews,
        score: Math.max(w.score || 0, score),
        passedAt: w.passedAt ?? (success ? Date.now() : undefined),
        lastQuizAt: Date.now(),
        lastQuizScore: score,
      });
      window.scrollTo(0, 0);
    } else move(step + 1);
  }
  const canContinue =
    step === 0 ||
    (step === 1 && w.choice != null) ||
    (step > 1 && answers[quiz] != null);
  return (
    <div className={"detail " + l.subject}>
      <div className="between">
        <Back back={back} />
        <button
          className="text-btn"
          aria-pressed={!!w.saved}
          onClick={() => update(l, { saved: !w.saved })}
        >
          <Bookmark size={17} fill={w.saved ? "currentColor" : "none"} />
          {w.saved ? "Saved" : "Save lesson"}
        </button>
      </div>
      <div className="row">
        <SubjectBadge subject={l.subject} />
        Week {l.week}
        <span className="mini">
          <Clock3 size={15} /> {l.minutes} min
        </span>
      </div>
      <h1>{l.title}</h1>
      <div className="detail-grid">
        <article className="card reader">
          <div className="stages">
            {stages.map((name, i) => (
              <span
                key={name}
                className={i <= stage ? "on" : ""}
                aria-current={i === stage ? "step" : undefined}
              >
                {i < stage ? <Check size={16} /> : i + 1 + ". "}
                {name}
              </span>
            ))}
          </div>
          {step === 0 && (
            <>
              <h2>{l.goal}</h2>
              <p>{l.concept}</p>
              <Activity l={l} progress={w} update={update} />
              <div className="example">
                <h3>Worked example</h3>
                <p>{l.example}</p>
              </div>
              <h3>Reading</h3>
              <Source lesson={l} />
            </>
          )}
          {step === 1 && (
            <>
              <div className="eyebrow">
                {l.subject === "law" ? "Case study" : "Research scenario"}
              </div>
              <QuestionCard
                data={l.choice}
                sequence={seed}
                answer={w.choice}
                onPick={(choice) => update(l, { choice, step })}
              />
              {w.choice != null && (
                <button
                  className="text-btn"
                  onClick={() => update(l, { choice: undefined })}
                >
                  <RotateCcw size={15} />
                  Try another decision
                </button>
              )}
            </>
          )}
          {step >= 2 && step < 5 && (
            <>
              <div className="eyebrow">Question {quiz + 1} of 3</div>
              <QuestionCard
                data={l.quiz[quiz]}
                sequence={seed + quiz + 1}
                answer={answers[quiz]}
                onPick={(choice) =>
                  update(l, { answers: [...answers, choice] })
                }
              />
            </>
          )}
          {step === 5 ? (
            <div className="result">
              <div className="score">{score}/3</div>
              <h2>
                {success
                  ? "Lesson complete"
                  : passed(w)
                    ? "Review your answers"
                    : "One more try"}
              </h2>
              <p>
                {success
                  ? "You’ve passed the quiz. Put the ideas to work in the writing assignment."
                  : passed(w)
                    ? "Your earlier passing score is saved."
                    : "You need two correct answers to pass. Read the explanations and try again."}
              </p>
              {l.quiz.map((q, i) => (
                <details key={q[0]}>
                  <summary>
                    {answers[i] === 1 ? (
                      <Check className="good" size={18} />
                    ) : (
                      <X className="bad" size={18} />
                    )}
                    {q[0]}
                  </summary>
                  <p>
                    <b>{q[1]}.</b> {q[4]}
                  </p>
                </details>
              ))}
              <div className="result-actions">
                {passed(w) && (
                  <a className="primary" href={"#assignment/" + l.id}>
                    {w.submitted ? "View" : "Open"} assignment{" "}
                    <ArrowRight size={18} />
                  </a>
                )}
                <button
                  className={passed(w) ? "secondary" : "primary"}
                  onClick={() => retry(2)}
                >
                  <RotateCcw size={16} />
                  Retake quiz
                </button>
                <button className="text-btn" onClick={() => retry(0)}>
                  Review lesson
                </button>
              </div>
              {next && passed(w) && (
                <a
                  href={"#lesson/" + next.id}
                  onClick={() => change({ week: next.week, focus: l.subject })}
                  className="source"
                >
                  Next lesson · {next.title}
                  <ChevronRight />
                </a>
              )}
            </div>
          ) : (
            <div className="lesson-nav between">
              {step > 0 ? (
                <button className="text-btn" onClick={() => move(step - 1)}>
                  <ArrowLeft size={17} />
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                className="primary"
                disabled={!canContinue}
                onClick={continueLesson}
              >
                {step === 0
                  ? "Continue"
                  : step === 1
                    ? "Start quiz"
                    : step === 4
                      ? "See results"
                      : "Next question"}
                <ArrowRight size={17} />
              </button>
            </div>
          )}
        </article>
        <aside>
          <section className="card side-note">
            <h2>
              <NotebookPen size={20} />
              Lesson notes
            </h2>
            <NoteBox
              key={l.id}
              id={"note:" + l.id}
              value={w.note || ""}
              label="Lesson notes"
              placeholder="What surprised you? What would you like to revisit?"
              save={(note) => update(l, { note })}
              savedNote={
                <>
                  Saved in your <a href="#notebook">notebook</a>
                </>
              }
            />
          </section>
          <section className="card side-note">
            <h2>
              <BookOpen size={20} />
              Lesson progress
            </h2>
            <Meter value={passed(w) ? 5 : Math.min(4, step)} max={5} />
            <p>
              {passed(w)
                ? "Passed · Best score " + w.score + "/3"
                : "Answer 2 of 3 quiz questions correctly to complete this lesson."}
            </p>
            <a href={"#assignment/" + l.id} className="text-btn">
              <PenLine size={16} />
              Writing assignment
              <ChevronRight size={16} />
            </a>
          </section>
        </aside>
      </div>
    </div>
  );
}
