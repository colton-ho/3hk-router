import Link from "next/link";
import { Logo } from "@/components/brand/logo";

const footerLinks = {
  Product: [
    { label: "Models", href: "/models" },
    { label: "Intelligence Route", href: "/intelligence-route" },
    { label: "Pricing", href: "/pricing" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Developers: [
    { label: "Documentation", href: "/docs" },
    { label: "API Reference", href: "/docs/api" },
    { label: "Quickstart", href: "/docs/quickstart" },
    { label: "Routing", href: "/docs/routing" },
  ],
  Company: [
    { label: "About 3HK", href: "https://www.three.com.hk" },
    { label: "Support", href: "mailto:support@three.com.hk" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Logo size="sm" href="/" className="mb-4" />
            <p className="text-sm text-muted leading-relaxed">
              3 Hong Kong Intelligence Route — a concept demo interface for LLM routing.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground mb-3">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">© 2026 Hutchison Telecom. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-success" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
