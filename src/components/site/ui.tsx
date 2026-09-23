import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Buttons                                                              */
/* ------------------------------------------------------------------ */

type Variant =
  | "primary" // Flare bg, Night text
  | "night" // Night bg, Bone text
  | "outline-dark" // Bone outline on dark
  | "outline-light" // Night outline on light
  | "lilac"
  | "bone"; // Bone bg, Night text

const variants: Record<Variant, string> = {
  primary: "bg-flare text-white hover:bg-[#3b6fe8]",
  night: "bg-night text-bone hover:bg-graphite",
  "outline-dark": "border border-bone/40 text-bone hover:bg-bone/10",
  "outline-light": "border border-night/40 text-night hover:bg-night/5",
  lilac: "bg-lilac text-night hover:bg-[#5fe0ee]",
  bone: "bg-bone text-night hover:bg-white",
};

const sizes = {
  sm: "px-4 py-2 text-[13px] gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3.5 text-[15px] gap-2.5",
};

type ButtonBase = {
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

const base =
  "group inline-flex items-center justify-center rounded-full font-medium transition-[background-color,transform,box-shadow] whitespace-nowrap hover:-translate-y-px active:translate-y-0";
const arrowCls = "w-4 h-4 transition-transform duration-300 group-hover:translate-x-1";

type LooseLink = {
  to: string;
  params?: Record<string, string>;
  search?: Record<string, unknown>;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow,
  icon,
  className,
  children,
  ...rest
}: ButtonBase & LooseLink) {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Link className={cn(base, variants[variant], sizes[size], className)} {...(rest as any)}>
      {icon}
      {children}
      {arrow && <ArrowRight className={arrowCls} />}
    </Link>
  );
}

export function ButtonA({
  variant = "primary",
  size = "md",
  arrow,
  icon,
  className,
  children,
  ...rest
}: ButtonBase & ComponentProps<"a">) {
  return (
    <a className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {icon}
      {children}
      {arrow && <ArrowRight className={arrowCls} />}
    </a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  arrow,
  icon,
  className,
  children,
  ...rest
}: ButtonBase & ComponentProps<"button">) {
  return (
    <button
      className={cn(
        base,
        variants[variant],
        sizes[size],
        className,
        "disabled:opacity-40 disabled:cursor-not-allowed",
      )}
      {...rest}
    >
      {icon}
      {children}
      {arrow && <ArrowRight className={arrowCls} />}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Text links / eyebrows / headings                                     */
/* ------------------------------------------------------------------ */

export function TextLink({
  tone = "light",
  className,
  children,
  ...rest
}: { tone?: "light" | "dark" | "flare"; className?: string; children: ReactNode } & LooseLink) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium border-b pb-0.5 transition-colors",
        tone === "light" && "text-night border-flare hover:text-flare",
        tone === "dark" && "text-bone border-lilac hover:text-lilac",
        tone === "flare" && "text-lilac border-lilac hover:text-bone",
        className,
      )}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      {...(rest as any)}
    >
      {children}
      <ArrowRight className="w-3.5 h-3.5" />
    </Link>
  );
}

export function Eyebrow({
  n,
  children,
  tone = "light",
  className,
}: {
  n?: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2",
        tone === "light" ? "text-night" : "text-lilac",
        className,
      )}
    >
      {tone === "light" && <span className="w-1.5 h-1.5 rounded-full bg-flare" />}
      {n && <span className={tone === "light" ? "text-flare" : "text-lilac"}>{n} —</span>}
      {children}
    </span>
  );
}

export function SectionHead({
  n,
  eyebrow,
  title,
  right,
  tone = "light",
  className,
}: {
  n?: string;
  eyebrow: string;
  title: ReactNode;
  right?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div data-reveal className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        <Eyebrow n={n} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2
          className={cn(
            "mt-3 text-[32px] sm:text-[40px] lg:text-[44px]",
            tone === "dark" ? "text-bone" : "text-night",
          )}
        >
          {title}
        </h2>
      </div>
      {right && (
        <div className={cn("eyebrow", tone === "dark" ? "text-muted-dark" : "text-muted-light")}>
          {right}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small bits                                                           */
/* ------------------------------------------------------------------ */

export function Chip({
  children,
  tone = "haze",
  className,
}: {
  children: ReactNode;
  tone?: "haze" | "outline" | "night" | "lilac" | "outline-dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        tone === "haze" && "bg-haze text-night",
        tone === "outline" && "border border-line text-night",
        tone === "outline-dark" && "border border-line-dark text-bone",
        tone === "night" && "bg-night text-bone",
        tone === "lilac" && "bg-lilac text-night",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function CheckItem({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <li
      className={cn(
        "flex items-start gap-2.5 text-sm",
        tone === "dark" ? "text-bone/85" : "text-night/85",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
          tone === "dark" ? "border-bone/50" : "border-flare",
        )}
      >
        <Check
          className={cn("h-2.5 w-2.5", tone === "dark" ? "text-bone" : "text-flare")}
          strokeWidth={3}
        />
      </span>
      {children}
    </li>
  );
}

export function Hand({
  children,
  className,
  tone = "lilac",
}: {
  children: ReactNode;
  className?: string;
  tone?: "lilac" | "night" | "flare";
}) {
  return (
    <span
      className={cn(
        "font-hand leading-[0.95] whitespace-pre-line",
        tone === "lilac" && "text-lilac",
        tone === "night" && "text-night",
        tone === "flare" && "text-flare",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Avatar({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block overflow-hidden rounded-full bg-haze ring-2 ring-night",
        className,
      )}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </span>
  );
}
