export const AREAS = [
  "Tecnologia",
  "Dados",
  "Design",
  "Marketing",
  "Produto",
  "Administrativo",
] as const;

export const OPPORTUNITY_TYPES = ["Estágio", "Emprego", "Trainee"] as const;
export const SOURCES = ["Gupy", "LinkedIn"] as const;
export const STATUSES = ["aguardando", "aprovada", "rejeitada", "divulgada"] as const;

export type Area = (typeof AREAS)[number];
export type OpportunityType = (typeof OPPORTUNITY_TYPES)[number];
export type Source = (typeof SOURCES)[number];
export type JobStatus = (typeof STATUSES)[number];

export interface JobDecision {
  by: string;
  at: string;
  reason: string | null;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  area: Area;
  type: OpportunityType;
  source: Source;
  collectedAt: string;
  status: JobStatus;
  description: string;
  activities: string[];
  requirements: string[];
  salary: string;
  benefits: string[];
  url: string;
  decision: JobDecision | null;
}

export interface CollectionRun {
  id: string;
  source: "Gupy" | "LinkedIn" | "Gupy + LinkedIn";
  executedAt: string;
  found: number;
  duration: string;
  status: "concluída";
}

export interface JobFilters {
  query?: string;
  area?: string;
  type?: string;
  source?: string;
  status?: string;
}

export const STATUS_LABELS: Record<JobStatus, string> = {
  aguardando: "Aguardando revisão",
  aprovada: "Aprovada",
  rejeitada: "Rejeitada",
  divulgada: "Divulgada",
};

export const INITIAL_JOBS: Job[] = [
  {
    id: "vaga-001",
    title: "Estágio em Desenvolvimento Front-end",
    company: "Nuvem Tecnologia",
    area: "Tecnologia",
    type: "Estágio",
    source: "Gupy",
    collectedAt: "2026-12-03T13:42:00.000Z",
    status: "aguardando",
    description:
      "Oportunidade para atuar na criação de interfaces para produtos digitais usados por empresas de serviços financeiros, com acompanhamento de uma equipe sênior.",
    activities: [
      "Implementar telas responsivas com React e TypeScript.",
      "Apoiar a manutenção de componentes do design system.",
      "Participar de revisões de código e cerimônias ágeis.",
    ],
    requirements: [
      "Cursando Ciência da Computação, Engenharia de Software ou áreas correlatas.",
      "Conhecimentos básicos de HTML, CSS e JavaScript.",
      "Interesse por acessibilidade e boas práticas de desenvolvimento.",
    ],
    salary: "Bolsa de R$ 1.800,00",
    benefits: ["Vale-transporte", "Vale-refeição", "Horário flexível"],
    url: "https://www.gupy.io/",
    decision: null,
  },
  {
    id: "vaga-002",
    title: "Analista de Dados Júnior",
    company: "Grupo Vértice",
    area: "Dados",
    type: "Emprego",
    source: "LinkedIn",
    collectedAt: "2026-12-03T13:40:00.000Z",
    status: "aguardando",
    description:
      "Posição júnior para apoiar a construção de indicadores e análises que orientam decisões comerciais e operacionais.",
    activities: [
      "Criar consultas SQL e manter relatórios gerenciais.",
      "Acompanhar indicadores de desempenho com áreas parceiras.",
      "Documentar bases e regras de negócio.",
    ],
    requirements: [
      "Formação concluída ou em andamento em áreas de tecnologia ou exatas.",
      "Conhecimento intermediário de Excel e lógica de programação.",
      "Noções de SQL e visualização de dados.",
    ],
    salary: "R$ 3.800,00 a R$ 4.500,00",
    benefits: ["Plano de saúde", "Vale-alimentação", "Trabalho híbrido"],
    url: "https://www.linkedin.com/jobs/",
    decision: null,
  },
  {
    id: "vaga-003",
    title: "Estágio em UX/UI Design",
    company: "Lumina Educação",
    area: "Design",
    type: "Estágio",
    source: "Gupy",
    collectedAt: "2026-12-03T13:38:00.000Z",
    status: "aguardando",
    description:
      "Vaga para estudantes interessados em pesquisa, prototipação e desenho de experiências digitais para o setor educacional.",
    activities: [
      "Apoiar entrevistas e testes de usabilidade.",
      "Criar wireframes e protótipos no Figma.",
      "Organizar achados de pesquisa com o time de produto.",
    ],
    requirements: [
      "Cursando Design, Sistemas para Internet ou áreas relacionadas.",
      "Conhecimento básico de Figma.",
      "Boa comunicação escrita e curiosidade por comportamento de usuários.",
    ],
    salary: "Bolsa de R$ 1.600,00",
    benefits: ["Vale-transporte", "Auxílio home office", "Day off no aniversário"],
    url: "https://www.gupy.io/",
    decision: null,
  },
  {
    id: "vaga-004",
    title: "Desenvolvedor Back-end Júnior",
    company: "Atlas Logística",
    area: "Tecnologia",
    type: "Emprego",
    source: "LinkedIn",
    collectedAt: "2026-12-02T18:15:00.000Z",
    status: "aprovada",
    description:
      "Atuação no desenvolvimento de serviços para rastreamento e gestão de entregas em uma plataforma logística de grande porte.",
    activities: [
      "Desenvolver e testar APIs REST.",
      "Corrigir incidentes e melhorar rotinas existentes.",
      "Trabalhar com times de produto e infraestrutura.",
    ],
    requirements: [
      "Conhecimento em Node.js ou Python.",
      "Noções de bancos relacionais e controle de versão com Git.",
      "Experiência acadêmica ou profissional com desenvolvimento de software.",
    ],
    salary: "R$ 4.200,00 a R$ 5.200,00",
    benefits: ["Plano de saúde", "Vale-refeição", "Auxílio educação"],
    url: "https://www.linkedin.com/jobs/",
    decision: { by: "Ana Curi", at: "2026-12-03T10:20:00.000Z", reason: null },
  },
  {
    id: "vaga-005",
    title: "Estágio em Marketing Digital",
    company: "Casa Horizonte",
    area: "Marketing",
    type: "Estágio",
    source: "Gupy",
    collectedAt: "2026-12-02T17:50:00.000Z",
    status: "divulgada",
    description:
      "Oportunidade para apoiar campanhas digitais, produção de conteúdo e análise de resultados de uma marca de decoração.",
    activities: [
      "Organizar calendário de publicações.",
      "Apoiar campanhas de mídia paga e e-mail marketing.",
      "Consolidar relatórios mensais de desempenho.",
    ],
    requirements: [
      "Cursando Marketing, Publicidade ou Comunicação.",
      "Boa redação e organização.",
      "Interesse por métricas e comportamento digital.",
    ],
    salary: "Bolsa de R$ 1.500,00",
    benefits: ["Vale-transporte", "Vale-refeição", "Horário flexível"],
    url: "https://www.gupy.io/",
    decision: { by: "AK", at: "2026-12-02T19:05:00.000Z", reason: null },
  },
  {
    id: "vaga-006",
    title: "Assistente de Operações",
    company: "Prisma Facilities",
    area: "Administrativo",
    type: "Emprego",
    source: "Gupy",
    collectedAt: "2026-12-02T16:30:00.000Z",
    status: "rejeitada",
    description:
      "Rotina de apoio administrativo a contratos, fornecedores e indicadores de operação.",
    activities: [
      "Atualizar planilhas e controles de contratos.",
      "Apoiar o contato com fornecedores.",
      "Organizar documentos operacionais.",
    ],
    requirements: [
      "Ensino superior em andamento.",
      "Excel intermediário.",
      "Disponibilidade para trabalho presencial.",
    ],
    salary: "R$ 2.600,00",
    benefits: ["Vale-transporte", "Vale-refeição"],
    url: "https://www.gupy.io/",
    decision: {
      by: "Ana Curi",
      at: "2026-12-02T18:02:00.000Z",
      reason:
        "A vaga exige disponibilidade integral e não é adequada ao público de alunos em formação.",
    },
  },
  {
    id: "vaga-007",
    title: "Trainee de Produtos Digitais",
    company: "Orbita Serviços",
    area: "Produto",
    type: "Trainee",
    source: "LinkedIn",
    collectedAt: "2026-12-01T14:10:00.000Z",
    status: "aprovada",
    description:
      "Programa de desenvolvimento para recém-formados com rotação por times de descoberta, dados e operações de produtos.",
    activities: [
      "Participar de pesquisas e definição de hipóteses.",
      "Acompanhar métricas de produto.",
      "Apoiar o planejamento de entregas trimestrais.",
    ],
    requirements: [
      "Formação concluída entre 2024 e 2026.",
      "Inglês intermediário.",
      "Interesse por gestão de produtos digitais.",
    ],
    salary: "R$ 5.800,00",
    benefits: ["Plano de saúde", "Previdência privada", "Trabalho híbrido"],
    url: "https://www.linkedin.com/jobs/",
    decision: { by: "AK", at: "2026-12-01T16:40:00.000Z", reason: null },
  },
  {
    id: "vaga-008",
    title: "Estágio em Engenharia de Dados",
    company: "Sinal Aberto",
    area: "Dados",
    type: "Estágio",
    source: "Gupy",
    collectedAt: "2026-12-01T13:45:00.000Z",
    status: "divulgada",
    description:
      "Vaga de estágio voltada à ingestão e organização de dados para produtos de inteligência de mercado.",
    activities: [
      "Apoiar a criação de pipelines em Python.",
      "Validar qualidade e consistência das bases.",
      "Documentar processos de tratamento de dados.",
    ],
    requirements: [
      "Cursando tecnologia, estatística ou engenharia.",
      "Conhecimentos básicos de Python e SQL.",
      "Capacidade analítica e atenção a detalhes.",
    ],
    salary: "Bolsa de R$ 2.000,00",
    benefits: ["Vale-transporte", "Auxílio home office", "Plano de desenvolvimento"],
    url: "https://www.gupy.io/",
    decision: { by: "Ana Curi", at: "2026-12-01T15:12:00.000Z", reason: null },
  },
  {
    id: "vaga-009",
    title: "Product Designer Júnior",
    company: "Mosaico Financeiro",
    area: "Design",
    type: "Emprego",
    source: "LinkedIn",
    collectedAt: "2026-11-30T17:20:00.000Z",
    status: "aguardando",
    description:
      "Atuação no desenho de jornadas e interfaces para uma plataforma de gestão financeira de pequenas empresas.",
    activities: [
      "Desenhar fluxos e interfaces de alta fidelidade.",
      "Colaborar com pesquisas junto a clientes.",
      "Evoluir bibliotecas de componentes no Figma.",
    ],
    requirements: [
      "Portfólio com projetos acadêmicos ou profissionais.",
      "Conhecimento de Figma e prototipação.",
      "Noções de design de interação e usabilidade.",
    ],
    salary: "R$ 4.000,00 a R$ 4.800,00",
    benefits: ["Plano de saúde", "Vale-alimentação", "Modelo remoto"],
    url: "https://www.linkedin.com/jobs/",
    decision: null,
  },
  {
    id: "vaga-010",
    title: "Estágio em Suporte de TI",
    company: "Rede Plena",
    area: "Tecnologia",
    type: "Estágio",
    source: "Gupy",
    collectedAt: "2026-11-30T15:05:00.000Z",
    status: "rejeitada",
    description:
      "Apoio ao atendimento de chamados, configuração de equipamentos e manutenção do parque tecnológico.",
    activities: [
      "Registrar e encaminhar chamados de suporte.",
      "Apoiar instalação de softwares e equipamentos.",
      "Atualizar inventário de tecnologia.",
    ],
    requirements: [
      "Cursando tecnologia.",
      "Conhecimentos básicos de sistemas operacionais.",
      "Disponibilidade nos fins de semana.",
    ],
    salary: "Bolsa de R$ 1.300,00",
    benefits: ["Vale-transporte", "Refeição no local"],
    url: "https://www.gupy.io/",
    decision: {
      by: "AK",
      at: "2026-11-30T16:30:00.000Z",
      reason:
        "Jornada incompatível com o horário das aulas e remuneração abaixo do padrão das vagas divulgadas.",
    },
  },
  {
    id: "vaga-011",
    title: "Analista de Growth Júnior",
    company: "Ponto Nômade",
    area: "Marketing",
    type: "Emprego",
    source: "LinkedIn",
    collectedAt: "2026-11-29T14:30:00.000Z",
    status: "aprovada",
    description:
      "Posição para conduzir experimentos de aquisição e retenção em uma plataforma digital de turismo.",
    activities: [
      "Planejar e acompanhar testes de aquisição.",
      "Analisar funis de conversão.",
      "Apoiar a produção de relatórios de crescimento.",
    ],
    requirements: [
      "Conhecimento de marketing digital e análise de métricas.",
      "Excel ou Google Sheets intermediário.",
      "Perfil investigativo e boa comunicação.",
    ],
    salary: "R$ 4.100,00",
    benefits: ["Vale-refeição", "Auxílio home office", "Orçamento para cursos"],
    url: "https://www.linkedin.com/jobs/",
    decision: { by: "Ana Curi", at: "2026-11-30T09:10:00.000Z", reason: null },
  },
  {
    id: "vaga-012",
    title: "Estágio em Gestão de Projetos",
    company: "Norte Consultoria",
    area: "Produto",
    type: "Estágio",
    source: "Gupy",
    collectedAt: "2026-11-29T11:15:00.000Z",
    status: "aguardando",
    description:
      "Estágio para apoiar o acompanhamento de projetos de transformação digital e a comunicação entre áreas.",
    activities: [
      "Atualizar cronogramas e atas de reunião.",
      "Acompanhar pendências com as equipes.",
      "Preparar apresentações de status.",
    ],
    requirements: [
      "Cursando Administração, Engenharia ou tecnologia.",
      "Organização e boa comunicação.",
      "Conhecimento básico de ferramentas de produtividade.",
    ],
    salary: "Bolsa de R$ 1.700,00",
    benefits: ["Vale-transporte", "Vale-refeição", "Mentoria de carreira"],
    url: "https://www.gupy.io/",
    decision: null,
  },
];

export const INITIAL_RUNS: CollectionRun[] = [
  {
    id: "coleta-003",
    source: "Gupy + LinkedIn",
    executedAt: "2026-12-03T13:45:00.000Z",
    found: 18,
    duration: "1 min 48 s",
    status: "concluída",
  },
  {
    id: "coleta-002",
    source: "Gupy",
    executedAt: "2026-12-02T18:20:00.000Z",
    found: 12,
    duration: "58 s",
    status: "concluída",
  },
  {
    id: "coleta-001",
    source: "LinkedIn",
    executedAt: "2026-12-01T14:15:00.000Z",
    found: 9,
    duration: "1 min 12 s",
    status: "concluída",
  },
];

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  const normalizedQuery = filters.query?.trim().toLocaleLowerCase("pt-BR") ?? "";

  return jobs.filter((job) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${job.title} ${job.company}`.toLocaleLowerCase("pt-BR").includes(normalizedQuery);
    const matchesArea = !filters.area || filters.area === "todas" || job.area === filters.area;
    const matchesType = !filters.type || filters.type === "todos" || job.type === filters.type;
    const matchesSource =
      !filters.source || filters.source === "todas" || job.source === filters.source;
    const matchesStatus =
      !filters.status || filters.status === "todos" || job.status === filters.status;

    return matchesQuery && matchesArea && matchesType && matchesSource && matchesStatus;
  });
}

export function approveJob(jobs: Job[], id: string, reviewer: string, at: string): Job[] {
  return jobs.map((job) =>
    job.id === id
      ? { ...job, status: "aprovada", decision: { by: reviewer, at, reason: null } }
      : job,
  );
}

export function rejectJob(
  jobs: Job[],
  id: string,
  reviewer: string,
  at: string,
  reason: string = "",
): Job[] {
  const trimmedReason = reason.trim();

  return jobs.map((job) =>
    job.id === id
      ? {
          ...job,
          status: "rejeitada",
          decision: { by: reviewer, at, reason: trimmedReason || null },
        }
      : job,
  );
}

export function updateJobClassification(
  jobs: Job[],
  id: string,
  changes: { area?: Area; type?: OpportunityType },
): Job[] {
  return jobs.map((job) => (job.id === id ? { ...job, ...changes } : job));
}

export function createCollectedJobs(now: Date): Job[] {
  const timestamp = now.toISOString();
  const suffix = now.getTime();

  return [
    {
      id: `coleta-${suffix}-1`,
      title: "Estágio em Qualidade de Software",
      company: "Trama Sistemas",
      area: "Tecnologia",
      type: "Estágio",
      source: "Gupy",
      collectedAt: timestamp,
      status: "aguardando",
      description:
        "Oportunidade para apoiar testes e a evolução da qualidade de aplicações web em uma equipe de tecnologia.",
      activities: [
        "Executar testes manuais e registrar evidências.",
        "Apoiar a automação de cenários de teste.",
        "Acompanhar correções com os times de desenvolvimento.",
      ],
      requirements: [
        "Cursando tecnologia.",
        "Conhecimento básico de lógica de programação.",
        "Atenção a detalhes e boa comunicação.",
      ],
      salary: "Bolsa de R$ 1.750,00",
      benefits: ["Vale-transporte", "Vale-refeição", "Trabalho híbrido"],
      url: "https://www.gupy.io/",
      decision: null,
    },
    {
      id: `coleta-${suffix}-2`,
      title: "Estágio em Business Intelligence",
      company: "Clara Varejo",
      area: "Dados",
      type: "Estágio",
      source: "LinkedIn",
      collectedAt: timestamp,
      status: "aguardando",
      description:
        "Vaga para apoiar a construção de painéis e a organização de indicadores comerciais.",
      activities: [
        "Atualizar bases e relatórios recorrentes.",
        "Apoiar a criação de dashboards.",
        "Validar informações com as áreas de negócio.",
      ],
      requirements: [
        "Cursando tecnologia, estatística ou administração.",
        "Excel intermediário.",
        "Interesse por SQL e visualização de dados.",
      ],
      salary: "Bolsa de R$ 1.900,00",
      benefits: ["Vale-transporte", "Vale-alimentação", "Horário flexível"],
      url: "https://www.linkedin.com/jobs/",
      decision: null,
    },
    {
      id: `coleta-${suffix}-3`,
      title: "Assistente de Conteúdo Digital",
      company: "Viva Cultura",
      area: "Marketing",
      type: "Emprego",
      source: "Gupy",
      collectedAt: timestamp,
      status: "aguardando",
      description:
        "Atuação na produção e organização de conteúdos para canais digitais de projetos culturais.",
      activities: [
        "Produzir textos curtos para redes sociais.",
        "Organizar acervo de imagens e pautas.",
        "Apoiar o acompanhamento de métricas de audiência.",
      ],
      requirements: [
        "Formação em andamento ou concluída em comunicação.",
        "Boa redação em português.",
        "Interesse por cultura e ambientes digitais.",
      ],
      salary: "R$ 2.900,00",
      benefits: ["Vale-transporte", "Vale-refeição", "Trabalho híbrido"],
      url: "https://www.gupy.io/",
      decision: null,
    },
  ];
}

export function formatDate(value: string, includeTime = false): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(value));
}
