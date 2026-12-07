import { comparison, pillars } from "../content/site";
import { Card, Container, Section, SectionHeading } from "../components/Ui";
import { PageHeader } from "../components/PageHeader";
import { Icon } from "../components/Icons";
import { Cta } from "../components/Cta";
import { usePageMeta } from "../lib/usePageMeta";
import { cn } from "../lib/cn";

export default function WhyComposite() {
  usePageMeta(
    "Why composite",
    "Composite versus grey and ductile iron access covers: weight, corrosion, conductivity, scrap value and where iron still wins.",
  );

  return (
    <>
      <PageHeader
        eyebrow="Composite vs iron"
        title="What the material actually changes"
        body="Composite is not better at everything. It is better at the things that make covers fail in service — and worse at two things worth knowing before you specify it."
      />

      <Section>
        <Container>
          <SectionHeading eyebrow="Property by property" title="The comparison in full" body={comparison.intro} />

          {/* Table on wide screens */}
          <div className="mt-10 hidden overflow-hidden rounded-xl border border-line md:block">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Composite compared with grey and ductile iron access covers</caption>
              <thead className="bg-surface-2">
                <tr>
                  {comparison.columns.map((c) => (
                    <th key={c} scope="col" className="px-5 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparison.rows.map((r) => (
                  <tr key={r.property} className="bg-surface">
                    <th scope="row" className="px-5 py-4 align-top font-semibold">
                      {r.property}
                    </th>
                    <td
                      className={cn(
                        "px-5 py-4 align-top",
                        r.favours === "iron" ? "font-medium text-ink" : "text-muted",
                      )}
                    >
                      <span className="flex gap-2">
                        {r.favours === "iron" ? <Icon.check className="mt-0.5 size-4 shrink-0 text-signal" /> : null}
                        {r.iron}
                      </span>
                    </td>
                    <td
                      className={cn(
                        "px-5 py-4 align-top",
                        r.favours === "composite" ? "font-medium text-ink" : "text-muted",
                      )}
                    >
                      <span className="flex gap-2">
                        {r.favours === "composite" ? (
                          <Icon.check className="mt-0.5 size-4 shrink-0 text-accent" />
                        ) : null}
                        {r.composite}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Stacked cards on narrow screens */}
          <ul className="mt-8 space-y-4 md:hidden">
            {comparison.rows.map((r) => (
              <Card as="li" key={r.property} className="p-5">
                <h3 className="font-semibold">{r.property}</h3>
                <dl className="mt-3 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.1em] text-muted uppercase">Iron</dt>
                    <dd className={cn("mt-1", r.favours === "iron" ? "font-medium" : "text-muted")}>{r.iron}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.1em] text-muted uppercase">Composite</dt>
                    <dd className={cn("mt-1", r.favours === "composite" ? "font-medium" : "text-muted")}>
                      {r.composite}
                    </dd>
                  </div>
                </dl>
              </Card>
            ))}
          </ul>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            Where a row favours iron, say so at design stage: allow frame tolerance for thermal movement, and
            specify a class with margin where dropped impact loads are likely, such as a scrap yard or a steel
            stockholder's floor.
          </p>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHeading eyebrow="In short" title="The six properties that carry the decision" align="center" />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => {
              const Glyph = Icon[p.icon];
              return (
                <Card as="li" key={p.title} className="p-6">
                  <span className="inline-flex rounded-lg bg-accent-soft p-2.5 text-accent">
                    <Glyph className="size-5" />
                  </span>
                  <h3 className="mt-4 text-[1.05rem] font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </Card>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Cta title="Send us the detail you are unsure about." body="Load class, chemical duty, frame fixing or a tricky opening — we would rather answer it now than replace it later." />
    </>
  );
}
