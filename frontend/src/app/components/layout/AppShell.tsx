"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "./Sidebar";
import Logo from "../ui/Logo";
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
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}