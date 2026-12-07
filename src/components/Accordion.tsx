import { useId, useState } from "react";
import { Icon } from "./Icons";

export function Accordion({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        const btnId = `${base}-btn-${i}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left"
              >
                <span className="text-[1.02rem] font-semibold">{item.q}</span>
                <span className="mt-0.5 shrink-0 rounded-md border border-line p-1 text-muted">
                  {isOpen ? <Icon.minus className="size-4" /> : <Icon.plus className="size-4" />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="pr-10 pb-6 text-[0.98rem] leading-relaxed text-muted"
            >
              {item.a}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
