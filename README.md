# Radar de Vagas

Central interna para coletar, revisar e aprovar vagas de emprego e estágio que serão divulgadas à comunidade Infnet.

## Stack

- TanStack Start + React 19 + TypeScript
- Tailwind CSS 4 e componentes shadcn/ui
- Vitest para testes de regras de negócio

## Desenvolvimento

```sh
npm install
npm run dev      # servidor local
npm test         # testes
npm run build    # build de produção
```

## Estrutura

- `src/routes/` — telas (dashboard, vagas, coletas, histórico)
- `src/lib/jobs.ts` — modelo de vaga e regras (aprovar, rejeitar, filtrar)
- `src/lib/job-store.tsx` — estado compartilhado das vagas
- `src/lib/current-user.ts` — usuário atual (autenticação feita pelo IAP, sem tela de login)

Veja o [roadmap](./roadmap.md) para os próximos passos.
