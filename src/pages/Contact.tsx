import { useState } from "react";
import { products, site } from "../content/site";
import { Button, Card, Container, Section } from "../components/Ui";
import { PageHeader } from "../components/PageHeader";
import { Icon } from "../components/Icons";
import { usePageMeta } from "../lib/usePageMeta";
import { cn } from "../lib/cn";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  opening: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields | "consent", string>>;

const empty: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
  opening: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Fields, consent: boolean): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Tell us who to reply to.";
  if (!values.email.trim()) errors.email = "We need an email address to send the quotation.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "That does not look like a valid email address.";
  if (values.phone.trim() && values.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Phone number looks too short.";
  if (!values.message.trim()) errors.message = "A sentence about the job is enough.";
  else if (values.message.trim().length < 10) errors.message = "A little more detail, please.";
  if (!consent) errors.consent = "Please confirm we may reply to you.";
  return errors;
}

export default function Contact() {
  usePageMeta("Contact", "Request a quotation for composite covers, gratings or channel drainage.");

  const [values, setValues] = useState<Fields>(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mailto">("idle");

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(values, consent);
    setErrors(found);
    if (Object.keys(found).length) {
      // Move focus to the first field with an error for keyboard and screen-reader users.
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

    if (endpoint) {
      setState("sending");
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        setState("sent");
        return;
      } catch {
        // Fall through to the mail-draft path so the enquiry is never simply lost.
      }
    }

    const body = [
      `Name: ${values.name}`,
      `Company: ${values.company || "—"}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "—"}`,
      `Product: ${values.product || "—"}`,
      `Opening / size: ${values.opening || "—"}`,
      "",
      values.message,
    ].join("\n");

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      `Quotation request — ${values.company || values.name}`,
    )}&body=${encodeURIComponent(body)}`;
    setState("mailto");
  }

  if (state === "sent" || state === "mailto") {
    return (
      <>
        <PageHeader eyebrow="Contact" title="Thank you — that is with us" />
        <Section>
          <Container>
            <Card className="max-w-2xl p-8">
              <span className="inline-flex rounded-full bg-accent-soft p-3 text-accent">
                <Icon.check className="size-6" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold">
                {state === "sent" ? "Enquiry received" : "Your mail draft is open"}
              </h2>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">
                {state === "sent"
                  ? "We reply to quotation requests within one working day, with a dated lead time rather than a range."
                  : "Send the draft we prepared in your mail app and it reaches the same inbox. If no draft opened, write to us directly at the address below."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`mailto:${site.contact.email}`} variant="secondary">
                  {site.contact.email}
                </Button>
                <Button to="/products" withArrow>
                  Keep browsing
                </Button>
              </div>
            </Card>
          </Container>
        </Section>
      </>
    );
  }

  const fieldClass = (hasError?: string) =>
    cn(
      "w-full rounded-lg border bg-surface px-3.5 py-2.5 text-[0.95rem] transition",
      "placeholder:text-muted/70",
      hasError ? "border-signal-strong" : "border-line hover:border-brand/50",
    );

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Request a quote"
        body="Send the clear opening, the load class if you know it, and where the cover sits. If you do not know the class, describe the traffic and we will choose it."
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* ------------------------------------------------------- form */}
            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8">
                <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="name" className="block text-sm font-semibold">
                      Name <span className="text-signal">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={set("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={cn("mt-1.5", fieldClass(errors.name))}
                      placeholder="Your name"
                    />
                    {errors.name ? (
                      <p id="name-error" className="mt-1.5 text-xs font-medium text-signal-strong">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="company" className="block text-sm font-semibold">
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      value={values.company}
                      onChange={set("company")}
                      className={cn("mt-1.5", fieldClass())}
                      placeholder="Contractor, consultant or utility"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="email" className="block text-sm font-semibold">
                      Email <span className="text-signal">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={set("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={cn("mt-1.5", fieldClass(errors.email))}
                      placeholder="you@company.com"
                    />
                    {errors.email ? (
                      <p id="email-error" className="mt-1.5 text-xs font-medium text-signal-strong">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="phone" className="block text-sm font-semibold">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={set("phone")}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className={cn("mt-1.5", fieldClass(errors.phone))}
                      placeholder="Optional"
                    />
                    {errors.phone ? (
                      <p id="phone-error" className="mt-1.5 text-xs font-medium text-signal-strong">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="product" className="block text-sm font-semibold">
                      Product range
                    </label>
                    <select
                      id="product"
                      name="product"
                      value={values.product}
                      onChange={set("product")}
                      className={cn("mt-1.5", fieldClass())}
                    >
                      <option value="">Not sure yet</option>
                      {products.map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="opening" className="block text-sm font-semibold">
                      Clear opening / size
                    </label>
                    <input
                      id="opening"
                      name="opening"
                      value={values.opening}
                      onChange={set("opening")}
                      className={cn("mt-1.5", fieldClass())}
                      placeholder="e.g. 600 mm dia, or 900 × 600"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-semibold">
                      About the job <span className="text-signal">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={set("message")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={cn("mt-1.5 resize-y", fieldClass(errors.message))}
                      placeholder="Where the cover sits, the traffic over it, quantity, and when you need it."
                    />
                    {errors.message ? (
                      <p id="message-error" className="mt-1.5 text-xs font-medium text-signal-strong">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex gap-3 text-sm text-muted">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          setErrors((p) => ({ ...p, consent: undefined }));
                        }}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? "consent-error" : undefined}
                        className="mt-0.5 size-4 shrink-0 accent-[var(--signal)]"
                      />
                      <span>
                        I agree that {site.name} may contact me about this enquiry. We do not sell or share
                        enquiry details.
                      </span>
                    </label>
                    {errors.consent ? (
                      <p id="consent-error" className="mt-1.5 text-xs font-medium text-signal-strong">
                        {errors.consent}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-2">
                    <Button type="submit" size="lg" disabled={state === "sending"} withArrow>
                      {state === "sending" ? "Sending…" : "Send enquiry"}
                    </Button>
                    <p className="mt-3 text-xs text-muted">
                      Fields marked <span className="text-signal">*</span> are required. We reply within one
                      working day.
                    </p>
                  </div>
                </form>
              </Card>
            </div>

            {/* ---------------------------------------------------- side rail */}
            <div className="lg:col-span-5">
              <Card className="p-6">
                <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Direct</h2>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <Icon.mail className="mt-0.5 size-4.5 shrink-0 text-signal" />
                    <a href={`mailto:${site.contact.email}`} className="font-medium hover:text-signal">
                      {site.contact.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Icon.phone className="mt-0.5 size-4.5 shrink-0 text-signal" />
                    <a
                      href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
                      className="font-medium hover:text-signal"
                    >
                      {site.contact.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Icon.pin className="mt-0.5 size-4.5 shrink-0 text-signal" />
                    <span className="text-muted">
                      {site.contact.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Icon.clock className="mt-0.5 size-4.5 shrink-0 text-signal" />
                    <span className="text-muted">{site.contact.hours}</span>
                  </li>
                </ul>
              </Card>

              <Card className="mt-5 p-6">
                <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                  What speeds up a quote
                </h2>
                <ul className="mt-5 space-y-3 text-sm">
                  {[
                    "Clear opening dimensions, or a photo with a tape in frame",
                    "Where it sits: footway, car park, carriageway, plant floor",
                    "Load class if your specification states one",
                    "Quantity and the date you need it on site",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Icon.check className="mt-0.5 size-4 shrink-0 text-accent" />
                      <span className="text-muted">{t}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
