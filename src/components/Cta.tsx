import { Button, Container } from "./Ui";

export function Cta({
  title = "Send us the opening, we will send back the cover.",
  body = "A clear-opening dimension and the position in the road or floor is enough for a firm quotation with a dated lead time.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-brand text-on-brand dark:bg-surface-2 dark:text-ink">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
      <Container className="relative py-16 sm:py-20">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed opacity-85 dark:text-muted dark:opacity-100">{body}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button to="/contact" size="lg" withArrow>
              Request a quote
            </Button>
            <Button to="/products" size="lg" variant="onBrand">
              Browse products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
