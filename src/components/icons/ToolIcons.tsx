import type { ToolSlug } from "@/lib/tools";

type IconProps = {
  className?: string;
  title?: string;
};

function Svg({
  className,
  title,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function IconHourly({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" />
      <path
        d="M24 14v11l7 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 10h6v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M38.5 12.5 28 22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconConverter({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M12 18h18M26 12l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 30H18M22 24l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconCompare({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <rect
        x="8"
        y="12"
        width="14"
        height="24"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="26"
        y="12"
        width="14"
        height="24"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 18h6M12 24h6M30 18h6M30 24h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconUtilisation({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" />
      <path
        d="M24 24 24 10A14 14 0 0 1 36.1 31.2Z"
        fill="currentColor"
        opacity="0.22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
    </Svg>
  );
}

export function IconTimeOff({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <rect
        x="10"
        y="14"
        width="28"
        height="22"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M10 20h28M18 10v6M30 10v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17 28h4M23 28h4M29 28h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconLatePay({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M14 12h20l4 6v18a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V14a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14 12v6h24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M18 28h12M18 33h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="34" cy="34" r="7" fill="var(--surface)" stroke="currentColor" strokeWidth="2" />
      <path
        d="M34 31v3.5l2 1.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconFees({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <rect
        x="9"
        y="14"
        width="30"
        height="20"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M9 22h30"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="16" cy="28" r="2" fill="currentColor" />
      <path
        d="M28 28h7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconMargin({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M10 34V14M10 34h28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 28 22 20l6 5 8-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="13" r="2.5" fill="currentColor" />
    </Svg>
  );
}

export function IconRunway({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M10 34h28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 34V22M22 34V16M30 34V26M38 34V12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 18c6-8 12-8 18 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </Svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="32" height="32" rx="3" fill="currentColor" />
      <path
        d="M8 22V10h5.2c2.6 0 4.2 1.4 4.2 3.5 0 1.5-.8 2.7-2.2 3.2L19 22h-3.1l-3.4-4.8H11V22H8Zm3-7.2h2c1.2 0 1.9-.6 1.9-1.5S14.2 12 13 12H11v2.8Z"
        fill="var(--surface)"
      />
      <path
        d="M20 10h2.2l3.8 12h-2.4l-.7-2.3h-3.7L18.5 22H16l4-12Zm.3 7.5h2.5L21.6 13l-1.3 4.5Z"
        fill="var(--surface)"
        opacity="0.92"
      />
    </svg>
  );
}

const MAP = {
  "freelance-hourly-rate": IconHourly,
  "day-rate-converter": IconConverter,
  "contract-vs-permanent": IconCompare,
  "utilisation-rate": IconUtilisation,
  "time-off-cost": IconTimeOff,
  "late-payment-interest": IconLatePay,
  "payment-fees": IconFees,
  "project-profitability": IconMargin,
  "freelance-runway": IconRunway,
} as const;

export function ToolIcon({
  slug,
  className,
  title,
}: {
  slug: ToolSlug;
  className?: string;
  title?: string;
}) {
  const Comp = MAP[slug];
  return <Comp className={className} title={title} />;
}
