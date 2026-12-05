import type { Locale } from '../i18n/routes';

export const experience = [
  {
    company: 'Agência Catus',
    start: '2026-10',
    end: null,
    role: { 'pt-BR': 'Engenheiro de IA', en: 'AI Engineer' },
    summary: {
      'pt-BR':
        'Projetei e usei o Engineering Cockpit, sistema de orquestração de agentes em Rust, para entregar mais de 20 projetos WordPress/e-commerce (12 releases em produção), reduzindo o lead time de entrega em 30%. Orquestração de Claude Code, Codex e OpenCode em VMs isoladas, com sessões persistentes, monitoramento de CPU/RAM/PSI, execução com escopo, verificações E2E automatizadas, revisão independente e registro de tempo e tokens. Integrações REST em TypeScript/Python e sincronização de conteúdo Astro–WordPress com paginação, sanitização e validação de SEO; auditoria de 329 URLs na modernização do frontend.',
      en: 'Designed and used Engineering Cockpit, a Rust-based agent orchestration system, to deliver 20+ WordPress/e-commerce projects (12 production releases), reducing delivery lead time by 30%. Orchestrated Claude Code, Codex, and OpenCode in isolated VMs with persistent sessions, CPU/RAM/PSI monitoring, scoped execution, automated E2E checks, independent review, and time and token tracking. Built TypeScript/Python REST integrations and Astro–WordPress content synchronization with pagination, sanitization, and SEO validation; audited 329 URLs during frontend modernization.',
    },
  },
  {
    company: 'EVAG',
    start: '2026-10',
    end: null,
    role: {
      'pt-BR': 'Engenheiro de Software e IA',
      en: 'Software & AI Engineer',
    },
    summary: {
      'pt-BR':
        'Assistente de suporte em Element/Matrix e harness de LLM em Bun/TypeScript conectando fluxos assistidos pelo OpenCode a ferramentas WordPress/GitLab com escopo, contexto de recuperação curado, planos estruturados e aprovação humana. Salvaguardas determinísticas: autorização por cliente, estado/outbox duráveis em SQLite, deduplicação de eventos, hashes de plano, preview, trilha de auditoria, verificação de conflitos e rollback. 250 solicitações processadas em mais de 20 propriedades de clientes, com redução de 60% no tempo mediano de atendimento; apoio a ~15 tarefas rotineiras de código por semana com injeção controlada de credenciais. 150 casos de avaliação rotulados e mais de 90% de sucesso em testes supervisionados, sem escritas não autorizadas no escopo avaliado.',
      en: 'Engineered an Element/Matrix support assistant and a Bun/TypeScript LLM harness connecting OpenCode-assisted workflows to scoped WordPress/GitLab tools, with curated retrieval context, structured plans, and human approval. Deterministic safeguards: per-client authorization, durable SQLite state/outbox, event deduplication, plan hashes, preview, audit trail, conflict checks, and rollback. Processed 250 requests across 20+ client properties, reducing median handling time by 60%; supported ~15 routine coding tasks per week with controlled credential injection. Built 150 labeled eval cases with 90%+ task success in supervised tests and zero unauthorized writes within the evaluated scope.',
    },
  },
  {
    company: 'Agência Catus',
    start: '2026-06',
    end: '2026-09',
    role: { 'pt-BR': 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    summary: {
      'pt-BR':
        'Desenvolvimento e manutenção de plataformas de e-commerce, sites WordPress e funcionalidades voltadas aos clientes.',
      en: 'Developed and maintained e-commerce platforms, WordPress websites, and customer-facing features.',
    },
  },
  {
    company: 'EVAG',
    start: '2024-04',
    end: '2026-09',
    role: { 'pt-BR': 'Desenvolvedor', en: 'Developer' },
    summary: {
      'pt-BR':
        'Automação da publicação do Google Drive para o WordPress, reduzindo um fluxo de 60–90 minutos para menos de 10 minutos (>83%). Ferramenta de atendimento integrada ao GitLab e funcionalidades em produção com Laravel, Python e JavaScript.',
      en: 'Automated Google Drive-to-WordPress publishing, reducing a 60–90-minute workflow to under 10 minutes (>83%). Built a GitLab-integrated support tool and delivered production Laravel, Python, and JavaScript features.',
    },
  },
  {
    company: 'EVAG',
    start: '2023-04',
    end: '2024-03',
    role: { 'pt-BR': 'Product Owner', en: 'Product Owner' },
    summary: {
      'pt-BR':
        'Liderança da entrega de websites do levantamento ao lançamento, alinhando clientes, design e engenharia em torno de escopo, UX e valor de negócio.',
      en: 'Led website delivery from discovery to launch, aligning clients, design, and engineering around scope, UX, and business value.',
    },
  },
  {
    company: { 'pt-BR': 'Independente', en: 'Independent' },
    start: '2022',
    end: '2024',
    role: {
      'pt-BR': 'Desenvolvedor de Software',
      en: 'Software Developer',
    },
    summary: {
      'pt-BR':
        'Sites e aplicações de software sob medida com .NET, dos requisitos à entrega.',
      en: 'Built custom websites and software applications with .NET, handling requirements through delivery.',
    },
  },
];

export function period(start: string, end: string | null, locale: Locale) {
  const format = (date: string) =>
    // Year-only dates (YYYY) are shown without an invented month.
    date.length === 4
      ? date
      : new Intl.DateTimeFormat(locale, {
          month: 'short',
          year: 'numeric',
          timeZone: 'UTC',
        })
          .format(new Date(`${date}-01T00:00:00Z`))
          .replace('.', '');
  return `${format(start)} — ${end ? format(end) : locale === 'en' ? 'Present' : 'Presente'}`;
}
