import type { Subject } from "../courses";
import { judgments } from "./judgments";
import { experiments } from "./experiments";
import { sources } from "./sources";

export type StoryText = [
  id: string,
  title: string,
  citation: string,
  context: string,
  question: string,
  answer: string,
  alternative: string,
  explanation: string,
  reflection: string,
];
export type StoryProgress = {
  date?: string;
  correct?: boolean;
  saved?: boolean;
  note?: string;
};
export type StoryLog = Record<string, StoryProgress>;
export type RecordStory = (id: string, patch: Partial<StoryProgress>) => void;
function makeStory(subject: Subject, index: number) {
  const [
    id,
    title,
    citation,
    context,
    question,
    answer,
    alternative,
    explanation,
    reflection,
  ] = (subject === "law" ? judgments : experiments)[index];
  return {
    id,
    subject,
    title,
    citation,
    context,
    question,
    answer,
    alternative,
    explanation,
    reflection,
    source: sources[subject][index],
    index,
  };
}
export type Story = ReturnType<typeof makeStory>;
const perSubject = judgments.length;
export const storyBank = judgments.flatMap((_, index) => [
  makeStory("law", index),
  makeStory("mind", index),
]);
export const lookupStory = (id: string) => storyBank.find((s) => s.id === id);

// Use local calendar dates, independent of time-of-day and daylight saving changes.
// Each fortnight visits both halves of each subject once. Vary the partners on replays.
export function dailyStories(date: Date) {
  const ordinal = Math.round(
    (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) -
      Date.UTC(2026, 11, 17)) /
      86400000,
  );
  const cycle = perSubject / 2;
  const round = Math.floor(ordinal / cycle);
  const wrap = (n: number) => ((n % cycle) + cycle) % cycle;
  return [
    storyBank[4 * wrap(ordinal)],
    storyBank[4 * wrap(ordinal + round * 3) + 1],
    storyBank[4 * wrap(ordinal + round * 5) + 2],
    storyBank[4 * wrap(ordinal + round * 9) + 3],
  ];
}
export const wasRead = (s: StoryProgress | undefined, date: string) =>
  s?.date === date && s.correct != null;
