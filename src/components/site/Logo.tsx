import logoFullLight from "@/assets/logo-full-light.png";
import logoFull from "@/assets/logo-full.png";
import { cn } from "@/lib/utils";

/**
 * Confidous logo — always the original artwork (emblem + wordmark), never
 * re-typeset. The "dark" tone uses a variant where only the wordmark pixels
 * are turned white so it reads on navy; the emblem is untouched.
 */
export function Logo({
  tone = "dark",
  size = "md",
  className,
}: {
  /** "dark" = for navy backgrounds, "light" = original navy wordmark */
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const h = { sm: "h-10", md: "h-14", lg: "h-20" }[size];
  return (
    <img
      src={tone === "dark" ? logoFullLight : logoFull}
      alt="Confidous"
      className={cn("w-auto select-none", h, className)}
      draggable={false}
    />
  );
}

/** Full brand lockup as supplied, for light backgrounds. */
export function LogoLockup({ className }: { className?: string }) {
  return <img src={logoFull} alt="Confidous — AI Business Transformation" className={className} />;
}
