// Content for the history, FNNS and corporate-training pages, plus the services additions
// (sources: alloraesg.framer.website, testeallora097.framer.website, allora.ao, allora.ao/1a-edicao).
const A = "/sites/allora";
const E = `${A}/esg`;
const F = `${A}/fnns`;

/* ----------------------------------------------------------------- numbers */
export const keyNumbers = [
  { value: "2016", label: "ano de fundação" },
  { value: "8", label: "anos de experiência" },
  { value: "+30", label: "empresas acompanhadas" },
  { value: "831", label: "certificados ESG emitidos" },
  { value: "+20", label: "iniciativas de impacto" },
];

/* --------------------------------------------------------------- services */
export const moreServices = [
  {
    code: "AIS",
    title: "Avaliação de Impacto Social",
    text: "Análise de efeitos sociais de projetos sobre comunidades, identificação de grupos vulneráveis, mapeamento de stakeholders e Plano de Reassentamento Social (PRS).",
  },
  {
    code: "EIA",
    title: "Estudo de Impacte Ambiental",
    text: "Avaliação técnica, científica e legal dos impactos ambientais de projetos, com diagnóstico, medidas de mitigação, apoio ao licenciamento e consultas públicas. Conforme a legislação angolana aplicável.",
  },
  {
    code: "PGR",
    title: "Plano de Gestão de Resíduos",
    text: "Gestão responsável de resíduos sólidos e industriais, com inventário, segregação, transporte, estratégias de redução e conformidade com normas nacionais e internacionais.",
  },
  {
    code: "GRP",
    title: "Gestão de Resíduos Petrolíferos",
    text: "Serviços especializados para o setor energético: recolha, transporte e tratamento de lamas oleosas, borras e efluentes contaminados, com rastreabilidade e conformidade sectorial.",
  },
  {
    code: "EVT",
    title: "Eventos de Negócios Sustentáveis",
    text: "Organização de conferências, fóruns, workshops e eventos corporativos com curadoria de conteúdo, gestão logística e envolvimento de parceiros e patrocinadores.",
  },
];

export const method = [
  { n: "01", title: "Diagnóstico", text: "Mapeamos riscos, maturidade ESG, emissões e oportunidades prioritárias para o negócio." },
  { n: "02", title: "Estratégia", text: "Definimos metas, políticas, roteiro de acção e indicadores alinhados à realidade da empresa." },
  { n: "03", title: "Implementação", text: "Acompanhamos equipas, formações, projectos e mudanças operacionais com foco em execução." },
  { n: "04", title: "Medição", text: "Organizamos evidências, métricas e relatórios para comunicar progresso com transparência." },
];

export const standardsAll = [
  "GRI",
  "GHG Protocol",
  "ISO 14001",
  "ISO 14064",
  "TCFD",
  "ODS",
  "Acordo de Paris",
  "Pacto Global da ONU",
];

export const sectorsList = [
  "Petróleo e gás",
  "Indústria",
  "Construção",
  "Energia",
  "Mineração",
  "Logística",
  "Agricultura",
  "Banca",
  "Setor público",
  "ONG",
];

export const impactLab = [
  { title: "Circularidade", text: "Papel Semente, EcoBag e materiais com segunda vida." },
  { title: "Comunidade", text: "Hortas urbanas, saúde pública e educação ambiental." },
  { title: "Governança", text: "FNNS, Academia ESG e Carbono Neutro." },
];

/* ------------------------------------------------------------------ history */
export const founder = {
  name: "Nara Machado",
  role: "Fundadora, CEO e Diretora-Geral",
  bio: "Especialista em ESG e sustentabilidade corporativa, Nara Machado fundou a ALLORA em 2016 para aproximar o rigor técnico da gestão ambiental das decisões de negócio em Angola.",
  quote: "Cada projecto que realizamos é uma semente plantada no futuro de Angola.",
  message:
    "Acreditamos que comunicar e operar de forma sustentável é um acto de responsabilidade. A ALLORA nasceu do desejo de transformar o ambiente empresarial angolano, integrando o rigor técnico com o propósito social.",
};

export const timeline = [
  {
    year: "2016",
    title: "Fundação da ALLORA",
    text: "Nara Machado funda a ALLORA em Luanda, com a ambição de tornar a sustentabilidade uma ferramenta de gestão.",
  },
  {
    year: "Serviços ambientais",
    title: "Estudos e gestão ambiental",
    text: "Estudos de Impacte Ambiental, Planos de Gestão Ambiental e gestão de resíduos para empresas e instituições.",
  },
  {
    year: "ESG e carbono",
    title: "Da conformidade à estratégia",
    text: "Consultoria ESG, gestão de carbono, formação corporativa e projetos de economia circular como o Papel Semente e a EcoBag.",
  },
  {
    year: "2025",
    title: "1.º Fórum Nacional de Negócios Sustentáveis",
    text: "423 participantes no Hotel Epic Sana, em Luanda, sob o lema “Sustentabilidade, o Coração da Nova Economia”.",
  },
  {
    year: "2026",
    title: "2.º FNNS, neutro em carbono",
    text: "508 participantes no Hotel InterContinental e 47 CERs cancelados para compensar as emissões do evento.",
  },
  {
    year: "2027",
    title: "3.º FNNS",
    text: "Uma edição maior, com mais participação internacional e foco em acelerar a transição para uma economia sustentável.",
  },
];

/* --------------------------------------------------------------------- FNNS */
/** One edition of the Forum. Figures and conclusions come from ALLORA's official impact report. */
export type FnnsEdition = {
  id: string;
  label: string;
  date: string;
  place: string;
  motto: string;
  figure: string;
  figureLabel: string;
  opening: string;
  highlights: string[];
  panels: string[];
  recommendations: string[];
  stats?: { value: string; label: string }[];
  conclusions?: { title: string; text: string }[];
  audience?: string[];
  sectors?: string[];
  commitments?: { what: string; who: string }[];
};

export const fnnsPage = {
  ticketUrl: "https://ticket.ao/event/2o-forum-nacional-de-negocios-sustentaveis/",
  logo: "/img/fnns-logo.png",
  logoCompact: "/img/fnns-logo-compact.png",
  hero: `${A}/forum-plateia.jpg`,
  intro:
    "Organizado pela ALLORA, o FNNS é o ponto de encontro entre o setor público, o setor privado, a sociedade civil, a academia, as startups e a juventude para acelerar os negócios sustentáveis em Angola.",
  mission:
    "Promover o diálogo e a ação entre o setor público, o setor privado e parceiros estratégicos para impulsionar negócios sustentáveis, integrar os princípios ESG e apoiar um desenvolvimento económico inclusivo em Angola.",
  vision:
    "Ser a principal plataforma nacional de negócios sustentáveis, com influência em políticas públicas, investimento e práticas empresariais, posicionando Angola como hub africano de sustentabilidade e inovação.",
  values: [
    "Sustentabilidade ética e transparente",
    "Inovação com propósito",
    "Colaboração intersetorial",
    "Inclusão",
    "Rigor técnico",
  ],
  objectives: [
    "Promover o debate técnico sobre transição energética e economia verde.",
    "Difundir e consolidar práticas ESG nas organizações angolanas.",
    "Criar networking institucional, empresarial e governamental.",
    "Valorizar jovens, startups e PME como motores de inovação.",
    "Alinhar a agenda empresarial com os Objetivos de Desenvolvimento Sustentável.",
  ],
  editions: [
    {
      id: "1a-edicao",
      label: "1.ª edição",
      date: "21 de Fevereiro de 2025",
      place: "Hotel Epic Sana, Luanda",
      motto: "Sustentabilidade, o Coração da Nova Economia",
      figure: "423",
      figureLabel: "participantes",
      opening: "Abertura pela Dra. Augusta Fortes, Secretária de Estado para o Comércio e Serviços, com a participação do PNUD (Dr. Jesus Kiteque).",
      highlights: ["Entrada no mercado e prova de conceito da plataforma.", "Presença de um convidado internacional."],
      panels: [
        "Políticas e Regulamentos Existentes · moderação de Teresa Augusto",
        "Financiamentos Verdes e Investimentos Sustentáveis · moderação de Olívia André",
        "O Futuro dos Negócios Sustentáveis · moderação de Ludy Sebastião, com Nara Machado e Filipe Borges",
      ],
      recommendations: [
        "Educação e cultura de sustentabilidade",
        "Ambiente regulatório e governação",
        "Financiamento sustentável",
        "Inovação e economia circular",
        "Ação climática e crédito de carbono",
        "Parcerias público-privadas",
        "Agricultura sustentável e resiliência climática",
      ],
    },
    {
      id: "2a-edicao",
      label: "2.ª edição",
      date: "10 de Março de 2026 · 08h00–16h00",
      place: "Hotel InterContinental, Luanda",
      motto: "Desenhando um Futuro Sustentável",
      figure: "508",
      figureLabel: "participantes, +20% face à 1.ª edição",
      opening: "Posicionamento nacional do Fórum, com um Secretário de Estado na sessão de abertura.",
      highlights: [
        "Reuniões estratégicas B2B e B2G, exclusivas para ingressos VIP com credenciação prévia: patrocinadores e parceiros, decisores públicos, executivos, investidores e líderes setoriais.",
        "Medição da pegada de carbono do evento, com certificação Compensei.",
        "36 participantes com deficiência auditiva, com interpretação simultânea em língua gestual (ODS 10 e 16).",
        "Cobertura da TPA, TV Zimbo, TV Girassol e Rádio Nacional.",
        "Certificado digital de participação para todos os inscritos.",
      ],
      panels: [],
      recommendations: [],
      stats: [
        { value: "13", label: "oradores e painelistas" },
        { value: "11", label: "sectores representados" },
        { value: "8", label: "países representados" },
        { value: "10", label: "observadores internacionais" },
        { value: "200+", label: "decisores presentes" },
        { value: "36", label: "participantes com deficiência auditiva" },
      ],
      conclusions: [
        {
          title: "Sustentabilidade como estratégia de negócio",
          text: "A sustentabilidade em Angola passou da fase conceptual para a operacional. A principal barreira já não é a consciencialização, é a execução e a falta de instrumentos especializados.",
        },
        {
          title: "Financiamento sustentável",
          text: "Angola tem acesso potencial a instrumentos de financiamento climático internacional ainda por explorar. Foi expressa a vontade de criar um grupo de trabalho público-privado para as finanças verdes.",
        },
        {
          title: "Tecnologia, inovação e IA",
          text: "A inteligência artificial é um acelerador crítico da transição sustentável, e Angola pode adotar tecnologias de monitorização ambiental num salto tecnológico direto.",
        },
      ],
      audience: [
        "Governo e instituições públicas",
        "Empresas nacionais e internacionais",
        "Instituições financeiras e bancárias",
        "Academia e investigadores",
        "Sociedade civil e jovens empreendedores",
      ],
      sectors: [
        "Petróleo e gás",
        "Banca e finanças",
        "Saúde",
        "Telecomunicações e comunicação",
        "Grupos empresariais",
        "Indústria",
        "Energia renovável",
        "Minas e recursos naturais",
        "Construção e imobiliário",
        "Educação",
      ],
      commitments: [
        { what: "Grupo de trabalho público-privado para as finanças verdes", who: "Sector bancário, Governo e ALLORA" },
        { what: "Programa nacional de certificação ESG para PME angolanas", who: "ALLORA e parceiros académicos" },
        { what: "Protocolo Angola–Moçambique de colaboração em sustentabilidade", who: "Delegação moçambicana" },
        { what: "Missão de prospecção de investimento climático em Angola", who: "Observadores internacionais" },
        { what: "Lançamento do 1.º Fórum Africano de Negócios Sustentáveis", who: "Comissão africana" },
        { what: "Integração do FNNS na agenda oficial de promoção do investimento", who: "Governo angolano" },
      ],
    },
    {
      id: "3a-edicao",
      label: "3.ª edição",
      date: "12 de Março de 2027 · 10:00–17:00",
      place: "Luanda · em breve",
      motto: "Da estratégia ao impacto",
      figure: "700+",
      figureLabel: "participantes (meta)",
      opening:
        "Uma edição maior, com mais participação internacional e foco em acelerar a transição para uma economia sustentável.",
      highlights: ["Internacionalização do Fórum, com foco em Moçambique e Cabo Verde."],
      panels: [],
      recommendations: [],
      stats: [
        { value: "6+", label: "países representados (meta)" },
        { value: "5+", label: "oradores internacionais (meta)" },
        { value: "15+", label: "parceiros estratégicos (meta)" },
      ],
    },
  ] as FnnsEdition[],
  speakers: [
    { name: "Cecília Bernardo", role: "Especialista Sénior em Alterações Climáticas, ONU", photo: "/img/fnns-pessoas/cecilia-bernardo.webp" },
    { name: "Vilena Silva", role: "CEO da Startup Compensei", photo: "/img/fnns-pessoas/vilena-silva.webp" },
    { name: "Lizângela Clélia da Silva", role: "Diretora-Geral, Green Intelligence", photo: "/img/fnns-pessoas/lizangela-da-silva.webp" },
    { name: "Adão Gimbo Matari", role: "FADA", photo: "/img/fnns-pessoas/adao-gimbo.webp" },
    { name: "Eduardo Mendes Simba", role: "Mestre em Direito do Ambiente", photo: "/img/fnns-pessoas/eduardo-simba.webp" },
    { name: "Adriano Sebastião", role: "Agronegócio e transição energética", photo: "/img/fnns-pessoas/adriano-sebastiao.webp" },
    { name: "Felipe Moraes Borges", role: "Portfólios sustentáveis, IA e sustentabilidade", photo: "/img/fnns-pessoas/felipe-borges.webp" },
  ],
  moderators: [
    { name: "Teresa Augusto", role: "Engenheira de Petróleo e Gás", photo: "/img/fnns-pessoas/teresa-augusto.webp" },
    { name: "Wilson Mendes", role: "Mestre em Energias Renováveis", photo: "/img/fnns-pessoas/wilson-mendes.webp" },
    { name: "Karina Gonçalves", role: "Jurista e comunicadora", photo: "/img/fnns-pessoas/karina-goncalves.webp" },
    { name: "Ludy Sebastião", role: "Mestre em Gestão de Petróleo e Gás", photo: "/img/fnns-pessoas/ludy-sebastiao.webp" },
    { name: "Olívia André", role: "Mestre em Estudos do Ambiente e da Sustentabilidade", photo: "/img/fnns-pessoas/olivia-andre.webp" },
    { name: "Jeovani da Costa", role: "Mestre em Economia Empresarial", photo: "/img/fnns-pessoas/jeovani-da-costa.webp" },
  ],
  organisers: [
    { name: "Nara Machado", role: "Organização · CEO da ALLORA", photo: "/img/fnns-pessoas/nara-machado.webp" },
    { name: "Lázaro Vicente", role: "Organização · Mestre em Gestão e Organização de Eventos", photo: "/img/fnns-pessoas/lazaro-vicente.webp" },
    { name: "Winne Cadete", role: "Organização · Mestre em Ambiente e Desenvolvimento", photo: "/img/fnns-pessoas/winne-cadete.webp" },
  ],
  gallery: {
    "1a-edicao": [
      { src: `${F}/fnns-1-edicao-grupo.webp`, alt: "Fotografia de grupo da 1.ª edição do FNNS" },
    ],
    "2a-edicao": [
      { src: `${A}/forum-plateia.jpg`, alt: "Plateia do 2.º FNNS" },
      { src: `${F}/fnns-2-edicao-palco.webp`, alt: "Intervenção no palco do 2.º FNNS" },
      { src: `${F}/fnns-2-edicao-grupo.webp`, alt: "Fotografia de grupo do 2.º FNNS" },
      { src: `${A}/forum-grupo.jpg`, alt: "Participantes do 2.º FNNS" },
    ],
  } as Record<string, { src: string; alt: string }[]>,
  partnerGroups: [
    { title: "Parceiros", items: ["Parceiro", "Parceiro", "Parceiro", "Parceiro"] },
    { title: "Parceiros Institucionais", items: ["Instituição", "Instituição", "Instituição"] },
    { title: "Patrocinadores", items: ["Patrocinador", "Patrocinador", "Patrocinador", "Patrocinador"] },
  ],
  testimonials: [
    "O Fórum superou as minhas expectativas. Conteúdo relevante, bem estruturado e com oradores que dominam a agenda da sustentabilidade em Angola.",
    "Um espaço de aprendizagem prática e networking estratégico. Saí do Fórum com contactos e ideias concretas para aplicar no meu negócio.",
    "Um evento necessário e muito bem organizado, que trouxe clareza sobre ESG e o papel das empresas no desenvolvimento sustentável do país.",
    "Destaco a abordagem pragmática sobre sustentabilidade e rentabilidade. O Fórum mostrou que ESG não é custo, é investimento.",
    "Foi inspirador ver iniciativas nacionais a serem valorizadas. O Fórum abriu portas para novas parcerias.",
    "Debates atuais, bem moderados e alinhados com os desafios reais do mercado angolano. Recomendo fortemente.",
    "Excelente organização e pontualidade. Os painéis foram objetivos e focados em soluções práticas.",
    "O Fórum criou pontes importantes entre o setor público, privado e a sociedade civil. Isso faz toda a diferença.",
    "A coerência entre discurso e prática foi notável. O papel semente trouxe inovação à comunicação do Fórum.",
  ],
  faq: [
    {
      q: "O evento é pago?",
      a: "Sim. O FNNS é um evento pago, com diferentes tipos de bilhete. Os valores variam de acordo com a modalidade de inscrição e os benefícios associados.",
    },
    {
      q: "Como me inscrevo?",
      a: "A inscrição é feita online. Após o pagamento, recebe um e-mail de confirmação com todas as informações de acesso ao evento.",
    },
    {
      q: "Há transmissão online?",
      a: "O fórum é presencial e pode contar com transmissão online para os inscritos, conforme o tipo de bilhete escolhido.",
    },
    {
      q: "Recebo certificado?",
      a: "Sim. Todos os participantes inscritos recebem um certificado digital de participação após o evento.",
    },
    {
      q: "Como posso patrocinar ou ser parceiro?",
      a: "Preencha o formulário “Patrocínios & Parcerias” nesta página. A organização entra em contacto com as propostas, benefícios e condições disponíveis.",
    },
  ],
};

/* ------------------------------------------------------- corporate training */
export const training = {
  hero: `${E}/servico-formacao.webp`,
  intro:
    "Programas práticos de sustentabilidade, ESG e gestão ambiental para lideranças e equipas que querem levar a sustentabilidade do discurso para a operação.",
  academy:
    "A Academia ESG é o programa de capacitação da ALLORA: conteúdos técnicos, casos angolanos e avaliação final com certificado. Até hoje, 831 profissionais foram certificados.",
  formats: [
    { title: "In-company", text: "Formações desenhadas à medida da empresa, nas suas instalações, com exemplos do seu sector e da sua operação." },
    { title: "Workshops", text: "Sessões curtas e práticas sobre um tema concreto, para equipas que precisam de aplicar rapidamente." },
    { title: "Programas de liderança", text: "Percursos para administradores e diretores integrarem ESG na estratégia, no risco e na tomada de decisão." },
  ],
  audience: [
    "Administração e direção executiva",
    "Equipas de ambiente, saúde e segurança",
    "Recursos humanos e responsabilidade social",
    "Finanças, risco e compliance",
    "Operações, compras e logística",
    "Comunicação e relações institucionais",
  ],
  themes: [
    "Fundamentos de ESG",
    "Gestão de carbono e inventário de emissões (GHG Protocol)",
    "Relatórios de sustentabilidade (GRI)",
    "Sistemas de gestão ambiental (ISO 14001)",
    "Gestão de resíduos e economia circular",
    "Impacto social e relação com comunidades",
  ],
};
