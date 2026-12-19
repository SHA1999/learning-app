"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { loadCloud, readCache, supabase, type CloudCache } from "./cloud";

export type Account = {
  id: string;
  email: string;
  cache: CloudCache;
  signOut: () => Promise<void>;
};

function AuthForm({
  recovery,
  finishRecovery,
}: {
  recovery: boolean;
  finishRecovery: () => void;
}) {
  const [mode, setMode] = useState<"signin" | "signup" | "reset">("signin");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const redirectTo = location.origin + location.pathname;
    setBusy(true);
    setMessage("");
    try {
      if (recovery) {
        const { error } = await supabase!.auth.updateUser({ password });
        if (error) throw error;
        finishRecovery();
      } else if (mode === "reset") {
        const { error } = await supabase!.auth.resetPasswordForEmail(email, {
          redirectTo,
        });
        if (error) throw error;
        setMessage("Check your email for a password reset link.");
      } else if (mode === "signup") {
        const { data, error } = await supabase!.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirectTo },
        });
        if (error) throw error;
        if (!data.session)
          setMessage("Check your email to confirm your account.");
      } else {
        const { error } = await supabase!.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Authentication failed. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="account-screen">
      <section className="account-card">
        <p className="account-brand">Studia</p>
        <h1>
          {recovery
            ? "Choose a new password"
            : mode === "signup"
              ? "Create your account"
              : mode === "reset"
                ? "Reset your password"
                : "Welcome back"}
        </h1>
        <p>
          Keep your learning progress, notes and assignments synced across
          devices.
        </p>
        <form onSubmit={submit}>
          {!recovery && (
            <label className="field">
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
          )}
          {(recovery || mode !== "reset") && (
            <label className="field">
              Password
              <input
                name="password"
                type="password"
                autoComplete={
                  recovery || mode === "signup"
                    ? "new-password"
                    : "current-password"
                }
                minLength={recovery || mode === "signup" ? 6 : undefined}
                required
              />
            </label>
          )}
          <button className="primary" disabled={busy}>
            {busy
              ? "Please wait…"
              : recovery
                ? "Update password"
                : mode === "signup"
                  ? "Create account"
                  : mode === "reset"
                    ? "Send reset link"
                    : "Sign in"}
          </button>
          {message && <p role="status">{message}</p>}
        </form>
        {!recovery && (
          <div className="account-links">
            <button
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setMessage("");
              }}
              disabled={busy}
            >
              {mode === "signin" ? "Create an account" : "Back to sign in"}
            </button>
            {mode === "signin" && (
              <button
                onClick={() => {
                  setMode("reset");
                  setMessage("");
                }}
                disabled={busy}
              >
                Forgot password?
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

function AccountStudy({
  session,
  children,
}: {
  session: Session;
  children: (account?: Account) => ReactNode;
}) {
  const [cache, setCache] = useState<CloudCache | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const id = session.user.id;
  async function signOut() {
    const { error } = await supabase!.auth.signOut({ scope: "local" });
    if (error) throw error;
  }
  useEffect(() => {
    let alive = true;
    loadCloud(id)
      .then((value) => {
        if (alive) setCache(value);
      })
      .catch(() => {
        if (!alive) return;
        const local = readCache(id);
        if (local) setCache(local);
        else
          setError(
            "Your learning data could not be loaded. Check your connection and try again.",
          );
      });
    return () => {
      alive = false;
    };
  }, [id, retry]);
  if (cache)
    return children({ id, email: session.user.email ?? "", cache, signOut });
  return (
    <main className="account-screen">
      <section className="account-card">
        <h1>Loading your study profile</h1>
        <p role="status">{error || "Connecting to Supabase…"}</p>
        {error && (
          <button
            className="primary"
            onClick={() => {
              setError("");
              setRetry((n) => n + 1);
            }}
          >
            Retry
          </button>
        )}
        <button
          onClick={() => void signOut().catch((e) => setError(e.message))}
        >
          Sign out
        </button>
      </section>
    </main>
  );
}

export function AccountGate({
  children,
}: {
  children: (account?: Account) => ReactNode;
}) {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [recovery, setRecovery] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
      setSession(next);
    });
    return () => subscription.unsubscribe();
  }, []);
  if (!supabase) return children();
  if (session === undefined)
    return (
      <main className="account-screen">
        <p role="status">Connecting to Studia…</p>
      </main>
    );
  if (!session || recovery)
    return (
      <AuthForm recovery={recovery} finishRecovery={() => setRecovery(false)} />
    );
  return (
    <AccountStudy key={session.user.id} session={session}>
      {children}
    </AccountStudy>
  );
}
