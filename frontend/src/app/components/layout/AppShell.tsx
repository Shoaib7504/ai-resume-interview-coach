"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Sidebar from "./Sidebar";
import Logo from "../ui/Logo";
import ProfileMenu from "../ui/ProfileMenu";
import { useCurrentUser } from "../../hooks/useAuth";
import MobileNav from "./MobileNav";

export default function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: user, isLoading, isError } = useCurrentUser();

  useEffect(() => {
    if (isError) router.push("/login");
  }, [isError, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Logo size={56} />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="mx-auto w-full max-w-[1440px] p-3 pb-24 sm:p-4 md:p-6 md:pb-6">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <div className="flex items-start gap-5 rounded-[28px] border border-line bg-cream p-4 sm:p-5">
        <Sidebar />
        <main id="main" className="min-w-0 flex-1">
          <div className="relative z-30 mb-5 flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-2.5">
            <Link href="/" className="flex items-center gap-2 text-sm font-bold text-ink md:hidden">
              <Logo size={24} />
              ResumeCoach
            </Link>
            <div className="hidden items-center gap-1.5 text-xs font-medium text-warm-gray md:flex">
              <Link href="/" className="rounded-full px-2.5 py-1 transition hover:bg-[#E9EEF5] hover:text-ink">
                Home
              </Link>
              <span>/</span>
              <Link href="/dashboard" className="rounded-full px-2.5 py-1 transition hover:bg-[#E9EEF5] hover:text-ink">
                Dashboard
              </Link>
              <span>/</span>
              <Link href="/analyze" className="rounded-full px-2.5 py-1 transition hover:bg-[#E9EEF5] hover:text-ink">
                Analyze
              </Link>
              <span>/</span>
              <Link href="/interview" className="rounded-full px-2.5 py-1 transition hover:bg-[#E9EEF5] hover:text-ink">
                Interview
              </Link>
            </div>
            <ProfileMenu user={user} />
          </div>
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}