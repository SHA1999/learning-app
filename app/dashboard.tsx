import { useState } from "react";
import { Review } from "./review";
import { Schedule } from "./schedule";
import { DailyStrip } from "./stories/feed";
import {
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CircleHelp,
  Flame,
  BookOpen,
  PenLine,
  ChevronDown,
  Play,
  GraduationCap,
} from "lucide-react";
import {
  type Study,
  type Update,
  weeks,
  lessons,
  count,
  dayKey,
  assignmentMinutes,
  passed,
} from "./study";
import { subjects, names } from "./courses";
import {
  Icon,
  SubjectBadge,
  Filters,
  type Filter,
  status,
  Meter,
} from "./shared";

type Props = {
  study: Study;
  change: (v: Partial<Study>) => void;
  update: Update;
  today: Date | null;
};
export function Dashboard({ study, change, update, today }: Props) {
  const { week, focus } = study;
  const [filter, filterBy] = useState<Filter>("all");
  const weekly = lessons.filter((l) => l.week === week);
  const lesson = weekly.find((l) => l.subject === focus)!;
  const work = study.work[lesson.id];
  const completed = count(weekly, study);
  const switchSubject = () => {
    const next = focus === "law" ? "mind" : "law";
    change({ focus: next });
    if (filter !== "all") filterBy(next);
  };
  function setWeek(n: number) {
    change({ week: n });
  }
  const list = weekly.filter((l) => filter === "all" || filter === l.subject);
  return (
    <>
      <div className="heading between">
        <h1>{study.name ? "Welcome, " + study.name : "My learning"}</h1>
        <span className="date">
          <CalendarDays size={18} />
          {today?.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>
      <section className={"hero " + focus} aria-label="Featured lessons">
        <div
          className="hero-art"
          style={{ backgroundImage: `url(${focus}.webp)` }}
          aria-hidden
        />
        <div className="hero-copy" key={lesson.id}>
          <div className="row hero-label">
            <SubjectBadge subject={focus} />
            <span>Week {week} of 12</span>
          </div>
          <h2 className={lesson.title.length > 26 ? "long" : ""}>
            {lesson.title}
          </h2>
          <div className="row meta">
            <span>
              <BookOpen />
              Interactive lesson
            </span>
            <i />
            <span>
              <Clock3 />
              {lesson.minutes} min
            </span>
            <i />
            <span>
              <CircleHelp />3 questions
            </span>
          </div>
          <div className="row actions">
            <a className="primary" href={"#lesson/" + lesson.id}>
              {passed(work)
                ? "Review"
                : work?.step != null
                  ? "Resume"
                  : "Start"}{" "}
              lesson
              <ArrowRight size={19} />
            </a>
            <button
              className="save"
              aria-pressed={!!work?.saved}
              aria-label={work?.saved ? "Remove bookmark" : "Save lesson"}
              title={work?.saved ? "Remove bookmark" : "Save lesson"}
              onClick={() => update(lesson, { saved: !work?.saved })}
            >
              <Bookmark
                fill={work?.saved ? "currentColor" : "none"}
                size={20}
              />
            </button>
          </div>
        </div>
        <div className="hero-nav">
          <button aria-label="Previous subject" onClick={switchSubject}>
            <ChevronLeft size={20} />
          </button>
          <button aria-label="Next subject" onClick={switchSubject}>
            <ChevronRight size={20} />
          </button>
        </div>
      </section>
      {today && <DailyStrip today={today} log={study.stories} />}
      <div className="dashboard-grid">
        <section className="card schedule">
          <div className="between">
            <h2>Weekly plan</h2>
            <div className="week-input">
              <button
                aria-label="Previous week"
                onClick={() => setWeek(week - 1)}
                disabled={week === 1}
              >
                <ChevronLeft />
              </button>
              <label>
                Week {week}
                <ChevronDown size={14} />
                <select
                  aria-label="Select week"
                  value={week}
                  onChange={(e) => setWeek(+e.target.value)}
                >
                  {weeks.map((n) => (
                    <option value={n} key={n}>
                      Week {n}
                    </option>
                  ))}
                </select>
              </label>
              <button
                aria-label="Next week"
                onClick={() => setWeek(week + 1)}
                disabled={week === 12}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <Filters
            value={filter}
            change={(s) => {
              filterBy(s);
              if (s !== "all") change({ focus: s });
            }}
          />
          {[false, true].flatMap((task) =>
            list.map((l) => {
              const state = status(study.work[l.id], task);
              const done = state === "Completed";
              return (
                <a
                  key={l.id + task}
                  className={"plan-row " + l.subject}
                  href={"#" + (task ? "assignment/" : "lesson/") + l.id}
                >
                  <span className="tile">
                    {task ? (
                      <PenLine size={22} />
                    ) : (
                      <Icon subject={l.subject} size={24} />
                    )}
                  </span>
                  <span className="grow">
                    <b>{task ? l.task[0] : l.title}</b>
                    <small>
                      <span>{names[l.subject]}</span>
                      <i />
                      {task ? "Assignment" : "Lesson"}
                      <i />
                      {task ? assignmentMinutes(l) : l.minutes} min
                    </small>
                  </span>
                  {state && (
                    <span className={"state " + (done ? "complete" : "")}>
                      {state}
                    </span>
                  )}
                  <span className={"go " + (done ? "complete" : "")}>
                    {done ? (
                      <Check />
                    ) : task ? (
                      <ChevronRight />
                    ) : (
                      <Play size={15} fill="currentColor" />
                    )}
                  </span>
                </a>
              );
            }),
          )}
        </section>
        <aside className="dash-side">
          <section className="card progress">
            <div className="between">
              <h2>Weekly progress</h2>
              <span className="subtle">Week {week}</span>
            </div>
            <div className="progress-data">
              <div
                className="ring"
                style={{
                  background:
                    "conic-gradient(var(--blue) " +
                    completed * 25 +
                    "%,var(--fill) 0)",
                }}
              >
                <div>
                  <b>{completed * 25}%</b>
                  <small>{completed} of 4 tasks</small>
                </div>
              </div>
              <div className="breakdown">
                {subjects.map((s) => {
                  const n = count(
                    weekly.filter((l) => l.subject === s),
                    study,
                  );
                  return (
                    <div className={s} key={s}>
                      <div className="between">
                        <span>{names[s]}</span>
                        <strong>{n}/2</strong>
                      </div>
                      <Meter max={2} value={n} />
                    </div>
                  );
                })}
              </div>
            </div>
            <a className="foot-link between" href="#curriculum">
              <span>
                <GraduationCap size={19} />
                View full curriculum
              </span>
              <ArrowUpRight size={18} />
            </a>
          </section>
          <Review study={study} update={update} now={today} />
          <Streak study={study} today={today} />
        </aside>
      </div>
    </>
  );
}
function Streak({ study, today }: { study: Study; today: Date | null }) {
  if (!today) return null;
  const current = new Date(today);
  const offset = (current.getDay() + 6) % 7;
  const day = (delta: number) => {
    const date = new Date(current);
    date.setDate(date.getDate() + delta);
    return date;
  };
  const dates = new Set(study.days);
  const start = dates.has(dayKey(current)) ? 0 : 1;
  let streak = 0;
  while (dates.has(dayKey(day(-start - streak)))) streak++;
  return (
    <section className="card streak">
      <div className="between">
        <h2>Study streak</h2>
        <span className="flame">
          <Flame size={18} fill="#ffb13b" />
          {streak} day{streak === 1 ? "" : "s"}
        </span>
      </div>
      <div className="days">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => {
          const dt = day(i - offset);
          const done = dates.has(dayKey(dt));
          return (
            <div
              key={i}
              className={done ? "studied" : i === offset ? "today" : ""}
              title={dt.toDateString() + (done ? " · Studied" : "")}
            >
              <small>{d}</small>
              <span>{done ? <Check size={16} /> : dt.getDate()}</span>
            </div>
          );
        })}
      </div>
      <div className="plan-link">
        <Schedule />
      </div>
    </section>
  );
}
