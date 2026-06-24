import flag1 from "@/assets/images/flags/flamingo.png";
import flag2 from "@/assets/images/flags/palmeiras.png";
import vote1 from "@/assets/images/voters/1.png";
import vote2 from "@/assets/images/voters/2.png";
import vote3 from "@/assets/images/voters/3.png";
import cat1 from "@/assets/images/categories/1.png";
import cat2 from "@/assets/images/categories/2.png";
import cat3 from "@/assets/images/categories/3.png";
import cat4 from "@/assets/images/categories/4.png";
import cat5 from "@/assets/images/categories/5.png";
import cat6 from "@/assets/images/categories/6.png";

import telegram from "@/assets/images/earnings/help/telegram.svg";
import email from "@/assets/images/earnings/help/email.svg";
import pen from "@/assets/images/earnings/help/pen.svg";
import solanaImg from "@/assets/images/earnings/help/solana.svg";
import solscan from "@/assets/images/earnings/help/solscan.svg";
import documentImg from "@/assets/images/earnings/help/document.svg";
import searchImg from "@/assets/images/earnings/help/search.svg";

import team1 from "@/assets/images/earnings/teams/1.svg";
import team2 from "@/assets/images/earnings/teams/2.svg";
import team3 from "@/assets/images/earnings/teams/3.svg";
import team4 from "@/assets/images/earnings/teams/4.svg";
import team5 from "@/assets/images/earnings/teams/5.svg";
import team6 from "@/assets/images/earnings/teams/6.svg";

import avatar1 from "@/assets/images/avatars/1.webp";
import avatar2 from "@/assets/images/avatars/2.webp";
import avatar3 from "@/assets/images/avatars/3.webp";
import bg1 from "@/assets/images/detail/bg-1.webp";
import bg2 from "@/assets/images/detail/bg-2.webp";
import bg3 from "@/assets/images/detail/bg-3.webp";

import bah from "@/assets/images/sport/teams/bah.svg";
import cru from "@/assets/images/sport/teams/cru.svg";
import fla from "@/assets/images/sport/teams/fla.svg";
import flu from "@/assets/images/sport/teams/flu.svg";
import gre from "@/assets/images/sport/teams/gre.svg";
import int from "@/assets/images/sport/teams/int.svg";
import mir from "@/assets/images/sport/teams/mir.svg";
import pal from "@/assets/images/sport/teams/pal.svg";
import rbb from "@/assets/images/sport/teams/rbb.svg";
import san from "@/assets/images/sport/teams/san.svg";
import sao from "@/assets/images/sport/teams/sao.svg";
import vit from "@/assets/images/sport/teams/vit.svg";
import cea from "@/assets/images/sport/teams/cea.svg";
import cor from "@/assets/images/sport/teams/cor.svg";
import forr from "@/assets/images/sport/teams/for.svg";
import juv from "@/assets/images/sport/teams/juv.svg";
import vas from "@/assets/images/sport/teams/vas.svg";
import spt from "@/assets/images/sport/teams/spt.svg";
import versus from "@/assets/images/sport/versus-light.svg";

import {
  checIcon,
  clockIcon,
  coinsIcon,
  cupIcon,
  databaseIcon,
  dislikeIcon,
  medalIcon,
  moneyIcon,
  sealPercent,
  solana,
  storeIcon,
  ticketIcon,
} from "./SVG";
export const betList = [
  {
    id: "1",
    category: "Futebol",
    status: "open",
    total_bet: 1287150,
    bettors: 6970,
    created_at: "28/11/2025",
    closed_at: "28/11/2025",
    resolved_in: "-",
    team_1: "Flamengo",
    team_1_flag: flag1,
    team_2: "Palmeiras",
    team_2_flag: flag2,
  },
  {
    id: "2",
    category: "Futebol",
    status: "closed",
    total_bet: 1287150,
    bettors: 6970,
    created_at: "28/11/2025",
    closed_at: "28/11/2025",
    resolved_in: "-",
    team_1: "Vasco",
    team_1_flag: flag1,
    team_2: "Mirassol",
    team_2_flag: flag2,
  },
  {
    id: "3",
    category: "Futebol",
    status: "open",
    total_bet: 1287150,
    bettors: 6970,
    created_at: "28/11/2025",
    closed_at: "28/11/2025",
    resolved_in: "-",
    team_1: "Vasco",
    team_1_flag: flag1,
    team_2: "Mirassol",
    team_2_flag: flag2,
  },
  {
    id: "4",
    category: "Futebol",
    status: "closed",
    total_bet: 1287150,
    bettors: 6970,
    created_at: "28/11/2025",
    closed_at: "28/11/2025",
    resolved_in: "-",
    team_1: "Vasco",
    team_1_flag: flag1,
    team_2: "Mirassol",
    team_2_flag: flag2,
  },
  {
    id: "5",
    category: "Futebol",
    status: "open",
    total_bet: 1287150,
    bettors: 6970,
    created_at: "28/11/2025",
    closed_at: "28/11/2025",
    resolved_in: "-",
    team_1: "Vasco",
    team_1_flag: flag1,
    team_2: "Mirassol",
    team_2_flag: flag2,
  },
  {
    id: "6",
    category: "Futebol",
    status: "closed",
    total_bet: 1287150,
    bettors: 6970,
    created_at: "28/11/2025",
    closed_at: "28/11/2025",
    resolved_in: "-",
    team_1: "Vasco",
    team_1_flag: flag1,
    team_2: "Mirassol",
    team_2_flag: flag2,
  },
];
export const eventList = [
  {
    id: "1",
    type: "politics",
    title: "Eleições Presidenciais 2026",
    price: 890500,
    betters: 4250,
    date: "29 de jan., 23:59",
    duration: "2h 15m",
    vote_progress: 4,
    vote_total: 5,
    winner: {
      id: "1",
      avatar: vote1,
      name: "Bolsonaro",
    },
    participants: [
      {
        id: "1",
        avatar: vote1,
        name: "Bolsonaro",
        price: 534300,
        votes: 3,
      },
      {
        id: "2",
        avatar: vote2,
        name: "Lula",
        price: 356200,
        votes: 1,
      },
      {
        id: "3",
        avatar: vote3,
        name: "Empate",
        price: 256200,
        votes: 1,
      },
    ],
  },
  {
    id: "2",
    type: "politics",
    title: "Eleições Presidenciais 2026",
    price: 890500,
    betters: 4250,
    date: "29 de jan., 23:59",
    duration: "2h 15m",
    vote_progress: 4,
    vote_total: 5,
    winner: {
      id: "1",
      avatar: vote1,
      name: "Bolsonaro",
    },
    participants: [
      {
        id: "1",
        avatar: vote1,
        name: "Bolsonaro",
        price: 534300,
        votes: 3,
      },
      {
        id: "2",
        avatar: vote2,
        name: "Lula",
        price: 356200,
        votes: 1,
      },
      {
        id: "3",
        avatar: vote3,
        name: "Empate",
        price: 256200,
        votes: 1,
      },
    ],
  },
  {
    id: "3",
    type: "politics",
    title: "Eleições Presidenciais 2026",
    price: 890500,
    betters: 4250,
    date: "29 de jan., 23:59",
    duration: "2h 15m",
    vote_progress: 4,
    vote_total: 5,
    winner: {
      id: "1",
      avatar: vote1,
      name: "Bolsonaro",
    },
    participants: [
      {
        id: "1",
        avatar: vote1,
        name: "Bolsonaro",
        price: 534300,
        votes: 3,
      },
      {
        id: "2",
        avatar: vote2,
        name: "Lula",
        price: 356200,
        votes: 1,
      },
      {
        id: "3",
        avatar: vote3,
        name: "Empate",
        price: 256200,
        votes: 1,
      },
    ],
  },
];
export const categoryList = [
  {
    id: "1",
    value: "Capa Esporte",
  },
  {
    id: "2",
    value: "Capa Política",
  },
  {
    id: "3",
    value: "Categorias em Destaque",
  },
  {
    id: "4",
    value: "Eventos Especiais",
  },
];
export interface Card {
  id: number;
  title: string;
  category: string | null;
  order: string | null;
  imgSrc: string | null;
  views: string;
}
export const catList = [
  {
    id: "1",
    value: "Futebol",
  },
  {
    id: "2",
    value: "Basquete",
  },
  {
    id: "3",
    value: "Tênis",
  },
  {
    id: "4",
    value: "Política",
  },
  {
    id: "5",
    value: "Vôlei",
  },
  {
    id: "6",
    value: "Fórmula 1",
  },
];
export const orderList = [
  {
    id: "1",
    value: "1",
  },
  {
    id: "2",
    value: "2",
  },
  {
    id: "3",
    value: "3",
  },
  {
    id: "4",
    value: "4",
  },
  {
    id: "5",
    value: "5",
  },
  {
    id: "6",
    value: "6",
  },
];
export const initialCards: Card[] = [
  {
    id: 1,
    title: "Futebol",
    category: "Futebol",
    order: "1",
    imgSrc: cat1,
    views: "+100mil apostas",
  },
  {
    id: 2,
    title: "Basquete",
    category: "Basquete",
    order: "2",
    imgSrc: cat2,
    views: "+90mil apostas",
  },
  {
    id: 3,
    title: "Tênis",
    category: "Tênis",
    order: "3",
    imgSrc: cat3,
    views: "+88mil apostas",
  },
  {
    id: 4,
    title: "Politica",
    category: "Politica",
    order: "4",
    imgSrc: cat4,
    views: "+85mil apostas",
  },
  {
    id: 5,
    title: "Vôlei",
    category: "Vôlei",
    order: "5",
    imgSrc: cat5,
    views: "+84mil apostas",
  },
  {
    id: 6,
    title: "Fórmula 1",
    category: "Fórmula 1",
    order: "6",
    imgSrc: cat6,
    views: "+82mil apostas",
  },
];
export const languageList = [
  {
    id: "1",
    value: "Português",
  },
  {
    id: "2",
    value: "English",
  },
  {
    id: "3",
    value: "Français",
  },
  {
    id: "4",
    value: "Español",
  },
];
export const currencyList = [
  { id: "1", value: "$ Dollar (USD)" },
  { id: "2", value: "€ Euro (EUR)" },
  { id: "3", value: "£ Pound (GBP)" },
  { id: "4", value: "R$ Real (BRL)" },
];
export const infoList = [
  {
    id: "1",
    icon: checIcon,
    number: 5,
    text: "Apostas Totais",
  },
  {
    id: "2",
    icon: cupIcon,
    number: 2,
    text: "Vitórias",
  },
  {
    id: "3",
    icon: dislikeIcon,
    number: 2,
    text: "Derrotas",
  },
  {
    id: "4",
    icon: clockIcon,
    number: 1,
    text: "Pendentes",
  },
];
export const introList = [
  {
    id: "1",
    name1: "Flamengo",
    name2: "Palmeiras",
    logo1: team1,
    logo2: team2,
    status: "win",
    date: "28 de jan. de 2025, 15:30",
    chainIcon: solana,
    chain: "Solana",
    bet: "$ 10 em Vitória do Flamengo",
    result: "Vitória do Flamengo – Ganhou $ 24,00",
    rate: 2.1,
  },
  {
    id: "2",
    name1: "Flamengo",
    name2: "Palmeiras",
    logo1: team1,
    logo2: team2,
    status: "win",
    date: "28 de jan. de 2025, 15:30",
    chainIcon: solana,
    chain: "Solana",
    bet: "$ 15 em Vitória do São Paulo",
    result: "Vitória do Flamengo – Ganhou $ 35,00",
    rate: 2.1,
    disabled: true,
  },
  {
    id: "3",
    name1: "Corinthians",
    name2: "Palmeiras",
    logo1: team5,
    logo2: team2,
    status: "pending",
    date: "28 de jan. de 2025, 15:30",
    chainIcon: solana,
    chain: "Solana",
    bet: "$ 10 em Vitória do Corinthians",
    result: "Aguardando",
    rate: 2.1,
    disabled: true,
  },
  {
    id: "4",
    name1: "Flamengo",
    name2: "Vasco",
    logo1: team1,
    logo2: team6,
    status: "lost",
    date: "28 de jan. de 2025, 15:30",
    chainIcon: solana,
    chain: "Solana",
    bet: "$ 10 em Vitória do Corinthians",
    result: "Aguardando",
    rate: 2.1,
    disabled: true,
  },
];
export const introList2 = [
  {
    id: "1",
    name1: "Mirassol",
    name2: "Santos",
    logo1: team4,
    logo2: team3,
    status: "pending",
    date: "28 de jan. de 2025, 15:30",
    chainIcon: solana,
    chain: "Solana",
    bet: "$ 10 em Vitória do Flamengo",
    result: "Vitória do Flamengo – Ganhou $ 24,00",
    rate: 2.1,
  },
  {
    id: "2",
    name1: "Corinthians",
    name2: "Atlético Mineiro",
    logo1: team5,
    logo2: team3,
    status: "win",
    date: "28 de jan. de 2025, 15:30",
    chainIcon: solana,
    chain: "Solana",
    bet: "$ 15 em Vitória do São Paulo",
    result: "Vitória do Flamengo – Ganhou $ 35,00",
    rate: 2.1,
    disabled: true,
  },
];
export const faqList = [
  {
    id: "1",
    icon: coinsIcon,
    name: "Como apostar",
    questions: "3 perguntas",
    title: "Como fazer minha primeira aposta?",
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
    list: [
      {
        id: "1",
        question: "Posso cancelar uma aposta confirmada?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
      {
        id: "2",
        question: "Qual é o valor mínimo e máximo para apostar?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
    ],
  },
  {
    id: "2",
    icon: checIcon,
    name: "Quais tokens são aceitos?",
    questions: "7 perguntas",
    title: "Como fazer minha primeira aposta?",
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
    list: [
      {
        id: "1",
        question: "Posso cancelar uma aposta confirmada?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
      {
        id: "2",
        question: "Qual é o valor mínimo e máximo para apostar?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
    ],
  },
  {
    id: "3",
    icon: databaseIcon,
    name: "Onde os fundos são armazenados?",
    questions: "7 perguntas",
    title: "Como fazer minha primeira aposta?",
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
    list: [
      {
        id: "1",
        question: "Posso cancelar uma aposta confirmada?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
      {
        id: "2",
        question: "Qual é o valor mínimo e máximo para apostar?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
    ],
  },
  {
    id: "4",
    icon: moneyIcon,
    name: "Como funciona o saque?",
    questions: "7 perguntas",
    title: "Como fazer minha primeira aposta?",
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
    list: [
      {
        id: "1",
        question: "Posso cancelar uma aposta confirmada?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
      {
        id: "2",
        question: "Qual é o valor mínimo e máximo para apostar?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
    ],
  },
  {
    id: "5",
    icon: storeIcon,
    name: "Qual é a taxa da casa?",
    questions: "4 perguntas",
    title: "Como fazer minha primeira aposta?",
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
    list: [
      {
        id: "1",
        question: "Posso cancelar uma aposta confirmada?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
      {
        id: "2",
        question: "Qual é o valor mínimo e máximo para apostar?",
        text: "Lorem ipsum dolor sit amet consectetur. Suspendisse in velit nunc donec ac mus mi eget. Adipiscing consectetur purus suspendisse pellentesque enim consequat. Vivamus.",
      },
    ],
  },
];
export const helpList = [
  {
    id: "1",
    icon: telegram,
    title: "Telegram",
    text: "Comunidade aberta",
    link: "#",
  },
  {
    id: "2",
    icon: email,
    title: "E-mail",
    text: "suporte@kotaibet.com",
    link: "#",
  },
];
export const linkList = [
  {
    id: "1",
    icon: pen,
    title: "Termos de Uso",
    text: "Acesse os termos e condições",
    link: "#",
  },
  {
    id: "2",
    icon: solanaImg,
    title: "Contrato Solana",
    text: "Visualize nosso programa verificado na Solana",
    link: "#",
  },
  {
    id: "3",
    icon: solscan,
    title: "Solscan Explorer",
    text: "Explore transações e contratos na Solana",
    link: "#",
  },
  {
    id: "4",
    icon: documentImg,
    title: "Documentação Técnica",
    text: "Guias para desenvolvedores e integrações",
    link: "#",
  },
  {
    id: "5",
    icon: searchImg,
    title: "Relatórios de Auditoria",
    text: "Auditorias de segurança dos nossos contratos",
    link: "#",
  },
];
export const completedEvents = [
  {
    id: "1",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "São Paulo",
    team2: "Mirassol",
    winner: "Mirassol",
    status: "confirmed",
  },
  {
    id: "2",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "São Paulo",
    team2: "Mirassol",
    winner: "Mirassol",
    status: "confirmed",
  },
  {
    id: "3",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 1,
    team1: "Corinthians",
    team2: "Palmeiras",
    winner: "Corinthians",
    status: "confirmed",
  },
  {
    id: "4",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 1,
    team1: "Corinthians",
    team2: "Palmeiras",
    winner: "Corinthians",
    status: "confirmed",
  },
];
export const pendingEvents = [
  {
    id: "1",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "São Paulo",
    team2: "Mirassol",
    winner: "Mirassol",
    status: "pending",
  },
  {
    id: "2",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "São Paulo",
    team2: "Mirassol",
    winner: "Mirassol",
    status: "pending",
  },
  {
    id: "3",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 1,
    team1: "Corinthians",
    team2: "Palmeiras",
    winner: "Corinthians",
    status: "pending",
  },
  {
    id: "4",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 1,
    team1: "Corinthians",
    team2: "Palmeiras",
    winner: "Corinthians",
    status: "pending",
  },
];
export const popularBetsList = [
  {
    id: "1",
    country: "Brasil",
    type: "Presidencial",
    date: "Domingo, 25/10, 16:00",
    list: [
      {
        id: "1",
        avatar: avatar1,
        name: "Bolsonaro",
        rate: 55.5,
      },
      {
        id: "2",
        avatar: avatar2,
        name: "Lula",
        rate: 14.3,
      },
      {
        id: "3",
        avatar: avatar3,
        name: "Outros",
        rate: 30.2,
      },
    ],
  },
  {
    id: "2",
    country: "Brasil",
    type: "Presidencial",
    date: "Domingo, 25/10, 16:00",
    list: [
      {
        id: "1",
        avatar: avatar1,
        name: "Bolsonaro",
        rate: 55.5,
      },
      {
        id: "2",
        avatar: avatar2,
        name: "Lula",
        rate: 14.3,
      },
      {
        id: "3",
        avatar: avatar3,
        name: "Outros",
        rate: 30.2,
      },
    ],
  },
  {
    id: "3",
    country: "Brasil",
    type: "Presidencial",
    date: "Domingo, 25/10, 16:00",
    list: [
      {
        id: "1",
        avatar: avatar1,
        name: "Bolsonaro",
        rate: 55.5,
      },
      {
        id: "2",
        avatar: avatar2,
        name: "Lula",
        rate: 14.3,
      },
      {
        id: "3",
        avatar: avatar3,
        name: "Outros",
        rate: 30.2,
      },
    ],
  },
  {
    id: "4",
    country: "Brasil",
    type: "Presidencial",
    date: "Domingo, 25/10, 16:00",
    list: [
      {
        id: "1",
        avatar: avatar1,
        name: "Bolsonaro",
        rate: 55.5,
      },
      {
        id: "2",
        avatar: avatar2,
        name: "Lula",
        rate: 14.3,
      },
      {
        id: "3",
        avatar: avatar3,
        name: "Outros",
        rate: 30.2,
      },
    ],
  },
  {
    id: "5",
    country: "Brasil",
    type: "Presidencial",
    date: "Domingo, 25/10, 16:00",
    list: [
      {
        id: "1",
        avatar: avatar1,
        name: "Bolsonaro",
        rate: 55.5,
      },
      {
        id: "2",
        avatar: avatar2,
        name: "Lula",
        rate: 14.3,
      },
      {
        id: "3",
        avatar: avatar3,
        name: "Outros",
        rate: 30.2,
      },
    ],
  },
  {
    id: "6",
    country: "Brasil",
    type: "Presidencial",
    date: "Domingo, 25/10, 16:00",
    list: [
      {
        id: "1",
        avatar: avatar1,
        name: "Bolsonaro",
        rate: 55.5,
      },
      {
        id: "2",
        avatar: avatar2,
        name: "Lula",
        rate: 14.3,
      },
      {
        id: "3",
        avatar: avatar3,
        name: "Outros",
        rate: 30.2,
      },
    ],
  },
];
export const detailList = [
  {
    id: "1",
    bg: bg1,
    avatar: avatar1,
    name: "Bolsonaro",
    party: "PL",
    rate: "45,2%",
    betters: "500.000",
  },
  {
    id: "2",
    bg: bg2,
    avatar: avatar2,
    name: "Lula",
    party: "PT",
    rate: "32,2",
    betters: "630.000",
  },
  {
    id: "3",
    bg: bg3,
    avatar: avatar3,
    name: "Outros",
    rate: "33,6%",
    betters: "350.000",
  },
];
export const notificationsList = [
  {
    id: "1",
    icon: medalIcon,
    title: "Você Ganhou!!!",
    time: "5 min",
    text: "Sua aposta em 'Flamengo x Palmeiras' foi vencedora. Ganhos: 210 MATIC",
    button: "Ver detalhes",
    link: "#",
  },
  {
    id: "2",
    icon: moneyIcon,
    title: "Saque Pendente",
    time: "15 min",
    text: "Seu saque de 150 MATIC está sendo processado. Tempo estimado: 2-5 minutos",
    button: "Acompanhar",
    link: "#",
  },
  {
    id: "3",
    icon: ticketIcon,
    title: "Novo Evento Disponível",
    time: "2h",
    text: "Eleições Presidenciais 2026 - Apostas abertas com odds especiais!",
    button: "Apostar",
    link: "#",
  },
  {
    id: "4",
    icon: sealPercent,
    title: "Promoção Especial",
    time: "4h",
    text: "50% de bônus na sua próxima aposta! Válido até amanhã.",
    button: "Ativar",
    link: "#",
  },
];
export const errorList1 = [
  {
    id: "1",
    title: "Transação Rejeitada",

    bet: [
      {
        status: "Erro",
        event: "Flamengo x Palmeiras",
        value: "$ 100.00",
        option: "Flamengo (2.1)",
        network: "1 BNB",
      },
    ],

    balance: [
      {
        necessary: "150.00 MATIC",
        available: "45.67 MATIC",
        tax: "0.05 MATIC",
      },
    ],

    cause: {
      reasons: [
        "Conexão de internet instável",
        "Rede blockchain congestionada",
        "Nó RPC temporariamente indisponível",
      ],
      solutions: [
        "Verifique sua conexão de internet",
        "Tente novamente em alguns minutos",
        "Mude para outro provedor RPC na carteira",
      ],
    },

    technical: {
      timestamp: "29/07/2025, 16:46:22",
      nonce: "42",
      gasLimit: "150000",
    },

    addresses: [
      {
        label: "Mensagem de Erro Completa",
        value: "0x742d35Cc...4C4C4C4C",
        readonly: true,
        copy: true,
      },
      {
        label: "Hash da Transação",
        value: "0x742d35Cc...4C4C4C4C",
        copy: true,
        share: true,
      },
    ],
  },
];
export const errorList2 = [
  {
    id: "1",
    title: "Timeout  de Rede",
    text: "Conexão com a blockchain expirou",
    bet: [
      {
        status: "Erro",
        event: "Flamengo x Palmeiras",
        value: "$ 100.00",
        option: "Flamengo (2.1)",
        network: "1 BNB",
      },
    ],

    balance: [
      {
        necessary: "150.00 MATIC",
        available: "45.67 MATIC",
        tax: "0.05 MATIC",
      },
    ],

    cause: {
      reasons: [
        "Conexão de internet instável",
        "Rede blockchain congestionada",
        "Nó RPC temporariamente indisponível",
      ],
      solutions: [
        "Verifique sua conexão de internet",
        "Tente novamente em alguns minutos",
        "Mude para outro provedor RPC na carteira",
      ],
    },

    technical: {
      timestamp: "29/07/2025, 16:46:22",
      nonce: "42",
      gasLimit: "150000",
    },

    addresses: [
      {
        label: "Mensagem de Erro Completa",
        value: "0x742d35Cc...4C4C4C4C",
        readonly: true,
        copy: true,
      },
      {
        label: "Hash da Transação",
        value: "0x742d35Cc...4C4C4C4C",
        copy: true,
        share: true,
      },
    ],
  },
];
export const errorList3 = [
  {
    id: "1",
    title: "Erro no Contrato",
    text: "Falha na execução do contrato inteligente",
    bet: [
      {
        status: "Erro",
        event: "Flamengo x Palmeiras",
        value: "$ 100.00",
        option: "Flamengo (2.1)",
        network: "1 BNB",
      },
    ],

    balance: [
      {
        necessary: "150.00 MATIC",
        available: "45.67 MATIC",
        tax: "0.05 MATIC",
      },
    ],

    cause: {
      reasons: [
        "Conexão de internet instável",
        "Rede blockchain congestionada",
        "Nó RPC temporariamente indisponível",
      ],
      solutions: [
        "Verifique sua conexão de internet",
        "Tente novamente em alguns minutos",
        "Mude para outro provedor RPC na carteira",
      ],
    },

    technical: {
      timestamp: "29/07/2025, 16:46:22",
      nonce: "42",
      gasLimit: "150000",
    },

    addresses: [
      {
        label: "Mensagem de Erro Completa",
        value: "0x742d35Cc...4C4C4C4C",
        readonly: true,
        copy: true,
      },
      {
        label: "Hash da Transação",
        value: "0x742d35Cc...4C4C4C4C",
        copy: true,
        share: true,
      },
    ],
  },
];
export const errorList4 = [
  {
    id: "1",
    title: "Saldo Insuficiente",
    text: "Você não tem saldo suficiente para esta transação",
    bet: [
      {
        status: "Erro",
        event: "Flamengo x Palmeiras",
        value: "$ 100.00",
        option: "Flamengo (2.1)",
        network: "1 BNB",
      },
    ],

    balance: [
      {
        necessary: "150.00 MATIC",
        available: "45.67 MATIC",
        tax: "0.05 MATIC",
      },
    ],

    cause: {
      reasons: [
        "Conexão de internet instável",
        "Rede blockchain congestionada",
        "Nó RPC temporariamente indisponível",
      ],
      solutions: [
        "Verifique sua conexão de internet",
        "Tente novamente em alguns minutos",
        "Mude para outro provedor RPC na carteira",
      ],
    },

    technical: {
      timestamp: "29/07/2025, 16:46:22",
      nonce: "42",
      gasLimit: "150000",
    },

    addresses: [
      {
        label: "Mensagem de Erro Completa",
        value: "0x742d35Cc...4C4C4C4C",
        readonly: true,
        copy: true,
      },
      {
        label: "Hash da Transação",
        value: "0x742d35Cc...4C4C4C4C",
        copy: true,
        share: true,
      },
    ],
  },
];
export const errorList5 = [
  {
    id: "1",
    title: "Taxa de Gas Muito Baixa",
    text: "Falha na execução do contrato inteligente",
    bet: [
      {
        status: "Erro",
        event: "Flamengo x Palmeiras",
        value: "$ 100.00",
        option: "Flamengo (2.1)",
        network: "1 BNB",
      },
    ],

    balance: [
      {
        necessary: "150.00 MATIC",
        available: "45.67 MATIC",
        tax: "0.05 MATIC",
      },
    ],

    cause: {
      reasons: [
        "Conexão de internet instável",
        "Rede blockchain congestionada",
        "Nó RPC temporariamente indisponível",
      ],
      solutions: [
        "Verifique sua conexão de internet",
        "Tente novamente em alguns minutos",
        "Mude para outro provedor RPC na carteira",
      ],
    },

    technical: {
      timestamp: "29/07/2025, 16:46:22",
      nonce: "42",
      gasLimit: "150000",
    },

    addresses: [
      {
        label: "Mensagem de Erro Completa",
        value: "0x742d35Cc...4C4C4C4C",
        readonly: true,
        copy: true,
      },
      {
        label: "Hash da Transação",
        value: "0x742d35Cc...4C4C4C4C",
        copy: true,
        share: true,
      },
    ],
  },
];
export const completedEventsNew = [
  {
    id: "1",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "São Paulo",
    team2: "Mirassol",
    teamLogo1: sao,
    teamLogo2: mir,
    winner: "Mirassol",
    status: "confirmed",
  },
  {
    id: "2",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 0,
    score2: 3,
    team1: "Cruzeiro",
    team2: "Flamengo",
    teamLogo1: cru,
    teamLogo2: fla,
    winner: "Flamengo",
    status: "confirmed",
  },
  {
    id: "3",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 1,
    team1: "Ceará",
    team2: "Grêmio",
    teamLogo1: cea,
    teamLogo2: gre,
    winner: "Ceará",
    status: "confirmed",
  },
  {
    id: "4",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 2,
    team1: "Corinthians",
    team2: "Palmeiras",
    teamLogo1: cor,
    teamLogo2: pal,
    winner: "Corinthians",
    status: "confirmed",
  },
];
export const pendingEventsNew = [
  {
    id: "1",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 4,
    score2: 3,
    team1: "Fortaleza",
    team2: "Juventude",
    teamLogo1: forr,
    teamLogo2: juv,
    winner: "Fortaleza",
    status: "pending",
  },
  {
    id: "2",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 2,
    score2: 0,
    team1: "Internacional",
    team2: "Bragantino",
    teamLogo1: int,
    teamLogo2: rbb,
    winner: "Internacional",
    status: "pending",
  },
  {
    id: "3",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 1,
    team1: "Vasco",
    team2: "Bahia",
    teamLogo1: vas,
    teamLogo2: bah,
    winner: "Vasco",
    status: "pending",
  },
  {
    id: "4",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 3,
    score2: 1,
    team1: "Fluminense",
    team2: "Sport",
    teamLogo1: flu,
    teamLogo2: spt,
    winner: "Sport",
    status: "pending",
  },
];
export const popularList = [
  {
    id: "1",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "Segunda-feira, 25/08, 16:00",
    team1: "São Paulo",
    team2: "Palmeiras",
    flag1: sao,
    flag2: pal,
    percentage1: 55.5,
    percentage2: 30.2,
    percentageDraw: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$  590.463,00",
  },
  {
    id: "2",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "Segunda-feira, 25/08, 16:00",
    team1: "Flamengo",
    team2: "Mirassol",
    flag1: fla,
    flag2: mir,
    percentage1: 55.5,
    percentage2: 30.2,
    percentageDraw: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$  590.463,00",
  },
  {
    id: "3",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "Segunda-feira, 25/08, 16:00",
    team1: "Grêmio",
    team2: "Internacional",
    flag1: gre,
    flag2: int,
    percentage1: 55.5,
    percentage2: 30.2,
    percentageDraw: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$  590.463,00",
  },
  {
    id: "4",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "Segunda-feira, 25/08, 16:00",
    team1: "Santos",
    team2: "Bahia",
    flag1: san,
    flag2: bah,
    percentage1: 55.5,
    percentage2: 30.2,
    percentageDraw: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$  590.463,00",
  },
  {
    id: "5",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "Segunda-feira, 25/08, 16:00",
    team1: "Fluminense",
    team2: "Cruzeiro",
    flag1: flu,
    flag2: cru,
    percentage1: 55.5,
    percentage2: 30.2,
    percentageDraw: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$  590.463,00",
  },
  {
    id: "6",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "Segunda-feira, 25/08, 16:00",
    team1: "Vitória",
    team2: "RB Bragantino",
    flag1: vit,
    flag2: rbb,
    percentage1: 55.5,
    percentage2: 30.2,
    percentageDraw: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$  590.463,00",
  },
];
export const openBets = [
  {
    id: "1",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "25/08",
    time: "16:00",
    team1: "São Paulo",
    team2: "Palmeiras",
    flag1: sao,
    flag2: pal,
    percentage1: 55.5,
    percentage2: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$ 590.463,00",
    amountTotal: "R$ 552.256,13",
    bets: 958,
  },
  {
    id: "2",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "25/08",
    time: "16:00",
    team1: "Corinthians",
    team2: "Mirassol",
    flag1: cor,
    flag2: mir,
    percentage1: 55.5,
    percentage2: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$ 590.463,00",
    amountTotal: "R$ 552.256,13",
    bets: 958,
  },
  {
    id: "3",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "25/08",
    time: "16:00",
    team1: "Vasco",
    team2: "Flamengo",
    flag1: vas,
    flag2: fla,
    percentage1: 55.5,
    percentage2: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$ 590.463,00",
    amountTotal: "R$ 552.256,13",
    bets: 958,
  },
  {
    id: "4",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "25/08",
    time: "16:00",
    team1: "Vitória",
    team2: "Cruzeiro",
    flag1: vit,
    flag2: cru,
    percentage1: 55.5,
    percentage2: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$ 590.463,00",
    amountTotal: "R$ 552.256,13",
    bets: 958,
  },
  {
    id: "5",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "25/08",
    time: "16:00",
    team1: "RB Bragantino",
    team2: "Santos",
    flag1: rbb,
    flag2: san,
    percentage1: 55.5,
    percentage2: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$ 590.463,00",
    amountTotal: "R$ 552.256,13",
    bets: 958,
  },
  {
    id: "6",
    country: "Brasil",
    group: "Brasileirão Serie A",
    date: "25/08",
    time: "16:00",
    team1: "Fluminense",
    team2: "Bahia",
    flag1: flu,
    flag2: bah,
    percentage1: 55.5,
    percentage2: 14.3,
    amount1: "R$ 1.086.257,50",
    amount2: "R$ 279.779,50",
    amountDraw: "R$ 590.463,00",
    amountTotal: "R$ 552.256,13",
    bets: 958,
  },
];
export const endingEvents = [
  {
    id: "1",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "Vasco",
    team2: "Flamengo",
    endDate: "2025-12-04",
    endTime: "19:46",
    teamLogo1: vas,
    teamLogo2: fla,
  },
  {
    id: "2",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "São Paulo",
    team2: "Mirassol",
    endDate: "2025-12-04",
    endTime: "19:36",
    teamLogo1: sao,
    teamLogo2: mir,
  },
  {
    id: "3",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "Vasco",
    team2: "Flamengo",
    endDate: "2025-12-04",
    endTime: "19:36",
    teamLogo1: vas,
    teamLogo2: fla,
  },
  {
    id: "4",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "Palmeiras",
    team2: "Corinthians",
    endDate: "2025-12-04",
    endTime: "19:36",
    teamLogo1: pal,
    teamLogo2: cor,
  },
  {
    id: "5",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "Vasco",
    team2: "Flamengo",
    endDate: "2025-12-04",
    endTime: "19:36",
    teamLogo1: vas,
    teamLogo2: fla,
  },
  {
    id: "6",
    country: "Brasil",
    group: "Brasileirão Serie A",
    bets: 350,
    score1: 1,
    score2: 3,
    team1: "Vasco",
    team2: "Flamengo",
    endDate: "2025-12-04",
    endTime: "19:36",
    teamLogo1: vas,
    teamLogo2: fla,
  },
];
export const sportDetailList = [
  {
    id: "1",
    avatar: sao,
    name: "São Paulo",
    place: "9º Lugar",
    rate: "14,9%",
    betters: "500.000",
  },
  {
    id: "2",
    avatar: versus,
    name: "Empate",
    rate: "30,2%",
    betters: "500.000",
  },
  {
    id: "3",
    avatar: pal,
    name: "Palmeiras",
    place: "4º Lugar",
    rate: "55,5%",
    betters: "630.000",
  },
];