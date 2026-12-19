import { createClient } from "@supabase/supabase-js";
import { initial, type Study } from "./study";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const supabase =
  url && publishableKey ? createClient(url, publishableKey) : null;

type Fields = Record<string, unknown>;
type ProgressPatch = {
  settings: Fields;
  work: Record<string, Fields>;
  stories: Record<string, Fields>;
  days: string[];
};

function fields(before: Fields, after: Fields): Fields {
  return Object.fromEntries(
    [...new Set([...Object.keys(before), ...Object.keys(after)])]
      .filter(
        (key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]),
      )
      .map((key) => [key, after[key] ?? null]),
  );
}

function entries(
  before: Record<string, Fields>,
  after: Record<string, Fields>,
) {
  return Object.fromEntries(
    Object.keys(after).flatMap((id) => {
      const patch = fields(before[id] ?? {}, after[id]);
      return Object.keys(patch).length ? [[id, patch]] : [];
    }),
  );
}

export function progressPatch(before: Study, after: Study): ProgressPatch {
  return {
    settings: fields(
      { name: before.name, week: before.week, focus: before.focus },
      { name: after.name, week: after.week, focus: after.focus },
    ),
    work: entries(before.work, after.work),
    stories: entries(before.stories, after.stories),
    days: after.days.filter((day) => !before.days.includes(day)),
  };
}

export function hasChanges(patch: ProgressPatch) {
  return Object.values(patch).some((value) => Object.keys(value).length > 0);
}

function mergeEntries<T extends Fields>(
  base: Record<string, T>,
  changes: Record<string, Fields>,
) {
  const result = { ...base };
  for (const [id, patch] of Object.entries(changes)) {
    result[id] = Object.fromEntries(
      Object.entries({ ...base[id], ...patch }).filter(
        ([, value]) => value !== null,
      ),
    ) as T;
  }
  return result;
}

export function applyPatch(base: Study, patch: ProgressPatch): Study {
  return {
    ...base,
    ...patch.settings,
    work: mergeEntries(base.work, patch.work),
    stories: mergeEntries(base.stories, patch.stories),
    days: [...new Set([...base.days, ...patch.days])],
  };
}

export type CloudCache = { current: Study; baseline: Study };
const cacheKey = (id: string) => `studia.cloud.v1.${id}`;

export function readCache(id: string): CloudCache | null {
  try {
    const data = localStorage.getItem(cacheKey(id));
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function writeCache(id: string, cache: CloudCache) {
  try {
    localStorage.setItem(cacheKey(id), JSON.stringify(cache));
  } catch {
    return false;
  }
  return true;
}

export async function loadCloud(id: string): Promise<CloudCache> {
  const cache = readCache(id);
  const { data, error } = await supabase!
    .from("study_progress")
    .select("state")
    .eq("user_id", id)
    .maybeSingle();
  if (error) throw error;
  const baseline: Study = data ? { ...initial, ...data.state } : initial;
  return {
    baseline,
    current: cache
      ? applyPatch(baseline, progressPatch(cache.baseline, cache.current))
      : baseline,
  };
}
