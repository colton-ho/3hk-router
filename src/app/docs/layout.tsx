import Link from "next/link";
import { DemoBanner } from "@/components/ui/demo-banner";

const docLinks = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/quickstart", label: "Quickstart" },
  { href: "/docs/api", label: "API Reference" },
  { href: "/docs/routing", label: "Provider Routing" },
  { href: "/docs/sdks", label: "SDKs" },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoBanner />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 flex gap-12">
        <aside className="w-48 shrink-0 hidden lg:block">
          <p className="text-xs font-medium text-muted uppercase tracking-wider mb-4">Documentation</p>
          <nav className="space-y-1 sticky top-24">
            {docLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-lg hover:bg-surface-elevated transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>
        <article className="flex-1 max-w-3xl prose-docs">{children}</article>
      </div>
    </>
  );
}
