import { Check, Clock3, Send, X } from "lucide-react";
import { STATUS_LABELS, type JobStatus } from "@/lib/jobs";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<JobStatus, string> = {
  aguardando: "bg-pending-soft text-pending border-pending/15",
  aprovada: "bg-approved-soft text-approved border-approved/15",
  rejeitada: "bg-rejected-soft text-rejected border-rejected/15",
  divulgada: "bg-disclosed-soft text-disclosed border-disclosed/15",
};

const STATUS_ICONS = {
  aguardando: Clock3,
  aprovada: Check,
  rejeitada: X,
  divulgada: Send,
} as const;

// "Aguardando revisão" é o maior texto: todos os status herdam a largura dele.
const REFERENCE_STATUS: JobStatus = "aguardando";

const CONTENT = "inline-flex items-center justify-center gap-1.5 whitespace-nowrap";

export function StatusBadge({ status, className }: { status: JobStatus; className?: string }) {
  const Icon = STATUS_ICONS[status];
  const ReferenceIcon = STATUS_ICONS[REFERENCE_STATUS];
  return (
    <span
      className={cn(
        "inline-grid shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-bold",
        STATUS_STYLES[status],
        className,
      )}
    >
      {/* Texto invisível de referência: define a largura mínima do selo. */}
      <span aria-hidden className={cn(CONTENT, "invisible col-start-1 row-start-1")}>
        <ReferenceIcon className="size-3" strokeWidth={2.5} />
        {STATUS_LABELS[REFERENCE_STATUS]}
      </span>
      <span className={cn(CONTENT, "col-start-1 row-start-1")}>
        <Icon className="size-3" strokeWidth={2.5} />
        {STATUS_LABELS[status]}
      </span>
    </span>
  );
}
