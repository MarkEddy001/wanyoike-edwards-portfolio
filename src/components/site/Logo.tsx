import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-[22px] w-[22px]", className)}
      aria-hidden="true"
    >
      <path d="M12 2.2 21.4 7 12 11.8 2.6 7Z" fill="currentColor" />
      <path
        d="M2.6 11.6 12 16.4l9.4-4.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.72"
      />
      <path
        d="M2.6 16.2 12 21l9.4-4.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.42"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[7px]", className)}>
      <LogoMark />
      <span className="flex flex-col gap-[2px] leading-none">
        <span className="font-display text-[14px] font-semibold uppercase tracking-[0.015em]">Wanyoike</span>
        <span className="font-mono text-[8px] uppercase tracking-[0.19em] text-muted">Edwards</span>
      </span>
    </span>
  );
}
