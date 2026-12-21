import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  LibraryBig,
  Lightbulb,
  NotebookPen,
  Search,
  Shuffle,
  X,
  Volume2,
  Square,
} from "lucide-react";
import { Icon, Filters, NoteBox, type Filter } from "../shared";
import { dayKey } from "../study";
import {
  dailyStories,
  lookupStory,
  storyBank,
  wasRead,
  type Story,
  type StoryLog,
  type RecordStory,
} from "./model";

type Props = { log: StoryLog; today: Date; id?: string; record: RecordStory };
function Cover({ story }: { story: Story }) {
  const sheet = Math.floor(story.index / 8);
  const col = (story.index % 2) + (story.subject === "law" ? 0 : 2);
  const row = Math.floor((story.index % 8) / 2);
  const rows = sheet === 3 ? 2 : 4;
  // Draw a single panel from the sheet without loading an image per story.
  return (
    <span className="cover-frame" aria-hidden="true">
      <span
        className="cover"
        style={{
          backgroundImage: "url(stories-" + sheet + ".webp)",
          backgroundSize: "400% " + rows * 100 + "%",
          backgroundPosition:
            (col * 100) / 3 + "% " + (row * 100) / (rows - 1) + "%",
        }}
      />
    </span>
  );
}
function Tag({ s }: { s: Story }) {
  return (
    <span className="story-tag">
      <Icon subject={s.subject} size={15} />
      {s.subject === "law" ? "Indian Law" : "Psychology"}
    </span>
  );
}
function Tile({
  story: s,
  root,
  read,
  saved,
}: {
  story: Story;
  root: string;
  read: boolean;
  saved?: boolean;
}) {
  return (
    <a className={"story-tile " + s.subject} href={"#" + root + "/" + s.id}>
      <Cover story={s} />
      <Tag s={s} />
      <span className="tile-status">
        {saved && <Bookmark size={15} fill="white" />}
        {read && (
          <span className="done-dot" aria-label="Read">
            <Check size={15} />
          </span>
        )}
      </span>
      <span className="tile-bottom">
        <b>{s.title}</b>
        <span className="tile-arrow">
          <ArrowUpRight size={17} />
        </span>
      </span>
    </a>
  );
}
export function DailyStrip({ today, log }: Pick<Props, "today" | "log">) {
  const stories = dailyStories(today);
  const date = dayKey(today);
  const done = stories.filter((s) => wasRead(log[s.id], date)).length;
  return (
    <section className="daily-strip" aria-label="Daily stories">
      <div className="between">
        <div className="row">
          <h2>Today’s stories</h2>
          <span className={"story-count " + (done === 4 ? "complete" : "")}>
            {done}/4 read
          </span>
        </div>
        <a className="text-btn" href="#stories">
          All stories <ArrowRight size={17} />
        </a>
      </div>
      <div className="tile-grid">
        {stories.map((s) => (
          <Tile
            key={s.id}
            story={s}
            root="daily"
            saved={log[s.id]?.saved}
            read={wasRead(log[s.id], date)}
          />
        ))}
      </div>
    </section>
  );
}
export function Library(props: Props) {
  const [filter, set] = useState<Filter>("all");
  const [saved, toggle] = useState(false);
  const [query, search] = useState("");
  const choices = storyBank.filter(
    (s) =>
      (filter === "all" || s.subject === filter) &&
      (!saved || props.log[s.id]?.saved) &&
      [s.title, s.citation, s.context]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const current = lookupStory(props.id || "");
  if (current)
    return (
      <Reader
        {...props}
        current={current}
        list={choices.includes(current) ? choices : storyBank}
        daily={false}
      />
    );
  return (
    <div className="story-library">
      <a className="back" href="#dashboard">
        <ArrowLeft size={17} />
        Dashboard
      </a>
      <div className="heading between">
        <h1>Story library</h1>
        <a className="primary" href="#daily">
          Today’s four <ArrowRight size={16} />
        </a>
      </div>
      <div className="library-tools">
        <Filters value={filter} change={set} />
        <button
          className="saved-filter"
          aria-pressed={saved}
          onClick={() => toggle(!saved)}
        >
          <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
          Saved
        </button>
        <label className="searchbox">
          <Search size={16} />
          <input
            aria-label="Find a story"
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder="Search cases and studies"
          />
          {query && (
            <button aria-label="Clear search" onClick={() => search("")}>
              <X size={16} />
            </button>
          )}
        </label>
      </div>
      <div className="between library-count">
        <small>
          {choices.length} {choices.length === 1 ? "story" : "stories"}
        </small>
        {choices.length > 0 && (
          <button
            className="text-btn"
            onClick={() => {
              const unseen = choices.filter((s) => !props.log[s.id]?.date);
              const pool = unseen.length ? unseen : choices;
              location.hash =
                "stories/" + pool[Math.floor(Math.random() * pool.length)].id;
            }}
          >
            <Shuffle size={16} />
            Surprise me
          </button>
        )}
      </div>
      <div className="tile-grid">
        {choices.map((s) => (
          <Tile
            key={s.id}
            story={s}
            root="stories"
            saved={props.log[s.id]?.saved}
            read={!!props.log[s.id]?.date}
          />
        ))}
      </div>
      {choices.length === 0 && (
        <div className="card empty">
          <h2>
            {saved ? "No saved stories in this selection" : "No stories match"}
          </h2>
          <p>
            {saved
              ? "Tap the bookmark on a story to keep it here."
              : "Try a title, a name or a different subject."}
          </p>
          <button
            className="text-btn"
            onClick={() => {
              toggle(false);
              set("all");
              search("");
            }}
          >
            View all stories
          </button>
        </div>
      )}
    </div>
  );
}
export function StoryPage(props: Props) {
  const list = dailyStories(props.today);
  const next = list.find((s) => !wasRead(props.log[s.id], dayKey(props.today)));
  // Pin a direct visit to the first unread card. A prediction must never advance the story.
  const [start] = useState(next?.id);
  const current =
    lookupStory(props.id || "") || list.find((s) => s.id === start) || list[0];
  if (!list.includes(current)) return <Library {...props} id={current.id} />;
  return <Reader {...props} current={current} list={list} daily />;
}
// The side the next story enters from: 1 from the right, -1 from the left.
let entering = 0;
// Where a flick would come to rest (Apple's projection from Designing Fluid
// Interfaces), with the snappier deceleration rate suited to paging.
function project(velocity: number, rate = 0.99) {
  return ((velocity / 1000) * rate) / (1 - rate);
}
// Progressive resistance past an edge instead of a hard stop.
function rubberband(offset: number, size: number, c = 0.55) {
  return (offset * size * c) / (size + c * Math.abs(offset));
}
// A critically damped spring (no overshoot) that starts from the current
// position and the finger's velocity, so there is no seam at release.
function spring(
  el: HTMLElement,
  from: number,
  to: number,
  velocity: number,
  response: number,
  onFrame?: (position: number) => boolean,
  done?: () => void,
) {
  const omega = (2 * Math.PI) / response;
  const x0 = from - to;
  let start: number | undefined;
  let frame = 0;
  const step = (time: number) => {
    start ??= time;
    const t = (time - start) / 1000;
    const x = (x0 + (velocity + omega * x0) * t) * Math.exp(-omega * t);
    const position = to + x;
    el.style.transform = `translateX(${position}px)`;
    if (onFrame?.(position) || (t > 0.05 && Math.abs(x) < 0.5)) {
      if (to === 0) el.style.transform = "";
      done?.();
      return;
    }
    frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}
type Drag = {
  x: number;
  y: number;
  base: number;
  offset: number;
  axis?: "x" | "y";
  points: [number, number][];
};
function Reader({
  today,
  log,
  record,
  current: s,
  list,
  daily,
}: Props & { current: Story; list: Story[]; daily: boolean }) {
  const date = dayKey(today);
  const root = daily ? "daily" : "stories";
  const progress = log[s.id];
  const answered =
    daily || dailyStories(today).includes(s)
      ? wasRead(progress, date)
      : progress?.correct != null;
  const idx = list.indexOf(s);
  const pending = list.find((story) => !wasRead(log[story.id], date));
  const next =
    list[idx + 1] ||
    (daily
      ? list.find((item) => item !== s && !wasRead(log[item.id], date))
      : undefined);
  const previous = list[idx - 1];
  const href = (story: Story) => "#" + root + "/" + story.id;
  const exit = daily ? "#dashboard" : "#stories";
  const reel = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const motion = useRef<(() => void) | null>(null);
  // Read the entry side once per story, so later renders keep the same animation.
  const enter = useRef({ id: "", from: 0 });
  if (enter.current.id !== s.id) enter.current = { id: s.id, from: entering };
  useEffect(() => {
    entering = 0;
    return () => {
      motion.current?.();
      motion.current = null;
    };
  }, [s.id]);
  function go(item: Story, from: number) {
    entering = from;
    location.hash = href(item);
  }
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        document.querySelector("dialog[open]") ||
        (e.target as HTMLElement)?.closest("input,textarea,select,summary")
      )
        return;
      if (e.key === "ArrowRight" && next) go(next, 1);
      if (e.key === "ArrowLeft" && previous) go(previous, -1);
      if (e.key === "Escape") location.hash = exit;
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });
  function grab(e: TouchEvent) {
    const el = reel.current;
    if (
      !el ||
      e.touches.length !== 1 ||
      (e.target as HTMLElement).closest("input,textarea")
    ) {
      drag.current = null;
      return;
    }
    // Catch the card mid-flight: continue from where it is on screen.
    motion.current?.();
    motion.current = null;
    const shown = getComputedStyle(el).transform;
    const base =
      shown && shown !== "none" ? new DOMMatrixReadOnly(shown).m41 : 0;
    el.getAnimations().forEach((animation) => animation.cancel());
    el.style.opacity = "";
    if (base) el.style.transform = `translateX(${base}px)`;
    const { clientX: x, clientY: y } = e.touches[0];
    drag.current = {
      x,
      y,
      base,
      offset: base,
      points: [[x, performance.now()]],
    };
  }
  function follow(e: TouchEvent) {
    const d = drag.current,
      el = reel.current;
    if (!d || !el || e.touches.length !== 1) return;
    const { clientX, clientY } = e.touches[0];
    const dx = clientX - d.x,
      dy = clientY - d.y;
    // Wait for a little travel, then commit to one axis.
    if (!d.axis) {
      if (Math.hypot(dx, dy) < 10) return;
      d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (d.axis !== "x") return;
    let offset = d.base + dx;
    if ((offset < 0 && !next) || (offset > 0 && !previous))
      offset = rubberband(offset, el.offsetWidth);
    d.offset = offset;
    el.style.transform = `translateX(${offset}px)`;
    d.points.push([clientX, performance.now()]);
    if (d.points.length > 6) d.points.shift();
  }
  function release(e: TouchEvent) {
    const d = drag.current,
      el = reel.current;
    drag.current = null;
    if (!d || !el) return;
    const dx = e.changedTouches[0].clientX - d.x,
      dy = e.changedTouches[0].clientY - d.y;
    if (!d.axis && !d.base) {
      // No tracked movement (a very quick swipe): use the distance alone.
      if (Math.abs(dx) < 55 || Math.abs(dy) > Math.abs(dx) * 0.75) return;
      const item = dx < 0 ? next : previous;
      if (item) go(item, dx < 0 ? 1 : -1);
      return;
    }
    settle(d, el);
  }
  function settle(d: Drag, el: HTMLDivElement) {
    const now = performance.now();
    const recent = d.points.filter(([, t]) => now - t < 100);
    const first = recent[0],
      last = recent[recent.length - 1];
    const velocity =
      d.axis === "x" && first && last && last[1] > first[1]
        ? (last[0] - first[0]) / ((last[1] - first[1]) / 1000)
        : 0;
    const width = el.offsetWidth;
    // Decide from where the gesture is heading, not where the finger stopped.
    const projected = d.offset + project(velocity);
    const from = projected < 0 ? 1 : -1;
    const item = from > 0 ? next : previous;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (
      d.axis === "x" &&
      item &&
      Math.abs(projected) > Math.min(140, width * 0.3) &&
      Math.sign(d.offset) !== -Math.sign(projected)
    ) {
      if (still) return go(item, from);
      motion.current = spring(
        el,
        d.offset,
        -from * width,
        velocity,
        0.3,
        (position) => {
          el.style.opacity = String(
            1 - 0.7 * Math.min(1, Math.abs(position) / width),
          );
          return Math.abs(position) > width * 0.55;
        },
        () => go(item, from),
      );
    } else if (still) {
      el.style.transform = "";
    } else {
      motion.current = spring(el, d.offset, 0, velocity, 0.4);
    }
  }
  const law = s.subject === "law";
  const rightFirst = (s.index + (law ? 1 : 0) + today.getDate()) % 2 === 1;
  const prediction = progress?.correct ? s.answer : s.alternative;
  return (
    <div className={"story-reader " + s.subject}>
      <div className="between story-toolbar">
        <a className="back" href={exit}>
          <ArrowLeft size={17} />
          {daily ? "Dashboard" : "Story library"}
        </a>
        {daily ? (
          <a className="text-btn" href="#stories">
            <LibraryBig size={17} />
            All stories
          </a>
        ) : (
          <a className="text-btn" href="#daily">
            Today’s four <ArrowRight size={17} />
          </a>
        )}
      </div>
      <div
        className="reel"
        key={s.id}
        ref={reel}
        data-enter={
          enter.current.from > 0
            ? "next"
            : enter.current.from < 0
              ? "previous"
              : undefined
        }
        onTouchStart={grab}
        onTouchMove={follow}
        onTouchEnd={release}
        onTouchCancel={() => {
          const d = drag.current;
          drag.current = null;
          if (d && reel.current && (d.axis || d.base))
            settle({ ...d, axis: undefined, offset: d.offset }, reel.current);
        }}
      >
        <div className="story-visual">
          <Cover story={s} />
          <Tag s={s} />
          <button
            className="story-save"
            aria-label={progress?.saved ? "Unsave story" : "Save story"}
            aria-pressed={!!progress?.saved}
            onClick={() => record(s.id, { saved: !progress?.saved })}
          >
            <Bookmark
              size={20}
              fill={progress?.saved ? "currentColor" : "none"}
            />
          </button>
          <div className="visual-caption">
            <h1>{s.title}</h1>
            <div>{s.citation}</div>
          </div>
        </div>
        <article>
          <div className="between">
            <span className="story-label">
              {daily ? "Today" : "Story"} · {idx + 1} of {list.length}
            </span>
            <span className="story-length">
              <Clock3 size={15} />1 min read
            </span>
          </div>
          {daily && (
            <div className="segments">
              {list.map((item, i) => (
                <a
                  key={item.id}
                  aria-label={"Story " + (i + 1) + " · " + item.title}
                  aria-current={s === item ? "step" : undefined}
                  href={href(item)}
                  className={wasRead(log[item.id], date) ? "read" : ""}
                />
              ))}
            </div>
          )}
          <div className="between story-type">
            <b>
              {law
                ? "Supreme Court of India"
                : s.id === "belt" || s.id === "bell"
                  ? "Everyday psychology"
                  : "Psychology in practice"}
            </b>
            <Listen
              key={s.id + String(answered)}
              content={[
                s.title,
                s.context,
                s.question,
                answered ? s.explanation : "",
                answered ? s.reflection : "",
              ].join(" ")}
            />
          </div>
          <p className="context">{s.context}</p>
          {s.id === "ink" && (
            <div className="ink-demo" aria-label="Ink naming exercise">
              {["BLUE", "GREEN", "RED"].map((word, i) => (
                <div
                  style={{ color: ["#b21c22", "#0852bc", "#027747"][i] }}
                  key={word}
                >
                  <span aria-hidden="true">■</span>
                  <b>{word}</b>
                </div>
              ))}
            </div>
          )}
          {s.id === "arrows" && (
            <svg
              viewBox="0 0 250 104"
              className="arrow-demo"
              role="img"
              aria-label="Two horizontal lines with different fins"
            >
              <path d="M50 25H200 M50 79H200" />
              {!answered ? (
                <path d="M76 5L50 25L76 45 M174 5L200 25L174 45 M24 59L50 79L24 99 M226 59L200 79L226 99" />
              ) : (
                <path d="M50 9V95 M200 9V95" strokeDasharray="4 4" />
              )}
            </svg>
          )}
          {!answered ? (
            <>
              <h2>{s.question}</h2>
              <div className="predictions">
                {[rightFirst, !rightFirst].map((correct, i) => (
                  <button
                    key={i}
                    onClick={() => record(s.id, { date, correct })}
                  >
                    <span>{i === 0 ? "A" : "B"}</span>
                    {correct ? s.answer : s.alternative}
                    <ChevronRight size={17} />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="reveal">
              <div role="status">
                <span className={progress.correct ? "good" : "subtle"}>
                  {progress.correct ? "You called it" : "Your prediction"} ·{" "}
                  {prediction}
                </span>
                <h2>{law ? "What the Court decided" : "What happened"}</h2>
                <p>{s.explanation}</p>
              </div>
              <a
                href={s.source}
                target="_blank"
                rel="noreferrer"
                className="text-btn"
              >
                {law ? "Read the case" : "Explore the research"}
                <ArrowUpRight size={16} />
              </a>
              <details className="thought">
                <summary>
                  <Lightbulb size={18} />
                  <span>
                    {s.reflection}
                    <small>
                      <NotebookPen size={14} />
                      {progress.note?.trim()
                        ? "Edit your reflection"
                        : "Write a reflection"}
                    </small>
                  </span>
                </summary>
                <NoteBox
                  key={s.id}
                  id={"story:" + s.id}
                  value={progress.note || ""}
                  label="Story reflection"
                  placeholder="What’s your take?"
                  save={(note) => record(s.id, { note })}
                  savedNote={
                    <>
                      Saved in your{" "}
                      <a className="text-btn" href="#notebook">
                        notebook
                      </a>
                    </>
                  }
                />
              </details>
            </div>
          )}
          <div className="between story-actions">
            {previous ? (
              <a className="text-btn" href={href(previous)}>
                <ChevronLeft size={17} />
                Previous
              </a>
            ) : (
              <span className="swipe-hint">Swipe or use ← →</span>
            )}
            {next ? (
              <a
                className={answered ? "primary" : "text-btn"}
                href={href(next)}
              >
                {answered ? "Next story" : "Skip"}
                <ArrowRight size={17} />
              </a>
            ) : (
              <a className="primary" href={exit}>
                {daily ? "Back to dashboard" : "Story library"}
                <ArrowRight size={16} />
              </a>
            )}
          </div>
        </article>
      </div>
      {daily && !pending && (
        <div className="card finished between wrap">
          <span>
            <Check size={18} /> You’ve read all four stories today.
          </span>
          <a href="#stories" className="text-btn">
            Explore the library <ArrowRight size={17} />
          </a>
        </div>
      )}
    </div>
  );
}
function Listen({ content }: { content: string }) {
  const [enabled, setEnabled] = useState(false);
  const [speaking, speak] = useState(false);
  const [failed, fail] = useState(false);
  const playing = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    const available = () =>
      setEnabled(
        speechSynthesis
          .getVoices()
          .some((v) => v.localService && v.lang.startsWith("en")),
      );
    available();
    speechSynthesis.addEventListener("voiceschanged", available);
    return () => {
      speechSynthesis.removeEventListener("voiceschanged", available);
      if (playing.current) {
        playing.current = null;
        speechSynthesis.cancel();
      }
    };
  }, []);
  if (!enabled) return null;
  function read() {
    if (playing.current) {
      playing.current = null;
      speechSynthesis.cancel();
      speak(false);
      return;
    }
    const voices = speechSynthesis
      .getVoices()
      .filter((v) => v.localService && v.lang.startsWith("en"));
    if (!voices.length) {
      fail(true);
      return;
    }
    const speech = new SpeechSynthesisUtterance(content);
    speech.voice = voices.find((v) => v.lang === "en-IN") || voices[0];
    speech.lang = speech.voice.lang;
    playing.current = speech;
    speech.onend = () => {
      if (playing.current === speech) {
        speak(false);
        playing.current = null;
      }
    };
    speech.onerror = () => {
      if (playing.current === speech) {
        fail(true);
        speak(false);
        playing.current = null;
      }
    };
    speak(true);
    speechSynthesis.speak(speech);
  }
  return failed ? (
    <small>Voice unavailable</small>
  ) : (
    <button className="text-btn" onClick={read}>
      {speaking ? (
        <>
          <Square size={14} />
          Stop
        </>
      ) : (
        <>
          <Volume2 size={17} />
          Listen
        </>
      )}
    </button>
  );
}
