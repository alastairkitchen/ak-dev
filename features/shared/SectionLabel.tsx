import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionLabelProps = {
  number: string;
  children: ReactNode;
  className?: string;
};

// Small mono eyebrow above a section heading: "01 —— LABEL".
export function SectionLabel({ number, children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-sm font-medium tracking-[.13em] text-primary uppercase",
        className,
      )}
    >
      <span className="text-muted-foreground">{number}</span>
      <span aria-hidden="true" className="h-px w-6 bg-primary/60" />
      {children}
    </p>
  );
}
