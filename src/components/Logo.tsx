export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="size-8 shrink-0" fill="none" aria-hidden>
          <circle cx="16" cy="16" r="14.2" className="stroke-brand" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="9.4" className="stroke-brand/55" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="4.2" className="fill-signal" />
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={16 + 5.8 * Math.cos(r)}
                y1={16 + 5.8 * Math.sin(r)}
                x2={16 + 12.4 * Math.cos(r)}
                y2={16 + 12.4 * Math.sin(r)}
                className="stroke-brand"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <span className="flex flex-col leading-none">
          <span className="text-[1.05rem] font-bold tracking-tight">Thermodrain</span>
          <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.17em] text-muted uppercase">
            Composite systems
          </span>
        </span>
      </span>
    </span>
  );
}
