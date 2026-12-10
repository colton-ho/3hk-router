"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/models", label: "Models" },
  { href: "/intelligence-route", label: "Intelligence Route" },
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-10">
          <Logo size="sm" showSubtitle />

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm rounded-[10px] transition-colors font-medium",
                  pathname.startsWith(link.href)
                    ? "text-accent bg-accent-surface"
                    : "text-muted-dark hover:text-foreground hover:bg-surface-elevated"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild variant="ghost" size="sm"><Link href="/dashboard">Dashboard</Link></Button>
          <Button asChild variant="outline" size="sm"><Link href="/login">登入</Link></Button>
          <Button asChild size="sm"><Link href="/signup">Get API Key</Link></Button>
        </div>

        <button
          className="md:hidden p-2 text-muted-dark hover:text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-3 py-2 text-sm text-muted-dark hover:text-foreground rounded-[10px]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <Button asChild variant="secondary" className="w-full">
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>Dashboard</Link>
            </Button>
            <Button asChild className="w-full">
              <Link href="/signup" onClick={() => setMobileOpen(false)}>Get API Key</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
