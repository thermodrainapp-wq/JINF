import { Link } from "react-router-dom";
import { nav, products, site } from "../content/site";
import { Container } from "./Ui";
import { Logo } from "./Logo";
import { Icon } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-2/50">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{site.description}</p>
            <ul className="mt-5 flex gap-4">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-sm font-medium text-muted hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Site</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-muted hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className="text-sm text-muted hover:text-ink">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Products</h2>
            <ul className="mt-4 space-y-2.5">
              {products.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="text-sm text-muted hover:text-ink">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex gap-2.5">
                <Icon.mail className="mt-0.5 size-4 shrink-0 text-signal" />
                <a href={`mailto:${site.contact.email}`} className="hover:text-ink">
                  {site.contact.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Icon.phone className="mt-0.5 size-4 shrink-0 text-signal" />
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-ink">
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Icon.pin className="mt-0.5 size-4 shrink-0 text-signal" />
                <span>
                  {site.contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Icon.clock className="mt-0.5 size-4 shrink-0 text-signal" />
                <span>{site.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            Product data is indicative. Confirm load class and dimensions against the issued drawing and test
            report for your project.
          </p>
        </div>
      </Container>
    </footer>
  );
}
