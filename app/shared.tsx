import {
  Brain,
  Scale,
  ArrowUpRight,
  X,
  BookOpen,
  NotebookPen,
  Check,
} from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { names, type Subject, subjects } from "./courses";
import { type Lesson, type Study, type Work, passed } from "./study";

export function Icon({
  subject,
  size = 20,
}: {
  subject: Subject;
  size?: number;
}) {
  return subject === "law" ? <Scale size={size} /> : <Brain size={size} />;
}
export function SubjectBadge({ subject }: { subject: Subject }) {
  return (
    <span className={"badge " + subject}>
      <Icon subject={subject} size={17} />
      {names[subject]}
    </span>
  );
}
export type Filter = Subject | "all";
export function Filters({
  value,
  change,
  all = true,
}: {
  value: Filter;
  change: (s: Filter) => void;
  all?: boolean;
}) {
  const filters: Filter[] = all ? ["all", ...subjects] : subjects;
  return (
    <div className="filters">
      {filters.map((f) => (
        <button
          type="button"
          className={value === f ? "chosen" : ""}
          key={f}
          aria-pressed={value === f}
          onClick={() => change(f)}
        >
          {f === "all" ? "All subjects" : names[f]}
        </button>
      ))}
    </div>
  );
}
export function Dialog({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <div className="dialog-body">
        <div className="between">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Source({ lesson }: { lesson: Lesson }) {
  return (
    <a
      className="source"
      href={lesson.reading[1]}
      target="_blank"
      rel="noreferrer"
    >
      <BookOpen size={19} />
      <span>{lesson.reading[0]}</span>
      <ArrowUpRight size={17} />
    </a>
  );
}
export function Meter({ value, max }: { value: number; max: number }) {
  return (
    <div
      className="meter"
      role="progressbar"
      aria-label="Completion"
      aria-valuenow={value}
      aria-valuemax={max}
    >
      <i style={{ width: (100 * value) / max + "%" }} />
    </div>
  );
}
export function status(w: Work | undefined, task: boolean) {
  return task
    ? w?.submitted
      ? "Completed"
      : w?.draft
        ? "Draft"
        : ""
    : passed(w)
      ? "Completed"
      : w?.step != null
        ? "In progress"
        : "";
}
export function ItemLink({
  l,
  study,
  task = false,
}: {
  l: Lesson;
  study: Study;
  task?: boolean;
}) {
  const state = status(study.work[l.id], task);
  return (
    <a
      className={"itemLink " + l.subject}
      href={"#" + (task ? "assignment/" : "lesson/") + l.id}
    >
      <span className="tile">
        {task ? <NotebookPen size={20} /> : <Icon subject={l.subject} />}
      </span>
      <span className="grow">
        <b>{task ? l.task[0] : l.title}</b>
        <small>
          {names[l.subject]} · Week {l.week} · {task ? "Assignment" : "Lesson"}
        </small>
      </span>
      {state === "Completed" ? (
        <Check className="good" size={20} />
      ) : (
        <ArrowUpRight size={18} />
      )}
    </a>
  );
}
