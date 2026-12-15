import gingoImg from "@/assets/images/gingo.png";

export type Project = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  description: string;
  image?: string;
  page?: {
    heroImage?: string;
    type?: string;
    tools?: string;
    category?: string;
    body?: string[];
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "gingo",
    title: "Gingô",
    date: "06/2026",
    tag: "UX/UI",
    description: "App de eventos de dança de Florianópolis: nasceu como TCC e hoje está no ar em gingodance.com.",
    image: gingoImg,
    page: {
      heroImage: gingoImg,
      type: "TCC que virou produto no ar",
      tools: "Figma, Claude Code, Expo, Vercel, PostHog",
      category: "UX/UI · Produto",
      body: [
        "O Gingô começou como meu projeto de conclusão de curso em Design na UFSC. A pergunta era simples: por que é tão difícil saber onde dançar em Florianópolis? Os eventos ficam espalhados em dezenas de perfis de Instagram, e quem não segue as contas certas perde o baile, a aula ou o festival. Fiz entrevistas e uma pesquisa com 77 respostas, segui o Double Diamond e os planos de Garrett e cheguei a um protótipo em alta fidelidade no Figma. O protótipo incluía um mecanismo de validação de demanda: um evento pago só é confirmado quando junta um mínimo de interessados.",
        "Em dezembro de 2026 tirei o projeto do Figma e coloquei no ar em gingodance.com. Desenhei e implementei o produto com Claude Code (Expo + React Native para web), publiquei na Vercel e passei a medir o uso com o PostHog. Um robô lê todo dia mais de 120 perfis de dança no Instagram e transforma os posts em eventos organizados por data, cidade e estilo. Ele cobre Florianópolis, Curitiba, Joinville, Criciúma e outras cidades, de forró e samba a tango, breaking e k-pop.",
        "O produto evoluiu em ciclos curtos, com mais de 100 entregas em poucas semanas: busca com filtros por comunidade e estilo, destaques como a Bienal de Tango, uma tela de aulas regulares com o perfil das escolas, e o formulário de divulgação de eventos com aprovação no admin. Também criei o perfil de produtor, com cadastro em duas etapas, login por link no e-mail e página pública. O app ainda tem sugestões anônimas, instalação como app, SEO com páginas de evento indexáveis e uma página institucional (/sobre) com linguagem editorial, vídeo e fotos da cena de dança da cidade.",
        "Esse projeto mostra o processo inteiro: pesquisa, definição do problema, interface, identidade visual e a entrega de um produto real, que é medido e melhorado a partir do uso.",
      ],
    },
  },
  { slug: "polen", title: "Pólen", date: "11/2025", tag: "Product", description: "Plataforma de gestão de safra para pequenos produtores, com sincronização offline e relatórios." },
  { slug: "cardume", title: "Cardume", date: "07/2025", tag: "Branding", description: "Identidade visual completa para um clube de assinatura de livros independentes brasileiros." },
  { slug: "helios", title: "Helios", date: "04/2025", tag: "UX/UI", description: "Dashboard de monitoramento de painéis solares residenciais, com alertas inteligentes." },
  { slug: "vento-sul", title: "Vento Sul", date: "01/2025", tag: "Visual", description: "Sistema de comunicação e sinalização para festival de música no litoral catarinense." },
  { slug: "mira", title: "Mira", date: "09/2024", tag: "Product", description: "App de telemedicina com triagem por IA, agendamento e prontuário acessível ao paciente." },
  { slug: "tear", title: "Tear", date: "05/2024", tag: "Branding", description: "Marca para coletivo de artesãs do nordeste, da identidade ao e-commerce próprio." },
  { slug: "orbita", title: "Órbita", date: "02/2024", tag: "UX/UI", description: "Redesign de SaaS B2B com foco em redução de churn e ativação de novos times." },
];
