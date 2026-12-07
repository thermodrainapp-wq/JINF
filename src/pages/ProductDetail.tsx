import { Link, useParams } from "react-router-dom";
import { products } from "../content/site";
import { Badge, Button, Card, Container, Section } from "../components/Ui";
import { ProductArt } from "../components/Art";
import { Icon } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { Cta } from "../components/Cta";
import { usePageMeta } from "../lib/usePageMeta";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  usePageMeta(product ? product.name : "Product not found", product?.summary);

  if (!product) return <NotFound />;

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);
  const fallback = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const suggestions = related.length ? related : fallback;

  return (
    <>
      <Section className="pt-10 pb-0 sm:pt-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link to="/products" className="hover:text-ink">
                  Products
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-medium text-ink" aria-current="page">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge tone="signal">{product.category}</Badge>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{product.name}</h1>
              <p className="mt-3 text-lg font-medium text-signal">{product.tagline}</p>
              <p className="mt-5 text-[1.02rem] leading-relaxed text-muted">{product.summary}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/contact" size="lg" withArrow>
                  Request a quote
                </Button>
                <Button to="/resources" size="lg" variant="secondary">
                  Datasheets
                </Button>
              </div>

              <ul className="mt-8 flex flex-wrap gap-2">
                {product.applications.map((a) => (
                  <li key={a} className="rounded-full bg-surface-3 px-3 py-1.5 text-xs font-medium text-muted">
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <Card className="flex items-center justify-center bg-surface-2/60 p-8">
                <ProductArt art={product.art} className="w-full max-w-md" />
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold">Features</h2>
              <ul className="mt-6 space-y-3.5">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.98rem] leading-relaxed">
                    <Icon.check className="mt-1 size-4.5 shrink-0 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold">Specification</h2>
              <Card className="mt-6 overflow-hidden">
                <dl className="divide-y divide-line">
                  {product.specs.map((s) => (
                    <div key={s.label} className="grid grid-cols-5 gap-3 px-4 py-3.5">
                      <dt className="col-span-2 text-sm font-medium text-muted">{s.label}</dt>
                      <dd className="col-span-3 text-sm font-medium">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Indicative data. Confirm against the issued drawing and test report for your project.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <h2 className="text-2xl font-semibold">
            {related.length ? `More in ${product.category}` : "Other ranges"}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </ul>
        </Container>
      </Section>

      <Cta />
    </>
  );
}
