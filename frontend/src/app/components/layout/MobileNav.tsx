"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ScanSearch, MessagesSquare, History } from "lucide-react";

const ITEMS = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/analyze", label: "Analyze", icon: ScanSearch },
  { href: "/interview", label: "Interview", icon: MessagesSquare },
  { href: "/history", label: "History", icon: History },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 rounded-full border border-line bg-white p-1.5 shadow-lg md:hidden">
      {ITEMS.map(({ href, label, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          className={`flex flex-col items-center gap-0.5 rounded-full py-1.5 text-[11px] font-medium ${
            pathname === href ? "bg-[#F6EFE6] text-ink" : "text-warm-gray"
          }`}
        >
          <Icon size={19} />
          {label}
        </Link>
      ))}
    </nav>
  );
}