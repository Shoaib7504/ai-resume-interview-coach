"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ScanSearch,
  MessagesSquare,
  History,
  Gauge,
  Wand2,
  LogOut,
} from "lucide-react";
import Logo from "../ui/Logo";
import { useCurrentUser, useLogout } from "../../hooks/useAuth";
import { useHistory } from "../../hooks/useResume";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyze", label: "Analyze Resume", icon: ScanSearch },
  { href: "/interview", label: "Interview Practice", icon: MessagesSquare },
];

const TOOLS = [
  { href: "/analyze", label: "Score checker", icon: Gauge },
  { href: "/interview", label: "Question generator", icon: Wand2 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: user } = useCurrentUser();
  const { data: history } = useHistory();
  const { mutate: logout, isPending } = useLogout();

  const itemClass = (href: string) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      pathname === href
        ? "bg-[#F6EFE6] text-ink"
        : "text-warm-gray hover:bg-[#F6EFE6]/60 hover:text-ink"
    }`;

  return (
    <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-60 shrink-0 flex-col rounded-3xl border border-line bg-white p-5 md:flex">
      <div className="flex items-center gap-2.5 px-1">
        <Logo size={34} />
        <Link href="/" className="text-[17px] font-bold tracking-tight text-ink">
          ResumeCoach
        </Link>
      </div>

      <nav className="mt-8 flex flex-col gap-1">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link key={href + label} href={href} className={itemClass(href)}>
            <Icon size={19} strokeWidth={2} />
            {label}
          </Link>
        ))}
        <Link href="/history" className={itemClass("/history")}>
          <History size={19} strokeWidth={2} />
          History
          {!!history?.length && (
            <span className="ml-auto rounded-full bg-[#F6EFE6] px-2 py-0.5 text-xs font-semibold text-warm-gray">
              {history.length}
            </span>
          )}
        </Link>
      </nav>

      <p className="mt-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-warm-gray">
        AI tools
      </p>
      <nav className="mt-2 flex flex-col gap-1">
        {TOOLS.map(({ href, label, icon: Icon }) => (
          <Link key={label} href={href} className={itemClass(href)}>
            <Icon size={19} strokeWidth={2} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-2xl border border-line p-3">
        <Link href="/profile" className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F6EFE6] text-sm font-bold text-ink">
            {user?.name?.charAt(0)?.toUpperCase() ?? "?"}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-ink">
              {user?.name ?? "..."}
            </span>
            <span className="block truncate text-xs text-warm-gray">
              {user?.email ?? ""}
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => logout()}
          disabled={isPending}
          aria-label="Log out"
          className="rounded-lg p-1.5 text-warm-gray transition-colors hover:bg-[#F6EFE6] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}