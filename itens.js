// =====================================================================
//  LISTA DO ENXOVAL DO VICENTE
//  Para adicionar um item, copie um bloco { ... } e altere os campos:
//
//   nome       -> nome do item
//   categoria  -> uma das categorias (ou crie uma nova, ela aparece sozinha)
//   descricao  -> detalhes: tamanho, cor, marca, observações
//   quantidade -> quantos você precisa
//   foto       -> caminho de uma foto na pasta "imagens" (ex: "imagens/body.jpg")
//                 ou um link de imagem da internet. Deixe "" para usar o ícone.
//   link       -> link da loja para comprar
//   icone      -> emoji mostrado quando não há foto
// =====================================================================

const ITENS = [
  // ---------- Roupinhas ----------
  {
    nome: "Body manga curta",
    categoria: "Roupinhas",
    descricao: "Algodão, tamanhos RN e P. Cores neutras.",
    quantidade: 6,
    foto: "",
    link: "https://lista.mercadolivre.com.br/body-bebe-manga-curta",
    icone: "👕",
  },
  {
    nome: "Body manga longa",
    categoria: "Roupinhas",
    descricao: "Algodão, tamanhos RN e P.",
    quantidade: 6,
    foto: "",
    link: "https://lista.mercadolivre.com.br/body-bebe-manga-longa",
    icone: "🧥",
  },
  {
    nome: "Mijão (calça com pé)",
    categoria: "Roupinhas",
    descricao: "Tamanhos RN e P.",
    quantidade: 6,
    foto: "",
    link: "https://lista.mercadolivre.com.br/mijao-bebe",
    icone: "👖",
  },
  {
    nome: "Meias e luvinhas",
    categoria: "Roupinhas",
    descricao: "Kit de meias e luvas para recém-nascido.",
    quantidade: 4,
    foto: "",
    link: "https://lista.mercadolivre.com.br/kit-meia-luva-bebe",
    icone: "🧦",
  },

  // ---------- Higiene ----------
  {
    nome: "Fraldas RN",
    categoria: "Higiene",
    descricao: "Fraldas descartáveis tamanho RN.",
    quantidade: 3,
    foto: "",
    link: "https://lista.mercadolivre.com.br/fralda-rn",
    icone: "🍼",
  },
  {
    nome: "Lenços umedecidos",
    categoria: "Higiene",
    descricao: "Sem perfume, para pele sensível.",
    quantidade: 5,
    foto: "",
    link: "https://lista.mercadolivre.com.br/lenco-umedecido-bebe",
    icone: "🧻",
  },
  {
    nome: "Banheira",
    categoria: "Higiene",
    descricao: "Com suporte ou redutor para recém-nascido.",
    quantidade: 1,
    foto: "",
    link: "https://lista.mercadolivre.com.br/banheira-bebe",
    icone: "🛁",
  },
  {
    nome: "Toalha com capuz",
    categoria: "Higiene",
    descricao: "Toalha macia de algodão com capuz.",
    quantidade: 3,
    foto: "",
    link: "https://lista.mercadolivre.com.br/toalha-capuz-bebe",
    icone: "🧸",
  },

  // ---------- Quarto ----------
  {
    nome: "Berço",
    categoria: "Quarto",
    descricao: "Com certificação do Inmetro.",
    quantidade: 1,
    foto: "",
    link: "https://lista.mercadolivre.com.br/berco-bebe",
    icone: "🛏️",
  },
  {
    nome: "Jogo de lençol para berço",
    categoria: "Quarto",
    descricao: "Lençol com elástico, 100% algodão.",
    quantidade: 3,
    foto: "",
    link: "https://lista.mercadolivre.com.br/lencol-berco",
    icone: "🌙",
  },

  // ---------- Passeio ----------
  {
    nome: "Bebê conforto",
    categoria: "Passeio",
    descricao: "Para usar no carro desde a saída da maternidade.",
    quantidade: 1,
    foto: "",
    link: "https://lista.mercadolivre.com.br/bebe-conforto",
    icone: "🚗",
  },
  {
    nome: "Bolsa maternidade",
    categoria: "Passeio",
    descricao: "Com trocador e bolsos térmicos.",
    quantidade: 1,
    foto: "",
    link: "https://lista.mercadolivre.com.br/bolsa-maternidade",
    icone: "👜",
  },
];
