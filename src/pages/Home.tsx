import { Link } from "react-router-dom";
import {
  applications,
  comparison,
  faqs,
  hero,
  heroStats,
  pillars,
  process,
  products,
} from "../content/site";
import { Button, Card, Container, Section, SectionHeading, Stat } from "../components/Ui";
import { HeroArt } from "../components/Art";
import { Icon } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { Accordion } from "../components/Accordion";
import { Cta } from "../components/Cta";
import { usePageMeta } from "../lib/usePageMeta";
import { cn } from "../lib/cn";

export default function Home() {
  usePageMeta("", undefined);

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-50" />
        <Container className="relative">
          <div className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-28">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-signal" />
                {hero.eyebrow}
              </p>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to={hero.primary.to} size="lg" withArrow>
                  {hero.primary.label}
                </Button>
                <Button to={hero.secondary.to} size="lg" variant="secondary">
                  {hero.secondary.label}
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[24rem] lg:max-w-none">
                <HeroArt className="w-full" />
              </div>
            </div>
          </div>

          <div className="grid gap-6 border-t border-line py-10 sm:grid-cols-2 lg:grid-cols-4">
            {heroStats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------- pillars */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Why it is specified"
            title="Six material properties that decide the specification"
            body="A cover is chosen on what it is made of as much as on what it costs. These are the properties that put composite in the specification instead of iron."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => {
              const Glyph = Icon[p.icon];
              return (
                <Card as="li" key={p.title} interactive className="p-6">
                  <span className="inline-flex rounded-lg bg-signal-soft p-2.5 text-signal-strong">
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

      {/* ------------------------------------------------------------ products */}
      <Section tone="muted">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Product ranges"
              title="Covers, gratings, channels and chambers"
              body="Eight standard ranges, all moulded from the same compound family, so a site can be detailed from one supplier and one set of tolerances."
            />
            <Button to="/products" variant="secondary" withArrow>
              All products
            </Button>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </ul>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- comparison */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Composite vs iron"
                title="An honest comparison, including where iron wins"
                body={comparison.intro}
              />
              <Button to="/why-composite" variant="secondary" className="mt-7" withArrow>
                Read the full comparison
              </Button>
            </div>
            <div className="lg:col-span-7">
              <Card className="overflow-hidden">
                <ul className="divide-y divide-line">
                  {comparison.rows.slice(0, 5).map((row) => (
                    <li key={row.property} className="grid gap-1 p-4 sm:grid-cols-12 sm:items-center sm:gap-4">
                      <span className="text-sm font-semibold sm:col-span-4">{row.property}</span>
                      <span className="text-sm text-muted sm:col-span-4">{row.iron}</span>
                      <span
                        className={cn(
                          "flex items-start gap-1.5 text-sm sm:col-span-4",
                          row.favours === "composite" ? "font-medium text-ink" : "text-muted",
                        )}
                      >
                        {row.favours === "composite" ? (
                          <Icon.check className="mt-0.5 size-4 shrink-0 text-accent" />
                        ) : null}
                        {row.composite}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* -------------------------------------------------------- applications */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Where it goes"
            title="Specified across six sectors"
            body="The same cover faces very different duties depending on what is above and below it. These are the settings the ranges are detailed for."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {applications.map((a) => (
              <Card as="li" key={a.slug} interactive className="flex flex-col p-6">
                <h3 className="text-[1.05rem] font-semibold">{a.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{a.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {a.points.slice(0, 3).map((pt) => (
                    <li key={pt} className="rounded-full bg-surface-3 px-2.5 py-1 text-[0.72rem] font-medium text-muted">
                      {pt}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </ul>
          <div className="mt-10">
            <Button to="/applications" variant="secondary" withArrow>
              Explore applications
            </Button>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- process */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="How an order runs"
            title="From a dimension on a drawing to a matched set on site"
            align="center"
          />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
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

      {/* ----------------------------------------------------------------- faq */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Questions we get" title="Before you specify" />
              <p className="mt-5 text-sm text-muted">
                Not answered here?{" "}
                <Link to="/contact" className="font-semibold text-signal hover:underline">
                  Ask us directly
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faqs.slice(0, 5)} />
              <Button to="/resources" variant="ghost" className="mt-6 -ml-4" withArrow>
                All questions and downloads
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Cta />
    </>
  );
}
