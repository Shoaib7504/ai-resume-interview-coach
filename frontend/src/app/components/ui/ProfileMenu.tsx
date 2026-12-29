"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  History,
  LayoutDashboard,
  LogOut,
  MessagesSquare,
  ScanSearch,
  UserCog,
} from "lucide-react";
import type { User } from "../../../../types/auth";
import { useLogout } from "../../hooks/useAuth";

const SHORTCUTS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyze", label: "Analyze Resume", icon: ScanSearch },
  { href: "/interview", label: "Interview Practice", icon: MessagesSquare },
  { href: "/history", label: "Analysis History", icon: History },
  { href: "/profile", label: "Profile & Settings", icon: UserCog },
];

export default function ProfileMenu({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { mutate: logout, isPending } = useLogout();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const initial = user.name?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex cursor-pointer items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-3 text-left transition hover:border-navy/30 hover:bg-[#E9EEF5]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        {user.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatar}
            alt=""
            width={30}
            height={30}
            className="h-7.5 w-7.5 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-7.5 w-7.5 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
            {initial}
          </span>
        )}
        <span className="hidden max-w-[120px] truncate text-sm font-semibold text-ink sm:inline">
          {user.name}
        </span>
        <ChevronDown
          size={15}
          className={`text-warm-gray transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Profile menu"
          className="absolute right-0 z-50 mt-2 w-72 origin-top-right rounded-2xl border border-line bg-white p-2 shadow-lg"
        >
          <div className="flex items-center gap-3 rounded-xl bg-cream p-3">
            {user.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatar}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                {initial}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-ink">{user.name}</p>
              <p className="truncate text-xs text-warm-gray">{user.email}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#E9EEF5] px-2 py-0.5 text-[11px] font-semibold text-navy">
                  {user.targetRole || "No target role"}
                </span>
                <span className="rounded-full border border-line bg-white px-2 py-0.5 text-[11px] font-medium text-warm-gray">
                  {user.googleId ? "Google" : "Email"}
                </span>
              </div>
            </div>
          </div>

          <div className="my-2 flex flex-col gap-0.5">
            {SHORTCUTS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-[#E9EEF5]"
              >
                <Icon size={16} className="text-navy" />
                {label}
              </Link>
            ))}
          </div>

          <div className="border-t border-line pt-1.5">
            <button
              type="button"
              role="menuitem"
              disabled={isPending}
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
            >
              <LogOut size={16} />
              {isPending ? "Logging out..." : "Log out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
