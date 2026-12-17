import type { Bloco, Item, Secao, Site, TipoBloco, TipoSecao } from "./schema";

export function novoId(prefixo = "s"): string {
  return `${prefixo}-${Math.random().toString(36).slice(2, 10)}`;
}

export function novoItem(parcial: Partial<Item> = {}): Item {
  return { id: novoId("i"), icone: "", titulo: "", texto: "", lista: [], imagem: "", data: "", local: "", link: "", formato: "palestra", duracao: "", preco: "", ...parcial };
}

export const NOMES_BLOCO: Record<TipoBloco, string> = { subtitulo: "Subtítulo", texto: "Texto", imagem: "Imagem", botao: "Botão" };

export function novoBloco<T extends TipoBloco>(tipo: T): Extract<Bloco, { tipo: T }> {
  const id = novoId("b");
  const blocos: { [K in TipoBloco]: Extract<Bloco, { tipo: K }> } = {
    subtitulo: { id, tipo: "subtitulo", texto: "Novo subtítulo", posicao: "antes" },
    texto: { id, tipo: "texto", texto: "Escreva aqui o texto.", posicao: "depois" },
    imagem: { id, tipo: "imagem", imagem: "", legenda: "", largura: "normal", posicao: "depois" },
    botao: { id, tipo: "botao", texto: "Fale comigo", destino: "whatsapp", link: "", mensagemWhatsapp: "Olá! Vim pelo site.", estilo: "cheio", posicao: "depois" },
  };
  return blocos[tipo];
}

const NOMES_TIPO: Record<TipoSecao, string> = {
  texto: "Texto e imagem",
  cards: "Cards",
  eventos: "Palestras e treinamentos",
  galeria: "Galeria",
  cta: "Chamada (CTA)",
  etapas: "Etapas",
  contato: "Contato",
};
export const nomeDoTipo = (t: TipoSecao) => NOMES_TIPO[t];

export function novaSecao(tipo: TipoSecao): Secao {
  const base = { id: novoId(), titulo: `Nova seção (${NOMES_TIPO[tipo]})`, visivel: true, noMenu: false, fundo: "claro" as const, pergunta: "", blocos: [] };
  switch (tipo) {
    case "texto":
      return { ...base, tipo, texto: "Escreva aqui o conteúdo da seção.", imagem: "", imagemLado: "esquerda", estilo: "normal" };
    case "cards":
      return { ...base, tipo, introducao: "", itens: [novoItem({ icone: "sparkles", titulo: "Novo card", texto: "Descrição do card." })] };
    case "eventos":
      return {
        ...base,
        tipo,
        titulo: "Palestras e treinamentos",
        introducao: "",
        botaoTexto: "Inscreva-se",
        itens: [novoItem({ formato: "palestra", titulo: "Nova palestra", texto: "Descrição da palestra." })],
      };
    case "cta":
      return {
        ...base,
        tipo,
        fundo: "destaque",
        titulo: "Pronta para dar o próximo passo?",
        texto: "Agende uma conversa gratuita e descubra como posso ajudar.",
        botaoTexto: "Agendar conversa",
        destino: "whatsapp",
        link: "",
        mensagemWhatsapp: "Olá! Vim pelo site e quero agendar uma conversa.",
        botao2Texto: "",
        botao2Link: "",
      };
    case "galeria":
      return { ...base, tipo, titulo: "Galeria", introducao: "", itens: [] };
    case "etapas":
      return { ...base, tipo, introducao: "", itens: [novoItem({ titulo: "Primeira etapa", texto: "Descrição da etapa." })] };
    case "contato":
      return { ...base, tipo, fundo: "destaque", titulo: "Vamos conversar?", texto: "", botaoTexto: "Falar no WhatsApp", mensagemWhatsapp: "Olá! Vim pelo site." };
  }
}

export const conteudoPadrao: Site = {
  tema: {
    corPrimaria: "#9e4f5f",
    corPrimariaEscura: "#7d3b49",
    corDestaque: "#b66574",
    corTexto: "#332b2d",
    corTextoSuave: "#665d5f",
    corFundo: "#fdfcfc",
    corFundoSuave: "#f1f0f0",
    corTitulos: "#8a4151",
    corCartao: "#faf5f6",
    corTextoBotao: "#ffffff",
    fonteTitulos: "outfit",
    fonteTexto: "outfit",
    fonteLogo: "yellowtail",
  },
  info: {
    nome: "Juliana Cerqueira",
    titulo: "Coach de Desenvolvimento Pessoal e Profissional",
    descricao: "Juliana Cerqueira: Coach de Desenvolvimento Pessoal e Profissional, Analista Comportamental DISC, Job Hunter e gestão administrativa e financeira para MEI.",
    email: "julianacerqueiracoach@gmail.com",
    whatsapp: "5511980319745",
    instagram: "https://instagram.com/julianacerqueiracoach",
    especialidades: "Analista Comportamental DISC | Job Hunter",
    logo: "/imagens/logo-juliana-horizontal-simples-vinho.svg",
  },
  topo: {
    rotulo: "Coach de Desenvolvimento Pessoal e Profissional",
    titulo: "Clareza para decidir. Coragem para agir.",
    subtitulo: "Coaching individual, treinamentos e palestras para quem quer crescer na vida e na carreira.",
    botaoTexto: "Agendar conversa gratuita",
    mensagemWhatsapp: "Olá! Gostaria de agendar uma conversa inicial.",
    imagem: "/imagens/juliana-coach-notebook.png",
    conversa: [],
    blocos: [],
  },
  secoes: [
    {
      id: "sobre",
      tipo: "texto",
      titulo: "Sobre mim",
      visivel: true,
      noMenu: true,
      fundo: "claro",
      pergunta: "",
      blocos: [],
      imagem: "",
      imagemLado: "esquerda",
      estilo: "normal",
      texto:
        "Sou Juliana Cerqueira, coach de desenvolvimento pessoal e profissional, analista comportamental DISC e job hunter. Acompanho pessoas e equipes que desejam tomar decisões com mais clareza e transformar objetivos em resultados concretos, na vida e na carreira.\n\nNo coaching, combino escuta atenta, ferramentas consolidadas e um plano de ação prático, sempre respeitando o ritmo e a história de cada cliente. A análise comportamental DISC complementa esse processo, revelando pontos fortes, estilos de comunicação e oportunidades de desenvolvimento.\n\nComo job hunter, oriento profissionais em busca de recolocação ou transição de carreira, do posicionamento no mercado à preparação para processos seletivos.\n\nTambém atuo na gestão administrativa e financeira de microempreendedores individuais (MEI), cuidando de obrigações como a declaração anual, a emissão do DAS e a regularização de pendências, para que o empreendedor possa se dedicar ao crescimento do seu negócio.\n\nEm palestras e treinamentos, desenvolvo equipes em temas como comunicação não verbal, apresentação pessoal, inteligência emocional e atendimento ao público, para empresas, instituições, escolas e eventos.",
    },
    {
      id: "servicos",
      tipo: "cards",
      titulo: "Serviços",
      visivel: true,
      noMenu: true,
      fundo: "suave",
      pergunta: "",
      blocos: [],
      introducao: "",
      itens: [
        novoItem({
          id: "i-coach",
          imagem: "/imagens/servico-coaching.jpg",
          icone: "brain",
          titulo: "Coach Pessoal e Profissional",
          texto: "Sessões individuais para quem quer evoluir na carreira, mudar de rumo ou reorganizar a vida com mais propósito.",
          lista: [
            "Transição e desenvolvimento de carreira",
            "Autoconhecimento e inteligência emocional",
            "Definição de metas e plano de ação",
            "Sessões online ou presenciais",
          ],
        }),
        novoItem({
          id: "i-mei",
          imagem: "/imagens/servico-mei.jpg",
          icone: "briefcase",
          titulo: "Gestão Administrativa e Financeira para MEI",
          texto: "Deixe a burocracia comigo e foque no crescimento do seu negócio.",
          lista: [
            "Declaração Anual do MEI (DASN-SIMEI)",
            "Emissão do DAS mensal e organização do faturamento",
            "Regularização de pendências e parcelamento de débitos",
            "Apoio administrativo mensal",
          ],
        }),
        novoItem({
          id: "i-treinamentos",
          imagem: "/imagens/servico-palestras.jpg",
          icone: "target",
          titulo: "Treinamentos e Palestras",
          texto: "Palestras e treinamentos personalizados para equipes que desejam evoluir: mais conhecimento, mais confiança, mais resultados.",
          lista: [
            "Comunicação não verbal",
            "Apresentação pessoal",
            "Inteligência emocional",
            "Atendimento ao público",
          ],
        }),
      ],
    },
    {
      id: "temas",
      tipo: "cards",
      titulo: "Temas para equipes que desejam evoluir",
      visivel: true,
      noMenu: false,
      fundo: "claro",
      pergunta: "",
      blocos: [],
      introducao:
        "Palestras e treinamentos personalizados para empresas e instituições, equipes de trabalho, lideranças e profissionais que querem se desenvolver. Mais conhecimento, mais confiança, mais resultados.",
      itens: [
        novoItem({
          id: "i-tema-1",
          icone: "smile",
          titulo: "Comunicação não verbal",
          texto: "O que você diz importa, mas o que você transmite sem falar tem ainda mais poder.",
        }),
        novoItem({
          id: "i-tema-2",
          icone: "sparkles",
          titulo: "Apresentação pessoal",
          texto: "Sua imagem é a primeira impressão. Aprenda a se apresentar com segurança, autenticidade e profissionalismo.",
        }),
        novoItem({
          id: "i-tema-3",
          icone: "heart",
          titulo: "Inteligência emocional",
          texto: "Gerencie suas emoções, tome melhores decisões e construa relações mais saudáveis e produtivas.",
        }),
        novoItem({
          id: "i-tema-4",
          icone: "handshake",
          titulo: "Atendimento ao público",
          texto: "Encante, ouça, compreenda e transforme cada atendimento em uma experiência positiva.",
        }),
      ],
    },
    {
      id: "treinamentos-e-palestras",
      tipo: "eventos",
      titulo: "Treinamentos e Palestras",
      visivel: true,
      noMenu: true,
      fundo: "suave",
      pergunta: "",
      blocos: [],
      introducao: "Próximos eventos. Clique no card para fazer a sua inscrição.",
      botaoTexto: "Inscreva-se",
      itens: [],
    },
    {
      id: "cta-empresas",
      tipo: "cta",
      titulo: "Sua equipe merece o melhor",
      visivel: false,
      noMenu: false,
      fundo: "destaque",
      pergunta: "",
      blocos: [],
      texto: "Desenvolva habilidades, fortaleça sua equipe e alcance novos resultados. Conte o seu desafio e receba uma proposta personalizada.",
      botaoTexto: "Solicitar proposta",
      destino: "whatsapp",
      link: "",
      mensagemWhatsapp: "Olá! Quero levar uma palestra ou um treinamento para a minha empresa.",
      botao2Texto: "Ver serviços",
      botao2Link: "#servicos",
    },
    {
      id: "conquistas",
      tipo: "cards",
      titulo: "O que você conquista",
      visivel: true,
      noMenu: true,
      fundo: "claro",
      pergunta: "",
      blocos: [],
      introducao: "Cada processo é único, mas os ganhos aparecem em todas as áreas da vida.",
      itens: [
        novoItem({ id: "i-conquista-1", icone: "eye", titulo: "Clareza", texto: "Entender o seu momento atual e definir, com segurança, onde você quer chegar." }),
        novoItem({ id: "i-conquista-2", icone: "compass", titulo: "Direção", texto: "Um plano de ação prático, com metas claras e prioridades bem definidas." }),
        novoItem({ id: "i-conquista-3", icone: "mountain", titulo: "Autoconfiança", texto: "Superar bloqueios, reconhecer os seus pontos fortes e agir com mais segurança." }),
        novoItem({ id: "i-conquista-4", icone: "trophy", titulo: "Resultados", texto: "Conquistas concretas na vida pessoal, na carreira e no seu negócio." }),
      ],
    },
    {
      id: "contato",
      tipo: "contato",
      titulo: "Vamos conversar?",
      visivel: true,
      noMenu: true,
      fundo: "destaque",
      pergunta: "",
      blocos: [],
      texto: "A primeira conversa é gratuita e sem compromisso.",
      botaoTexto: "Falar no WhatsApp",
      mensagemWhatsapp: "Olá! Vim pelo site e gostaria de saber mais.",
    },
  ],
  rodape: "",
  seo: { urlSite: "", googleVerificacao: "", googleAnalyticsId: "", imagemCompartilhamento: "" },
};

/** Exemplos de eventos (modelo para o painel e para os testes). Por padrão a seção começa sem eventos abertos. */
export const eventosExemplo = [
  novoItem({
    id: "i-evento-1",
    formato: "treinamento",
    titulo: "Liderança com Propósito",
    texto: "Um encontro prático para líderes que querem engajar equipes com clareza, empatia e foco em resultados.",
    imagem: "/imagens/evento-1.svg",
    data: "Sábado, 05/12 · 9h às 13h",
    local: "Online, ao vivo",
    duracao: "4 horas",
    lista: ["Comunicação que engaja", "Feedback e conversas difíceis", "Plano de ação para a sua equipe"],
    link: "",
  }),
  novoItem({
    id: "i-evento-2",
    formato: "palestra",
    titulo: "Produtividade sem Ansiedade",
    texto: "Como organizar a rotina, priorizar o que importa e manter o equilíbrio entre vida pessoal e profissional.",
    imagem: "/imagens/evento-2.svg",
    data: "Quinta, 10/12 · 19h",
    local: "São Paulo (SP)",
    link: "",
  }),
];
