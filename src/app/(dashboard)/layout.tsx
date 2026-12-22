import type { Metadata } from "next";
import { DashboardShell } from "./dashboard-shell";
import { TrialEnded } from "./trial-ended";
import { getCurrentAccount } from "@/lib/auth/account";

// Server layout whose only job is to declare "do not index" metadata
// for the authed app. robots.ts already disallows these paths at the
// crawler-level and middleware redirects unauthenticated visitors, so
// this is belt-and-suspenders — but SEO-critical if a URL ever leaks
// via a link shared externally.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

/**
 * Free-trial gate (migration 071). Returns the account's access end
 * date when it has passed, otherwise null. Any failure (not signed in,
 * column not migrated yet, network) fails OPEN so a database hiccup
 * never locks a paying client out — the normal auth guards still apply.
 */
async function expiredAccessUntil(): Promise<string | null> {
  try {
    const { supabase, accountId } = await getCurrentAccount();
    const { data, error } = await supabase
      .from("accounts")
      .select("access_until")
      .eq("id", accountId)
      .maybeSingle();
    if (error || !data?.access_until) return null;
    return new Date(data.access_until).getTime() < Date.now()
      ? data.access_until
      : null;
  } catch {
    return null;
  }
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ended = await expiredAccessUntil();
  if (ended) return <TrialEnded endedAt={ended} />;
  return <DashboardShell>{children}</DashboardShell>;
}
