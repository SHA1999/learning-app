import { useState } from "react";
import { Layers, ArrowRight, Check, RotateCcw } from "lucide-react";
import { lessons, type Study, type Update } from "./study";
import { Dialog, SubjectBadge } from "./shared";

export function Review({
  study,
  update,
  now,
}: {
  study: Study;
  update: Update;
  now: Date | null;
}) {
  const [open, show] = useState(false);
  const [revealed, flip] = useState(false);
  const deck = lessons
    .flatMap((l) =>
      l.quiz.flatMap((q, i) => {
        const due = study.work[l.id]?.reviews?.[i];
        return due === undefined ? [] : [{ l, i, q, due }];
      }),
    )
    .sort((a, b) => a.due - b.due);
  if (!deck.length || !now) return null;
  const ready = deck.filter((card) => card.due <= now.getTime());
  const { l, i, q, due } = deck[0];
  function grade(again: boolean) {
    const reviews = { ...study.work[l.id].reviews };
    if (!again && due > 0) delete reviews[i];
    else reviews[i] = Date.now() + (again ? 1 : 3) * 86400000;
    update(l, { reviews });
    flip(false);
    if (ready.length <= 1) show(false);
  }
  return (
    <section className="card side-note">
      <h2>
        <Layers size={19} />
        Quiz review
      </h2>
      {ready.length ? (
        <>
          <p>
            Recall the answers to {ready.length} missed{" "}
            {ready.length === 1 ? "question" : "questions"} before checking your
            work.
          </p>
          <button className="text-btn" onClick={() => show(true)}>
            Review cards <ArrowRight size={16} />
          </button>
        </>
      ) : (
        <p>
          Next review on{" "}
          {new Date(due).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
          })}
          . Your missed questions will return here.
        </p>
      )}
      {open && (
        <Dialog
          title={"Quiz review · " + ready.length + " left"}
          close={() => {
            show(false);
            flip(false);
          }}
        >
          <SubjectBadge subject={l.subject} />
          <h3 className="review-prompt">{q[0]}</h3>
          {revealed ? (
            <>
              <div className="feedback">
                <b>{q[1]}</b>
                <br />
                {q[4]}
              </div>
              <div className="between wrap">
                <button className="secondary" onClick={() => grade(true)}>
                  <RotateCcw size={16} />
                  Try tomorrow
                </button>
                <button className="primary" onClick={() => grade(false)}>
                  <Check size={16} />
                  {due > 0 ? "Remembered" : "Revisit in 3 days"}
                </button>
              </div>
            </>
          ) : (
            <button className="primary" onClick={() => flip(true)}>
              Reveal answer
            </button>
          )}
        </Dialog>
      )}
    </section>
  );
}
