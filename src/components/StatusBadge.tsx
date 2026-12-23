import type { ProjectStatus } from "@/lib/work";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const isClient = status === "Client-used";
  const label = status === "Live" ? "Client-used" : status;

  return (
    <span className={`pill ${isClient || status === "Live" ? "client" : ""}`}>
      {label}
    </span>
  );
}
