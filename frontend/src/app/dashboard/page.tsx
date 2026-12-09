"use client";

import Link from "next/link";
import { ArrowRight, MessagesSquare, ScanSearch } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Button from "../components/ui/Button";
import { useCurrentUser, useLogout } from "../hooks/useAuth";

export default function DashboardPage() {
  const { data: user } = useCurrentUser();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6">
          <div>
            <h1 className="text-2xl font-bold text-ink">Welcome, {user?.name}</h1>
            <p className="mt-1 text-sm text-warm-gray">{user?.email}</p>
          </div>
          <Button onClick={() => logout()} isLoading={isLoggingOut}>
            Logout
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/analyze"
            className="group rounded-2xl border border-line bg-white p-6 transition hover:border-warm-gray/40"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EFE6] text-ink">
              <ScanSearch size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">Analyze Resume</h2>
            <p className="mt-1 text-sm text-warm-gray">
              Check your match score, missing skills, and tailored suggestions.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink group-hover:underline">
              Go to analyzer <ArrowRight size={15} />
            </span>
          </Link>

          <Link
            href="/interview"
            className="group rounded-2xl border border-line bg-white p-6 transition hover:border-warm-gray/40"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EFE6] text-ink">
              <MessagesSquare size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">Interview Practice</h2>
            <p className="mt-1 text-sm text-warm-gray">
              Generate targeted interview questions and key points to cover.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink group-hover:underline">
              Start practice <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
