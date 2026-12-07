import { applications, products } from "../content/site";
import { Button, Card, Container, Section } from "../components/Ui";
import { PageHeader } from "../components/PageHeader";
import { Icon } from "../components/Icons";
import { Cta } from "../components/Cta";
import { usePageMeta } from "../lib/usePageMeta";

export default function Applications() {
  usePageMeta(
    "Applications",
    "Composite covers and drainage specified across water, highways, power and telecom, industry, rail and ports.",
  );

  return (
    <>
      <PageHeader
        eyebrow="Applications"
        title="The duty decides the detail"
        body="Load class, resin system, locking and frame fixing are chosen from what sits above and below the cover. These are the six settings our ranges are detailed for."
      />

      <Section>
        <Container>
          <div className="space-y-5">
            {applications.map((a, i) => (
              <Card key={a.slug} id={a.slug} className="scroll-mt-24 p-6 sm:p-8">
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <span className="font-mono text-sm font-semibold text-signal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-2 text-2xl font-semibold">{a.title}</h2>
                    <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">{a.body}</p>
                  </div>
                  <div className="lg:col-span-5">
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                      Typical locations
                    </h3>
                    <ul className="mt-4 grid gap-2.5">
                      {a.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-sm">
                          <Icon.check className="mt-0.5 size-4 shrink-0 text-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold">Matching product to setting</h2>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">
                Each range lists the settings it is normally specified for. If your case is not listed, it is
                usually still covered — ask.
              </p>
            </div>
            <Button to="/products" variant="secondary" withArrow>
              All products
            </Button>
          </div>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {products.map((p) => (
              <li key={p.slug} className="bg-surface p-5">
                <h3 className="text-[1.02rem] font-semibold">{p.name}</h3>
                <p className="mt-1.5 text-sm text-muted">{p.applications.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Cta />
    </>
  );
}
