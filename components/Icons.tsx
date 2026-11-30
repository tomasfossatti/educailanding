import type { ReactNode } from "react";

type IconProps = { className?: string };

/** Íconos lineales propios: trazo de 1,5 px sobre una grilla de 16 × 16, sin dependencias. */
function Icon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </Icon>
  );
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M5 11L11 5M6 5h5v5" />
    </Icon>
  );
}

export function Check({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M3.5 8.5l3 3 6-7" />
    </Icon>
  );
}

export function Plus({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M8 3v10M3 8h10" />
    </Icon>
  );
}
