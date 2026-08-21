const translations: Record<string, Record<string, string>> = {
  pt: {
    // Header & Meta
    'meta.docId': 'DOC-2026-RKY-DOSSIER',
    'meta.status': 'ESTUDANTE 9º ANO (INGRESSANTE IFMA 2027) & CANDIDATO EFREI PARIS',
    'nav.abstract': '01_abstract',
    'nav.trajectory': '02_trajetoria',
    'nav.competencies': '03_competencias',
    'nav.architecture': '04_arquitetura_de_sistemas',
    'nav.projects': '05_estudos_de_caso',
    'nav.research': '06_linhas_de_pesquisa',
    'nav.startup': '07_rky_studio',
    'nav.contact': '08_contato',
    'nav.cliBtn': 'TERMINAL_CLI',

    // Hero Section
    'hero.badge': 'DOSSIÊ ACADÊMICO E PROFISSIONAL DE ENGENHARIA',
    'hero.title': 'Engenharia de Software Full-Stack & Arquitetura de Interfaces (UI/UX)',
    'hero.subtitle':
      'Desenvolvedor full-stack e entusiasta de Ciência da Computação. Atualmente cursando o 9º ano do Ensino Fundamental, em preparação estratégica para ingressar no IFMA em 2027 e mirando futura iniciação científica e intercâmbio internacional na EFREI Paris. Combino rigor arquitetural em servidores com interfaces fluidas de alto desempenho.',
    'hero.affiliation': 'Afiliação: Estudante do 9º Ano (Ingressante IFMA 2027)',
    'hero.target': 'Mobilidade Internacional: Candidato EFREI Paris (França)',
    'hero.role': 'Atuação de Mercado: Engenheiro Chefe & Fundador (RKY Studio)',
    'hero.cta.projects': 'Ver Estudos de Caso',
    'hero.cta.resume': 'Baixar Currículo (PDF)',
    'hero.cta.email': 'Entrar em Contato Direto',
    'hero.cta.terminal': 'Abrir Terminal Interativo [Ctrl+K]',

    // Abstract / Sobre Mim
    'about.title': 'Abstract & Perfil Acadêmico',
    'about.label': '§ 1.0 DECLARAÇÃO DE PROPÓSITO & FORMAÇÃO',
    'about.p1':
      'Meu nome é Alex Castro Cutrim Junior (conhecido no meio de desenvolvimento como Riuky). Atuo como Engenheiro de Software e Especialista em Design de Interfaces (UI/UX). Minha filosofia de trabalho fundamenta-se no princípio de que um bom software deve aliar uma arquitetura de bastidores impecável — com consistência relacional de dados, segurança e baixa latência — a uma experiência visual e interativa fluida, que elimine atritos cognitivos para o usuário final.',
    'about.p2':
      'Atualmente no 9º ano do Ensino Fundamental, dedico-me de forma autodidata ao estudo aprofundado de algoritmos, estruturas de dados e arquitetura de sistemas distribuídos. Em 2027, iniciarei formalmente meu percurso no Instituto Federal do Maranhão (IFMA). Minha preparação contínua visa à excelência acadêmica, tendo como foco de longo prazo o intercâmbio na EFREI Paris (École d’ingénieurs généraliste du numérique) para colaborar em pesquisas de alto impacto.',
    'about.p3':
      'Além do âmbito acadêmico, exerço meu espírito empreendedor como fundador e desenvolvedor líder na RKY Studio, uma software house independente. Nela, gerencio o ciclo de vida completo de desenvolvimento de software (SDLC) — da concepção e prototipagem no Figma até a escrita do código, testes e deploy em nuvem de aplicações web, mobile e plataformas de logística comercial.',
    'about.keywords': 'Palavras-Chave:',
    'about.keywordsList': 'Engenharia de Software; Arquitetura Full-Stack; Design de Interfaces (UI/UX); IFMA; EFREI Paris; Componentização React; Node.js; RKY Studio; Ensino Fundamental.',

    // Marginalia / Side Notes
    'side.research': 'Linha de Investigação',
    'side.researchDesc': 'Engenharia de Usabilidade, Arquitetura de Componentes e Otimização de Sistemas Web.',
    'side.location': 'Localização & Disponibilidade',
    'side.locationVal': 'São Luís, Maranhão — Brasil (Aberto a mobilidade internacional e posições remotas).',
    'side.languages': 'Competências Linguísticas',
    'side.languagesVal': 'Português (Nativo) · Inglês (Básico/Técnico) · Francês (Em formação para intercâmbio EFREI).',

    // Trajectory Section
    'traj.title': 'Linha do Tempo Acadêmica & Profissional',
    'traj.label': '§ 2.0 CRONOLOGIA & MARCOS FORMATIVOS',
    'traj.subtitle': 'Registro cronológico da evolução em Ciência da Computação, projetos práticos e fundação empresarial.',
    'traj.item1.year': '2027 (Futuro)',
    'traj.item1.title': 'Ingresso no IFMA & Preparação EFREI Paris',
    'traj.item1.desc': 'Início planejado dos estudos formais no IFMA, onde buscarei oportunidades de iniciação científica desde o primeiro ano, além de prosseguir com a preparação avançada de idioma e requisitos para mobilidade internacional na EFREI Paris (França). Expansão da infraestrutura da RKY Studio.',
    'traj.item2.year': '2026 (Atual)',
    'traj.item2.title': '9º Ano & Desenvolvimento de Sistemas Reais',
    'traj.item2.desc': 'Conclusão do Ensino Fundamental com foco em estudos autodidatas e desenvolvimento prático. Entrega do Sistema Escolar Full-Stack e do Coffee Aura, consolidando conceitos de arquitetura monolítica modular e usabilidade.',
    'traj.item3.year': '2024 - 2025',
    'traj.item3.title': 'Fundação da RKY Studio & Projetos Iniciais',
    'traj.item3.desc': 'Fundação da RKY Studio para prestação de serviços de desenvolvimento sob medida e lançamento de projetos open-source (NSSA Orgs), aprofundando o estudo de componentização atômica em React.',
    'traj.item4.year': '2023',
    'traj.item4.title': 'Introdução à Programação & Lógica de Algoritmos',
    'traj.item4.desc': 'Primeiros passos na programação, cobrindo lógica computacional básica, estruturas de controle, desenvolvimento web fundamental (HTML/CSS) e controle de versão com Git.',

    // Competencies Matrix
    'comp.title': 'Matriz de Competências Técnicas & Científicas',
    'comp.label': '§ 3.0 COMPETÊNCIAS TÉCNICAS',
    'comp.subtitle': 'Mapeamento detalhado das tecnologias, metodologias e padrões de engenharia aplicados em projetos de produção e pesquisa.',
    'comp.col1.title': '01 / Back-End & Engenharia de Dados',
    'comp.col1.desc': 'Foco em estabilidade, integridade relacional e APIs RESTful estruturadas.',
    'comp.col1.items': 'Node.js, Express, JavaScript ES6+ & TypeScript; Modelagem de Bancos de Dados Relacionais e Não-Relacionais; Arquitetura Monolítica Modular e Padrões MVC; Sanitização de Entradas, Autenticação e Segurança de Sessão; Gerenciamento de Rotas, Middlewares e Otimização de I/O.',
    'comp.col2.title': '02 / Front-End & UX/UI Design',
    'comp.col2.desc': 'Criação de interfaces elegantes, responsivas e centradas no usuário.',
    'comp.col2.items': 'React, Next.js (App Router), HTML5 Semântico e CSS3 Moderno; Design Systems, Tokens CSS, Tailwind CSS e Responsividade Mobile-First; Micro-interações e Animações Fluidas com Framer Motion; Acessibilidade Web (WCAG 2.1) e Otimização Core Web Vitals (Lighthouse 100); Prototipação de Alta Fidelidade, Wireframing e Teoria das Cores.',
    'comp.col3.title': '03 / Rigor Científico & Metodologias',
    'comp.col3.desc': 'Fundamentação teórica, pesquisa acadêmica e gestão de ciclo de vida de software.',
    'comp.col3.items': 'Análise de Complexidade de Algoritmos (Notação Big-O); Metodologia de Pesquisa Científica & Redação Acadêmica (IFMA); Preparação para Excelência e Mobilidade Internacional (EFREI Paris); Controle de Versão com Git/GitHub Flow e Integração Contínua (CI/CD); Gestão de Projetos de Software (SDLC) e Liderança Técnica (RKY Studio).',

    // Architecture Viewer
    'arch.title': 'Padrões Arquiteturais & Diagramas de Engenharia',
    'arch.label': '§ 4.0 ARQUITETURA DE SISTEMAS',
    'arch.subtitle': 'Demonstração dos padrões de software e fluxos de dados adotados em meus projetos para garantir escalabilidade, testabilidade e manutenibilidade.',
    'arch.tab1': '1. Monolito Modular (Back-End)',
    'arch.tab2': '2. Componentização Atômica (Front-End)',
    'arch.tab3': '3. Ciclo de Vida SDLC (RKY Studio)',
    'arch.tab1.desc': 'Separação estrita de responsabilidades: Requisição HTTP → Roteador → Middleware de Sanitização & Auth → Controller → Camada de Serviços (Regras de Negócio) → Data Access Layer (DAL) → Banco de Dados.',
    'arch.tab2.desc': 'Estruturação baseada em Atomic Design: Tokens de Cor/Espaçamento → Átomos (Botões, Inputs, Badges) → Moléculas (Campos de Busca, Formulários) → Organismos (Headers, Modais) → Telas Completas.',
    'arch.tab3.desc': 'Pipeline de ponta a ponta: Descoberta de Requisitos → Wireframing/Figma → Validação de Tipagem TypeScript → Testes Locais → Build Automatizado na Vercel / CI/CD → Produção e Telemetria.',

    // Projects / Technical Implementations
    'projects.title': 'Estudos de Caso & Implementações Reais',
    'projects.label': '§ 5.0 ESTUDOS DE CASO',
    'projects.subtitle': 'Projetos apresentados sob a ótica da Engenharia de Software: análise do problema, metodologia de design e arquitetura adotada, e resultados mensurados.',
    'projects.filterAll': 'Todos os Projetos (03)',
    'projects.filterBackend': 'Sistemas & Back-End',
    'projects.filterFrontend': 'UX/UI & Front-End',
    'projects.filterReact': 'Componentes React',
    'projects.viewCase': 'Ver Estudo de Caso Completo',
    'projects.close': 'Fechar Janela',
    'projects.context': '1.0 Formulação do Problema',
    'projects.methodology': '2.0 Metodologia & Decisões de Arquitetura',
    'projects.outcomes': '3.0 Resultados Obtidos & Avaliação de UX',
    'projects.specs': 'Ficha Técnica de Engenharia',
    'projects.frontend': 'Camada de Apresentação (Front-End)',
    'projects.backend': 'Lógica de Servidor (Back-End)',
    'projects.data': 'Camada de Dados & Armazenamento',
    'projects.deploy': 'Hospedagem & Infraestrutura',
    'projects.visit': 'Acessar Projeto Online (Deploy)',
    'projects.cite': 'Copiar Citação do Estudo (BibTeX)',

    // Projeto 1 — Escola
    'project1.title': 'Sistema Escolar Full-Stack: Gestão Acadêmica Integrada',
    'project1.category': 'Engenharia de Software & Back-End',
    'project1.desc': 'Plataforma completa de administração escolar para controle de matrículas, turmas, notas e emissão de relatórios acadêmicos com arquitetura relacional.',
    'project1.context':
      'Muitas instituições educacionais de pequeno e médio porte enfrentam gargalos administrativos severos decorrentes da fragmentação de dados em planilhas dispersas e arquivos manuais de papel. Essa desorganização gera atrasos na consolidação de boletins, risco constante de perda de histórico estudantil e inconsistências no fechamento de turmas.',
    'project1.methodology':
      'Foi arquitetado e desenvolvido um sistema web full-stack estruturado sobre Node.js e Vanilla JavaScript, priorizando máxima velocidade de carregamento e facilidade de manutenção. A arquitetura foi dividida em camadas lógicas bem definidas (Apresentação, Regras de Negócio e Persistência), com validação rigorosa de formulários para impedir inserção de dados inválidos e modularização de rotas para garantir expansões futuras sem acoplamento indevido.',
    'project1.outcomes':
      'O sistema alcançou redução de mais de 70% no tempo despendido pelas secretarias na emissão de boletins, entregando uma interface limpa e autoexplicativa com latência de resposta inferior a 50ms nas consultas de registros.',
    'project1.stack': 'Node.js, Express, JavaScript (ES6+), HTML5, CSS3',
    'project1.frontend': 'HTML5 Semântico, CSS3 Flexbox/Grid, Vanilla JavaScript',
    'project1.backend': 'Node.js Engine, Express Router & Middleware',
    'project1.data': 'Modelagem Relacional de Entidades (Alunos, Turmas, Notas)',
    'project1.deployPlatform': 'GitHub Pages (Apresentação) & Servidor Node.js',

    // Projeto 2 — Coffee
    'project2.title': 'Coffee Aura: Imersão Visual & Design Sensorial Web',
    'project2.category': 'UX/UI Design & Front-End',
    'project2.desc': 'Landing page de alto padrão para marca de café artesanal, explorando teoria cromática, micro-interações e storytelling visual imersivo.',
    'project2.context':
      'Produtos gastronômicos de luxo, como cafés artesanais especiais, dependem fortemente de apelos sensoriais (aroma, paladar e aconchego). No ambiente digital, a vasta maioria dos e-commerces utiliza templates genéricos e frios, falhando em transmitir a sofisticação física e o valor percebido do produto para consumidores exigentes.',
    'project2.methodology':
      'Conduziu-se uma pesquisa minuciosa de UI/UX baseada em paleta de cores terrosas e quentes com alto nível de contraste e tipografia elegante. Desenvolveu-se uma esteira de micro-animações conectadas ao scroll do usuário (scroll-triggered micro-interactions) em CSS moderno e JavaScript puro, criando uma narrativa progressiva à medida que o cliente explora a origem dos grãos e os métodos de preparo.',
    'project2.outcomes':
      'Obteve-se uma experiência de usuário memorável com notas de 100% no Lighthouse para Performance e Acessibilidade, além de elevar significativamente a taxa de permanência do visitante e fixação da identidade de marca.',
    'project2.stack': 'HTML5 Semântico, CSS3 Moderno, JavaScript ES6+',
    'project2.frontend': 'Layout Responsivo com CSS Grid/Flexbox, Variáveis CSS Nativas',
    'project2.backend': 'Arquitetura Estática Otimizada (Static Edge Delivery)',
    'project2.data': 'Catálogo Estruturado em JSON',
    'project2.deployPlatform': 'GitHub Pages CDN Global de Alta Performance',

    // Projeto 3 — NSSA
    'project3.title': 'NSSA Orgs: Componentização Escalável em React',
    'project3.category': 'Engenharia Front-End & Arquitetura React',
    'project3.desc': 'Plataforma organizacional colaborativa construída com arquitetura atômica de componentes reutilizáveis e deploy automatizado.',
    'project3.context':
      'Aplicações organizacionais e de gestão de times frequentemente acumulam grande dívida técnica no front-end quando construídas sem um padrão rígido de componentes. Isso resulta em código duplicado, comportamentos inconsistentes em diferentes telas e lentidão crítica ao incorporar novas funcionalidades ao sistema.',
    'project3.methodology':
      'A interface foi concebida do zero em React, aplicando os princípios do Atomic Design. Cada componente (botões, cards, modais, formulários) foi isolado em seu próprio módulo independente com contratos estritos de propriedades (props). Toda a estilização foi encapsulada para evitar vazamento de estilos globais, viabilizando manutenção modular e testes unitários simplificados.',
    'project3.outcomes':
      'A base de código resultante alcançou altíssimo nível de reusabilidade (mais de 80% dos blocos de interface reaproveitados), facilitando lançamentos ágeis de novas telas com carregamento instantâneo via infraestrutura serverless da Vercel.',
    'project3.stack': 'React, JavaScript (ES6+), CSS Modular, Vercel Edge',
    'project3.frontend': 'React SPA, Arquitetura Atômica de Componentes, CSS Modules',
    'project3.backend': 'Integração de APIs RESTful & Serverless Functions',
    'project3.data': 'Gerenciamento de Estado Reativo & Fluxo Unidirecional de Dados',
    'project3.deployPlatform': 'Vercel Global Edge Network com CI/CD Contínuo',

    // Research Topics Section
    'research.title': 'Linhas de Investigação & Interesses Científicos',
    'research.label': '§ 6.0 PESQUISA ACADÊMICA & FOCO IFMA/EFREI',
    'research.subtitle': 'Áreas de concentração científica direcionadas para bolsas de iniciação científica e cooperação internacional.',
    'research.topic1.title': '01. Arquitetura Monolítica Modular vs. Micro-frontends em Sistemas Críticos',
    'research.topic1.desc': 'Investigação do impacto da complexidade arquitetural na latência de rede, custo de infraestrutura e velocidade de desenvolvimento para sistemas de informação institucionais.',
    'research.topic2.title': '02. Engenharia de Design Tokens como Ponte Cognitiva Multiplataforma',
    'research.topic2.desc': 'Estudo sobre a padronização de variáveis semânticas de interface e sua influência na fidelidade ergonômica e redução de carga cognitiva para o usuário final.',
    'research.topic3.title': '03. Avaliação Heurística de Usabilidade em Sistemas de Gestão Acadêmica',
    'research.topic3.desc': 'Aplicação das heurísticas de Nielsen e normas WCAG 2.1 para eliminação de fricção operacional em portais de secretarias e docentes.',

    // Startup Section
    'startup.title': 'RKY Studio: Laboratório de Engenharia & Software House',
    'startup.label': '§ 7.0 LABORATÓRIO APLICADO',
    'startup.tag': 'EMPREENDEDORISMO & DESENVOLVIMENTO PONTA A PONTA',
    'startup.p1':
      'A verdadeira proficiência em Engenharia de Software só se consolida quando a teoria computacional é confrontada com problemas do mundo real. Como fundador e líder de desenvolvimento da RKY Studio, gerencio e executo projetos tecnológicos de ponta a ponta — transformando requisitos complexos de clientes em softwares seguros, escaláveis e prontos para produção.',
    'startup.p2':
      'Nossas soluções englobam o ciclo completo de vida do software: levantamento de requisitos de negócios, prototipação visual de alta fidelidade no Figma, modelagem de banco de dados, desenvolvimento do back-end e front-end, até a publicação em nuvem e suporte pós-implantação.',
    'startup.scopeTitle': 'Áreas de Atuação e Soluções Desenvolvidas',
    'startup.scope1': 'Sistemas de Gestão Empresarial (ERP/CRM) e Dashboards Web Customizados',
    'startup.scope2': 'Aplicativos Mobile Nativos e Híbridos para iOS e Android',
    'startup.scope3': 'Plataformas Digitais de Delivery, Cardápios Interativos e E-Commerce',
    'startup.scope4': 'Consultoria Especializada em Arquitetura de Software e Auditoria de UX/UI',
    'startup.cta': 'Acessar o Site Oficial da RKY Studio',

    // Footer & Contact
    'footer.title': 'Canais Oficiais de Contato & Redes',
    'footer.label': '§ 8.0 REGISTRO DE COMUNICAÇÃO',
    'footer.desc': 'Estou sempre aberto a diálogos sobre projetos de Iniciação Científica (IFMA), oportunidades para o programa de intercâmbio (EFREI Paris), contratações para desenvolvimento de software e parcerias estratégicas com a RKY Studio.',
    'footer.emailLabel': 'Correio Eletrônico (E-mail Direto)',
    'footer.githubLabel': 'Repositório de Código no GitHub',
    'footer.rights': '© 2026 Alex Castro Cutrim Junior (Riuky). Dossiê acadêmico e técnico mantido publicamente.',
    'footer.builtWith': 'Construído com Next.js 14 (App Router), Tailwind CSS v4 e Framer Motion.',

    // Interactive Terminal
    'cli.welcome': 'Riuky OS // Dossier CLI v2026.4.2\nDigite "help" para ver os comandos disponíveis.',
    'cli.placeholder': 'Digite um comando (ex: help, about, skills, projects, efrei, contact, clear)...',
  },

  en: {
    // Header & Meta
    'meta.docId': 'DOC-2026-RKY-DOSSIER',
    'meta.status': '9TH GRADE STUDENT (ENTERING IFMA 2027) & EFREI PARIS CANDIDATE',
    'nav.abstract': '01_abstract',
    'nav.trajectory': '02_trajectory',
    'nav.competencies': '03_competencies',
    'nav.architecture': '04_system_architecture',
    'nav.projects': '05_case_studies',
    'nav.research': '06_research_topics',
    'nav.startup': '07_rky_studio',
    'nav.contact': '08_contact',
    'nav.cliBtn': 'TERMINAL_CLI',

    // Hero Section
    'hero.badge': 'ENGINEERING ACADEMIC & PROFESSIONAL DOSSIER',
    'hero.title': 'Full-Stack Software Engineering & Interface Architecture (UI/UX)',
    'hero.subtitle':
      'Full-stack developer and Computer Science enthusiast. Currently in 9th grade (Elementary School), in strategic preparation to enter IFMA in 2027, aiming for future scientific research and international exchange at EFREI Paris. Combining architectural server rigor with high-performance fluid interfaces.',
    'hero.affiliation': 'Affiliation: 9th Grade Student (Entering IFMA 2027)',
    'hero.target': 'International Mobility: EFREI Paris Candidate (France)',
    'hero.role': 'Market Role: Lead Engineer & Founder (RKY Studio)',
    'hero.cta.projects': 'Explore Case Studies',
    'hero.cta.resume': 'Download Resume (PDF)',
    'hero.cta.email': 'Get in Touch Directly',
    'hero.cta.terminal': 'Open Interactive CLI [Ctrl+K]',

    // Abstract / About
    'about.title': 'Abstract & Academic Profile',
    'about.label': '§ 1.0 STATEMENT OF PURPOSE & ACADEMIC BACKGROUND',
    'about.p1':
      'My name is Alex Castro Cutrim Junior (professionally known in tech as Riuky). I work as a Full-Stack Software Engineer and User Interface Specialist (UI/UX). My engineering philosophy is founded upon the principle that exceptional software must marry an impeccable back-end architecture — ensuring relational integrity, security, and minimal latency — with a fluid, accessible visual experience that eliminates cognitive friction for end users.',
    'about.p2':
      'Currently in the 9th grade of Elementary School, I dedicate myself as a self-taught learner to the deep study of algorithms, data structures, and distributed systems architecture. In 2027, I will begin my formal academic journey at the Federal Institute of Maranhão (IFMA). My ongoing preparation is strategically oriented toward academic excellence, with the long-term goal of an exchange program at EFREI Paris (École d’ingénieurs généraliste du numérique) to collaborate on high-impact research.',
    'about.p3':
      'Complementing my academic path, I exercise entrepreneurship as founder and lead engineer at RKY Studio, an independent software house. Within it, I oversee the complete Software Development Life Cycle (SDLC) — from conception and Figma prototyping to coding, automated testing, and cloud deployment of web applications, mobile apps, and commercial logistics platforms.',
    'about.keywords': 'Keywords:',
    'about.keywordsList': 'Software Engineering; Full-Stack Architecture; User Interface Design (UI/UX); IFMA; EFREI Paris; React Componentization; Node.js; RKY Studio; Elementary School.',

    // Marginalia / Side Notes
    'side.research': 'Research Investigation Line',
    'side.researchDesc': 'Usability Engineering, Component Architecture, and Web System Performance Optimization.',
    'side.location': 'Base Location & Mobility',
    'side.locationVal': 'São Luís, Maranhão — Brazil (Available for international relocation and remote collaboration).',
    'side.languages': 'Working Languages',
    'side.languagesVal': 'Portuguese (Native) · English (Basic/Technical) · French (In preparation for EFREI Paris exchange).',

    // Trajectory Section
    'traj.title': 'Academic & Professional Timeline',
    'traj.label': '§ 2.0 CHRONOLOGY & FORMATIVE MILESTONES',
    'traj.subtitle': 'Chronological record of Computer Science growth, applied projects, and business foundation.',
    'traj.item1.year': '2027 (Future)',
    'traj.item1.title': 'Admission at IFMA & EFREI Paris Prep',
    'traj.item1.desc': 'Planned commencement of formal studies at IFMA, seeking undergraduate research opportunities from year one, alongside advanced language and technical qualifications for future international mobility at EFREI Paris (France). Scaling RKY Studio infrastructure.',
    'traj.item2.year': '2026 (Current)',
    'traj.item2.title': '9th Grade & Real-World System Development',
    'traj.item2.desc': 'Completing Elementary School while focusing on self-taught studies and practical development. Delivered the Full-Stack School Management System and Coffee Aura, consolidating modular monolithic architecture and usability.',
    'traj.item3.year': '2024 - 2025',
    'traj.item3.title': 'RKY Studio Foundation & Initial Projects',
    'traj.item3.desc': 'Founded RKY Studio to deliver custom development services and launched open-source projects (NSSA Orgs), deepening the study of atomic componentization in React.',
    'traj.item4.year': '2023',
    'traj.item4.title': 'Introduction to Programming & Algorithm Logic',
    'traj.item4.desc': 'First steps in programming, covering basic computational logic, control structures, fundamental web development (HTML/CSS), and version control with Git.',

    // Competencies Matrix
    'comp.title': 'Technical & Scientific Competencies Matrix',
    'comp.label': '§ 3.0 TECHNICAL COMPETENCIES',
    'comp.subtitle': 'Detailed mapping of technologies, methodologies, and engineering standards applied across production and research systems.',
    'comp.col1.title': '01 / Back-End & Data Engineering',
    'comp.col1.desc': 'Focus on stability, relational data integrity, and structured RESTful APIs.',
    'comp.col1.items': 'Node.js, Express, JavaScript ES6+ & TypeScript; Relational and Document Data Modeling with Normalization; Modular Monoliths and MVC Architecture Patterns; Input Sanitization, Authentication, and Session Security; Route Handling, Custom Middleware, and I/O Performance.',
    'comp.col2.title': '02 / Front-End & UX/UI Design',
    'comp.col2.desc': 'Crafting elegant, mobile-responsive, and user-centered digital interfaces.',
    'comp.col2.items': 'React, Next.js (App Router), Semantic HTML5 & Modern CSS3; Design Systems, CSS Tokens, Tailwind CSS, and Mobile-First Workflows; Fluid Micro-Interactions and Motion Physics with Framer Motion; Web Accessibility Standards (WCAG 2.1) & Core Web Vitals (Lighthouse 100); High-Fidelity Prototyping, Wireframing, and Color Theory.',
    'comp.col3.title': '03 / Scientific Rigor & Methodologies',
    'comp.col3.desc': 'Theoretical foundations, academic research, and full software life cycle management.',
    'comp.col3.items': 'Algorithm Complexity Analysis (Big-O Notation); Scientific Research Methodology & Academic Writing (IFMA); Preparation for International Excellence Mobility (EFREI Paris); Version Control with Git/GitHub Flow and Continuous Integration (CI/CD); Software Development Life Cycle (SDLC) Management and Engineering Leadership (RKY Studio).',

    // Architecture Viewer
    'arch.title': 'Architectural Patterns & Engineering Diagrams',
    'arch.label': '§ 4.0 SYSTEM ARCHITECTURE',
    'arch.subtitle': 'Demonstration of software design patterns and data flows applied to ensure scalability, testability, and maintainability.',
    'arch.tab1': '1. Modular Monolith (Back-End)',
    'arch.tab2': '2. Atomic Componentization (Front-End)',
    'arch.tab3': '3. SDLC Production Pipeline (RKY Studio)',
    'arch.tab1.desc': 'Strict separation of concerns: HTTP Request → Router → Sanitization & Auth Middlewares → Controller → Service Layer (Business Rules) → Data Access Layer (DAL) → Database.',
    'arch.tab2.desc': 'Structured Atomic Design: Color/Spacing Tokens → Atoms (Buttons, Inputs, Badges) → Molecules (Search Bars, Form Groups) → Organisms (Headers, Modals) → Complete Views.',
    'arch.tab3.desc': 'End-to-end delivery: Requirement Discovery → Figma Wireframing → TypeScript Validation → Local Testing → Automated Vercel Edge Build / CI/CD → Telemetry Monitoring.',

    // Projects / Technical Implementations
    'projects.title': 'Case Studies & Production Implementations',
    'projects.label': '§ 5.0 CASE STUDIES',
    'projects.subtitle': 'Projects framed through the lens of Software Engineering: problem analysis, architectural design methodology, and measured technical outcomes.',
    'projects.filterAll': 'All Projects (03)',
    'projects.filterBackend': 'Systems & Back-End',
    'projects.filterFrontend': 'UX/UI & Front-End',
    'projects.filterReact': 'React Components',
    'projects.viewCase': 'View Full Case Study',
    'projects.close': 'Close Window',
    'projects.context': '1.0 Problem Formulation & Requirements',
    'projects.methodology': '2.0 Methodology & Architecture Decisions',
    'projects.outcomes': '3.0 Measured Outcomes & UX Evaluation',
    'projects.specs': 'Engineering Technical Datasheet',
    'projects.frontend': 'Presentation Layer (Front-End)',
    'projects.backend': 'Server & Business Logic (Back-End)',
    'projects.data': 'Data Persistence & Storage Layer',
    'projects.deploy': 'Hosting & Edge Infrastructure',
    'projects.visit': 'Access Live Production Build',
    'projects.cite': 'Copy Study Citation (BibTeX)',

    // Project 1 — School
    'project1.title': 'Full-Stack School Management Platform',
    'project1.category': 'Software Engineering & Back-End',
    'project1.desc': 'Complete academic administration platform managing student enrollments, rosters, grades, and report card generation with relational consistency.',
    'project1.context':
      'Small and medium-sized educational institutions frequently endure severe operational bottlenecks caused by fragmented data across scattered spreadsheets and paper archives. This disorganization causes delays in report card generation, perpetual risks of student history loss, and grade inconsistencies during term closures.',
    'project1.methodology':
      'A full-stack web application was engineered on Node.js and Vanilla JavaScript, prioritizing instant load times and easy long-term maintenance. The architecture separates Presentation, Business Logic, and Persistence layers, enforcing strict input sanitization to prevent malformed data insertion and modular routing for seamless future feature expansion.',
    'project1.outcomes':
      'The platform reduced administrative report generation time by over 70%, delivering a self-explanatory user interface with sub-50ms response latency across data queries.',
    'project1.stack': 'Node.js, Express, JavaScript (ES6+), HTML5, CSS3',
    'project1.frontend': 'Semantic HTML5, CSS3 Flexbox/Grid, Vanilla JavaScript',
    'project1.backend': 'Node.js Engine, Express Router & Middleware',
    'project1.data': 'Relational Entity Modeling (Students, Classes, Grade Books)',
    'project1.deployPlatform': 'GitHub Pages (Frontend) & Node.js Server Environment',

    // Project 2 — Coffee
    'project2.title': 'Coffee Aura: Sensory Digital Design & Visual Immersion',
    'project2.category': 'UX/UI Design & Front-End',
    'project2.desc': 'High-end landing page for an artisanal specialty coffee brand, exploring chromatic theory, tactile micro-interactions, and visual storytelling.',
    'project2.context':
      'Gourmet artisanal products, such as specialty roast coffees, rely heavily on sensory stimuli (aroma, warmth, and flavor). In digital commerce, the vast majority of websites use generic, cold templates that fail to evoke craftsmanship and perceived product value for discerning customers.',
    'project2.methodology':
      'Comprehensive UI/UX research was conducted to develop a warm earthy color palette with calculated contrast ratios and refined typography. A custom scroll-triggered micro-interaction pipeline was crafted in pure modern CSS and JavaScript, establishing an organic narrative rhythm as users explore bean origins and artisanal brewing methods.',
    'project2.outcomes':
      'Achieved a memorable user journey with 100/100 Lighthouse scores in Performance and Accessibility, while substantially increasing visitor session duration and brand engagement.',
    'project2.stack': 'Semantic HTML5, Modern CSS3, JavaScript ES6+',
    'project2.frontend': 'Responsive Layout with CSS Grid/Flexbox, Native CSS Variables',
    'project2.backend': 'Optimized Static Edge Architecture',
    'project2.data': 'Structured JSON Product Catalog',
    'project2.deployPlatform': 'GitHub Pages Global High-Performance CDN',

    // Project 3 — NSSA
    'project3.title': 'NSSA Orgs: Scalable React Componentization',
    'project3.category': 'Front-End Engineering & React Architecture',
    'project3.desc': 'Collaborative organizational platform built upon strict atomic component architecture, prop contracts, and automated edge deployment.',
    'project3.context':
      'Organizational team management platforms often accumulate crippling front-end technical debt when developed without strict component standards. This produces duplicate code, inconsistent behaviors across views, and friction when introducing new features.',
    'project3.methodology':
      'The user interface was engineered from the ground up in React adhering to Atomic Design principles. Each component (buttons, cards, modals, form controls) was isolated in its own independent module with strict prop contracts. All styling was encapsulated to prevent global leakage, enabling modular maintenance and predictable unit testability.',
    'project3.outcomes':
      'The codebase achieved exceptional reusability (over 80% of interface building blocks reused), enabling rapid development cycles for new views with instant loading via Vercel’s serverless edge infrastructure.',
    'project3.stack': 'React, JavaScript (ES6+), Modular CSS, Vercel Edge',
    'project3.frontend': 'React SPA, Atomic Component Architecture, CSS Modules',
    'project3.backend': 'RESTful API Integration & Serverless Cloud Functions',
    'project3.data': 'Reactive State Management & Unidirectional Data Flow',
    'project3.deployPlatform': 'Vercel Global Edge Network with Automated CI/CD',

    // Research Topics Section
    'research.title': 'Research Investigation Lines & Scientific Focus',
    'research.label': '§ 6.0 ACADEMIC RESEARCH & IFMA/EFREI FOCUS',
    'research.subtitle': 'Scientific concentration areas oriented toward undergraduate research grants and international cooperation.',
    'research.topic1.title': '01. Modular Monolithic Architecture vs. Micro-frontends in Critical Systems',
    'research.topic1.desc': 'Investigating architectural complexity impact on network latency, infrastructure overhead, and development velocity across institutional systems.',
    'research.topic2.title': '02. Design Token Engineering as Cross-Platform Cognitive Bridges',
    'research.topic2.desc': 'Standardizing semantic interface tokens and measuring their influence on ergonomic fidelity and cognitive load reduction for end users.',
    'research.topic3.title': '03. Heuristic Usability Evaluation in Academic Information Systems',
    'research.topic3.desc': 'Applying Nielsen heuristics and WCAG 2.1 standards to eliminate operational friction across administrative and faculty dashboards.',

    // Startup Section
    'startup.title': 'RKY Studio: Applied Software Lab & Development Agency',
    'startup.label': '§ 7.0 APPLIED ENGINEERING LAB',
    'startup.tag': 'ENTREPRENEURSHIP & END-TO-END SOFTWARE DEVELOPMENT',
    'startup.p1':
      'True Software Engineering proficiency is forged when computational theory meets real-world commercial requirements. As founder and lead engineer of RKY Studio, I direct and build end-to-end technology projects — converting complex client specifications into secure, scalable, and production-ready applications.',
    'startup.p2':
      'Our solutions encompass the entire software development lifecycle: business requirement discovery, high-fidelity UI/UX prototyping in Figma, database schema modeling, front-end and back-end programming, and automated cloud deployments with post-launch support.',
    'startup.scopeTitle': 'Core Deliverables & Engineering Capabilities',
    'startup.scope1': 'Custom Enterprise Management Systems (ERP/CRM) and Web Dashboards',
    'startup.scope2': 'Native and Cross-Platform Mobile Applications for iOS and Android',
    'startup.scope3': 'Digital Delivery Platforms, Interactive Menus, and E-Commerce Systems',
    'startup.scope4': 'Specialized Architecture Consulting and Technical UX/UI Audits',
    'startup.cta': 'Visit the Official RKY Studio Website',

    // Footer & Contact
    'footer.title': 'Official Contact Channels & Verification',
    'footer.label': '§ 8.0 COMMUNICATION LOG',
    'footer.desc': 'I am always open to discussions regarding Undergraduate Research (IFMA), international exchange partnerships (EFREI Paris), software engineering roles, and commercial development contracts with RKY Studio.',
    'footer.emailLabel': 'Direct Electronic Mail (E-mail)',
    'footer.githubLabel': 'Source Code Repository on GitHub',
    'footer.rights': '© 2026 Alex Castro Cutrim Junior (Riuky). Publicly maintained academic & technical dossier.',
    'footer.builtWith': 'Engineered with Next.js 14 (App Router), Tailwind CSS v4, and Framer Motion.',

    // Interactive Terminal
    'cli.welcome': 'Riuky OS // Dossier CLI v2026.4.2\nType "help" to list available commands.',
    'cli.placeholder': 'Type a command (e.g. help, about, skills, projects, efrei, contact, clear)...',
  },

  fr: {
    // Header & Meta
    'meta.docId': 'DOC-2026-RKY-DOSSIER',
    'meta.status': 'ÉLÈVE DE TROISIÈME (ADMISSIBLE IFMA 2027) & CANDIDAT EFREI PARIS',
    'nav.abstract': '01_resume',
    'nav.trajectory': '02_trajectoire',
    'nav.competencies': '03_competences',
    'nav.architecture': '04_architecture_systemes',
    'nav.projects': '05_etudes_de_cas',
    'nav.research': '06_lignes_de_recherche',
    'nav.startup': '07_rky_studio',
    'nav.contact': '08_contact',
    'nav.cliBtn': 'TERMINAL_CLI',

    // Hero Section
    'hero.badge': 'DOSSIER ACADÊMIQUE ET PROFESSIONNEL D’INGÉNIERIE',
    'hero.title': 'Ingénierie Logicielle Full-Stack & Architecture d’Interfaces (UI/UX)',
    'hero.subtitle':
      'Développeur full-stack et passionné d’informatique. Actuellement en classe de troisième (9e année), en préparation stratégique pour intégrer l’IFMA en 2027, avec pour objectif de futures recherches et un échange international à l’EFREI Paris. J’associe la rigueur back-end à des interfaces fluides.',
    'hero.affiliation': 'Affiliation : Élève de Troisième (Futur étudiant IFMA 2027)',
    'hero.target': 'Mobilité Internationale : Candidat EFREI Paris (France)',
    'hero.role': 'Activité Professionnelle : Ingénieur en Chef & Fondateur (RKY Studio)',
    'hero.cta.projects': 'Consulter les Études de Cas',
    'hero.cta.resume': 'Télécharger le Curriculum Vitae (PDF)',
    'hero.cta.email': 'Envoyer un Message Direct',
    'hero.cta.terminal': 'Ouvrir le Terminal Interactif [Ctrl+K]',

    // Abstract / A Propos
    'about.title': 'Résumé & Profil Académique',
    'about.label': '§ 1.0 DÉCLARATION D’INTENTION & PARCOURS ACADÉMIQUE',
    'about.p1':
      'Je m’appelle Alex Castro Cutrim Junior (connu professionnellement sous le nom de Riuky). J’exerce en tant qu’ingénieur logiciel et spécialiste en conception d’interfaces utilisateur (UI/UX). Ma philosophie d’ingénierie repose sur la conviction qu’un logiciel d’excellence doit combiner une architecture back-end robuste — garantissant intégrité relationnelle, sécurité et faible latence — avec une expérience visuelle et interactive fluide, éliminant toute friction cognitive.',
    'about.p2':
      'Actuellement en classe de troisième, je me consacre en autodidacte à l’étude approfondie des algorithmes, des structures de données et de l’architecture des systèmes distribués. En 2027, je débuterai mon parcours académique formel à l’Institut Fédéral du Maranhão (IFMA). Ma préparation continue vise à l’excellence, avec pour objectif à long terme un échange à l’EFREI Paris (École d’ingénieurs généraliste du numérique).',
    'about.p3':
      'En parallèle de mes études, je développe mon esprit d’entreprise en tant que fondateur et ingénieur principal de RKY Studio, un studio de développement logiciel indépendant. J’y pilote l’intégralité du cycle de vie logiciel (SDLC) : conception, prototypage Figma, écriture de code, tests et déploiement dans le cloud.',
    'about.keywords': 'Mots-Clés :',
    'about.keywordsList': 'Génie Logiciel ; Architecture Full-Stack ; Conception d’Interfaces (UI/UX) ; IFMA ; EFREI Paris ; Composants React ; Node.js ; RKY Studio ; Classe de Troisième.',

    // Marginalia / Side Notes
    'side.research': 'Axe de Recherche',
    'side.researchDesc': 'Ingénierie de l’utilisabilité, architecture de composants et optimisation de systèmes web réactifs.',
    'side.location': 'Localisation & Mobilité',
    'side.locationVal': 'São Luís, Maranhão — Brésil (Disponible pour mobilité internationale et télétravail).',
    'side.languages': 'Langues de Travail',
    'side.languagesVal': 'Portugais (Langue maternelle) · Anglais (Élémentaire / Technique) · Français (En cours d’apprentissage pour l’EFREI Paris).',

    // Trajectory Section
    'traj.title': 'Chronologie Académique & Professionnelle',
    'traj.label': '§ 2.0 CHRONOLOGIE & JALONS FORMATIFS',
    'traj.subtitle': 'Parcours chronologique en informatique, réalisations logicielles et entrepreneuriat.',
    'traj.item1.year': '2027 (Futur)',
    'traj.item1.title': 'Admission à l’IFMA & Préparation EFREI Paris',
    'traj.item1.desc': 'Début prévu des études formelles à l’IFMA, avec l’ambition d’obtenir des bourses de recherche dès la première année, tout en poursuivant la préparation linguistique et technique pour l’EFREI Paris (France). Expansion de RKY Studio.',
    'traj.item2.year': '2026 (Actuel)',
    'traj.item2.title': 'Classe de Troisième & Systèmes de Production',
    'traj.item2.desc': 'Achèvement de la scolarité obligatoire tout en poursuivant des études autodidactes et du développement pratique. Livraison du Sistema Escolar Full-Stack et de Coffee Aura, consolidant l’architecture modulaire.',
    'traj.item3.year': '2024 - 2025',
    'traj.item3.title': 'Fondation de RKY Studio & Premiers Projets',
    'traj.item3.desc': 'Création de RKY Studio pour délivrer des services de développement sur mesure et lancement de projets open source (NSSA Orgs), en approfondissant les composants réutilisables sous React.',
    'traj.item4.year': '2023',
    'traj.item4.title': 'Introduction à la Programmation & Algorithmes',
    'traj.item4.desc': 'Premiers pas en informatique, couvrant la logique de programmation de base, les structures de contrôle, le développement web fondamental (HTML/CSS) et Git.',

    // Competencies Matrix
    'comp.title': 'Matrice des Compétences Techniques & Scientifiques',
    'comp.label': '§ 3.0 COMPÉTENCES TECHNIQUES',
    'comp.subtitle': 'Cartographie détaillée des technologies, méthodologies et standards d’ingénierie appliqués en production et recherche.',
    'comp.col1.title': '01 / Back-End & Ingénierie des Données',
    'comp.col1.desc': 'Stabilité des services, intégrité relationnelle et APIs RESTful structurées.',
    'comp.col1.items': 'Node.js, Express, JavaScript ES6+ & TypeScript ; Modélisation relationnelle et NoSQL normalisée ; Architectures modulaires et motifs MVC ; Assainissement des entrées, authentification et sécurité des sessions ; Routage dynamique, middlewares et optimisation I/O.',
    'comp.col2.title': '02 / Front-End & Ingénierie UX/UI',
    'comp.col2.desc': 'Conception d’interfaces élégantes, réactives et centrées sur l’utilisateur.',
    'comp.col2.items': 'React, Next.js (App Router), HTML5 sémantique et CSS3 moderne ; Design Systems, jetons CSS, Tailwind CSS et approche Mobile-First ; Micro-interactions et animations avec Framer Motion ; Accessibilité Web (WCAG 2.1) et optimisation Core Web Vitals (Lighthouse 100) ; Prototypage haute fidélité, wireframing et théorie des couleurs.',
    'comp.col3.title': '03 / Rigueur Scientifique & Méthodes',
    'comp.col3.desc': 'Fondements théoriques, recherche académique et gestion du cycle logiciel.',
    'comp.col3.items': 'Analyse de complexité algorithmique (Notation Grand O) ; Méthodologie de recherche scientifique et rédaction technique (IFMA) ; Préparation à la mobilité internationale d’excellence (EFREI Paris) ; Gestion de versions Git/GitHub Flow et intégration continue (CI/CD) ; Gestion de projet logiciel (SDLC) et direction technique (RKY Studio).',

    // Architecture Viewer
    'arch.title': 'Modèles Architecturaux & Diagrammes d’Ingénierie',
    'arch.label': '§ 4.0 ARCHITECTURE SYSTÈMES',
    'arch.subtitle': 'Démonstration des modèles de conception et flux de données employés pour garantir modularité et maintenabilité.',
    'arch.tab1': '1. Monolithe Modulaire (Back-End)',
    'arch.tab2': '2. Découpage Atomique (Front-End)',
    'arch.tab3': '3. Cycle SDLC (RKY Studio)',
    'arch.tab1.desc': 'Séparation stricte : Requête HTTP → Routeur → Middlewares Sécurité/Auth → Contrôleur → Couche de Services (Métier) → Data Access Layer (DAL) → Base de Données.',
    'arch.tab2.desc': 'Atomic Design structuré : Jetons Graphiques → Atomes (Boutons, Inputs) → Molécules (Formulaires) → Organismes (En-têtes, Modales) → Vues Métier.',
    'arch.tab3.desc': 'Cycle de production complet : Cadrage du besoin → Maquettes Figma → Contrôle TypeScript → Tests locaux → Déploiement Vercel Edge / CI/CD → Supervision continue.',

    // Projects / Technical Implementations
    'projects.title': 'Études de Cas & Développements de Production',
    'projects.label': '§ 5.0 ÉTUDES DE CAS',
    'projects.subtitle': 'Projets structurés sous l’angle de l’ingénierie logicielle : analyse du besoin, méthodologie architecturale et résultats mesurés.',
    'projects.filterAll': 'Tous les Projets (03)',
    'projects.filterBackend': 'Systèmes & Back-End',
    'projects.filterFrontend': 'UX/UI & Front-End',
    'projects.filterReact': 'Composants React',
    'projects.viewCase': 'Consulter l’Étude Complète',
    'projects.close': 'Fermer le Document',
    'projects.context': '1.0 Formulation du Problème & Besoins',
    'projects.methodology': '2.0 Méthodologie & Décisions d’Architecture',
    'projects.outcomes': '3.0 Résultats Mesurés & Évaluation UX',
    'projects.specs': 'Fiche Technique d’Ingénierie',
    'projects.frontend': 'Couche de Présentation (Front-End)',
    'projects.backend': 'Logique Serveur (Back-End)',
    'projects.data': 'Couche de Données & Stockage',
    'projects.deploy': 'Hébergement & Infrastructure Edge',
    'projects.visit': 'Accéder au Déploiement en Ligne',
    'projects.cite': 'Copier la Citation Académique (BibTeX)',

    // Project 1 — School
    'project1.title': 'Système de Gestion Scolaire Full-Stack',
    'project1.category': 'Génie Logiciel & Back-End',
    'project1.desc': 'Plateforme complète d’administration scolaire gérant inscriptions, classes, notes et édition de bulletins avec cohérence relationnelle.',
    'project1.context':
      'De nombreux établissements scolaires subissent des lenteurs administratives importantes dues à la dispersion des données dans des tableurs non centralisés et des dossiers papier. Ce manque de structure engendre des retards lors de l’édition des bulletins et des risques de perte d’historique scolaire.',
    'project1.methodology':
      'Une application web full-stack a été développée sur Node.js et JavaScript natif, privilégiant rapidité d’exécution et facilité de maintenance. L’architecture sépare clairement présentation, règles métier et persistance, appliquant un contrôle strict des entrées pour garantir la fiabilité des données.',
    'project1.outcomes':
      'Réduction de plus de 70 % du temps consacré à la consolidation des bulletins scolaires, avec une latence de réponse inférieure à 50 ms pour toutes les requêtes.',
    'project1.stack': 'Node.js, Express, JavaScript (ES6+), HTML5, CSS3',
    'project1.frontend': 'HTML5 Sémantique, CSS3 Flexbox/Grid, JavaScript Vanilla',
    'project1.backend': 'Moteur Node.js, Routeur Express & Middlewares',
    'project1.data': 'Modélisation Relationnelle (Élèves, Classes, Évaluations)',
    'project1.deployPlatform': 'GitHub Pages & Environnement Serveur Node.js',

    // Project 2 — Coffee
    'project2.title': 'Coffee Aura : Immersion Visuelle & Design Sensoriel Web',
    'project2.category': 'Conception UX/UI & Front-End',
    'project2.desc': 'Page d’accueil haut de gamme pour une marque de café artisanal, articulée autour de la théorie chromatique et du storytelling interactif.',
    'project2.context':
      'Les produits gastronomiques haut de gamme, comme les cafés de spécialité, reposent sur des stimuli sensoriels (arôme, chaleur, texture). Dans le commerce numérique, la plupart des sites emploient des modèles impersonnels qui échouent à transmettre l’authenticité et le prestige du produit.',
    'project2.methodology':
      'Une recherche approfondie en UI/UX a permis d’élaborer une palette de teintes chaudes et terroises à fort contraste. Un ensemble de micro-animations déclenchées au défilement a été intégré en CSS moderne et JavaScript, offrant un parcours narratif immersif.',
    'project2.outcomes':
      'Expérience utilisateur immersive avec score maximal de 100 % sur Google Lighthouse (Performance et Accessibilité), augmentant le temps moyen passé sur le site.',
    'project2.stack': 'HTML5 Sémantique, CSS3 Moderne, JavaScript ES6+',
    'project2.frontend': 'Mise en page réactive CSS Grid/Flexbox, Variables CSS Natives',
    'project2.backend': 'Architecture Statique Optimisée (Edge Delivery)',
    'project2.data': 'Catalogue de Produits Structuré en JSON',
    'project2.deployPlatform': 'CDN Mondial Haute Performance GitHub Pages',

    // Project 3 — NSSA
    'project3.title': 'NSSA Orgs : Architecture Modulaire en Composants React',
    'project3.category': 'Ingénierie Front-End & React',
    'project3.desc': 'Plateforme d’organisation collaborative développée selon les principes de l’Atomic Design avec déploiement continu automatisé.',
    'project3.context':
      'Les logiciels de gestion d’équipes accumulent souvent une importante dette technique front-end lorsqu’ils sont conçus sans modularité stricte, provoquant des duplications de code et des instabilités lors de l’ajout de nouvelles interfaces.',
    'project3.methodology':
      'L’interface a été construite sous React selon les règles de l’Atomic Design. Chaque composant (bouton, carte, modal, formulaire) a été isolé dans un module autonome avec contrats de propriétés stricts et styles encapsulés.',
    'project3.outcomes':
      'Niveau élevé de réutilisation logicielle (plus de 80 % des briques d’interface réutilisées) et chargement instantané grâce à l’infrastructure serverless de Vercel.',
    'project3.stack': 'React, JavaScript (ES6+), CSS Modulaire, Vercel Edge',
    'project3.frontend': 'Application SPA React, Architecture Atomique, Modules CSS',
    'project3.backend': 'Intégration d’APIs REST & Fonctions Serverless Cloud',
    'project3.data': 'Gestion Réactive d’État & Flux de Données Unidirectionnel',
    'project3.deployPlatform': 'Réseau Mondial Edge Vercel avec CI/CD Automatisé',

    // Research Topics Section
    'research.title': 'Axes de Recherche & Objectifs Scientifiques',
    'research.label': '§ 6.0 RECHERCHE UNIVERSITAIRE & AXES IFMA/EFREI',
    'research.subtitle': 'Domaines d’investigation scientifique ciblés pour les bourses de recherche et la coopération universitaire.',
    'research.topic1.title': '01. Architecture Monolithique Modulaire vs. Micro-frontends',
    'research.topic1.desc': 'Étude de l’impact de la complexité architecturale sur la latence réseau, les coûts d’infrastructure et la vélocité d’ingénierie.',
    'research.topic2.title': '02. Ingénierie des Design Tokens comme Pont Cognitif Multiplateforme',
    'research.topic2.desc': 'Standardisation des variables d’interface sémantiques et mesure de leur influence sur la réduction de la charge cognitive.',
    'research.topic3.title': '03. Évaluation Heuristique d’Utilisabilité dans les Systèmes Académiques',
    'research.topic3.desc': 'Application des critères de Nielsen et des règles WCAG 2.1 pour l’élimination des frictions dans les outils de gestion scolaire.',

    // Startup Section
    'startup.title': 'RKY Studio : Laboratoire d’Ingénierie & Agence Logicielle',
    'startup.label': '§ 7.0 LABORATOIRE APPLIQUÉ',
    'startup.tag': 'ENTREPRENEURIAT & DÉVELOPPEMENT LOGICIEL DE BOUT EN BOUT',
    'startup.p1':
      'L’excellence en ingénierie logicielle s’éprouve lors de la confrontation avec des exigences concrètes du marché. En tant que fondateur et responsable technique de RKY Studio, je conçois et déploie des solutions technologiques complètes — transformant des cahiers des charges complexes en applications fiables et prêtes pour la production.',
    'startup.p2':
      'Nos réalisations couvrent tout le cycle de vie logiciel : recueil des besoins, prototypage Figma haute fidélité, modélisation de bases de données, développement applicatif et déploiement cloud avec suivi de maintenance.',
    'startup.scopeTitle': 'Domaines d’Intervention & Solutions Développées',
    'startup.scope1': 'Systèmes de Gestion d’Entreprise (ERP/CRM) et Tableaux de Bord Web',
    'startup.scope2': 'Applications Mobiles Natives et Hybrides pour iOS et Android',
    'startup.scope3': 'Plateformes Numériques de Livraison, Menus Interactifs et E-Commerce',
    'startup.scope4': 'Conseil en Architecture Logicielle et Audit Technique UX/UI',
    'startup.cta': 'Visiter le Site Officiel de RKY Studio',

    // Footer & Contact
    'footer.title': 'Coordonnées Officielles & Réseau',
    'footer.label': '§ 8.0 JOURNAL DE COMMUNICATION',
    'footer.desc': 'Je suis disponible pour échanger sur des projets de recherche (IFMA), les programmes de mobilité académique (EFREI Paris), des opportunités en génie logiciel et des partenariats avec RKY Studio.',
    'footer.emailLabel': 'Courrier Électronique Direct (E-mail)',
    'footer.githubLabel': 'Dépôt de Code Source sur GitHub',
    'footer.rights': '© 2026 Alex Castro Cutrim Junior (Riuky). Dossier académique et technique maintenu publiquement.',
    'footer.builtWith': 'Développé avec Next.js 14 (App Router), Tailwind CSS v4 et Framer Motion.',

    // Interactive Terminal
    'cli.welcome': 'Riuky OS // Dossier CLI v2026.4.2\nTapez "help" pour afficher les commandes.',
    'cli.placeholder': 'Entrez une commande (ex: help, about, skills, projects, efrei, contact, clear)...',
  },
}

export default translations
