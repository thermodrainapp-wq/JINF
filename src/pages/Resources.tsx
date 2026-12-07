import { faqs, process, resources } from "../content/site";
import { Badge, Card, Container, Section, SectionHeading } from "../components/Ui";
import { PageHeader } from "../components/PageHeader";
import { Accordion } from "../components/Accordion";
import { Icon } from "../components/Icons";
import { Cta } from "../components/Cta";
import { usePageMeta } from "../lib/usePageMeta";

export default function Resources() {
  usePageMeta(
    "Resources",
    "Datasheets, installation details, load class guidance, CAD blocks and specification clause text.",
  );

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Everything you need to draw it and specify it"
        body="Documents for the drawing office and the site team. Ask if the format you need is not here."
      />

      <Section>
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r) => (
              <Card as="li" key={r.title} interactive className="p-5">
                <a href={r.href} className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex rounded-lg bg-brand-soft p-2.5 text-brand">
                      <Icon.doc className="size-5" />
                    </span>
                    <Badge tone="neutral">{r.kind}</Badge>
                  </div>
                  <h2 className="mt-4 text-[1.05rem] font-semibold">{r.title}</h2>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{r.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-signal">
                    Download
                    <Icon.arrow className="size-4" />
                  </span>
                </a>
              </Card>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted">
            {/* TODO (owner): wire these to real files in /public and update hrefs in src/content/site.ts */}
            Download links are placeholders until the document pack is attached.
          </p>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHeading eyebrow="Order process" title="What happens after you send a dimension" />
          <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {process.map((s) => (
              <li key={s.step} className="bg-surface p-6">
                <span className="font-mono text-sm font-semibold text-signal">{s.step}</span>
                <h3 className="mt-2 text-[1.05rem] font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="FAQ" title="Questions, answered properly" />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faqs} />
            </div>
          </div>
        </Container>
      </Section>

      <Cta />
    </>
  );
}
