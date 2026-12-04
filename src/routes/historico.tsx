import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Eye, History, Search } from "lucide-react";
import { JobDetailsDialog } from "@/components/job-details-dialog";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useJobStore } from "@/lib/job-store";
import { STATUSES, STATUS_LABELS, filterJobs, formatDate } from "@/lib/jobs";

export const Route = createFileRoute("/historico")({
  head: () => ({
    meta: [
      { title: "Histórico de vagas | Radar de Vagas" },
      {
        name: "description",
        content: "Consulte todas as vagas e as decisões registradas pela equipe Infnet.",
      },
      { property: "og:title", content: "Histórico de vagas | Radar de Vagas" },
      {
        property: "og:description",
        content: "Histórico completo de oportunidades, inclusive vagas rejeitadas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const { jobs } = useJobStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("todos");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const filteredJobs = useMemo(() => filterJobs(jobs, { query, status }), [jobs, query, status]);
  const selectedJob = jobs.find((job) => job.id === selectedId) ?? null;
  const reviewed = jobs.filter((job) => job.decision !== null).length;

  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader
        eyebrow="Registro compartilhado"
        title="Histórico de vagas"
        description="Consulte todas as oportunidades encontradas, inclusive as rejeitadas, e as decisões registradas pela equipe."
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs font-semibold text-muted-foreground">Registros na base</p>
          <p className="mt-1 font-display text-2xl font-extrabold">{jobs.length}</p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs font-semibold text-muted-foreground">Vagas com decisão</p>
          <p className="mt-1 font-display text-2xl font-extrabold">{reviewed}</p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs font-semibold text-muted-foreground">Aguardando análise</p>
          <p className="mt-1 font-display text-2xl font-extrabold">{jobs.length - reviewed}</p>
        </div>
      </div>

      <section className="overflow-hidden rounded-xl border bg-card">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar no histórico"
              className="pl-9"
              aria-label="Buscar no histórico"
            />
          </div>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="sm:w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os status</SelectItem>
              {STATUSES.map((value) => (
                <SelectItem key={value} value={value}>
                  {STATUS_LABELS[value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-muted/60 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                <tr>
                  <th className="px-5 py-3">Vaga</th>
                  <th className="px-4 py-3">Coletada em</th>
                  <th className="px-4 py-3">Status atual</th>
                  <th className="px-4 py-3">Última decisão</th>
                  <th className="px-4 py-3">Motivo registrado</th>
                  <th className="px-5 py-3 text-right">Detalhes</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredJobs.map((job) => (
                  <tr key={job.id} className="text-sm hover:bg-muted/30">
                    <td className="max-w-[260px] px-5 py-4">
                      <p className="truncate font-bold">{job.title}</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {job.company} • {job.area} • {job.type}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs text-muted-foreground">
                      {formatDate(job.collectedAt)}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="px-4 py-4 text-xs">
                      {job.decision ? (
                        <>
                          <p className="font-semibold">{job.decision.by}</p>
                          <p className="mt-1 text-muted-foreground">
                            {formatDate(job.decision.at, true)}
                          </p>
                        </>
                      ) : (
                        <span className="text-muted-foreground">Sem decisão</span>
                      )}
                    </td>
                    <td className="max-w-[240px] px-4 py-4 text-xs leading-5 text-muted-foreground">
                      {job.decision?.reason ? (
                        <p className="line-clamp-2" title={job.decision.reason}>
                          {job.decision.reason}
                        </p>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedId(job.id)}
                        aria-label={`Ver detalhes de ${job.title}`}
                      >
                        <Eye /> Ver
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <History className="size-8 text-muted-foreground" />
            <h2 className="mt-4 font-display text-lg font-extrabold">Nenhum registro encontrado</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tente outro termo ou selecione um status diferente.
            </p>
          </div>
        )}
      </section>

      <JobDetailsDialog job={selectedJob} onClose={() => setSelectedId(null)} />
    </div>
  );
}
