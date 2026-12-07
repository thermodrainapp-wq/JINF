import { Button, Container, Section } from "../components/Ui";
import { usePageMeta } from "../lib/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found");

  return (
    <Section className="py-24 sm:py-32">
      <Container>
        <div className="max-w-xl">
          <p className="font-mono text-sm font-semibold text-signal">404</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">That page is not here</h1>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
            The link may be out of date. The product ranges and datasheets are all reachable from the pages
            below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/" withArrow>
              Back to home
            </Button>
            <Button to="/products" variant="secondary">
              Product ranges
            </Button>
            <Button to="/contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
