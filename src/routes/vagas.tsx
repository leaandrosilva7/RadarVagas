import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BriefcaseBusiness, ChevronRight, FilterX, Search, SlidersHorizontal } from "lucide-react";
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
import {
  AREAS,
  OPPORTUNITY_TYPES,
  SOURCES,
  STATUSES,
  STATUS_LABELS,
  filterJobs,
  formatDate,
} from "@/lib/jobs";

export const Route = createFileRoute("/vagas")({
  head: () => ({
    meta: [
      { title: "Gestão de vagas | Radar de Vagas" },
      {
        name: "description",
        content: "Filtre, revise, aprove ou rejeite oportunidades coletadas para alunos Infnet.",
      },
      { property: "og:title", content: "Gestão de vagas | Radar de Vagas" },
      {
        property: "og:description",
        content: "Revise e gerencie as oportunidades coletadas pela equipe Infnet.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JobsPage,
});

function JobsPage() {
  const { jobs } = useJobStore();
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("todas");
  const [type, setType] = useState("todos");
  const [source, setSource] = useState("todas");
  const [status, setStatus] = useState("todos");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredJobs = useMemo(
    () => filterJobs(jobs, { query, area, type, source, status }),
    [area, jobs, query, source, status, type],
  );
  const selectedJob = jobs.find((job) => job.id === selectedId) ?? null;
  const hasFilters =
    Boolean(query) ||
    area !== "todas" ||
    type !== "todos" ||
    source !== "todas" ||
    status !== "todos";

  function clearFilters() {
    setQuery("");
    setArea("todas");
    setType("todos");
    setSource("todas");
    setStatus("todos");
  }

  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader
        eyebrow="Curadoria de oportunidades"
        title="Gestão de vagas"
        description="Revise os detalhes, classifique as oportunidades e registre a decisão da equipe."
      />

      <section className="rounded-xl border bg-card p-4 md:p-5" aria-label="Filtros de vagas">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <SlidersHorizontal className="size-4" /> Filtros
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div className="relative md:col-span-2 xl:col-span-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por cargo ou empresa"
              className="h-10 pl-9"
              aria-label="Buscar por cargo ou empresa"
            />
          </div>
          <FilterSelect
            value={area}
            onChange={setArea}
            placeholder="Todas as áreas"
            options={AREAS.map((value) => ({ value, label: value }))}
            allValue="todas"
            allLabel="Todas as áreas"
          />
          <FilterSelect
            value={type}
            onChange={setType}
            placeholder="Todos os tipos"
            options={OPPORTUNITY_TYPES.map((value) => ({ value, label: value }))}
            allValue="todos"
            allLabel="Todos os tipos"
          />
          <FilterSelect
            value={source}
            onChange={setSource}
            placeholder="Todas as fontes"
            options={SOURCES.map((value) => ({ value, label: value }))}
            allValue="todas"
            allLabel="Todas as fontes"
          />
          <FilterSelect
            value={status}
            onChange={setStatus}
            placeholder="Todos os status"
            options={STATUSES.map((value) => ({ value, label: STATUS_LABELS[value] }))}
            allValue="todos"
            allLabel="Todos os status"
          />
        </div>
      </section>

      <section className="mt-5 overflow-hidden rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <p className="text-sm font-semibold">
            <span className="font-mono font-semibold">{filteredJobs.length}</span>{" "}
            <span className="text-muted-foreground">de {jobs.length} vagas</span>
          </p>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <FilterX /> Limpar filtros
            </Button>
          )}
        </div>

        {filteredJobs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left">
              <thead className="bg-muted/60 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                <tr>
                  <th className="px-5 py-3">Vaga</th>
                  <th className="px-4 py-3">Área</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Fonte</th>
                  <th className="px-4 py-3">Coleta</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="w-10 px-3 py-3">
                    <span className="sr-only">Abrir detalhes</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredJobs.map((job) => (
                  <tr
                    key={job.id}
                    className="group cursor-pointer text-sm transition-colors hover:bg-muted/35"
                    onClick={() => setSelectedId(job.id)}
                  >
                    <td className="max-w-[300px] px-5 py-4">
                      <button
                        className="block max-w-full truncate text-left font-bold group-hover:text-disclosed"
                        onClick={() => setSelectedId(job.id)}
                      >
                        {job.title}
                      </button>
                      <p className="mt-1 truncate text-xs text-muted-foreground">{job.company}</p>
                    </td>
                    <td className="px-4 py-4 text-xs text-muted-foreground">{job.area}</td>
                    <td className="px-4 py-4 text-xs text-muted-foreground">{job.type}</td>
                    <td className="px-4 py-4">
                      <span className="rounded-md bg-secondary px-2 py-1 text-[11px] font-semibold text-secondary-foreground">
                        {job.source}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs text-muted-foreground">
                      {formatDate(job.collectedAt)}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="px-3 py-4 text-muted-foreground">
                      <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <BriefcaseBusiness />
            </div>
            <h2 className="mt-4 font-display text-lg font-extrabold">Nenhuma vaga encontrada</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Ajuste os filtros para visualizar outras oportunidades.
            </p>
            <Button variant="outline" className="mt-5" onClick={clearFilters}>
              <FilterX /> Limpar filtros
            </Button>
          </div>
        )}
      </section>

      <JobDetailsDialog job={selectedJob} onClose={() => setSelectedId(null)} />
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  options,
  allValue,
  allLabel,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  options: ReadonlyArray<{ value: string; label: string }>;
  allValue: string;
  allLabel: string;
  placeholder: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-10 w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={allValue}>{allLabel}</SelectItem>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
