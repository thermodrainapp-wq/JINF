import { heroStats, pillars, process, site } from "../content/site";
import { Card, Container, Prose, Section, SectionHeading, Stat } from "../components/Ui";
import { PageHeader } from "../components/PageHeader";
import { Icon } from "../components/Icons";
import { Cta } from "../components/Cta";
import { usePageMeta } from "../lib/usePageMeta";

export default function About() {
  usePageMeta("About", `About ${site.name} — composite access cover and drainage manufacturing.`);

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="We make one kind of thing, and we make it properly"
        body="Thermodrain moulds composite access covers, gratings and drainage systems. Not a catalogue reseller — the tooling, the compound and the load testing are ours."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Prose className="text-[1.05rem]">
                <p>
                  {/* TODO (owner): replace this narrative with your real company history. */}
                  Composite access covers exist because iron ones keep failing in predictable ways. They seize into
                  their frames, they polish smooth underfoot, they conduct, and in too many places they are worth
                  more as scrap than as infrastructure — so they vanish, and what is left is an open shaft in a
                  footway.
                </p>
                <p>
                  Our answer is narrow on purpose. We mould covers, gratings, channels and chambers from
                  glass-reinforced thermoset compound, and we do not spread into products where that material has
                  no advantage. That focus is why we can talk about resin selection and load-test behaviour rather
                  than reading a datasheet back to you.
                </p>
                <p>
                  The part we care most about is the part most suppliers skip: the frame detail and the bedding.
                  A good cover badly bedded is a bad cover. Every order ships with the installation detail, and
                  every project gets a named contact who will answer the phone when the site team calls from the
                  trench.
                </p>
              </Prose>
            </div>
            <div className="lg:col-span-5">
              <Card className="p-6">
                <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">At a glance</h2>
                <div className="mt-6 grid gap-6">
                  {heroStats.map((s) => (
                    <Stat key={s.label} {...s} />
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="Principles, not slogans"
            body="Four commitments you can hold us to on any order."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: "check" as const,
                title: "A dated lead time, not a range",
                body: "Every quotation carries a date. If the date moves, you hear it from us before it passes, not after.",
              },
              {
                icon: "doc" as const,
                title: "Test reports on request, always",
                body: "If we declare a load class, you can have the report behind it. A claim without a report is marketing.",
              },
              {
                icon: "ruler" as const,
                title: "Honest about fit",
                body: "Where iron or concrete is the better answer for your duty, we will say so rather than sell you a cover that will disappoint.",
              },
              {
                icon: "phone" as const,
                title: "One named contact",
                body: "The person who quoted the job is the person who answers about it on site. No ticket queue.",
              },
            ].map((item) => {
              const Glyph = Icon[item.icon];
              return (
                <Card as="li" key={item.title} className="flex gap-4 p-6">
                  <span className="inline-flex h-fit rounded-lg bg-signal-soft p-2.5 text-signal-strong">
                    <Glyph className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-[1.05rem] font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                </Card>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Manufacturing" title="Six steps, in-house" align="center" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {process.map((s) => (
              <li key={s.step} className="bg-surface p-6">
                <span className="font-mono text-sm font-semibold text-signal">{s.step}</span>
                <h3 className="mt-2 text-[1.05rem] font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {pillars.slice(0, 3).map((p) => (
              <Card as="li" key={p.title} className="p-6">
                <h3 className="text-[1.02rem] font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </Card>
            ))}
          </ul>
        </Container>
      </Section>

      <Cta />
    </>
  );
}
