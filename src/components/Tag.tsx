import type { ReactNode } from "react";

export default function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-solid border-border-light bg-surface-light px-2 py-1 text-xs font-medium text-text-primary dark:border-border-dark dark:bg-surface-dark dark:text-white">
      {children}
    </span>
  );
}
