import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock3, Globe2, Linkedin, LoaderCircle, Play, Radar } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { useJobStore } from "@/lib/job-store";
import { formatDate } from "@/lib/jobs";

export const Route = createFileRoute("/coletas")({
  head: () => ({
    meta: [
      { title: "Coletas | Radar de Vagas" },
      {
        name: "description",
        content: "Execute coletas de vagas e consulte o histórico de execuções.",
      },
      { property: "og:title", content: "Coletas | Radar de Vagas" },
      {
        property: "og:description",
        content: "Central de coleta de oportunidades Gupy e LinkedIn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const { runs, collecting, progress, startCollection } = useJobStore();

  async function handleCollection() {
    const found = await startCollection();
    if (found > 0) {
      toast.success("Coleta concluída", {
        description: `${found} novas vagas foram adicionadas à fila de revisão.`,
      });
    }
  }

  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader
        eyebrow="Automação de oportunidades"
        title="Central de coletas"
        description="Execute buscas nas fontes conectadas e acompanhe os resultados de cada execução."
      />

      <section className="grid gap-4 md:grid-cols-2">
        <SourceCard
          name="Gupy"
          description="Vagas publicadas em portais de empresas parceiras."
          icon={<Globe2 className="size-5" />}
          lastRun={runs.find((run) => run.source.includes("Gupy"))?.executedAt}
          collecting={collecting}
        />
        <SourceCard
          name="LinkedIn"
          description="Oportunidades públicas direcionadas a estudantes e jovens profissionais."
          icon={<Linkedin className="size-5" />}
          lastRun={runs.find((run) => run.source.includes("LinkedIn"))?.executedAt}
          collecting={collecting}
        />
      </section>

      <section className="relative mt-5 overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
        <div className="absolute -right-20 -top-24 size-72 rounded-full border border-primary-foreground/10" />
        <div className="absolute -right-4 -top-8 size-44 rounded-full border border-primary-foreground/10" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sidebar-primary">
              <Radar className="size-4" /> Coleta completa
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight">
              Buscar novas oportunidades
            </h2>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/65">
              A simulação consulta as duas fontes e adiciona três vagas fictícias à base
              compartilhada, já aguardando revisão.
            </p>
            {collecting && (
              <div className="mt-5 max-w-md">
                <div className="mb-2 flex justify-between text-xs text-primary-foreground/75">
                  <span>Processando fontes...</span>
                  <span className="font-mono">{progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-primary-foreground/15">
                  <div
                    className="h-full rounded-full bg-sidebar-primary transition-[width] duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          <Button
            size="lg"
            onClick={handleCollection}
            disabled={collecting}
            className="h-12 shrink-0 rounded-xl bg-primary-foreground px-6 font-bold text-primary hover:bg-primary-foreground/90"
          >
            {collecting ? <LoaderCircle className="animate-spin" /> : <Play />}
            {collecting ? "Coleta em andamento" : "Iniciar coleta"}
          </Button>
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-5 py-4 md:px-6">
          <div>
            <h2 className="font-display text-base font-extrabold">Histórico de execuções</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Resultados das coletas realizadas pela equipe
            </p>
          </div>
          <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-secondary-foreground">
            {runs.length} execuções
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-muted/60 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              <tr>
                <th className="px-6 py-3">Fonte</th>
                <th className="px-4 py-3">Data e horário</th>
                <th className="px-4 py-3">Vagas encontradas</th>
                <th className="px-4 py-3">Duração</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {runs.map((run) => (
                <tr key={run.id} className="text-sm transition-colors hover:bg-muted/30">
                  <td className="px-6 py-4 font-bold">{run.source}</td>
                  <td className="px-4 py-4 text-muted-foreground">
                    {formatDate(run.executedAt, true)}
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-mono font-semibold">{run.found}</span>
                    <span className="ml-1 text-xs text-muted-foreground">vagas</span>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="size-3.5" />
                      {run.duration}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-approved-soft px-2.5 py-1 text-[11px] font-bold capitalize text-approved">
                      <CheckCircle2 className="size-3" />
                      {run.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SourceCard({
  name,
  description,
  icon,
  lastRun,
  collecting,
}: {
  name: string;
  description: string;
  icon: React.ReactNode;
  lastRun: string | undefined;
  collecting: boolean;
}) {
  return (
    <article className="flex items-start gap-4 rounded-xl border bg-card p-5">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-disclosed-soft text-disclosed">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-base font-extrabold">{name}</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-approved-soft px-2 py-0.5 text-[10px] font-bold text-approved">
            <span className="size-1.5 rounded-full bg-approved" />
            Fonte ativa
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{description}</p>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Clock3 className="size-3.5" />
          {collecting
            ? "Coleta em andamento..."
            : lastRun
              ? `Última coleta: ${formatDate(lastRun, true)}`
              : "Nenhuma coleta realizada"}
        </p>
      </div>
    </article>
  );
}
