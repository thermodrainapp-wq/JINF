import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "../content/site";
import { useTheme } from "../lib/useTheme";
import { cn } from "../lib/cn";
import { Button, Container } from "./Ui";
import { Icon } from "./Icons";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll and allow Escape to dismiss while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative rounded-md px-3 py-2 text-[0.9rem] font-medium transition",
      isActive ? "text-ink" : "text-muted hover:text-ink",
      isActive &&
        "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-signal",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-bg",
      )}
    >
      <Container>
        <div className="flex h-18 items-center justify-between gap-4">
          <Link to="/" className="rounded-md" aria-label="Thermodrain — home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              className="rounded-lg border border-line p-2 text-muted transition hover:text-ink"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? <Icon.sun className="size-4.5" /> : <Icon.moon className="size-4.5" />}
            </button>
            <Button to="/contact" className="hidden sm:inline-flex" withArrow>
              Request a quote
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="rounded-lg border border-line p-2 text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <Icon.close className="size-5" /> : <Icon.menu className="size-5" />}
            </button>
          </div>
        </div>
      </Container>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-surface lg:hidden">
          <Container className="py-4">
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "border-b border-line py-3.5 text-[1.02rem] font-medium last:border-0",
                      isActive ? "text-signal" : "text-ink",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <Button to="/contact" className="mt-4 w-full" size="lg" withArrow>
              Request a quote
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
