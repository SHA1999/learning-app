import { law, names, subjects, type Subject, type Unit } from "./courses";
import { mind } from "./psychology";
import { storyBank, type StoryLog } from "./stories/model";

export const plan = { law, mind };
export type Lesson = Unit & { id: string; week: number; subject: Subject };
export const weeks = law.map((_, i) => i + 1);
export const lessons: Lesson[] = weeks.flatMap((week) =>
  subjects.map((subject) => ({
    ...plan[subject][week - 1],
    id: subject + "-" + week,
    subject,
    week,
  })),
);
export const byId = (id: string) => lessons.find((l) => l.id === id);
export type Work = {
  step?: number;
  choice?: number;
  answers?: number[];
  score?: number;
  reviews?: Record<number, number>;
  attempt?: number;
  note?: string;
  saved?: boolean;
  draft?: string;
  checks?: boolean[];
  submitted?: boolean;
  passedAt?: number;
  lessonOpenedAt?: number;
  assignmentOpenedAt?: number;
  submittedAt?: number;
  lastQuizAt?: number;
  lastQuizScore?: number;
  videoPosition?: number;
  videoCompletedAt?: number;
  exercise?: {
    kind: string;
    result: Record<string, number>;
    completedAt: number;
  };
};
export type Study = {
  name: string;
  week: number;
  focus: Subject;
  work: Record<string, Work>;
  days: string[];
  stories: StoryLog;
};
export const initial: Study = {
  name: "",
  week: 1,
  focus: "law",
  work: {},
  days: [],
  stories: {},
};
export const key = "studia.learning.v1";
export type Update = (lesson: Lesson, change: Partial<Work>) => void;
export const passed = (w?: Work) => w?.passedAt !== undefined;
export const count = (list: Lesson[], s: Study) =>
  list.reduce((sum, l) => {
    const w = s.work[l.id];
    return sum + Number(passed(w)) + Number(!!w?.submitted);
  }, 0);
export const dayKey = (d: Date) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
export const words = (text = "") =>
  text
    .trim()
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
export const assignmentMinutes = (l: Lesson) =>
  l.task[2] >= 200 ? 35 : l.task[2] >= 150 ? 20 : 15;
export function download(
  title: string,
  text: string,
  ext = "txt",
  mime = "text/plain",
) {
  const url = URL.createObjectURL(
    new Blob([text], { type: mime + ";charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = title + "." + ext;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
export function exportStudy(s: Study) {
  const entries = lessons.map((l) => {
    const w = s.work[l.id];
    if (!w) return "";
    return [
      names[l.subject] + " · Week " + l.week + " · " + l.title,
      w.score != null ? "Best quiz score " + w.score + "/3" : "",
      w.note ? "Notes\n" + w.note : "",
      w.draft
        ? [l.task[0], w.submitted ? "Complete" : "Draft", w.draft].join("\n")
        : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  });
  const reflections = storyBank.flatMap((story) => {
    const note = s.stories[story.id]?.note;
    return note?.trim()
      ? [
          [
            story.title,
            story.citation,
            story.reflection,
            note,
            story.source,
          ].join("\n"),
        ]
      : [];
  });
  download(
    "Studia - study portfolio",
    ["Studia", s.name, ...entries, ...reflections]
      .filter(Boolean)
      .join("\n\n————————\n\n"),
  );
}
