import { Link } from "react-router-dom";
import type { Product } from "../content/site";
import { Badge, Card } from "./Ui";
import { ProductArt } from "./Art";
import { Icon } from "./Icons";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card as="li" interactive className="group flex flex-col overflow-hidden">
      <Link to={`/products/${product.slug}`} className="flex h-full flex-col">
        <div className="flex items-center justify-center border-b border-line bg-surface-2/70 px-4 py-6">
          <ProductArt art={product.art} className="h-36 w-full max-w-[16rem]" />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <Badge tone="neutral">{product.category}</Badge>
          <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
          <p className="mt-1.5 text-sm text-muted">{product.tagline}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
            {product.summary.length > 150 ? `${product.summary.slice(0, 150).trimEnd()}…` : product.summary}
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-signal">
            View specification
            <Icon.arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Card>
  );
}
