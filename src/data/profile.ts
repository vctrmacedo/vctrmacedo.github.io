import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;
type List = Record<Lang, string[]>;

export const profile = {
  name: 'Victor Macedo',
  email: 'victormcdcosta@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vctrmacedo',
  github: 'https://github.com/vctrmacedo',
};

/** Indicadores em destaque. Só use números que possam ser explicados numa entrevista. */
export const metrics: { value: Text; label: Text }[] = [
  { value: { pt: '250–300%', en: '250–300%' }, label: { pt: 'de ganho no desempenho de resposta em integração com ERP, em equipe', en: 'response performance gain on an ERP integration, as part of a team' } },
  { value: { pt: '1–2 dias → auto', en: '1–2 days → auto' }, label: { pt: 'fechamento quinzenal de um laboratório ótico, antes manual', en: 'biweekly closing at an optical lab, previously manual' } },
  { value: { pt: '+75 mil', en: '75k+' }, label: { pt: 'alunos ao longo do tempo em plataforma de ensino em que atuei', en: 'students over time on a learning platform I worked on' } },
  { value: { pt: '100–300', en: '100–300' }, label: { pt: 'ordens de serviço por mês no sistema que criei para o laboratório', en: 'work orders a month in the system I built for the lab' } },
];

export const cases: { context: Text; title: Text; problem: Text; solution: Text; result: Text; link?: { href: string; label: Text } }[] = [
  {
    context: { pt: 'Grupo editorial · Criare Sistemas', en: 'Publishing group · Criare Sistemas' },
    title: { pt: 'Integração de vendas com o ERP', en: 'Sales to ERP integration' },
    problem: { pt: 'Lentidão e falhas nas requisições ao TOTVS Protheus, em uma operação com milhares de pedidos e alcance internacional.', en: 'Slow and failing requests to the TOTVS Protheus ERP, in an operation with thousands of orders and international reach.' },
    solution: { pt: 'Em equipe: nova arquitetura de integração, consulta direta ao banco e correção de bugs.', en: 'As a team: a new integration architecture, direct database queries and bug fixes.' },
    result: { pt: 'Ganho de 250% a 300% no desempenho de resposta.', en: '250% to 300% gain in response performance.' },
  },
  {
    context: { pt: 'Plataforma de ensino · Criare Sistemas', en: 'Learning platform · Criare Sistemas' },
    title: { pt: 'Estabilização de plataforma de cursos', en: 'Stabilizing a course platform' },
    problem: { pt: 'Falhas de integração e pontos de atrito em uma plataforma de aulas e certificados de normas regulamentadoras.', en: 'Integration failures and friction on a platform for regulatory training classes and certificates.' },
    solution: { pt: 'Novos módulos, tratamento de erros, correção de integrações, alertas de falha, melhorias no frontend e na paginação.', en: 'New modules, error handling, integration fixes, failure alerts, plus frontend and pagination improvements.' },
    result: { pt: 'Plataforma estabilizada, com mais de 75 mil alunos ao longo do tempo.', en: 'A stable platform, with over 75,000 students over time.' },
  },
  {
    context: { pt: 'Setor bancário · 4Linux', en: 'Banking sector · 4Linux' },
    title: { pt: 'Gerenciamento de máquinas Linux', en: 'Linux machine management' },
    problem: { pt: 'Gerenciar máquinas Linux e atualizar suas imagens pedia uma interface mais amigável que a do AWX.', en: 'Managing Linux machines and updating their images called for a friendlier interface than AWX.' },
    solution: { pt: 'Desenvolvimento de um sistema sobre o AWX com Python, FastAPI, Docker e OCS Inventory.', en: 'Built a system on top of AWX with Python, FastAPI, Docker and OCS Inventory.' },
    result: { pt: 'Gerenciamento das máquinas em uma interface mais amigável.', en: 'Machine management through a friendlier interface.' },
  },
  {
    context: { pt: 'Laboratório ótico · projeto próprio', en: 'Optical lab · own project' },
    title: { pt: 'Do papel ao sistema', en: 'From paper to system' },
    problem: { pt: 'Planilhas e papel: ordens de serviço podiam se perder, o estoque não era confiável e o fechamento quinzenal levava de 1 a 2 dias.', en: 'Spreadsheets and paper: work orders could get lost, stock was unreliable and the biweekly closing took 1 to 2 days.' },
    solution: { pt: 'Sistema com fluxo de ordens de serviço, estoque, perfis de acesso por cargo, auditoria e dashboard.', en: 'A system with a work order flow, stock, role-based access, audit trail and dashboard.' },
    result: { pt: 'Em produção, com 100 a 300 ordens por mês e fechamento calculado automaticamente.', en: 'In production, with 100 to 300 orders a month and automatic closing.' },
    link: { href: 'https://www.linkedin.com/pulse/do-papel-ao-sistema-como-transformei-um-processo-de-%C3%B3ptico-macedo-hofuf', label: { pt: 'Ler o artigo', en: 'Read the article (in Portuguese)' } },
  },
];

export const skills: { group: Text; summary: Text; items: (string | Text)[] }[] = [
  { group: { pt: 'Linguagens', en: 'Languages' }, summary: { pt: 'Linguagens que uso em back-end, front-end e automações.', en: 'Languages I use across back-end, front-end and automation.' }, items: ['Python', 'C#', 'Java', 'JavaScript', 'SQL', 'Shell Script'] },
  { group: { pt: 'Back-end', en: 'Back-end' }, summary: { pt: 'APIs REST, integrações e serviços em produção.', en: 'REST APIs, integrations and production services.' }, items: ['Django', 'FastAPI', 'Flask', '.NET', 'Node.js', 'APIs REST', 'ORM'] },
  { group: { pt: 'Front-end', en: 'Front-end' }, summary: { pt: 'Interfaces web integradas a APIs.', en: 'Web interfaces integrated with APIs.' }, items: ['Vue.js', 'Angular', 'React', 'HTML', 'CSS'] },
  {
    group: { pt: 'IA aplicada', en: 'Applied AI' }, summary: { pt: 'LLMs e agentes integrados a APIs e ferramentas, com orquestração para automatizar processos.', en: 'LLMs and agents integrated with APIs and tools, orchestrated to automate processes.' },
    items: ['LLMs', { pt: 'Agentes de IA', en: 'AI agents' }, { pt: 'Agentes especialistas', en: 'Specialist agents' }, { pt: 'Orquestração', en: 'Orchestration' }, { pt: 'Automação', en: 'Automation' }],
  },
  { group: { pt: 'Engenharia de dados', en: 'Data engineering' }, summary: { pt: 'Pipelines de ponta a ponta: coleta, transformação em camadas, qualidade, orquestração e visualização.', en: 'End-to-end pipelines: ingestion, layered transformation, quality, orchestration and visualization.' }, items: ['PySpark', 'Airflow', 'Data Lake', 'MinIO', 'Metabase', 'Power BI'] },
  { group: { pt: 'Dados e mensageria', en: 'Data and messaging' }, summary: { pt: 'Bancos relacionais e mensageria para integrar serviços.', en: 'Relational databases and messaging to connect services.' }, items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Kafka', 'RabbitMQ'] },
  { group: { pt: 'Cloud e DevOps', en: 'Cloud and DevOps' }, summary: { pt: 'Contêineres, servidores Linux e ambientes multicloud.', en: 'Containers, Linux servers and multicloud environments.' }, items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'AWX', 'OCS Inventory', 'Linux', 'Apache', 'Nginx', 'SSO Kerberos'] },
  {
    group: { pt: 'Engenharia de software', en: 'Software engineering' }, summary: { pt: 'Arquitetura e boas práticas para sistemas sustentáveis.', en: 'Architecture and good practices for sustainable systems.' },
    items: [{ pt: 'Arquitetura', en: 'Architecture' }, { pt: 'Padrões de projeto', en: 'Design patterns' }, 'SOLID', 'Git/GitHub', { pt: 'Testes', en: 'Testing' }, { pt: 'Documentação', en: 'Documentation' }],
  },
];

export const experience: { company: string; role: Text; period: Text; points: List; stack: string[]; tags?: string[] }[] = [
  {
    company: 'Criare Sistemas',
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    period: { pt: 'set 2025 — atual', en: 'Sep 2025 — present' },
    points: {
      pt: [
        'Plataforma de ensino com mais de 75 mil alunos: novos módulos, tratamento de erros, alertas de falhas de integração e melhorias no frontend.',
        'Grupo editorial: ganho de 250% a 300% no desempenho de resposta da integração com o ERP, em equipe.',
        'APIs e rotinas em Django e frontend em Vue.js integrado a APIs.',
        'Evolução de um portal de vendas em ASP.NET Core, com arquitetura em camadas e SOLID.',
        'Integração assíncrona com o ERP TOTVS Protheus, com fila e reprocessamento.',
        'Autenticação SSO Kerberos, ambiente Ubuntu Server com Apache e tuning de consultas.',
      ],
      en: [
        'Learning platform with over 75,000 students: new modules, error handling, integration failure alerts and frontend improvements.',
        'Publishing group: 250% to 300% gain in ERP integration response performance, as part of a team.',
        'APIs and jobs in Django, plus a Vue.js frontend integrated with APIs.',
        'Evolved an ASP.NET Core sales portal with a layered architecture and SOLID principles.',
        'Asynchronous integration with the TOTVS Protheus ERP, with queueing and reprocessing.',
        'Kerberos SSO authentication, Ubuntu Server with Apache and query tuning.',
      ],
    },
    stack: ['Python', 'Django', 'Vue.js', 'C#', '.NET', 'PostgreSQL', 'SQL Server', 'Docker'],
    tags: ['APIs REST', 'ORM', 'SQL', 'JavaScript', 'MySQL', 'Linux', 'Apache', 'SSO Kerberos', 'Shell Script', 'SOLID', 'Git/GitHub'],
  },
  {
    company: '4Linux',
    role: { pt: 'Analista de Desenvolvimento', en: 'Development Analyst' },
    period: { pt: 'nov 2024 — ago 2025', en: 'Nov 2024 — Aug 2025' },
    points: {
      pt: [
        'Alocado em uma instituição bancária pública.',
        'Sistema em Python e FastAPI sobre o AWX para gerenciar máquinas Linux e atualizar imagens.',
        'Projeto de soluções e diagramas de arquitetura a partir das necessidades do cliente.',
        'Desenvolvimento, implantação, testes, suporte e documentação técnica.',
      ],
      en: [
        'Assigned to a public banking institution.',
        'Python and FastAPI system on top of AWX to manage Linux machines and update images.',
        'Designed solutions and architecture diagrams based on client needs.',
        'Development, deployment, testing, support and technical documentation.',
      ],
    },
    stack: ['Python', 'FastAPI', 'AWX', 'OCS Inventory', 'Docker', 'Linux'],
    tags: ['Arquitetura', 'Testes', 'Documentação'],
  },
  {
    company: '4Linux',
    role: { pt: 'Estagiário de TI', en: 'IT Intern' },
    period: { pt: 'jun 2024 — nov 2024', en: 'Jun 2024 — Nov 2024' },
    points: {
      pt: ['Suporte a cerca de 15 a 30 pessoas na plataforma de ensino e projetos na infraestrutura interna.'],
      en: ['Supported around 15 to 30 people on the learning platform and worked on internal infrastructure projects.'],
    },
    stack: [],
  },
  {
    company: '',
    role: { pt: 'Desenvolvedor Back-End Freelancer', en: 'Freelance Back-End Developer' },
    period: { pt: 'nov 2022 — jun 2024', en: 'Nov 2022 — Jun 2024' },
    points: {
      pt: [
        'Aplicações web e ferramentas de automação para clientes com Python (Flask, FastAPI e Django).',
        'APIs e integrações com bancos de dados relacionais usando SQL e ORM.',
        'Interfaces web com JavaScript, HTML e CSS.',
      ],
      en: [
        'Web applications and automation tools for clients with Python (Flask, FastAPI and Django).',
        'APIs and integrations with relational databases using SQL and ORM.',
        'Web interfaces with JavaScript, HTML and CSS.',
      ],
    },
    stack: ['Python', 'Flask', 'FastAPI', 'Django', 'SQL', 'JavaScript', 'HTML', 'CSS'],
    tags: ['ORM', 'APIs REST', 'Automação'],
  },
];

export const earlierCareer: Text = {
  pt: 'Antes da tecnologia: representante comercial (Raner e Focus Têxtil, 2016 — 2023), experiência que ajuda a entender o cliente e o negócio.',
  en: 'Before tech: sales representative (Raner and Focus Têxtil, 2016 — 2023), a background that helps in understanding clients and business.',
};

export const education = {
  school: 'Universidade Veiga de Almeida',
  course: { pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', en: 'Technology Degree in Systems Analysis and Development' },
  period: '2022 — 2024',
};

export const certifications: (string | Text)[] = [
  'Scrum Fundamentals Certified (SFC)',
  '4Linux — Linux System Administrator',
  '4Linux — Docker',
  { pt: 'Udemy — Python, C#, JavaScript, SQL, HTML, CSS e Power BI', en: 'Udemy — Python, C#, JavaScript, SQL, HTML, CSS and Power BI' },
];

/** Deixe repo/live vazios se não houver link. `pending` marca projetos ainda sem descrição completa. */
export const projects: {
  title: Text; description: Text; highlight?: Text; stack: string[];
  repo: string; live: string; privateCode?: boolean; pending?: boolean; tags?: string[];
}[] = [
  {
    title: { pt: 'Pipeline de Dados Olist', en: 'Olist Data Pipeline' },
    description: {
      pt: 'Pipeline de ponta a ponta sobre dados públicos de e-commerce: API própria, coleta, PySpark em Kubernetes (Bronze, Silver, Gold), regras de qualidade, Airflow e painéis no Metabase.',
      en: 'End-to-end pipeline on public e-commerce data: custom API, ingestion, PySpark on Kubernetes (Bronze, Silver, Gold), quality rules, Airflow and Metabase dashboards.',
    },
    highlight: { pt: '97.905 pedidos analisados: com 4 a 7 dias de atraso, a nota média cai de 4,29 para 2,11', en: '97,905 orders analyzed: a 4 to 7 day delay drops the average rating from 4.29 to 2.11' },
    stack: ['Python', 'FastAPI', 'PySpark', 'Kubernetes', 'Airflow', 'PostgreSQL', 'MinIO', 'Metabase'],
    repo: 'https://github.com/vctrmacedo/olist-data-pipeline-victor', live: '',
    tags: ['Data Lake', 'SQL', 'Docker'],
  },
  {
    title: { pt: 'Dumar Fragrâncias', en: 'Dumar Fragrances' },
    description: {
      pt: 'Site de uma marca de fragrâncias: catálogo com busca e filtros, compra via WhatsApp e Shopee, contato e painel administrativo para produtos, categorias e usuários.',
      en: 'Website for a fragrance brand: catalog with search and filters, purchase through WhatsApp and Shopee, contact page and an admin panel for products, categories and users.',
    },
    highlight: { pt: 'No ar em dumarfragrancias.com.br', en: 'Live at dumarfragrancias.com.br' },
    stack: ['Vue 3', 'Nuxt 3', 'Tailwind', 'GSAP', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
    repo: '', live: 'https://dumarfragrancias.com.br', privateCode: true,
  },
  {
    title: { pt: 'Gestão para Laboratório Ótico', en: 'Optical Lab Management' },
    description: {
      pt: 'Sistema de gestão com ordens de serviço, óticas parceiras, clientes, vendas, estoque, despesas, fechamentos e dashboard.',
      en: 'Management system with work orders, partner optical shops, customers, sales, stock, expenses, closings and a dashboard.',
    },
    highlight: { pt: 'Em produção: 100 a 300 ordens por mês, auditoria e relatórios em PDF', en: 'In production: 100 to 300 orders a month, audit trail and PDF reports' },
    stack: ['Vue 3', 'Quasar', 'Pinia', 'Chart.js', 'GSAP', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
    repo: '', live: '', privateCode: true,
  },
  {
    title: { pt: 'API de Relatórios em PDF', en: 'PDF Report API' },
    description: {
      pt: 'API REST que recebe dados de veículo, proprietário e histórico de manutenção em JSON, valida as entradas e gera um relatório em PDF.',
      en: 'REST API that takes vehicle, owner and maintenance history data as JSON, validates the input and generates a PDF report.',
    },
    highlight: { pt: 'Validação de entrada e tratamento global de erros', en: 'Input validation and global error handling' },
    stack: ['C#', '.NET 9', 'ASP.NET Core', 'QuestPDF', 'FluentValidation', 'Swagger'],
    repo: 'https://github.com/vctrmacedo/api-relatorio-veiculos-pdf', live: '',
    tags: ['APIs REST', '.NET'],
  },
];
