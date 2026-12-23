"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

/**
 * Shown instead of the dashboard once an account's free trial (or paid
 * period) has ended — see migration 071 `accounts.access_until`.
 * Data is kept; access returns as soon as the operator extends the date.
 */
export function TrialEnded({ endedAt }: { endedAt: string }) {
  const [signingOut, setSigningOut] = useState(false);
  const ended = new Date(endedAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  async function signOut() {
    setSigningOut(true);
    await createClient().auth.signOut();
    window.location.href = "/login";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h1 className="text-2xl font-semibold">Your free trial has ended</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Your XChat CRM access ended on {ended}. Your chats, contacts and
          settings are saved — choose a plan to continue right where you left off.
        </p>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Aapka free trial khatam ho gaya hai. Plan lene ke liye humse sampark karein —
          aapka saara data safe hai.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <a
            href="mailto:officialamarx@gmail.com?subject=XChat%20CRM%20plan"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            Contact us to choose a plan
          </a>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium"
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    </main>
  );
}

/** Slim notice above every dashboard page while access is time-limited. */
export function TrialBanner({ daysLeft }: { daysLeft: number }) {
  const label =
    daysLeft === 1 ? "1 day left" : `${daysLeft} days left`;
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-sm">
      <span>
        <strong className="font-semibold">Free trial: {label}.</strong>{" "}
        <span className="text-muted-foreground">
          Trial khatam hone se pehle plan lijiye — aapka data safe rahega.
        </span>
      </span>
      <a
        href="mailto:officialamarx@gmail.com?subject=XChat%20CRM%20plan"
        className="inline-flex min-h-9 items-center rounded-md bg-primary px-3 font-medium text-primary-foreground"
      >
        Choose a plan
      </a>
    </div>
  );
}
