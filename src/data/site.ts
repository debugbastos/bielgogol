/**
 * NEXT FIT — dados editáveis do site.
 *
 * Tudo o que é institucional (contatos, textos, modalidades, estrutura, diferenciais)
 * está aqui. Nada foi inventado: campos vazios aparecem como "A definir" no site e
 * os botões que dependem deles ficam desativados até você preencher.
 *
 * Itens com `placeholder: true` são conteúdos provisórios (exibem o selo "Provisório"
 * enquanto SHOW_PLACEHOLDER_BADGES for true). Ao trocar o texto real, mude para false.
 */
import type { IconType } from "react-icons";
import {
  LuDumbbell,
  LuZap,
  LuTrendingUp,
  LuTrophy,
  LuTarget,
  LuUsers,
  LuShieldCheck,
  LuClock,
  LuHeartPulse,
  LuFlame,
  LuActivity,
  LuTimer,
} from "react-icons/lu";

export const SHOW_PLACEHOLDER_BADGES = true;

export const brand = {
  name: "NEXT FIT",
  short: "NEXT FIT",
  tagline: "Seu próximo nível começa aqui",
  description:
    "Mais que uma academia: um lugar para treinar com intensidade, evoluir com acompanhamento e superar o que ontem parecia impossível.",
};

/** Preencha para ativar os botões reais. Deixe "" quando não houver. */
export const contact = {
  /** Somente dígitos com DDI+DDD. Ex.: "5511999999999" */
  whatsapp: "",
  /** Texto exibido do telefone. Ex.: "(11) 3333-3333" */
  phone: "",
  /** Somente dígitos para o link tel:. Ex.: "551133333333" */
  phoneRaw: "",
  /** Usuário do Instagram, sem @. Ex.: "nextfit" */
  instagram: "",
  facebook: "",
  tiktok: "",
  youtube: "",
  email: "",
  /** Endereço completo (usado no mapa e no botão do Google Maps) */
  address: "",
  /** Ex.: [{ days: "Segunda a sexta", hours: "06h às 22h" }] */
  hours: [] as { days: string; hours: string }[],
  /** Mensagem inicial enviada ao WhatsApp */
  whatsappMessage:
    "Olá! Vim pelo site da NEXT FIT e quero saber mais sobre os planos e a matrícula.",
};

export const navLeft = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Modalidades", href: "#modalidades" },
];

export const navRight = [
  { label: "Estrutura", href: "#estrutura" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export const heroValues: { icon: IconType; label: string; sub: string }[] = [
  { icon: LuDumbbell, label: "Força", sub: "A base de tudo" },
  { icon: LuZap, label: "Energia", sub: "Ritmo constante" },
  { icon: LuTrendingUp, label: "Evolução", sub: "Passo a passo" },
  { icon: LuTrophy, label: "Superação", sub: "Sempre um pouco mais" },
];

export const manifesto = {
  title: "Cada letra é uma porta. Cada treino, um passo à frente.",
  items: [
    { n: "01", title: "Força", text: "Construída repetição após repetição, com técnica e propósito." },
    { n: "02", title: "Disciplina", text: "O que te leva mais longe nos dias em que a motivação some." },
    { n: "03", title: "Superação", text: "Ontem foi o ponto de partida. Hoje você vai além." },
  ],
};

export const about = {
  eyebrow: "Sobre a NEXT FIT",
  title: "Mais que treinar. Evoluir.",
  lead: "A NEXT FIT nasce da ideia de que cada aluno tem um próximo nível a alcançar. Aqui, estrutura, orientação e comunidade trabalham juntas para te levar até ele.",
  tabs: [
    {
      id: "historia",
      label: "História",
      title: "Nossa história",
      text: "Espaço reservado para contar como a NEXT FIT começou: quem fundou, quando abriu as portas, os primeiros alunos e os marcos até aqui.",
      placeholder: true,
    },
    {
      id: "proposito",
      label: "Propósito",
      title: "Nosso propósito",
      text: "Ajudar pessoas a ficarem mais fortes, saudáveis e confiantes, transformando o treino em parte da rotina — e a rotina em resultado.",
      placeholder: true,
    },
    {
      id: "filosofia",
      label: "Filosofia de treino",
      title: "Como treinamos",
      text: "Treino com intenção: técnica em primeiro lugar, progressão gradual e metas claras. Cada aluno evolui no seu ritmo, sempre com um próximo passo definido.",
      placeholder: true,
    },
    {
      id: "compromisso",
      label: "Compromisso",
      title: "Compromisso com você",
      text: "Estar ao seu lado em cada fase: da primeira visita aos objetivos mais ambiciosos. Descreva aqui os compromissos reais da academia com os alunos.",
      placeholder: true,
    },
  ],
  photos: {
    main: "/images/spotter.jpg",
    secondary: "/images/bench-yard.jpg",
  },
};

export type Modality = {
  id: string;
  name: string;
  short: string;
  description: string;
  image: string;
  icon: IconType;
  /** Perfil ilustrativo do treino (0–100) — substitua pelos valores reais ou remova */
  metrics: { label: string; value: number }[];
  placeholder: boolean;
};

export const modalities: Modality[] = [
  {
    id: "musculacao",
    name: "Musculação",
    short: "Construa força. Construa confiança.",
    description:
      "Treino de força com pesos livres e máquinas, pensado para quem quer ganhar massa, força ou simplesmente treinar com técnica e segurança.",
    image: "/images/spotter.jpg",
    icon: LuDumbbell,
    metrics: [
      { label: "Força", value: 92 },
      { label: "Hipertrofia", value: 88 },
      { label: "Resistência", value: 55 },
    ],
    placeholder: true,
  },
  {
    id: "funcional",
    name: "Funcional",
    short: "Movimento completo, corpo inteiro.",
    description:
      "Circuitos e exercícios que trabalham o corpo todo, combinando força, fôlego e coordenação em treinos dinâmicos.",
    image: "/images/rope.jpg",
    icon: LuFlame,
    metrics: [
      { label: "Condicionamento", value: 90 },
      { label: "Resistência", value: 85 },
      { label: "Coordenação", value: 70 },
    ],
    placeholder: true,
  },
  {
    id: "kettlebell",
    name: "Pesos livres",
    short: "Mais amplitude. Mais controle.",
    description:
      "Kettlebells, halteres e movimentos livres para ganhar estabilidade, mobilidade e potência no dia a dia e no esporte.",
    image: "/images/lunge.jpg",
    icon: LuActivity,
    metrics: [
      { label: "Estabilidade", value: 86 },
      { label: "Potência", value: 78 },
      { label: "Mobilidade", value: 66 },
    ],
    placeholder: true,
  },
  {
    id: "agilidade",
    name: "Agilidade",
    short: "Rápido de pé, firme na base.",
    description:
      "Treino de velocidade, coordenação e mudança de direção com escadas, cones e circuitos curtos e intensos.",
    image: "/images/agility.jpg",
    icon: LuTimer,
    metrics: [
      { label: "Velocidade", value: 90 },
      { label: "Coordenação", value: 84 },
      { label: "Fôlego", value: 72 },
    ],
    placeholder: true,
  },
];

export type FacilityItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  placeholder: boolean;
};

export const facilities: FacilityItem[] = [
  {
    id: "salao",
    title: "Salão principal",
    category: "Ambiente",
    description: "Espaço amplo para treinar com conforto e fluxo livre entre os equipamentos.",
    image: "/images/gym-floor.jpg",
    placeholder: true,
  },
  {
    id: "musculacao",
    title: "Área de musculação",
    category: "Equipamentos",
    description: "Barras, anilhas e estruturas para os grandes movimentos de força.",
    image: "/images/bench-yard.jpg",
    placeholder: true,
  },
  {
    id: "funcional",
    title: "Espaço funcional",
    category: "Treinamento",
    description: "Cordas, circuitos e área livre para treinos de alta intensidade.",
    image: "/images/rope.jpg",
    placeholder: true,
  },
  {
    id: "pesos",
    title: "Pesos livres",
    category: "Equipamentos",
    description: "Halteres e kettlebells organizados para você montar o treino do seu jeito.",
    image: "/images/lunge.jpg",
    placeholder: true,
  },
  {
    id: "agilidade",
    title: "Zona de agilidade",
    category: "Treinamento",
    description: "Piso preparado para escadas de agilidade, saltos e deslocamentos.",
    image: "/images/agility.jpg",
    placeholder: true,
  },
  {
    id: "acompanhado",
    title: "Treino acompanhado",
    category: "Orientação",
    description: "Instrutores por perto para corrigir, orientar e dar segurança à execução.",
    image: "/images/spotter.jpg",
    placeholder: true,
  },
];

export const differentials: {
  icon: IconType;
  title: string;
  text: string;
  placeholder: boolean;
}[] = [
  {
    icon: LuUsers,
    title: "Acompanhamento próximo",
    text: "Orientação para cada fase do seu treino.",
    placeholder: true,
  },
  {
    icon: LuTarget,
    title: "Treinos com objetivo",
    text: "Planejamento pensado para a sua meta.",
    placeholder: true,
  },
  {
    icon: LuDumbbell,
    title: "Equipamentos de qualidade",
    text: "Estrutura preparada para treinos pesados.",
    placeholder: true,
  },
  {
    icon: LuShieldCheck,
    title: "Ambiente seguro",
    text: "Espaço organizado para treinar com tranquilidade.",
    placeholder: true,
  },
  {
    icon: LuClock,
    title: "Horários flexíveis",
    text: "Informe aqui os horários reais de funcionamento.",
    placeholder: true,
  },
  {
    icon: LuHeartPulse,
    title: "Comunidade que motiva",
    text: "Gente que treina junto e puxa você para cima.",
    placeholder: true,
  },
];

export const enrollment = {
  eyebrow: "Sua jornada começa agora",
  title: "O próximo nível está a um passo",
  text: "Conheça a NEXT FIT, tire suas dúvidas com a equipe e comece a treinar com a estrutura e o acompanhamento que você merece.",
  photo: "/images/team.jpg",
};

export const marquee = ["Força", "Evolução", "Superação", "Disciplina", "Energia", "Next Fit"];

export const goals = [
  "Ganhar massa muscular",
  "Perder peso",
  "Melhorar condicionamento",
  "Começar a treinar",
  "Conhecer a academia",
];

