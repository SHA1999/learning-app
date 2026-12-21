import { useEffect, useRef, useState } from "react";
import type { Account } from "./account";
import { hasChanges, progressPatch, supabase, writeCache } from "./cloud";
import type { Study } from "./study";

export function useCloudSync(
  account: Account | undefined,
  study: Study,
  ready: boolean,
) {
  const baseline = useRef(account?.cache.baseline ?? study);
  const latest = useRef(study);
  const inFlight = useRef<Promise<void> | null>(null);
  const pending = useRef<{ id: string; snapshot: Study } | null>(null);
  const [status, setStatus] = useState("All changes synced");
  const [cacheAvailable, setCacheAvailable] = useState(true);

  function flush(): Promise<void> {
    if (!account || !ready) return Promise.resolve();
    if (inFlight.current) return inFlight.current;
    if (!pending.current) {
      if (!hasChanges(progressPatch(baseline.current, latest.current)))
        return Promise.resolve();
      pending.current = { id: crypto.randomUUID(), snapshot: latest.current };
    }
    const item = pending.current;
    setStatus("Syncing…");
    const task = (async () => {
      try {
        const { error } = await supabase!.rpc("save_study_progress", {
          account_id: account.id,
          request_id: item.id,
          changes: progressPatch(baseline.current, item.snapshot),
        });
        if (error) throw error;
        baseline.current = item.snapshot;
        pending.current = null;
        setCacheAvailable(
          writeCache(account.id, {
            baseline: baseline.current,
            current: latest.current,
          }),
        );
        setStatus(
          hasChanges(progressPatch(baseline.current, latest.current))
            ? "Changes pending…"
            : "All changes synced",
        );
      } catch {
        setStatus("Sync unavailable. Retrying automatically…");
        throw new Error("Your latest changes could not be synced.");
      } finally {
        inFlight.current = null;
      }
    })();
    inFlight.current = task;
    return task;
  }
  const flushRef = useRef(flush);
  flushRef.current = flush;
  // Keystrokes update the study many times a second. Comparing it with the
  // last synced copy and caching it in storage on each one blocks typing, so
  // that work waits until typing pauses (and runs when the page is hidden).
  useEffect(() => {
    if (!account || !ready) return;
    latest.current = study;
    const timeout = setTimeout(() => {
      setCacheAvailable(
        writeCache(account.id, {
          baseline: baseline.current,
          current: latest.current,
        }),
      );
      if (!hasChanges(progressPatch(baseline.current, latest.current))) return;
      setStatus("Changes pending…");
      void flushRef.current().catch(() => {});
    }, 650);
    return () => clearTimeout(timeout);
  }, [account, study, ready]);
  useEffect(() => {
    if (!account || !ready) return;
    const sync = () => void flushRef.current().catch(() => {});
    const keep = () =>
      writeCache(account.id, {
        baseline: baseline.current,
        current: latest.current,
      });
    const hidden = () => {
      if (document.visibilityState !== "hidden") return;
      keep();
      sync();
    };
    const timer = setInterval(sync, 5000);
    window.addEventListener("online", sync);
    window.addEventListener("pagehide", keep);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      clearInterval(timer);
      window.removeEventListener("online", sync);
      window.removeEventListener("pagehide", keep);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [account, ready]);

  async function signOut() {
    while (
      pending.current ||
      hasChanges(progressPatch(baseline.current, latest.current))
    ) {
      try {
        await flush();
      } catch (error) {
        if (!cacheAvailable) throw error;
        break;
      }
    }
    await account?.signOut();
  }
  return { status, cacheAvailable, signOut };
}
