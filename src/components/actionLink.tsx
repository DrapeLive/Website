import type { ComponentProps } from "react";
import Link from "next/link";
import { IconChevronRight } from "@tabler/icons-react";

type ActionLinkProps = ComponentProps<typeof Link> & {
  compact?: boolean;
  variant?: "primary" | "secondary";
};

export function ActionLink({ children, className = "", compact = false, variant = "primary", ...props }: ActionLinkProps) {
  const color = variant === "primary"
    ? "bg-black text-white hover:bg-gray-800"
    : "border border-neutral-300 text-foreground hover:border-neutral-500";
  const size = compact ? "min-h-8 gap-1 text-sm md:min-h-9 md:gap-2 md:text-lg" : "min-h-9 gap-2 text-lg";
  const labelPadding = compact ? "px-1 md:px-2" : "px-2";
  const iconPadding = compact ? "pl-1.5 md:pl-2" : "pl-2";
  const divider = variant === "primary" ? "border-white/20" : "border-neutral-300";

  return (
    <Link {...props} className={`inline-flex max-w-full items-center justify-center rounded-lg px-3 transition-colors ${color} ${size} ${className}`}>
      <span className={labelPadding}>{children}</span>
      <span aria-hidden="true" className={`flex shrink-0 items-center justify-center self-stretch border-l ${divider} ${iconPadding}`}>
        <IconChevronRight className={compact ? "size-3.5 md:size-[18px]" : "size-[18px]"} />
      </span>
    </Link>
  );
}
