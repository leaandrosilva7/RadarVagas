import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  History,
  LayoutDashboard,
  Menu,
  Radar,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/lib/current-user";
import { cn } from "@/lib/utils";

const NAVIGATION = [
  { label: "Visão geral", path: "/", icon: LayoutDashboard },
  { label: "Coletas", path: "/coletas", icon: Radar },
  { label: "Gestão de vagas", path: "/vagas", icon: BriefcaseBusiness },
  { label: "Histórico", path: "/historico", icon: History },
] as const;

const PAGE_TITLES: Record<string, string> = {
  "/": "Visão geral",
  "/coletas": "Coletas",
  "/vagas": "Gestão de vagas",
  "/historico": "Histórico",
};

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-sidebar-primary font-display text-lg font-extrabold tracking-tighter text-sidebar-primary-foreground">
        RV
        <span className="absolute bottom-0 right-0 size-2.5 rounded-tl-md bg-sidebar-accent-foreground" />
      </div>
      {!compact && (
        <div>
          <div className="font-display text-xl font-extrabold tracking-tight text-sidebar-accent-foreground">
            Radar de Vagas
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sidebar-foreground">
            Infnet
          </div>
        </div>
      )}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const user = useCurrentUser();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigation = (
    <nav className="space-y-1.5" aria-label="Navegação principal">
      {NAVIGATION.map((item) => {
        const active = pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setMobileOpen(false)}
            title={collapsed ? item.label : undefined}
            className={cn(
              "group flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
              active
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
              collapsed && "lg:justify-center lg:px-0",
            )}
          >
            <item.icon className={cn("size-[18px] shrink-0", active && "text-sidebar-primary")} />
            <span className={cn(collapsed && "lg:hidden")}>{item.label}</span>
            {active && !collapsed && (
              <span className="ml-auto size-1.5 rounded-full bg-sidebar-primary" />
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background">
      {mobileOpen && (
        <button
          aria-label="Fechar menu"
          className="fixed inset-0 z-40 bg-foreground/35 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-sidebar px-4 py-5 text-sidebar-foreground transition-[width,transform] duration-300 lg:translate-x-0",
          collapsed ? "lg:w-24" : "lg:w-72",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div
          className={cn("flex h-12 items-center px-2", collapsed && "lg:justify-center lg:px-0")}
        >
          <Brand compact={collapsed} />
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Fechar menu"
          >
            <X />
          </Button>
        </div>

        <div className="mx-2 my-7 h-px bg-sidebar-border" />
        <p
          className={cn(
            "mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-sidebar-foreground/70",
            collapsed && "lg:hidden",
          )}
        >
          Workspace
        </p>
        {navigation}

        <div className="mt-auto space-y-4 pt-6">
          <div className={cn("rounded-2xl bg-sidebar-accent/60 p-4", collapsed && "lg:hidden")}>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-sidebar-accent-foreground">
              <span className="size-2 rounded-full bg-approved" />
              Base compartilhada
            </div>
            <p className="text-xs leading-5 text-sidebar-foreground">
              Todos os usuários visualizam as mesmas vagas e decisões.
            </p>
          </div>
          <div
            className={cn(
              "flex items-center gap-3 border-t border-sidebar-border px-2 pt-4",
              collapsed && "lg:flex-col lg:px-0",
            )}
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
              {user.initials}
            </div>
            <div className={cn("min-w-0 flex-1", collapsed && "lg:hidden")}>
              <p className="truncate text-sm font-semibold text-sidebar-accent-foreground">
                {user.name}
              </p>
              <p className="truncate text-[11px] text-sidebar-foreground">Equipe Infnet</p>
            </div>
          </div>
        </div>
      </aside>

      <div
        className={cn(
          "min-h-screen transition-[padding] duration-300",
          collapsed ? "lg:pl-24" : "lg:pl-72",
        )}
      >
        <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-background/95 px-4 backdrop-blur md:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="mr-2 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mr-4 hidden lg:inline-flex"
            onClick={() => setCollapsed((current) => !current)}
            aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </Button>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {PAGE_TITLES[pathname] ?? "Gestão de vagas"}
            </p>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Instituto Infnet • Carreiras e Empregabilidade
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs text-muted-foreground sm:flex">
              <span className="size-1.5 rounded-full bg-approved" />
              Dados sincronizados
            </div>
            <div className="flex size-8 items-center justify-center rounded-full bg-secondary text-[11px] font-bold text-secondary-foreground lg:hidden">
              {user.initials}
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1600px] p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
