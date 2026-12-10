import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  href?: string | null;
  className?: string;
}

const sizes = {
  sm: { height: 36, sub: "text-xs" },
  md: { height: 44, sub: "text-sm" },
  lg: { height: 56, sub: "text-sm" },
};

export function Logo({
  size = "md",
  showSubtitle = false,
  href = "/",
  className,
}: LogoProps) {
  const s = sizes[size];

  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/3hk-logo.png"
        alt="3 Hong Kong"
        width={Math.round(s.height * 0.8)}
        height={s.height}
        className="shrink-0 object-contain"
      />
      {showSubtitle && (
        <span className={cn("text-muted font-medium hidden sm:block", s.sub)}>
          Intelligence Route
        </span>
      )}
    </div>
  );

  if (href !== null && href !== undefined) {
    return (
      <Link href={href} className="inline-flex hover:opacity-80 transition-opacity">
        {content}
      </Link>
    );
  }

  return content;
}
