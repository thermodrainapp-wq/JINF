type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const Icon = {
  shield: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M12 3l7 3v5.5c0 4.2-2.8 7.6-7 9.5-4.2-1.9-7-5.3-7-9.5V6l7-3z" />
      <path d="M9.2 12.2l2 2 3.6-4" />
    </svg>
  ),
  bolt: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M13.5 3L6 13.2h4.4L10 21l7.6-10.4h-4.5L13.5 3z" />
    </svg>
  ),
  lock: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <rect x="4.5" y="10.5" width="15" height="9.5" rx="2" />
      <path d="M8.2 10.5V7.8a3.8 3.8 0 017.6 0v2.7M12 14.3v2.4" />
    </svg>
  ),
  feather: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M20 4.5c0 5-3.6 8.6-8.6 8.6H8.2V9.6C8.2 6.3 11 4 14.2 4H20v.5zM8.2 13.1L4 17.3M11 16H6.5" />
    </svg>
  ),
  grip: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M4 7h16M4 12h16M4 17h16M8.5 4.5v15M15.5 4.5v15" />
    </svg>
  ),
  ruler: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <rect x="2.6" y="8.4" width="18.8" height="7.2" rx="1.4" transform="rotate(-6 12 12)" />
      <path d="M7 9.6v2.2M11 9.1v3.1M15 8.6v2.2M19 8.1v3.1" />
    </svg>
  ),
  arrow: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M5 12h13M12.5 6l6 6-6 6" />
    </svg>
  ),
  check: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ),
  plus: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  minus: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M5 12h14" />
    </svg>
  ),
  menu: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  sun: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
    </svg>
  ),
  moon: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M20 14.2A8.4 8.4 0 019.8 4 8.4 8.4 0 1020 14.2z" />
    </svg>
  ),
  mail: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.8 7l8.2 6 8.2-6" />
    </svg>
  ),
  phone: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M7 3.8h2.6l1.5 4-2 1.4a10.4 10.4 0 004.7 4.7l1.4-2 4 1.5V16c0 2.3-1.9 4.2-4.2 4.2A13.2 13.2 0 013.8 8 4.2 4.2 0 017 3.8z" />
    </svg>
  ),
  pin: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  ),
  clock: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.4V12l3.2 2" />
    </svg>
  ),
  doc: (p: IconProps) => (
    <svg {...base} className={p.className}>
      <path d="M6 3.5h7.5L19 9v11.5H6V3.5z" />
      <path d="M13.2 3.6V9H19" />
    </svg>
  ),
} as const;

export type IconName = keyof typeof Icon;
