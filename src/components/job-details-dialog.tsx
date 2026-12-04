import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  CircleDollarSign,
  MapPin,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useJobStore } from "@/lib/job-store";
import {
  AREAS,
  OPPORTUNITY_TYPES,
  formatDate,
  type Area,
  type Job,
  type OpportunityType,
} from "@/lib/jobs";

export function JobDetailsDialog({ job, onClose }: { job: Job | null; onClose: () => void }) {
  const { approve, reject, updateClassification } = useJobStore();
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");

  useEffect(() => {
    setRejecting(false);
    setReason("");
  }, [job?.id]);

  if (!job) return null;

  function handleReject() {
    if (job && reject(job.id, reason)) {
      toast.success("Vaga rejeitada", {
        description: reason.trim()
          ? "O motivo foi registrado no histórico."
          : "A decisão foi registrada no histórico.",
      });
      setRejecting(false);
      setReason("");
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[92vh] w-[calc(100%-2rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-2xl p-0">
        <DialogHeader className="border-b px-5 pb-5 pt-6 pr-12 text-left md:px-7">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <StatusBadge status={job.status} />
            <span className="text-xs font-medium text-muted-foreground">
              {job.source} • Coletada em {formatDate(job.collectedAt)}
            </span>
          </div>
          <DialogTitle className="font-display text-xl font-extrabold leading-tight tracking-tight md:text-2xl">
            {job.title}
          </DialogTitle>
          <DialogDescription className="flex items-center gap-2 pt-1 text-sm">
            <Building2 className="size-4" /> {job.company}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-5 py-6 md:px-7">
          <div className="grid gap-4 rounded-xl border bg-muted/45 p-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-muted-foreground">
              Área da vaga
              <Select
                value={job.area}
                onValueChange={(area) => {
                  updateClassification(job.id, { area: area as Area });
                  toast.success("Área atualizada");
                }}
              >
                <SelectTrigger className="mt-2 h-10 bg-card text-sm font-medium text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {AREAS.map((area) => (
                    <SelectItem key={area} value={area}>
                      {area}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <label className="text-xs font-semibold text-muted-foreground">
              Tipo de oportunidade
              <Select
                value={job.type}
                onValueChange={(type) => {
                  updateClassification(job.id, { type: type as OpportunityType });
                  toast.success("Tipo de oportunidade atualizado");
                }}
              >
                <SelectTrigger className="mt-2 h-10 bg-card text-sm font-medium text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {OPPORTUNITY_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
          </div>

          <section className="mt-6">
            <h3 className="text-sm font-bold">Sobre a oportunidade</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{job.description}</p>
          </section>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <DetailList title="Principais atividades" items={job.activities} />
            <DetailList title="Requisitos" items={job.requirements} />
          </div>

          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <CircleDollarSign className="size-4 text-approved" /> Remuneração
              </div>
              <p className="mt-2 text-sm font-bold">{job.salary}</p>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <MapPin className="size-4 text-disclosed" /> Benefícios
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {job.benefits.map((benefit) => (
                  <span
                    key={benefit}
                    className="rounded-md bg-secondary px-2 py-1 text-[11px] font-medium text-secondary-foreground"
                  >
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-disclosed hover:underline"
          >
            Abrir link original da vaga <ArrowUpRight className="size-4" />
          </a>

          {job.decision && (
            <div className="mt-6 rounded-xl border bg-muted/45 p-4 text-xs leading-5 text-muted-foreground">
              <div className="flex items-center gap-2 font-semibold text-foreground">
                <CalendarDays className="size-4" /> Última decisão: {job.decision.by}, em{" "}
                {formatDate(job.decision.at, true)}
              </div>
              {job.decision.reason && (
                <p className="mt-2">
                  <span className="font-bold text-rejected">Motivo da rejeição:</span>{" "}
                  {job.decision.reason}
                </p>
              )}
            </div>
          )}

          {rejecting && (
            <div className="mt-6 rounded-xl border border-rejected/20 bg-rejected-soft p-4">
              <label htmlFor="rejection-reason" className="text-sm font-bold text-rejected">
                Motivo da rejeição{" "}
                <span className="font-medium text-muted-foreground">(opcional)</span>
              </label>
              <p className="mt-1 text-xs text-muted-foreground">
                Este registro ficará disponível para toda a equipe no histórico.
              </p>
              <Textarea
                id="rejection-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                placeholder="Ex.: requisitos incompatíveis com o perfil dos alunos..."
                className="mt-3 min-h-24 bg-card"
                autoFocus
              />
              <div className="mt-3 flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => setRejecting(false)}>
                  Cancelar
                </Button>
                <Button variant="destructive" size="sm" onClick={handleReject}>
                  Confirmar rejeição
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t bg-muted/30 px-5 py-4 sm:flex-row sm:justify-between md:px-7">
          <Button variant="outline" onClick={onClose}>
            Fechar
          </Button>
          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <Button
              variant="outline"
              className="border-rejected/20 text-rejected hover:bg-rejected-soft hover:text-rejected"
              onClick={() => setRejecting(true)}
              disabled={job.status === "rejeitada"}
            >
              <X /> Rejeitar vaga
            </Button>
            <Button
              className="bg-approved text-primary-foreground hover:bg-approved/90"
              onClick={() => {
                approve(job.id);
                toast.success("Vaga aprovada", {
                  description: "A decisão já está visível para a equipe.",
                });
              }}
              disabled={job.status === "aprovada" || job.status === "divulgada"}
            >
              <Check /> {job.status === "divulgada" ? "Vaga divulgada" : "Aprovar vaga"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="text-sm font-bold">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-5 text-muted-foreground">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-disclosed" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
