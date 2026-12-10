"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, CreditCard, Key, LayoutDashboard, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/keys", label: "API Keys", icon: Key },
  { href: "/dashboard/activity", label: "Activity", icon: Activity },
  { href: "/dashboard/credits", label: "Credits", icon: CreditCard },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-border bg-surface min-h-[calc(100vh-72px)] p-4 hidden md:block">
      <p className="text-xs font-medium text-muted uppercase tracking-wider mb-4 px-3">Dashboard</p>
      <nav className="space-y-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-[10px] text-sm transition-colors",
                active
                  ? "bg-accent-surface text-accent font-medium"
                  : "text-muted-dark hover:text-foreground hover:bg-surface-elevated"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
