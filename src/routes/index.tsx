import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Radar,
  Send,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/lib/current-user";
import { useJobStore } from "@/lib/job-store";
import { AREAS, OPPORTUNITY_TYPES, formatDate, type JobStatus } from "@/lib/jobs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Visão geral | Radar de Vagas" },
      {
        name: "description",
        content: "Acompanhe indicadores e oportunidades coletadas para os alunos do Infnet.",
      },
      { property: "og:title", content: "Visão geral | Radar de Vagas" },
      {
        property: "og:description",
        content: "Indicadores e fila de revisão das oportunidades para alunos Infnet.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

const TYPE_COLORS = ["bg-chart-1", "bg-chart-3", "bg-chart-4"];
const AREA_COLORS = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
  "bg-chart-6",
];

function DashboardPage() {
  const { jobs, runs } = useJobStore();
  const user = useCurrentUser();
  const pendingJobs = jobs.filter((job) => job.status === "aguardando");
  const latestRun = runs[0];
  const areaCounts = AREAS.map((area) => ({
    label: area,
    count: jobs.filter((job) => job.area === area).length,
  })).sort((a, b) => b.count - a.count);
  const typeCounts = OPPORTUNITY_TYPES.map((type) => ({
    label: type,
    count: jobs.filter((job) => job.type === type).length,
  }));
  const maxAreaCount = Math.max(...areaCounts.map((item) => item.count), 1);

  const stats: Array<{
    label: string;
    value: number;
    icon: LucideIcon;
    style: string;
    iconStyle: string;
  }> = [
    {
      label: "Total de vagas",
      value: jobs.length,
      icon: BriefcaseBusiness,
      style: "border-t-disclosed",
      iconStyle: "bg-disclosed-soft text-disclosed",
    },
    {
      label: "Aguardando revisão",
      value: pendingJobs.length,
      icon: Clock3,
      style: "border-t-pending",
      iconStyle: "bg-pending-soft text-pending",
    },
    {
      label: "Vagas aprovadas",
      value: jobs.filter((job) => job.status === "aprovada").length,
      icon: CheckCircle2,
      style: "border-t-approved",
      iconStyle: "bg-approved-soft text-approved",
    },
    {
      label: "Vagas rejeitadas",
      value: jobs.filter((job) => job.status === "rejeitada").length,
      icon: XCircle,
      style: "border-t-rejected",
      iconStyle: "bg-rejected-soft text-rejected",
    },
    {
      label: "Vagas divulgadas",
      value: jobs.filter((job) => job.status === "divulgada").length,
      icon: Send,
      style: "border-t-chart-2",
      iconStyle: "bg-secondary text-secondary-foreground",
    },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader
        eyebrow="Central de oportunidades"
        title={`Olá, ${user.name.split(" ")[0]}`}
        description="Acompanhe o fluxo de vagas e priorize as oportunidades que aguardam revisão da equipe."
        action={
          <Button asChild className="h-10 rounded-lg px-4">
            <Link to="/coletas">
              <Radar /> Iniciar coleta
            </Link>
          </Button>
        }
      />

      <section
        aria-label="Indicadores gerais"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5"
      >
        {stats.map((stat) => (
          <article
            key={stat.label}
            className={cn("rounded-xl border border-t-[3px] bg-card p-4 shadow-sm", stat.style)}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{stat.label}</p>
                <p className="mt-2 font-display text-3xl font-extrabold tracking-tight">
                  {stat.value}
                </p>
              </div>
              <div
                className={cn("flex size-9 items-center justify-center rounded-lg", stat.iconStyle)}
              >
                <stat.icon className="size-[18px]" />
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <article className="rounded-xl border bg-card p-5 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-extrabold">Vagas por área</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Distribuição de toda a base coletada
              </p>
            </div>
            <span className="rounded-md bg-secondary px-2 py-1 font-mono text-[10px] font-semibold text-secondary-foreground">
              {jobs.length} VAGAS
            </span>
          </div>
          <div className="mt-6 space-y-4">
            {areaCounts.map((item, index) => (
              <div key={item.label} className="grid grid-cols-[110px_1fr_24px] items-center gap-3">
                <span className="truncate text-xs font-medium text-muted-foreground">
                  {item.label}
                </span>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full transition-[width] duration-500",
                      AREA_COLORS[AREAS.indexOf(item.label as (typeof AREAS)[number])] ??
                        "bg-chart-1",
                    )}
                    style={{ width: `${(item.count / maxAreaCount) * 100}%` }}
                  />
                </div>
                <span className="text-right font-mono text-xs font-semibold">{item.count}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border bg-card p-5 md:p-6">
          <h2 className="font-display text-base font-extrabold">Tipo de oportunidade</h2>
          <p className="mt-1 text-xs text-muted-foreground">Vagas por formato de contratação</p>
          <div className="mt-8 flex h-4 overflow-hidden rounded-full bg-muted">
            {typeCounts.map((item, index) => (
              <div
                key={item.label}
                className={cn("h-full", TYPE_COLORS[index])}
                style={{ width: `${jobs.length ? (item.count / jobs.length) * 100 : 0}%` }}
                title={`${item.label}: ${item.count}`}
              />
            ))}
          </div>
          <div className="mt-6 space-y-4">
            {typeCounts.map((item, index) => (
              <div key={item.label} className="flex items-center">
                <span className={cn("mr-3 size-2.5 rounded-full", TYPE_COLORS[index])} />
                <span className="text-sm text-muted-foreground">{item.label}</span>
                <span className="ml-auto font-display text-lg font-extrabold">{item.count}</span>
                <span className="ml-2 w-10 text-right text-[11px] text-muted-foreground">
                  {jobs.length ? Math.round((item.count / jobs.length) * 100) : 0}%
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <article className="overflow-hidden rounded-xl border bg-card">
          <div className="flex items-center justify-between border-b px-5 py-4 md:px-6">
            <div>
              <h2 className="font-display text-base font-extrabold">Fila de revisão</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Oportunidades mais recentes aguardando análise
              </p>
            </div>
            <Button asChild variant="ghost" size="sm" className="text-disclosed">
              <Link to="/vagas">
                Ver todas <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="divide-y">
            {pendingJobs.slice(0, 4).map((job) => (
              <div key={job.id} className="flex items-center gap-4 px-5 py-4 md:px-6">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary font-display text-xs font-extrabold text-secondary-foreground">
                  {job.company
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    to="/vagas"
                    className="block truncate text-sm font-bold hover:text-disclosed"
                  >
                    {job.title}
                  </Link>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {job.company} • {job.area}
                  </p>
                </div>
                <div className="hidden sm:block">
                  <StatusBadge status="aguardando" />
                </div>
              </div>
            ))}
            {pendingJobs.length === 0 && (
              <p className="p-8 text-center text-sm text-muted-foreground">
                Nenhuma vaga aguardando revisão.
              </p>
            )}
          </div>
        </article>

        <article className="relative overflow-hidden rounded-xl bg-primary p-6 text-primary-foreground">
          <div className="absolute -right-16 -top-16 size-48 rounded-full border border-primary-foreground/10" />
          <div className="relative">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary-foreground/10">
              <Radar className="size-5 text-sidebar-primary" />
            </div>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-sidebar-primary">
              Última coleta
            </p>
            <h2 className="mt-2 font-display text-xl font-extrabold">
              {latestRun ? `${latestRun.found} vagas encontradas` : "Nenhuma coleta realizada"}
            </h2>
            {latestRun && (
              <p className="mt-2 text-sm text-primary-foreground/65">
                {latestRun.source} • {formatDate(latestRun.executedAt, true)}
              </p>
            )}
            <div className="mt-6 border-t border-primary-foreground/15 pt-5">
              <p className="text-xs leading-5 text-primary-foreground/60">
                Execute uma nova simulação para adicionar oportunidades à fila de revisão.
              </p>
              <Button
                asChild
                variant="secondary"
                className="mt-4 w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <Link to="/coletas">
                  Abrir central de coletas <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
