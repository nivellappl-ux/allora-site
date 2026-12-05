// All ALLORA copy in one place (source: alloraesg.framer.website + materials supplied by ALLORA).
const A = "/sites/allora";
// Original design imagery (trees, branches, textures) kept as in the cloned site.
const D = "/sites/isacademy";
// ESG photography (Unsplash licence) and FNNS photos supplied by ALLORA / allora.ao.
const E = `${A}/esg`;
const F = `${A}/fnns`;

export const company = {
  name: "ALLORA",
  tagline: "Sustentabilidade na prática",
  short:
    "Empresa angolana especializada em sustentabilidade corporativa, consultoria ESG, gestão de carbono e inovação empresarial.",
  since: "2016",
  phones: ["+244 923 268 817", "+244 929 358 401"],
  email: "geral@allora.co.ao",
  city: "Luanda, Angola",
  address: "Condomínio Bengo, 9.º andar, Porta D, Vila Alice, Luanda",
  // WhatsApp: número a confirmar pela ALLORA (usa o telefone principal).
  whatsapp: "244923268817",
  legal: "© 2026 ALLORA (SU), LDA.",
  areas: "Consultoria ESG • Gestão de Carbono • Estudos Ambientais • Economia Circular",
  socials: [
    { name: "Instagram", href: "https://instagram.com/allorasulda" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/allora-su-lda-b7954a31a" },
    { name: "YouTube", href: "https://www.youtube.com/@alloralda7806" },
    { name: "Linktree", href: "https://linktr.ee/AlloraEsg" },
  ],
};

export const ceo = {
  name: "Nara Machado",
  role: "CEO e Diretora-Geral",
  photo: `${A}/nara-machado.jpg`,
  signature: `${A}/assinatura-nara-machado.webp`,
  signatureWhite: `${A}/assinatura-nara-machado-branca.webp`,
};

export const partners = [
  { name: "Banco Millennium Atlântico", src: `${A}/parceiro-atlantico.webp` },
  { name: "Porto de Luanda", src: `${A}/parceiro-porto-luanda.webp` },
  { name: "Sonangol", src: `${A}/parceiro-sonangol.png` },
  { name: "Governo de Angola", src: `${A}/parceiro-governo-angola.png` },
  { name: "INAPEM", src: `${A}/parceiro-inapem.png` },
  { name: "Refriango", src: `${A}/parceiro-refriango.png` },
  { name: "Ministério do Comércio (MINCO)", src: `${A}/parceiro-minco.png` },
];

export const about = {
  title: "Transformamos empresas em referências de sustentabilidade.",
  p1: "A ALLORA é uma empresa angolana especializada em sustentabilidade corporativa, consultoria ESG, gestão de carbono e inovação empresarial.",
  p2: "A nossa missão é ajudar organizações a crescerem de forma responsável, integrando práticas ambientais, sociais e de governança em todos os níveis de decisão.",
  p3: "Somos membros do Pacto Global da ONU e alinhamos todos os projetos aos Objetivos de Desenvolvimento Sustentável (ODS).",
};

export const stats = [
  { value: "+8", label: "anos de experiência em sustentabilidade corporativa" },
  { value: "+30", label: "empresas atendidas em vários sectores" },
  { value: "+20", label: "projetos executados" },
  { value: "831", label: "profissionais certificados" },
];

export const extraStats = [
  { value: "+2", label: "Fóruns Nacionais de Negócios Sustentáveis organizados" },
];

export const reasons = [
  {
    n: "01",
    title: "Especialização em ESG",
    text: "Desenvolvendo estratégias ESG completas que ajudam empresas a crescer com responsabilidade, alinhando performance financeira e impacto sustentável.",
  },
  {
    n: "02",
    title: "Resultados Mensuráveis",
    text: "Criando projetos baseados em dados e indicadores reais que permitem às empresas acompanhar, medir e melhorar o seu impacto, transformamos desafios ambientais.",
  },
  {
    n: "03",
    title: "Gestão de Carbono",
    text: "Gestão completa de carbono com medição, redução e compensação de emissões, alinhada a padrões internacionais e metas reais de descarbonização.",
  },
  {
    n: "04",
    title: "Impacto e Inovação",
    text: "Implementando iniciativas inovadoras que transformam sustentabilidade em vantagem competitiva e valor de longo prazo para organizações e comunidades.",
  },
];

export type Service = {
  slug: string;
  n: string;
  title: string;
  text: string;
  img: string;
  tag: string;
  items: string[];
};

export const services: Service[] = [
  {
    slug: "consultoria-esg",
    n: "01",
    title: "Consultoria ESG",
    tag: "Estratégia",
    text: "Realizamos diagnósticos, desenvolvemos estratégias, definimos indicadores de desempenho (KPIs), implementamos planos de ação, acompanhamos resultados e apoiamos na elaboração de relatórios de sustentabilidade.",
    img: `${E}/servico-consultoria-esg.webp`,
    items: ["Diagnóstico ESG", "KPIs", "Relatórios"],
  },
  {
    slug: "gestao-de-carbono",
    n: "02",
    title: "Gestão de Carbono",
    tag: "Descarbonização",
    text: "Gestão completa de carbono com medição, redução e compensação de emissões, alinhada a padrões internacionais como o GHG Protocol e a metas reais de descarbonização.",
    img: `${E}/servico-gestao-carbono.webp`,
    items: ["Medição", "Redução", "Compensação"],
  },
  {
    slug: "estudos-ambientais",
    n: "03",
    title: "Estudos e Gestão Ambiental",
    tag: "Ambiente",
    text: "Estudos de Impacte Ambiental (EIA), Planos de Gestão Ambiental (PGA) e Gestão de Resíduos, seguindo normas globais como a ISO 14001.",
    img: `${E}/servico-estudos-ambientais.webp`,
    items: ["EIA", "PGA", "Gestão de Resíduos"],
  },
  {
    slug: "formacao-corporativa",
    n: "04",
    title: "Formação Corporativa",
    tag: "Capacitação",
    text: "Programas de formação para equipas e lideranças que querem integrar a sustentabilidade nas decisões do dia a dia. Já certificámos 831 profissionais.",
    img: `${E}/servico-formacao.webp`,
    items: ["Equipas", "Lideranças", "Certificação"],
  },
  {
    slug: "impacto-social-e-eventos",
    n: "05",
    title: "Impacto Social e Eventos Sustentáveis",
    tag: "Comunidade",
    text: "Avaliação de Impacto Social e organização de eventos sustentáveis, como o Fórum Nacional de Negócios Sustentáveis, neutralizado em carbono.",
    img: `${E}/servico-impacto-social.webp`,
    items: ["Impacto Social", "Eventos", "Carbono neutro"],
  },
];

export type Project = {
  slug: string;
  title: string;
  text: string;
  tag: string;
  img: string;
  meta: [string, string, string];
  /** Own page instead of the anchor on /projetos. */
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "papel-semente-angola",
    title: "Papel Semente Angola",
    text: "Transformamos papel em vida através de materiais reciclados e plantáveis que unem comunicação sustentável e economia circular.",
    tag: "Economia circular",
    img: `${E}/projeto-papel-semente-arvore.webp`,
    meta: ["Angola", "Reciclado", "Plantável"],
  },
  {
    slug: "ecobag-angola",
    title: "EcoBag Angola",
    text: "Produzimos sacolas ecológicas que reduzem o plástico descartável, promovendo consumo responsável e inclusão produtiva.",
    tag: "Consumo responsável",
    img: `${E}/projeto-ecobag.webp`,
    meta: ["Angola", "Menos plástico", "Inclusão"],
  },
  {
    slug: "lavatorios-comunitarios",
    title: "Lavatórios Comunitários",
    text: "Implementámos mais de mil lavatórios infantis para reforçar a higiene e a saúde pública em comunidades durante a pandemia.",
    tag: "Saúde pública",
    img: `${E}/projeto-lavatorios.webp`,
    meta: ["Comunidades", "+1000 lavatórios", "Pandemia"],
  },
  {
    slug: "carbono-neutro",
    title: "Carbono Neutro",
    text: "Medimos a pegada de carbono de eventos e organizações, reduzimos o que é possível e compensamos o restante com créditos certificados pela ONU.",
    tag: "Neutralidade carbónica",
    img: `${E}/projeto-carbono-neutro.webp`,
    meta: ["Angola", "Medição", "Compensação"],
  },
  {
    slug: "academia-esg",
    title: "Academia ESG",
    text: "Programa de capacitação em sustentabilidade e ESG para profissionais e equipas. Já certificámos 831 profissionais em Angola.",
    tag: "Capacitação",
    img: `${E}/projeto-academia-esg.webp`,
    meta: ["Luanda", "831 certificados", "ESG"],
    href: "/formacao-corporativa",
  },
  {
    slug: "rota-de-capacitacao-de-startups",
    title: "Rota de Capacitação de Startups",
    text: "Com a SDC Startup School, acompanhamos empreendedores da ideia à validação e à execução, com sustentabilidade no centro do modelo de negócio.",
    tag: "Empreendedorismo",
    img: `${E}/projeto-startups.webp`,
    meta: ["Angola", "SDC Startup School", "Startups"],
  },
];

/** Where a project card links to. */
export const projectHref = (p: Project) => p.href ?? `/projetos#${p.slug}`;

export const carbon = {
  title: "2.º Fórum Nacional de Negócios Sustentáveis neutro em carbono",
  text: "As emissões geradas pelo evento — 10 de Março de 2026, Hotel InterContinental, Luanda — foram neutralizadas com o cancelamento voluntário de 47 Reduções Certificadas de Emissões (CERs), equivalentes a 47 toneladas de CO₂, no Registo do MDL da Convenção-Quadro das Nações Unidas sobre Alterações Climáticas (UNFCCC).",
  project: "Corredor dos Senandes CDM Project",
  reference: "VC41341/2026",
  date: "30 de Abril de 2026",
  img: `${A}/certificado-cer-unfccc.png`,
};

export const history = [
  {
    period: "2016",
    title: "Nasce a ALLORA",
    text: "A ALLORA começa a apoiar organizações públicas e privadas na implementação de soluções sustentáveis alinhadas às melhores práticas internacionais.",
    text2: "Desde o início, a sustentabilidade é tratada como uma ferramenta de gestão: reduzir riscos, criar impacto e gerar valor de longo prazo.",
    img: `${A}/historia-logo-preto.jpg`,
    imgClass: "is-top is-logo",
  },
  {
    period: "Projetos com impacto",
    title: "Das comunidades à economia circular",
    text: "Implementámos mais de mil lavatórios infantis em comunidades durante a pandemia e lançámos o Papel Semente Angola e a EcoBag Angola.",
    text2: "Cada projeto nasce com um propósito claro: gerar impacto ambiental, social e económico através da inovação, sustentabilidade e educação.",
    img: `${E}/historia-comunidades.webp`,
  },
  {
    period: "2026",
    title: "Fórum Nacional neutro em carbono",
    text: "O 2.º Fórum Nacional de Negócios Sustentáveis reuniu empresas, governo e inovação no Hotel InterContinental, em Luanda.",
    text2: "As emissões do evento foram compensadas com 47 CERs certificados pela UNFCCC — um exemplo prático de gestão de carbono em Angola.",
    img: `${F}/fnns-1-edicao-grupo.webp`,
  },
  {
    period: "Notícia",
    title: "Reconhecimento Forbes África Lusófona",
    text: "O Papel Semente Angola, iniciativa da ALLORA, foi distinguido pela Forbes África Lusófona como um projeto de destaque pela sua inovação e impacto socioambiental.",
    text2: "A iniciativa transforma papel reciclado em papel plantável.",
    img: `${A}/forbes-papel-semente.jpg`,
    imgClass: "is-top",
  },
];

export const standards = ["GRI", "ISO 14001", "GHG Protocol", "ODS", "Pacto Global da ONU"];

export const sectors =
  "Petrolífero, industrial, construção, energia, mineração, logística, agricultura, instituições financeiras, setor público, ONG's e organizações que desejam fortalecer as suas práticas ambientais, sociais e de governança.";

export type Faq = { q: string; a: string };

export const faqTabs: { label: string; items: Faq[] }[] = [
  {
    label: "Sobre a ALLORA",
    items: [
      {
        q: "O que é a ALLORA?",
        a: "A ALLORA é uma empresa angolana especializada em Sustentabilidade Corporativa, ESG, Gestão de Carbono, Gestão Ambiental e Inovação Empresarial. Desde 2016, apoiamos organizações públicas e privadas na implementação de soluções sustentáveis alinhadas às melhores práticas internacionais.",
      },
      {
        q: "A ALLORA trabalha apenas em Angola?",
        a: "Não. Embora sejamos uma empresa angolana, desenvolvemos projetos para organizações nacionais e internacionais, seguindo normas globais como GRI, ISO 14001, GHG Protocol, ODS e o Pacto Global das Nações Unidas.",
      },
    ],
  },
  {
    label: "Serviços",
    items: [
      {
        q: "Que serviços a ALLORA oferece?",
        a: "Prestamos serviços de Estudos de Impacte Ambiental (EIA), Planos de Gestão Ambiental (PGA), Gestão de Resíduos, Consultoria ESG, Gestão de Carbono, Formação Corporativa, Avaliação de Impacto Social e organização de eventos sustentáveis.",
      },
      {
        q: "Como a ALLORA ajuda empresas a implementar ESG?",
        a: "Realizamos diagnósticos, desenvolvemos estratégias, definimos indicadores de desempenho (KPIs), implementamos planos de ação, acompanhamos resultados e apoiamos na elaboração de relatórios de sustentabilidade, promovendo uma gestão ESG integrada.",
      },
      {
        q: "Quais sectores podem contratar a ALLORA?",
        a: "Atendemos empresas dos setores petrolífero, industrial, construção, energia, mineração, logística, agricultura, instituições financeiras, setor público, ONG's e organizações que desejam fortalecer as suas práticas ambientais, sociais e de governança.",
      },
    ],
  },
  {
    label: "Contacto",
    items: [
      {
        q: "Como solicitar uma consultoria?",
        a: "É simples. Entre em contacto connosco através do formulário do website, telefone, WhatsApp ou e-mail. A nossa equipa analisará as necessidades da sua organização e apresentará uma solução personalizada para o seu projeto.",
      },
    ],
  },
];

export const nav = {
  home: "/",
  about: "/sobre-nos",
  services: "/servicos",
  projects: "/projetos",
  contacts: "/contactos",
  history: "/historia",
  fnns: "/fnns",
  training: "/formacao-corporativa",
};

/** Original design imagery reused by the page modules. */
export const design = {
  homeHero: `${D}/698348feca299230b7d7d1de_home-hero-2.avif`,
  homeHeroMobile: `${D}/6974dddbf12e55efd0b8d8bd_hero-img-1-mobile.avif`,
  homeAbout: `${D}/699ee448723e1aeb1939aa42_Frame-2087326160.avif`,
  homeCta: `${E}/cta-edificio-verde.webp`,
  contacts: `${F}/fnns-2-edicao-palco.webp`,
  faq: `${E}/faq-equipa.webp`,
  navAbout: `${E}/nav-sustentabilidade.webp`,
  aboutHero: `${A}/lideranca-podio.jpg`,
  aboutMission: `${D}/699ee4cd846390ce0c20b11d_67efbbcd79f0ae78ad41bfc494b7ab1c_Frame-2087326164.avif`,
  aboutApproach: `${E}/normas-ods.webp`,
  principleIcon: `${D}/6975fa1846685eba29c5ec04_icon.svg`,
  principles: [
    `${D}/6974f99ac7ef768b4d0d767b_direction-img-2.avif`,
    `${A}/principio-right-vermelho.webp`,
    `${A}/principio-right-1-vermelho.webp`,
    `${A}/principio-right-2-vermelho.webp`,
  ],
  servicesHero: `${D}/697685487a257626696fdbe1_courses-hero-img.avif`,
  projectsHero: `${A}/forum-plateia.jpg`,
  leadership: `${A}/nara-machado.jpg`,
};

/** Fórum Nacional de Negócios Sustentáveis (source: allora.ao). */
export const fnns = {
  name: "Fórum Nacional de Negócios Sustentáveis",
  short: "FNNS",
  about:
    "O FNNS posiciona-se como um espaço de convergência estratégica entre o setor público, o setor privado, a sociedade civil organizada, a academia, startups e a juventude, promovendo uma abordagem sistémica e colaborativa para a construção de modelos de desenvolvimento sustentável, alinhados com as prioridades nacionais e os compromissos internacionais assumidos por Angola.",
  aim:
    "O Fórum visa reforçar o ecossistema nacional de sustentabilidade, incentivando a adoção de boas práticas, inovação responsável, investimento sustentável e a integração efetiva dos princípios ESG nas estratégias institucionais e empresariais.",
  b2b:
    "Um programa exclusivo de reuniões estratégicas B2B (Business to Business) e B2G (Business to Government) facilita o diálogo directo entre o sector privado e o sector público e viabiliza oportunidades concretas de parceria, investimento e cooperação.",
  carbon:
    "Pela primeira vez num evento desta natureza no país, o FNNS implementou um sistema técnico de medição da Pegada de Carbono, abrangendo emissões diretas e indiretas. A compensação resulta na atribuição de um Selo Verde de Compensação de Carbono a todos os parceiros e patrocinadores.",
  editions: [
    {
      n: "1.ª edição",
      date: "21 de Fevereiro de 2025",
      place: "Hotel Epic Sana, Luanda",
      figure: "423",
      figureLabel: "participantes de entidades públicas e privadas",
      text: "Aberta pela Secretária de Estado para o Comércio e Serviços, com três painéis: políticas e regulamentos, financiamentos verdes e investimentos sustentáveis, e o futuro dos negócios sustentáveis.",
    },
    {
      n: "2.ª edição",
      date: "10 de Março de 2026",
      place: "Hotel InterContinental, Luanda",
      figure: "47",
      figureLabel: "CERs cancelados — o primeiro fórum neutro em carbono em Angola",
      text: "Reuniu especialistas, líderes empresariais, gestores públicos e agentes de mudança, com reuniões B2B e B2G e medição da pegada de carbono do evento.",
    },
  ],
  gallery: [
    { src: `${A}/forum-plateia.jpg`, alt: "Participantes do 2.º Fórum Nacional de Negócios Sustentáveis" },
    { src: `${F}/fnns-2-edicao-palco.webp`, alt: "Intervenção no palco do 2.º FNNS" },
    { src: `${F}/fnns-2-edicao-grupo.webp`, alt: "Fotografia de grupo do 2.º FNNS" },
    { src: `${F}/fnns-1-edicao-grupo.webp`, alt: "Fotografia de grupo da 1.ª edição do FNNS" },
  ],
  seal: `${F}/selo-evento-carbono-neutro.webp`,
  site: "https://allora.ao/",
};
