import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface p-6 shadow-sm",
        hover && "transition-all duration-200 hover:border-accent/40 hover:shadow-md cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
