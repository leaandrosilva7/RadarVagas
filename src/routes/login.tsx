import { useState } from "react";
import { createFileRoute, Navigate, useNavigate } from "@tanstack/react-router";
import { BriefcaseBusiness, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Acesso | Radar de Vagas" },
      { name: "description", content: "Acesse a central de gestão de oportunidades do Infnet." },
      { property: "og:title", content: "Acesso | Radar de Vagas" },
      {
        property: "og:description",
        content: "Entre na central de oportunidades da equipe Infnet.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { user, ready, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (ready && user) return <Navigate to="/" replace />;

  async function handleGoogleLogin() {
    setError("");
    setLoading(true);
    const result = await loginWithGoogle();
    setLoading(false);
    if (result.ok) {
      await navigate({ to: "/" });
    } else {
      setError(result.message ?? "Não foi possível entrar.");
    }
  }

  return (
    <main className="grid min-h-screen bg-card lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-32 -top-32 size-[420px] rounded-full border border-primary-foreground/10" />
        <div className="absolute -right-16 -top-16 size-[300px] rounded-full border border-primary-foreground/10" />
        <div className="absolute bottom-16 right-16 grid grid-cols-6 gap-5 opacity-20">
          {Array.from({ length: 24 }).map((_, index) => (
            <span key={index} className="size-1.5 rounded-full bg-primary-foreground" />
          ))}
        </div>

        <div className="relative flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-sidebar-primary font-display text-xl font-extrabold tracking-tighter text-sidebar-primary-foreground">
            RV
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight">Radar de Vagas</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Infnet</p>
          </div>
        </div>

        <div className="relative max-w-xl">
          <div className="mb-7 flex size-14 items-center justify-center rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5">
            <BriefcaseBusiness className="size-6 text-sidebar-primary" />
          </div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sidebar-primary">
            Central de vagas
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-[-0.045em] xl:text-6xl">
            Revise, aprove e divulgue.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-primary-foreground/70">
            Reúna oportunidades de várias fontes, aprove o que faz sentido e acompanhe cada decisão
            da equipe de Carreiras.
          </p>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-primary-foreground/80">
            {["Várias fontes", "Aprovação rápida", "Histórico completo"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <Check className="size-4 text-sidebar-primary" /> {item}
              </span>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-primary-foreground/50">
          Instituto Infnet • Carreiras e Empregabilidade
        </p>
      </section>

      <section className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[420px]">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary font-display text-lg font-extrabold text-primary-foreground">
              RV
            </div>
            <div>
              <p className="font-display text-xl font-extrabold tracking-tight">Radar de Vagas</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Infnet
              </p>
            </div>
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-disclosed">
            Portal da equipe
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em]">
            Acesse a central de vagas
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Use sua conta Google institucional autorizada.
          </p>

          <div className="mt-8 space-y-5">
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-rejected-soft px-3 py-2 text-sm font-medium text-rejected"
              >
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#dadce0] bg-white px-4 text-sm font-semibold text-[#3c4043] shadow-sm transition hover:bg-[#f8f9fa] hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]/40 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <span
                  className="size-[18px] animate-spin rounded-full border-2 border-[#dadce0] border-t-[#4285F4]"
                  aria-hidden="true"
                />
              ) : (
                <GoogleLogo />
              )}
              {loading ? "Conectando com o Google..." : "Continuar com o Google"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" className="size-[18px]" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}
