# Roadmap

## Já pronto (interface)

- [x] Dashboard, central de coletas, gestão de vagas e histórico
- [x] Aprovar e rejeitar vagas (motivo opcional) com registro de autoria
- [x] Edição de área e tipo da vaga, filtros e histórico

Hoje os dados vivem no navegador (localStorage) e a coleta gera vagas de exemplo.
Os passos abaixo trocam isso por dados reais.

## Fase 1 — Backend e identidade

- Autenticação e autorização ficam com o IAP (sem tela de login na aplicação)
- [ ] Ler o usuário a partir dos cabeçalhos do IAP (validar `x-goog-iap-jwt-assertion`) em `src/lib/current-user.ts`
- [ ] Persistir vagas e decisões no Firestore (substitui o localStorage em `job-store.tsx`)

## Fase 2 — Pipeline de coleta

Fluxo: **Fontes → Normalização (IA) → Deduplicação → Fila de aprovação → Planilha**

- [ ] Rodar a coleta fora do navegador (Cloud Functions agendadas ou um worker), nunca no front
- [ ] Um "conector" por fonte, todos devolvendo o mesmo formato bruto
- [ ] Normalização com IA (saída JSON validada por schema)
- [ ] Deduplicação (chave determinística + similaridade)
- [ ] Vagas novas entram como `aguardando` na fila que já existe na tela

## Fase 3 — Saída

- [ ] Ao aprovar, gravar a linha na planilha (Google Sheets API) com colunas fixas
- [ ] Evitar linhas repetidas: usar o `id` canônico da vaga como chave
- [ ] Marcar a vaga como `divulgada` quando a automação do site confirmar

## Fase 4 — Operação

- [ ] Expirar vagas antigas (ex.: 30–45 dias ou link que retorna 404)
- [ ] Alertas quando uma fonte falha ou retorna zero vagas
- [ ] Métricas: vagas por fonte, taxa de aprovação, duplicadas descartadas
