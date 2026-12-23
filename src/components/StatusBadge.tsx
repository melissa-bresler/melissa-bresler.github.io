import clsx from "clsx";

function statusStyles(status: string) {
  switch (status.trim().toLowerCase()) {
    case "in development":
      return "bg-arcade-yellow/15 border-arcade-yellow-dark/70 dark:border-arcade-yellow/50";
    case "planning":
      return "bg-arcade-pink/10 border-arcade-pink/50";
    default:
      return "bg-current/5 border-current/40";
  }
}

export default function StatusBadge({
  status,
  compact = false,
}: {
  status: string;
  compact?: boolean;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded border border-solid text-[11px] leading-4",
        compact
          ? "px-2 py-0.5 font-normal text-white"
          : "px-2.5 py-1 font-semibold uppercase text-text-primary dark:text-white",
        statusStyles(status),
      )}
    >
      <span
        aria-hidden="true"
        className="size-2 shrink-0 rounded-full bg-current"
      />
      {status}
    </span>
  );
}
