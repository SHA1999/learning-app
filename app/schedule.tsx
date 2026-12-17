import { useState } from "react";
import { CalendarDays, Download } from "lucide-react";
import { names } from "./courses";
import { weeks, byId, assignmentMinutes, download } from "./study";
import { Dialog } from "./shared";

const pad = (n: number) => String(n).padStart(2, "0");
function isoDate(d: Date) {
  return [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
}
function localStamp(d: Date) {
  return (
    isoDate(d).replaceAll("-", "") +
    "T" +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    "00"
  );
}

export function calendar(first: string, time: string, origin: string) {
  const generated = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Studia//Learning plan//EN",
    "CALSCALE:GREGORIAN",
  ];
  function event(
    id: string,
    offset: number,
    title: string,
    minutes: number,
    path: string,
  ) {
    const start = new Date(first + "T" + time);
    start.setDate(start.getDate() + offset);
    const end = new Date(start.getTime() + minutes * 60000);
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + id + "-" + first + "@studia.local",
      "DTSTAMP:" + generated,
      "DTSTART:" + localStamp(start),
      "DTEND:" + localStamp(end),
      "SUMMARY:" + title.replace(/([,;])/g, "\\$1"),
      "URL:" + origin + "/#" + path,
      "END:VEVENT",
    );
  }
  for (const week of weeks) {
    const offset = (week - 1) * 7;
    for (const subject of ["law", "mind"] as const) {
      const l = byId(subject + "-" + week)!;
      const day = offset + (subject === "law" ? 0 : 1);
      event(
        "lesson-" + l.id,
        day,
        names[subject] + " · " + l.title,
        l.minutes,
        "lesson/" + l.id,
      );
      event(
        "write-" + l.id,
        day + 3,
        names[subject] + " · " + l.task[0],
        assignmentMinutes(l),
        "assignment/" + l.id,
      );
    }
    event(
      "review-" + week,
      offset + 6,
      "Studia · Week " + week + " review",
      15,
      "dashboard",
    );
  }
  return [...lines, "END:VCALENDAR", ""].join("\r\n");
}

export function Schedule() {
  const [open, show] = useState(false);
  const first = new Date();
  first.setDate(first.getDate() + ((8 - first.getDay()) % 7 || 7));
  return (
    <>
      <button className="text-btn" onClick={() => show(true)}>
        <CalendarDays size={17} />
        Plan study sessions
      </button>
      {open && (
        <Dialog title="Plan study sessions" close={() => show(false)}>
          <p>
            Save 12 weeks of lessons, writing and review to a calendar file. All
            sessions use your chosen local time.
          </p>
          <div className="dates">
            {[
              "Monday · Indian Law lesson",
              "Tuesday · MS Psychology lesson",
              "Thursday · Law assignment",
              "Friday · Psychology assignment",
              "Sunday · Review both subjects",
            ].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              download(
                "Studia - 12 weeks",
                calendar(
                  String(data.get("first")),
                  String(data.get("time")),
                  new URL(".", location.href).href.slice(0, -1),
                ),
                "ics",
                "text/calendar",
              );
              show(false);
            }}
          >
            <div className="between wrap">
              <label className="field">
                First Monday
                <input
                  name="first"
                  type="date"
                  min="1970-01-05"
                  step="7"
                  required
                  defaultValue={isoDate(first)}
                />
              </label>
              <label className="field">
                Start time
                <input type="time" name="time" required defaultValue="19:00" />
              </label>
            </div>
            <button className="primary">
              <Download size={17} />
              Download calendar
            </button>
          </form>
        </Dialog>
      )}
    </>
  );
}
