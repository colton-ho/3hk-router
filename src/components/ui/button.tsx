import { cn } from "@/lib/utils";
import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactElement,
} from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  /** Render the styling onto a single child element (e.g. a Next.js Link) instead of a <button>. */
  asChild?: boolean;
}

const variants = {
  primary: "bg-accent text-white hover:bg-accent-hover shadow-sm",
  secondary: "bg-surface text-foreground hover:bg-surface-elevated border border-border",
  ghost: "text-muted-dark hover:text-foreground hover:bg-surface-elevated",
  outline: "border border-border text-foreground hover:bg-surface-elevated bg-surface",
  danger: "bg-danger/10 text-danger hover:bg-danger/20 border border-danger/30",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-[10px]",
  md: "px-4 py-2 text-sm rounded-[10px]",
  lg: "px-6 py-3 text-base rounded-[10px]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    const computedClassName = cn(
      "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
      variants[variant],
      sizes[size],
      className
    );

    // Minimal slot implementation: avoid <a><button> by styling the child directly.
    if (asChild && isValidElement(children)) {
      const child = children as ReactElement<Record<string, unknown>>;
      return cloneElement(child, {
        ...props,
        className: cn(computedClassName, child.props.className as string | undefined),
        ref,
      });
    }

    return (
      <button ref={ref} className={computedClassName} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
