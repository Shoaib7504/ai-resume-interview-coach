"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../ui/Logo";
import ProfileMenu from "../ui/ProfileMenu";
import { useCurrentUser } from "../../hooks/useAuth";

const AUTH_SHORTCUTS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/analyze", label: "Analyze" },
  { href: "/interview", label: "Interview" },
  { href: "/history", label: "History" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: user, isLoading } = useCurrentUser();

  return (
    <header className="relative z-40 flex flex-wrap items-center justify-between gap-3 rounded-full border border-line bg-white/90 py-2.5 pl-5 pr-2.5 shadow-xs backdrop-blur">
      <Link href="/" className="flex items-center gap-2.5">
        <Logo size={30} />
        <span className="text-base font-bold tracking-tight text-ink">ResumeCoach</span>
      </Link>

      {user ? (
        <div className="flex items-center gap-2">
          <nav aria-label="Primary shortcuts" className="hidden items-center gap-1 md:flex">
            {AUTH_SHORTCUTS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  pathname === href
                    ? "bg-[#E9EEF5] text-navy"
                    : "text-warm-gray hover:bg-[#E9EEF5]/70 hover:text-ink"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <ProfileMenu user={user} />
        </div>
      ) : (
        <nav aria-label="Guest navigation" className="flex items-center gap-2">
          <a
            href="#how"
            className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-warm-gray transition hover:bg-[#E9EEF5] hover:text-ink sm:inline-block"
          >
            How it works
          </a>
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[#E9EEF5]"
          >
            Log in
          </Link>
          <Link
            href="/register"
            aria-disabled={isLoading ? true : undefined}
            className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink"
          >
            Register
          </Link>
        </nav>
      )}
    </header>
  );
}
