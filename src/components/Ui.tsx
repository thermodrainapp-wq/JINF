import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { Icon } from "./Icons";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[76rem] px-5 sm:px-7 lg:px-10", className)}>{children}</div>;
}

export function Section({
  children,
  className,
  id,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "default" | "muted" | "brand";
}) {
  const tones = {
    default: "",
    muted: "bg-surface-2/60 border-y border-line",
    brand: "bg-brand text-on-brand dark:bg-surface-2 dark:text-ink",
  };
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", tones[tone], className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2.5 text-[0.7rem] font-semibold tracking-[0.16em] text-signal uppercase">
      <span aria-hidden className="h-px w-7 bg-signal" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        align === "center" ? (
          <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.16em] text-signal uppercase">{eyebrow}</p>
        ) : (
          <Eyebrow>{eyebrow}</Eyebrow>
        )
      ) : null}
      <h2 className="text-balance text-3xl font-semibold sm:text-4xl">{title}</h2>
      {body ? <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">{body}</p> : null}
    </div>
  );
}

type ButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "onBrand";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  withArrow?: boolean;
};

export function Button({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled,
  withArrow,
}: ButtonProps) {
  const styles = cn(
    "group inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition",
    "disabled:cursor-not-allowed disabled:opacity-55",
    size === "lg" ? "px-6 py-3.5 text-[0.98rem]" : "px-4.5 py-2.5 text-[0.9rem]",
    variant === "primary" && "bg-signal text-white shadow-sm hover:bg-signal-strong hover:shadow",
    variant === "secondary" &&
      "border border-line bg-surface text-ink hover:border-brand hover:bg-surface-2",
    variant === "ghost" && "text-ink hover:bg-surface-2",
    variant === "onBrand" &&
      "bg-on-brand/95 text-brand hover:bg-on-brand dark:border dark:border-line dark:bg-surface dark:text-ink dark:hover:bg-surface-3",
    className,
  );

  const inner = (
    <>
      {children}
      {withArrow ? (
        <Icon.arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
      ) : null}
    </>
  );

  if (to) return <Link to={to} className={styles}>{inner}</Link>;
  if (href)
    return (
      <a href={href} className={styles}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {inner}
    </button>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "signal" | "accent" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide uppercase",
        tone === "neutral" && "bg-surface-3 text-muted",
        tone === "signal" && "bg-signal-soft text-signal-strong",
        tone === "accent" && "bg-accent-soft text-accent",
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className,
  as: As = "div",
  interactive,
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  interactive?: boolean;
  id?: string;
}) {
  return (
    <As
      id={id}
      className={cn(
        "rounded-xl border border-line bg-surface",
        interactive && "transition hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-lg hover:shadow-black/5",
        className,
      )}
    >
      {children}
    </As>
  );
}

export function Stat({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="border-l-2 border-signal/70 pl-4">
      <div className="text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{value}</div>
      <div className="mt-1 text-sm font-medium">{label}</div>
      {note ? <div className="mt-0.5 text-xs text-muted">{note}</div> : null}
    </div>
  );
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("space-y-4 text-[1.02rem] leading-relaxed text-muted", className)}>{children}</div>;
}
