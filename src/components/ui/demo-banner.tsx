import { cn } from "@/lib/utils";

interface DemoBannerProps {
  className?: string;
}

/**
 * Understated but visible notice that the surrounding UI is a concept demo.
 * Rendered at the top of the home, docs, dashboard and pricing surfaces.
 */
export function DemoBanner({ className }: DemoBannerProps) {
  return (
    <div
      role="note"
      className={cn(
        "border-b border-accent/20 bg-accent-surface px-4 py-2.5 text-center text-xs font-medium text-accent",
        className
      )}
    >
      Concept demo — sample data only. No live API or payments.
    </div>
  );
}
