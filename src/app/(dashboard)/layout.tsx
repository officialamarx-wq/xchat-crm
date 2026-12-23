import type { Metadata } from "next";
import { DashboardShell } from "./dashboard-shell";
import { TrialEnded, TrialBanner } from "./trial-ended";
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
 * date, or null when access is unlimited. Any failure (not signed in,
 * column not migrated yet, network) fails OPEN so a database hiccup
 * never locks a paying client out — the normal auth guards still apply.
 */
async function accessUntil(): Promise<{ until: string; msLeft: number } | null> {
  try {
    const { supabase, accountId } = await getCurrentAccount();
    const { data, error } = await supabase
      .from("accounts")
      .select("access_until")
      .eq("id", accountId)
      .maybeSingle();
    if (error || !data?.access_until) return null;
    const until = data.access_until as string;
    return { until, msLeft: new Date(until).getTime() - Date.now() };
  } catch {
    return null;
  }
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const access = await accessUntil();
  if (access) {
    const { until, msLeft } = access;
    if (msLeft <= 0) return <TrialEnded endedAt={until} />;
    const daysLeft = Math.ceil(msLeft / 86_400_000);
    return (
      <DashboardShell banner={<TrialBanner daysLeft={daysLeft} />}>
        {children}
      </DashboardShell>
    );
  }
  return <DashboardShell>{children}</DashboardShell>;
}
