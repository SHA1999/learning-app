import { useEffect, useState } from "react";
import { Schedule } from "./schedule";
import { storyBank, type RecordStory } from "./stories/model";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  CircleCheck,
  Download,
  ExternalLink,
  NotebookPen,
  PencilLine,
  Plus,
} from "lucide-react";
import { names, programs } from "./courses";
import {
  type Study,
  type Lesson,
  lessons,
  weeks,
  count,
  words,
  download,
  exportStudy,
  byId,
  assignmentMinutes,
} from "./study";
import {
  Filters,
  ItemLink,
  Meter,
  Source,
  SubjectBadge,
  type Filter,
  Dialog,
  NoteBox,
  useNote,
} from "./shared";
import { Back, type StudyProps, type DetailProps } from "./player";

export function Curriculum({
  study,
  change,
}: {
  study: Study;
  change: (v: Partial<Study>) => void;
}) {
  const s = study.focus;
  const course = lessons.filter((l) => l.subject === s);
  const n = count(course, study);
  return (
    <>
      <div className="heading between">
        <h1>Curriculum</h1>
        <Filters
          value={s}
          all={false}
          change={(v) => {
            if (v !== "all") change({ focus: v });
          }}
        />
      </div>
      <div className="detail-grid">
        <section className={"card outline " + s} key={s}>
          <div className="between">
            <h2>{names[s]}</h2>
            <strong>{n} of 24 tasks</strong>
          </div>
          <Meter value={n} max={24} />
          {course.map((l) => (
            <details key={l.id} open={study.week === l.week}>
              <summary>
                <span>Week {l.week}</span>
                <b className="grow">{l.title}</b>
                {count([l], study) === 2 ? (
                  <CircleCheck size={18} className="good" />
                ) : (
                  <ChevronRight size={18} />
                )}
              </summary>
              <p>{l.goal}</p>
              <ItemLink study={study} l={l} />
              <ItemLink study={study} task l={l} />
              <a
                className="text-btn"
                href="#dashboard"
                onClick={() => change({ week: l.week })}
              >
                Show week {l.week} on dashboard
                <ArrowRight size={16} />
              </a>
            </details>
          ))}
        </section>
        <aside>
          <section className="card side-note">
            <h2>Study plan</h2>
            <p>
              Each of the 12 weeks pairs a lesson and quiz with a writing
              session. Try the lesson on {s === "law" ? "Monday" : "Tuesday"},
              write from memory on {s === "law" ? "Thursday" : "Friday"} and
              revisit missed questions on Sunday.
            </p>
            <p>
              {s === "law"
                ? "Practise interpreting statutes and testing evidence, then argue a constitutional case."
                : "Develop a measurable question, test how studies support claims and write a proposal."}
            </p>
            <Schedule />
          </section>
          <section className="card side-note">
            <h2>Curriculum sources</h2>
            {programs[s].map(([label, detail, url]) => (
              <div key={url} className="credit">
                <a target="_blank" rel="noreferrer" href={url}>
                  {label} <ExternalLink size={14} />
                </a>
                <p>{detail}</p>
              </div>
            ))}
            <small>
              Independent foundation course. No university affiliation, degree
              or professional qualification. Scenarios are fictional and for
              study only.
            </small>
          </section>
        </aside>
      </div>
    </>
  );
}
export function Assignments({ study }: { study: Study }) {
  const [filter, set] = useState<Filter>("all");
  const [status, show] = useState("all");
  const selected = lessons.filter(
    (l) =>
      (filter === "all" || filter === l.subject) &&
      (status === "all" ||
        (status === "done"
          ? study.work[l.id]?.submitted
          : !study.work[l.id]?.submitted)),
  );
  return (
    <>
      <div className="heading between">
        <h1>Assignments</h1>
        <button className="secondary" onClick={() => exportStudy(study)}>
          <Download size={16} />
          Export portfolio
        </button>
      </div>
      <section className="card collection">
        <div className="between wrap">
          <Filters value={filter} change={set} />
          <select
            value={status}
            onChange={(e) => show(e.target.value)}
            aria-label="Assignment status"
          >
            <option value="all">All assignments</option>
            <option value="todo">To do</option>
            <option value="done">Completed</option>
          </select>
        </div>
        {!selected.length && <p>No matching assignments.</p>}
        {weeks.map((n) => {
          const row = selected.filter((l) => l.week === n);
          return row.length ? (
            <div key={n} className="group">
              <h3>Week {n}</h3>
              {row.map((l) => (
                <ItemLink l={l} study={study} task key={l.id} />
              ))}
            </div>
          ) : null;
        })}
      </section>
    </>
  );
}
export function Editor({ l, study, update, back }: DetailProps) {
  const w = study.work[l.id] || {};
  const draft = w.draft || "";
  const checks = w.checks || [false, false, false];
  // The draft stays in the text box while you type and is saved with Save
  // draft or Finish, so a keystroke only updates the word count.
  const note = useNote(draft, (text) => update(l, { draft: text }), {
    id: "draft:" + l.id,
  });
  const [n, count] = useState(() => words(draft));
  useEffect(() => {
    count(words(note.dirty ? note.read() : draft));
    // note.read reads the box itself, which React doesn't track.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, note.dirty]);
  const [title, prompt, min, ...criteria] = l.task;
  const canFinish = n >= min && checks.every(Boolean);
  const next = byId(l.subject + "-" + (l.week + 1));
  return (
    <div className={"detail " + l.subject}>
      <Back back={back} />
      <div className="row">
        <SubjectBadge subject={l.subject} />
        Week {l.week} · {assignmentMinutes(l)} min
      </div>
      <h1>{title}</h1>
      <div className="detail-grid">
        <section className="card editor">
          <h2>Writing brief</h2>
          <p>{prompt}</p>
          <textarea
            ref={note.ref}
            aria-label="Your response"
            readOnly={w.submitted}
            defaultValue={draft}
            placeholder="Write your response here…"
            onInput={(e) => {
              note.onInput();
              count(words(e.currentTarget.value));
            }}
          />
          <div className="between">
            <small>
              {n} / {min} words minimum
              {note.dirty && " · Not saved yet"}
            </small>
            <div className="row">
              <button
                className="text-btn"
                disabled={!n}
                onClick={() => download(title, title + "\n\n" + note.read())}
              >
                <Download size={16} />
                Download
              </button>
              {!w.submitted && (
                <button
                  className="secondary"
                  disabled={!note.dirty}
                  onClick={note.commit}
                >
                  {note.dirty ? "Save draft" : "Saved"}
                </button>
              )}
            </div>
          </div>
          <h3>Self-review</h3>
          {criteria.map((item, i) => (
            <label key={item} className="check">
              <input
                type="checkbox"
                disabled={w.submitted}
                checked={checks[i]}
                onChange={() =>
                  update(l, {
                    checks: checks.map((v, j) => (i === j ? !v : v)),
                  })
                }
              />
              {item}
            </label>
          ))}
          {w.submitted ? (
            <div className="result-actions">
              <strong className="good">
                <Check size={18} />
                Assignment complete
              </strong>
              <button
                className="secondary"
                onClick={() => update(l, { submitted: false })}
              >
                Reopen draft
              </button>
            </div>
          ) : (
            <div className="between wrap finish">
              <small>
                {canFinish
                  ? "Ready to finish"
                  : "Meet the word count and check all three items."}
              </small>
              <button
                className="primary"
                disabled={!canFinish}
                onClick={() => {
                  note.commit();
                  update(l, { submitted: true, submittedAt: Date.now() });
                }}
              >
                Mark complete
                <Check size={17} />
              </button>
            </div>
          )}
          {w.submitted && next && (
            <a className="source" href={"#lesson/" + next.id}>
              Next week · {next.title}
              <ArrowRight size={17} />
            </a>
          )}
        </section>
        <aside>
          <section className="card side-note">
            <h2>
              <BookOpen size={19} />
              Study materials
            </h2>
            <p>
              <a href={"#lesson/" + l.id}>{l.title}</a>
            </p>
            <Source lesson={l} />
            {w.note && (
              <>
                <h3>Your notes</h3>
                <p className="pre">{w.note}</p>
              </>
            )}
          </section>
          <section className="card side-note">
            <h2>Writing tip</h2>
            <p>
              {l.subject === "law"
                ? "Use IRAC. State the issue, give the rule, apply it to the facts, then conclude. Add the strongest opposing argument."
                : "Name the observation first. Explain what it supports, what else could explain it and what you would test next."}
            </p>
            <small>
              Press Save draft to keep your work. Moving to another screen also
              saves it. This assignment is self-assessed.
            </small>
          </section>
        </aside>
      </div>
    </div>
  );
}
export function Notebook({
  study,
  update,
  record,
}: StudyProps & { record: RecordStory }) {
  const [editing, editStory] = useState("");
  const [filter, set] = useState<Filter>("all");
  const [chosen, choose] = useState<Lesson | null>(null);
  const filtered = lessons.filter(
    (l) =>
      study.work[l.id]?.note?.trim() &&
      (filter === "all" || l.subject === filter),
  );
  const reflections = storyBank.filter(
    (s) =>
      (study.stories[s.id]?.note?.trim() || s.id === editing) &&
      (filter === "all" || s.subject === filter),
  );
  function edit(l: Lesson) {
    choose(l);
  }
  return (
    <>
      <div className="heading between">
        <h1>Notebook</h1>
        <button
          className="primary"
          onClick={() =>
            edit(
              byId(
                (filter === "all" ? study.focus : filter) + "-" + study.week,
              )!,
            )
          }
        >
          <Plus size={18} />
          New note
        </button>
      </div>
      <Filters value={filter} change={set} />
      <div className="notes-grid">
        {reflections.map((s) => (
          <section key={s.id} className="card note">
            <div className="between">
              <SubjectBadge subject={s.subject} />
              <button
                className="text-btn"
                onClick={() => editStory(editing === s.id ? "" : s.id)}
              >
                {editing === s.id ? "Done" : "Edit reflection"}
              </button>
            </div>
            <h2>{s.title}</h2>
            <p>{s.reflection}</p>
            {editing === s.id ? (
              <NoteBox
                id={"story:" + s.id}
                value={study.stories[s.id]?.note || ""}
                label="Edit story reflection"
                save={(note) => record(s.id, { note })}
              />
            ) : (
              <p className="pre">{study.stories[s.id]?.note}</p>
            )}
            <a className="text-btn" href={"#stories/" + s.id}>
              Open story
              <ArrowRight size={15} />
            </a>
          </section>
        ))}
        {filtered.map((l) => (
          <section className="card note" key={l.id}>
            <div className="between">
              <SubjectBadge subject={l.subject} />
              <button
                className="icon"
                aria-label={"Edit " + l.title}
                onClick={() => edit(l)}
              >
                <PencilLine size={19} />
              </button>
            </div>
            <h2>{l.title}</h2>
            <p className="pre">{study.work[l.id].note}</p>
            <a href={"#lesson/" + l.id} className="text-btn">
              Week {l.week} · Open lesson
              <ArrowRight size={15} />
            </a>
          </section>
        ))}
      </div>
      {!filtered.length && !reflections.length && (
        <section className="card empty">
          <NotebookPen size={38} />
          <h2>Keep your lesson notes here</h2>
          <p>
            Record a question or a key idea as you study. Each note stays linked
            to its lesson.
          </p>
        </section>
      )}
      {chosen && (
        <NoteDialog
          key={chosen.id}
          lesson={chosen}
          value={study.work[chosen.id]?.note || ""}
          pick={(id) => edit(byId(id)!)}
          close={() => choose(null)}
          save={(note) => {
            update(chosen, { note });
            set(chosen.subject);
            choose(null);
          }}
        />
      )}
    </>
  );
}
function NoteDialog({
  lesson,
  value,
  pick,
  close,
  save,
}: {
  lesson: Lesson;
  value: string;
  pick: (id: string) => void;
  close: () => void;
  save: (note: string) => void;
}) {
  // Cancel discards, so nothing is kept when the dialog closes.
  const note = useNote(value, () => {}, { keep: false });
  const [empty, setEmpty] = useState(!value.trim());
  return (
    <Dialog title="Lesson note" close={close}>
      <select
        aria-label="Choose lesson"
        value={lesson.id}
        onChange={(e) => pick(e.target.value)}
        disabled={note.dirty}
      >
        {lessons.map((l) => (
          <option key={l.id} value={l.id}>
            {names[l.subject]} · {l.week}. {l.title}
          </option>
        ))}
      </select>
      <textarea
        ref={note.ref}
        aria-label="Note"
        placeholder="Add your thoughts…"
        defaultValue={value}
        onInput={(e) => {
          note.onInput();
          const blank = !e.currentTarget.value.trim();
          if (blank !== empty) setEmpty(blank);
        }}
      />
      <div className="between">
        <button className="text-btn" onClick={close}>
          Cancel
        </button>
        <button className="primary" onClick={() => save(note.read())}>
          {empty ? "Clear note" : "Save note"}
        </button>
      </div>
    </Dialog>
  );
}
