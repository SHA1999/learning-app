"use client";
import { useEffect, useLayoutEffect, useState, useRef } from "react";
import {
  BookOpen,
  LayoutDashboard,
  NotebookText,
  ClipboardList,
  Search,
  ChevronDown,
  Download,
  Bookmark,
  X,
  CircleUserRound,
} from "lucide-react";
import {
  byId,
  dayKey,
  exportStudy,
  initial,
  key,
  lessons,
  weeks,
  type Update,
  type Study,
} from "./study";
import { names } from "./courses";
import { Dialog, GlassPill, ItemLink, useGlassPill } from "./shared";
import { Dashboard } from "./dashboard";
import { Curriculum, Assignments, Notebook, Editor } from "./library";
import { Player } from "./player";
import { StoryPage, Library } from "./stories/feed";
import { type RecordStory, storyBank } from "./stories/model";
import { AccountGate, type Account } from "./account";
import { applyPatch, progressPatch } from "./cloud";
import { useCloudSync } from "./cloud-sync";

const nav = [
  { id: "dashboard", title: "Dashboard", Icon: LayoutDashboard },
  { id: "curriculum", title: "Curriculum", Icon: BookOpen },
  { id: "assignments", title: "Assignments", Icon: ClipboardList },
  { id: "notebook", title: "Notebook", Icon: NotebookText },
];
export default function App() {
  return (
    <AccountGate>
      {(account) => <StudyApp key={account?.id ?? "guest"} account={account} />}
    </AccountGate>
  );
}

function StudyApp({ account }: { account?: Account }) {
  const [study, setStudy] = useState<Study>(account?.cache.current ?? initial);
  const persisted = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const [offline, setOffline] = useState(false);
  const [path, setPath] = useState("");
  const [back, setBack] = useState("dashboard");
  const [modal, show] = useState("");
  const [query, search] = useState("");
  const [today, setToday] = useState<Date | null>(null);
  const cloud = useCloudSync(account, study, ready);
  const [accountError, setAccountError] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const [view, id] = path.split("/");
  const lesson = byId(id);
  const active =
    view === "lesson"
      ? "curriculum"
      : view === "assignment"
        ? "assignments"
        : nav.some((n) => n.id === view)
          ? view
          : "dashboard";
  useEffect(() => {
    function navigate() {
      const next = location.hash.slice(1) || "dashboard";
      if (nav.some((n) => n.id === next)) setBack(next);
      const [section, target] = next.split("/");
      const unit = byId(target);
      if (unit && (section === "lesson" || section === "assignment")) {
        const visit =
          section === "lesson" ? "lessonOpenedAt" : "assignmentOpenedAt";
        setStudy((s) => ({
          ...s,
          week: unit.week,
          focus: unit.subject,
          work: {
            ...s.work,
            [unit.id]: { ...s.work[unit.id], [visit]: Date.now() },
          },
        }));
      }
      setPath(next);
      show("");
      search("");
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show("search");
      }
    }
    function loadStudy(data: string | null) {
      try {
        if (!data || data === persisted.current) return;
        const value = JSON.parse(data);
        if (
          value.work &&
          weeks.includes(value.week) &&
          Array.isArray(value.days) &&
          ["law", "mind"].includes(value.focus)
        ) {
          persisted.current = data;
          setStudy({ ...initial, ...value });
        } else throw new Error("Invalid data");
      } catch {
        setOffline(true);
      }
    }
    function sync(event: StorageEvent) {
      if (!account && event.key === key && event.newValue)
        loadStudy(event.newValue);
    }
    try {
      if (!account) loadStudy(localStorage.getItem(key));
    } catch {
      setOffline(true);
    }
    setToday(new Date());
    setReady(true);
    navigate();
    const interval = setInterval(() => setToday(new Date()), 60000);
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", shortcut);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("storage", sync);
      clearInterval(interval);
    };
  }, []);
  useLayoutEffect(() => {
    if (path) window.scrollTo(0, 0);
  }, [path]);
  // Typing changes the study on every key. Serialising and writing it to
  // storage each time blocks the keyboard, so write once typing pauses, and
  // straight away when the page is hidden or closed.
  useEffect(() => {
    if (account || !ready || offline) return;
    const save = () => {
      try {
        const data = JSON.stringify(study);
        if (persisted.current !== data) {
          localStorage.setItem(key, data);
          persisted.current = data;
        }
      } catch {
        setOffline(true);
      }
    };
    const hidden = () => document.visibilityState === "hidden" && save();
    const timer = setTimeout(save, 400);
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [study, ready, offline, account]);
  function change(values: Partial<Study>) {
    setStudy((s) => ({ ...s, ...values }));
  }
  const record: RecordStory = (id, patch) =>
    setStudy((s) => {
      const day = dayKey(new Date());
      const active = patch.correct != null || !!patch.note?.trim();
      return {
        ...s,
        stories: { ...s.stories, [id]: { ...s.stories[id], ...patch } },
        days: active && !s.days.includes(day) ? [...s.days, day] : s.days,
      };
    });
  const update: Update = (l, values) =>
    setStudy((s) => {
      const day = dayKey(new Date());
      const activity = Object.keys(values).some(
        (k) => k !== "saved" && k !== "attempt",
      );
      const days =
        activity && !s.days.includes(day) ? [...s.days, day] : s.days;
      return {
        ...s,
        days,
        work: { ...s.work, [l.id]: { ...s.work[l.id], ...values } },
      };
    });
  const close = () => {
    show("");
    search("");
  };
  const q = query.trim().toLowerCase();
  const hits = (modal === "search" ? lessons : []).flatMap((l) =>
    [false, true].flatMap((task) =>
      [
        names[l.subject],
        "week " + l.week,
        task
          ? l.task.join(" ")
          : [l.title, l.goal, l.concept, study.work[l.id]?.note].join(" "),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
        ? [<ItemLink key={l.id + task} l={l} study={study} task={task} />]
        : [],
    ),
  );
  const person = study.name || "Student";
  const [tabs, tabPill] = useGlassPill<HTMLElement>(ready && active);
  const storyHits =
    modal === "search" && q
      ? storyBank.filter((story) =>
          [
            story.title,
            story.citation,
            story.context,
            study.stories[story.id]?.note,
          ]
            .join(" ")
            .toLowerCase()
            .includes(q),
        )
      : [];
  return (
    <>
      <header>
        <div className="shell top">
          <a className="brand" href="#dashboard">
            <svg viewBox="0 0 42 40" fill="currentColor" aria-hidden>
              <path d="M2 11c7 .4 13 3 17.6 7.4v18C15 32 8.8 30 2 29.4zM40 11c-7 .4-13 3-17.6 7.4v18C27 32 33 30 40 29.4z" />
              <path
                d="M7 4c5.1.1 10.3 2.2 14 6.2C24.7 6.2 30 4.1 35 4v5c-5.1 1-9.6 3.1-14 7.3C16.6 12.1 12 10 7 9z"
                fill="#719bff"
              />
            </svg>
            Studia
          </a>
          <nav className={tabPill ? "glassy" : undefined} ref={tabs}>
            <GlassPill box={tabPill} />
            {nav.map(({ id, title, Icon }) => (
              <a
                href={"#" + id}
                aria-current={ready && active === id ? "page" : undefined}
                onClick={(event) => {
                  // Switch on tap while the native link handles history and hashchange.
                  if (
                    event.button === 0 &&
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey &&
                    !event.altKey
                  ) {
                    setPath(id);
                  }
                }}
                key={id}
              >
                <Icon size={18} />
                {title}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="icon"
              title="Search (Ctrl + K)"
              aria-label="Search lessons and assignments"
              onClick={() => show("search")}
            >
              <Search size={21} />
            </button>
            <button
              className="icon"
              aria-label="Saved lessons"
              onClick={() => show("saved")}
            >
              <Bookmark size={21} />
            </button>
            <span className="divider" />
            <button
              onClick={() => show("profile")}
              className="profile"
              aria-label="Study profile"
            >
              <span>{person[0].toUpperCase()}</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </header>
      <main className="shell">
        {account &&
          (!cloud.cacheAvailable ||
            cloud.status.startsWith("Sync unavailable")) && (
            <p role="status">
              {cloud.status}{" "}
              {!cloud.cacheAvailable &&
                "Browser backup is unavailable. Keep this page open until syncing succeeds."}
            </p>
          )}
        {offline && (
          <p role="alert">
            Browser storage is unavailable. Export your work before leaving this
            page.
          </p>
        )}
        {!ready ? null : today && view === "daily" ? (
          <StoryPage
            id={id}
            today={today}
            log={study.stories}
            record={record}
          />
        ) : today && view === "stories" ? (
          <Library id={id} today={today} log={study.stories} record={record} />
        ) : lesson && view === "lesson" ? (
          <Player
            key={lesson.id}
            l={lesson}
            study={study}
            update={update}
            back={back}
            change={change}
          />
        ) : lesson && view === "assignment" ? (
          <Editor
            key={lesson.id}
            l={lesson}
            study={study}
            update={update}
            back={back}
          />
        ) : view === "curriculum" ? (
          <Curriculum study={study} change={change} />
        ) : view === "assignments" ? (
          <Assignments study={study} />
        ) : view === "notebook" ? (
          <Notebook study={study} update={update} record={record} />
        ) : (
          <Dashboard
            study={study}
            change={change}
            update={update}
            today={today}
          />
        )}
      </main>
      {modal === "search" && (
        <Dialog close={close} title="Search Studia">
          <label className="searchbox">
            <Search size={20} />
            <input
              autoFocus
              placeholder="Search lessons, assignments and notes"
              aria-label="Search lessons, assignments, stories and notes"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {q && (
              <button onClick={() => search("")} aria-label="Clear">
                <X size={17} />
              </button>
            )}
          </label>
          <div className="results" onClick={close}>
            {storyHits.map((story) => (
              <a
                className="itemLink"
                key={story.id}
                href={"#stories/" + story.id}
              >
                <span className="grow">
                  <b>{story.title}</b>
                  <small>Story · {story.citation}</small>
                </span>
              </a>
            ))}
            {hits}
            {!hits.length && !storyHits.length && (
              <p>No matches. Try another subject or keyword.</p>
            )}
          </div>
        </Dialog>
      )}
      {modal === "saved" && (
        <Dialog close={close} title="Saved lessons">
          <div className="results" onClick={close}>
            {lessons.some((l) => study.work[l.id]?.saved) ? (
              lessons
                .filter((l) => study.work[l.id]?.saved)
                .map((l) => <ItemLink key={l.id} l={l} study={study} />)
            ) : (
              <p>Use the bookmark beside a lesson to keep it here.</p>
            )}
          </div>
        </Dialog>
      )}
      {modal === "profile" && (
        <Dialog close={close} title="Study profile">
          {account && (
            <div className="account-profile">
              <b>{account.email}</b>
              <small role="status">{cloud.status}</small>
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              change({
                name: String(new FormData(e.currentTarget).get("name")).trim(),
              });
              close();
            }}
          >
            <label className="field">
              <CircleUserRound size={17} /> Display name
              <input
                type="text"
                name="name"
                maxLength={35}
                placeholder="Student"
                defaultValue={study.name}
              />
            </label>
            <p>
              {account
                ? "Your progress, notes and drafts sync to your private learning account."
                : "Progress, notes and drafts are stored in this browser on this device."}{" "}
              Download a text copy of your scores and written work anytime.
            </p>
            <div className="between">
              <button
                type="button"
                className="secondary"
                onClick={() => exportStudy(study)}
              >
                <Download size={16} />
                Export portfolio
              </button>
              <button className="primary">Save</button>
            </div>
          </form>
          {account && (
            <div className="account-profile">
              <button
                className="secondary"
                onClick={() => {
                  try {
                    const raw = localStorage.getItem(key);
                    if (!raw) {
                      setAccountError(
                        "There is no previous browser progress to import.",
                      );
                      return;
                    }
                    if (
                      !window.confirm(
                        "Import this browser's previous study progress into your account? Matching fields may be replaced.",
                      )
                    )
                      return;
                    const guest: Study = { ...initial, ...JSON.parse(raw) };
                    setStudy((current) =>
                      applyPatch(current, progressPatch(initial, guest)),
                    );
                    setAccountError(
                      "Browser progress imported. Syncing to your account.",
                    );
                  } catch {
                    setAccountError("Browser progress could not be imported.");
                  }
                }}
              >
                Import previous browser progress
              </button>
              <button
                className="secondary"
                disabled={signingOut}
                onClick={async () => {
                  setSigningOut(true);
                  setAccountError("");
                  try {
                    await cloud.signOut();
                  } catch (error) {
                    setAccountError(
                      error instanceof Error
                        ? error.message
                        : "Could not sign out.",
                    );
                    setSigningOut(false);
                  }
                }}
              >
                {signingOut ? "Signing out…" : "Sign out"}
              </button>
              {accountError && <p role="status">{accountError}</p>}
            </div>
          )}
        </Dialog>
      )}
    </>
  );
}
