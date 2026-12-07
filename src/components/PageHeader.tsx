import type { ReactNode } from "react";
import { Container, Eyebrow } from "./Ui";

export function PageHeader({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-40" />
      <Container className="relative py-14 sm:py-18">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-[2.9rem]">{title}</h1>
          {body ? <p className="mt-5 text-lg leading-relaxed text-muted">{body}</p> : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
