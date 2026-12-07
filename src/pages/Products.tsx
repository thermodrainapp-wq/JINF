import { useMemo, useState } from "react";
import { categories, products } from "../content/site";
import { Container, Section } from "../components/Ui";
import { PageHeader } from "../components/PageHeader";
import { ProductCard } from "../components/ProductCard";
import { Cta } from "../components/Cta";
import { usePageMeta } from "../lib/usePageMeta";
import { cn } from "../lib/cn";

export default function Products() {
  usePageMeta(
    "Products",
    "FRP and SMC composite manhole covers, gratings, channel drains and chamber enclosures, A15 to F900.",
  );
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const shown = useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [active],
  );

  return (
    <>
      <PageHeader
        eyebrow="Product ranges"
        title="Covers, gratings, channels and chambers"
        body="Every range is moulded from the same thermoset compound family. Dimensions below are the standard tool range; non-standard openings are routine, not an exception."
      />

      <Section className="pt-10 sm:pt-12">
        <Container>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter products by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  active === c
                    ? "border-brand bg-brand text-on-brand"
                    : "border-line bg-surface text-muted hover:border-brand/50 hover:text-ink",
                )}
              >
                {c}
                <span className="ml-1.5 text-xs opacity-70">
                  {c === "All" ? products.length : products.filter((p) => p.category === c).length}
                </span>
              </button>
            ))}
          </div>

          <p aria-live="polite" className="mt-5 text-sm text-muted">
            Showing {shown.length} of {products.length} ranges
          </p>

          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </ul>
        </Container>
      </Section>

      <Cta title="Not sure which class or size you need?" body="Send the opening dimension and a photo of the location. We will tell you the class, the frame detail and the price." />
    </>
  );
}
