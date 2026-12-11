tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            darkbg: '#0B0F19',
            darkcard: '#111827',
            gemini: {
              blue: '#4285F4',
              cyan: '#06B6D4',
              purple: '#9B72CB',
            }
          }
        }
      }
    }

document.addEventListener('DOMContentLoaded', () => {
    // Dados dos 6 Cases Arquiteturais e Projetos
    const casesData = [
      {
        id: 1,
        category: "Cloud & Big Data",
        title: "Modernização Hyper-Scale: Mainframe para Azure Databricks",
        shortDesc: "Migração de fluxo batch mensal de 25 bilhões de registros de ambiente mainframe legado para processamento distribuído em nuvem com governança.",
        problem: "Fluxos batch críticos processando 25 bilhões de registros mensais em mainframe apresentavam janelas de execução de 5 a 10 dias, alto custo computacional e baixa flexibilidade analítica.",
        solution: "Redesenho arquitetural completo para processamento distribuído no Azure Databricks utilizando Apache Spark e Delta Lake, com pipelines particionados, auditoria e governança unificada de dados.",
        impact: "Redução do tempo de processamento mensal de 5–10 dias para apenas 2–4 horas (ganho superior a 95% de eficiência operacional) com rastreabilidade integral.",
        stack: ["Azure Databricks", "Apache Spark", "Delta Lake", "Mainframe Modernization", "Data Governance", "Python/SQL"]
      },
      {
        id: 2,
        category: "IA & Multi-Agentes",
        title: "Arquitetura Multi-Agente & RAG Self-Hosted",
        shortDesc: "Orquestração de agentes autônomos e pipelines de recuperação aumentada por geração (RAG) em infraestrutura Linux dedicada e conteinerizada.",
        problem: "Necessidade de executar fluxos complexos de pesquisa, indexação semântica e automação inteligente com controle total sobre privacidade de dados, modelos locais e custos de inferência.",
        solution: "Implantação de stack self-hosted via Docker Compose em servidores Ubuntu e RHEL 10 orquestrando múltiplos agentes (CrewAI, LlamaIndex, LangChain), inferência local com Ollama, Open WebUI e banco vetorial pgvector.",
        impact: "Execução autônoma de workflows multi-agente com soberania total de dados, baixa latência na busca semântica e modularidade para troca rápida de LLMs.",
        stack: ["CrewAI", "LlamaIndex", "LangChain", "Ollama", "Open WebUI", "pgvector", "Docker Compose", "Ubuntu / RHEL 10"]
      },
      {
        id: 3,
        category: "Sistemas Distribuídos",
        title: "Pipeline Orientado a Eventos & Ingestão Assíncrona",
        shortDesc: "Arquitetura event-driven resiliente para consumo, enriquecimento e persistência de dados cadastrais públicos (API IBGE/CNAE) em alta escala.",
        problem: "Integrações síncronas com APIs externas (IBGE/CNAE) sofriam com gargalos de vazão, indisponibilidades intermitentes e acoplamento entre serviços consumidores.",
        solution: "Desenvolvimento de pipeline assíncrono orientado a eventos em Java 17/21 utilizando tópicos particionados no Confluent Kafka para desacoplamento e persistência flexível no MongoDB Atlas.",
        impact: "Alta resiliência a falhas externas, controle preciso de backpressure, reprocessamento seguro e disponibilidade contínua dos dados hidratados.",
        stack: ["Java 17/21", "Confluent Kafka", "MongoDB Atlas", "Event-Driven Architecture", "API IBGE/CNAE", "REST APIs"]
      },
      {
        id: 4,
        category: "Sistemas Distribuídos",
        title: "Plataformas Críticas de Prevenção a Fraudes & PLD/FT",
        shortDesc: "Arquitetura e evolução de ecossistemas bancários de missão crítica (SAFER, PLDFT, FÊNIX) em ambientes híbridos e multi-cloud.",
        problem: "Exigência rigorosa de baixa latência, alta disponibilidade e conformidade regulatória na análise e prevenção a fraudes financeiras e lavagem de dinheiro (PLD/FT).",
        solution: "Estruturação de microsserviços desacoplados baseados em Arquitetura Hexagonal e MVC, gerenciamento centralizado de APIs (APIM) e orquestração em ambientes híbridos Azure, AWS e OpenShift (OCP).",
        impact: "Operação contínua de plataformas críticas de segurança financeira com escalabilidade elástica, isolamento de domínio e rápida evolução regulatória.",
        stack: ["SAFER / PLDFT / FÊNIX", "Arquitetura Hexagonal", "APIM", "Azure", "AWS", "OpenShift (OCP)", "Microsserviços"]
      },
      {
        id: 5,
        category: "Comunidade & Educação",
        title: "Plano de Voo: Arquitetura de Pesquisa com Google Gemini & NotebookLM",
        shortDesc: "Metodologia de estudo ativo e organização científica desenvolvida para pós-graduandos do IFMT no programa Embaixadores Estudantis Google.",
        problem: "Estudantes de pós-graduação enfrentam sobrecarga de artigos científicos e documentações técnicas sem um fluxo estruturado de síntese e validação ativa do aprendizado.",
        solution: "Criação de um roteiro prático combinando Google NotebookLM para curadoria e cruzamento de fontes verificadas com Google Gemini e Gemini Live aplicando a Técnica Feynman.",
        impact: "Aceleração da revisão bibliográfica, retenção ativa de conceitos complexos de Engenharia DevOps e engajamento comunitário no IFMT.",
        stack: ["Google Gemini", "NotebookLM", "Gemini Live", "Técnica Feynman", "IFMT", "Embaixadores Google 2026"]
      },
      {
        id: 6,
        category: "Comunidade & Educação",
        title: "Observabilidade & IoT Edge / Monitoramento Distribuído",
        shortDesc: "Stack unificada de telemetria, métricas em tempo real e análise centralizada de logs para ambientes distribuídos e dispositivos de borda.",
        problem: "Falta de visibilidade unificada sobre saúde de serviços distribuídos, latência de pipelines e eventos de borda dificultava o diagnóstico proativo de incidentes.",
        solution: "Implementação de arquitetura de observabilidade conteinerizada com Docker, coleta de métricas de séries temporais via Prometheus, dashboards operacionais no Grafana e indexação de logs com Elastic Stack.",
        impact: "Detecção antecipada de anomalias, redução expressiva no tempo médio de diagnóstico (MTTD) e visibilidade ponta a ponta da infraestrutura.",
        stack: ["Prometheus", "Grafana", "Elastic Stack", "Docker", "IoT Edge", "Observability", "Linux"]
      }
    ];

    const projectsGrid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectModal = document.getElementById('project-modal');
    const closeProjectModalBtn = document.getElementById('close-project-modal-btn');
    const closeProjectModalFooter = document.getElementById('close-project-modal-footer');

    // Renderiza os cards filtrados
    function renderCases(category = 'Todos') {
      projectsGrid.innerHTML = '';
      const list = category === 'Todos'
        ? casesData
        : casesData.filter(item => item.category === category);

      list.forEach(item => {
        const card = document.createElement('article');
        card.className = 'group rounded-3xl bg-[#111827] border border-slate-800 hover:border-sky-500/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer shadow-lg';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Inspecionar case ${item.title}`);

        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-sky-300 text-xs font-mono font-medium">
                ${item.category}
              </span>
              <span class="text-slate-500 group-hover:text-sky-400 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </span>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors leading-snug">
              ${item.title}
            </h3>
            <p class="text-sm text-slate-400 mt-3 leading-relaxed">
              ${item.shortDesc}
            </p>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
            ${item.stack.slice(0, 4).map(tech => `
              <span class="px-2.5 py-1 rounded-lg bg-[#0B0F19] border border-slate-800 text-[11px] font-mono text-slate-300">${tech}</span>
            `).join('')}
            ${item.stack.length > 4 ? `<span class="px-2 py-1 rounded-lg bg-[#0B0F19] text-[11px] font-mono text-slate-500">+${item.stack.length - 4}</span>` : ''}
          </div>
        `;

        card.addEventListener('click', () => openProjectModal(item));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProjectModal(item);
          }
        });

        projectsGrid.appendChild(card);
      });
    }

    function openProjectModal(item) {
      document.getElementById('modal-category').textContent = item.category;
      document.getElementById('modal-title').textContent = item.title;
      document.getElementById('modal-problem').textContent = item.problem;
      document.getElementById('modal-solution').textContent = item.solution;
      document.getElementById('modal-impact').textContent = item.impact;

      const tagsEl = document.getElementById('modal-tags');
      tagsEl.innerHTML = item.stack.map(tech => `
        <span class="px-3 py-1.5 rounded-xl bg-[#0B0F19] border border-slate-700 text-xs font-mono text-sky-300">${tech}</span>
      `).join('');

      projectModal.classList.remove('hidden');
      projectModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
      projectModal.classList.add('hidden');
      projectModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    closeProjectModalBtn.addEventListener('click', closeProjectModal);
    closeProjectModalFooter.addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });

    // Filtros de Projetos
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
          b.classList.remove('active', 'bg-gradient-to-r', 'from-blue-600', 'via-sky-500', 'to-purple-600', 'text-white', 'shadow-md', 'shadow-blue-600/20', 'font-semibold');
          b.classList.add('bg-[#111827]', 'border', 'border-slate-800', 'text-slate-300', 'font-medium');
        });
        btn.classList.add('active', 'bg-gradient-to-r', 'from-blue-600', 'via-sky-500', 'to-purple-600', 'text-white', 'shadow-md', 'shadow-blue-600/20', 'font-semibold');
        btn.classList.remove('bg-[#111827]', 'border', 'border-slate-800', 'text-slate-300', 'font-medium');
        renderCases(btn.dataset.filter);
      });
    });

    // Abas Formação vs Certificações
    const eduTabBtns = document.querySelectorAll('.edu-tab-btn');
    const eduPanels = document.querySelectorAll('.edu-panel');

    eduTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        eduTabBtns.forEach(b => {
          b.classList.remove('active', 'bg-gradient-to-r', 'from-blue-600/90', 'to-purple-600/90', 'text-white', 'shadow', 'font-semibold');
          b.classList.add('text-slate-400', 'font-medium');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active', 'bg-gradient-to-r', 'from-blue-600/90', 'to-purple-600/90', 'text-white', 'shadow', 'font-semibold');
        btn.classList.remove('text-slate-400', 'font-medium');
        btn.setAttribute('aria-selected', 'true');

        const target = `panel-${btn.dataset.tab}`;
        eduPanels.forEach(panel => {
          panel.classList.toggle('hidden', panel.id !== target);
        });
      });
    });

    // Modal de Contato & Copiar E-mail
    const contactModal = document.getElementById('contact-modal');
    const openContactBtn = document.getElementById('open-contact-modal-btn');
    const openContactFooterBtn = document.getElementById('open-contact-modal-footer-btn');
    const closeContactBtn = document.getElementById('close-contact-modal-btn');
    const copyEmailBtn = document.getElementById('copy-email-action');

    function openContactModal() {
      contactModal.classList.remove('hidden');
      contactModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeContactModal() {
      contactModal.classList.add('hidden');
      contactModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    openContactBtn.addEventListener('click', openContactModal);
    openContactFooterBtn.addEventListener('click', openContactModal);
    closeContactBtn.addEventListener('click', closeContactModal);
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContactModal();
    });

    copyEmailBtn.addEventListener('click', () => {
      const emailText = document.getElementById('email-display').textContent;
      const tempInput = document.createElement('input');
      tempInput.value = emailText;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        copyEmailBtn.textContent = 'Copiado!';
        copyEmailBtn.classList.replace('bg-blue-600', 'bg-emerald-600');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copiar E-mail';
          copyEmailBtn.classList.replace('bg-emerald-600', 'bg-blue-600');
        }, 2200);
      } catch (err) {
        copyEmailBtn.textContent = 'Selecione acima';
      }
      document.body.removeChild(tempInput);
    });

    // Fechar modais com tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!projectModal.classList.contains('hidden')) closeProjectModal();
        if (!contactModal.classList.contains('hidden')) closeContactModal();
      }
    });

    // Menu Mobile
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');

    mobileMenuBtn.addEventListener('click', () => {
      const willOpen = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      iconOpen.classList.toggle('hidden');
      iconClose.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Inicializar grid
    renderCases('Todos');
});
