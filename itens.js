// =====================================================================
//  LISTA DO ENXOVAL DO VICENTE
//  Indicações da Luana (conversa de 08/10/2026).
//
//  Para adicionar um item, copie um bloco { ... } e altere os campos:
//   nome       -> nome do item
//   categoria  -> uma das categorias (ou crie uma nova, ela aparece sozinha)
//   descricao  -> detalhes: tamanho, cor, marca, observações
//   quantidade -> quantos você precisa
//   foto       -> link de uma imagem, ou uma foto da pasta "imagens"
//                 (ex: "imagens/berco.jpg"). Deixe "" para usar o ícone.
//   link       -> link da loja para comprar (deixe "" se ainda não tiver)
//   icone      -> emoji mostrado quando não há foto
// =====================================================================

const ITENS = [
  // ---------- Fraldas ----------
  {
    nome: "Fralda Pampers Primeiros Dias RN (36 un.)",
    categoria: "Fraldas",
    descricao: "Tamanho RN, até 4 kg. Para os primeiros dias.",
    quantidade: "4 pacotes",
    foto: "https://m.media-amazon.com/images/I/61gTczn5AeL._AC_SL1200_.jpg",
    link: "https://www.amazon.com.br/dp/B07GQB93FT",
    icone: "🍼",
  },
  {
    nome: "Fralda Pampers Premium Care Pants P",
    categoria: "Fraldas",
    descricao: "Fralda-calça, fácil de vestir. 1 pacote para testar se dá alergia.",
    quantidade: "1 pacote",
    foto: "https://m.media-amazon.com/images/I/61LKL15Bt2L._AC_SL1200_.jpg",
    link: "https://www.amazon.com.br/dp/B088P95YRD",
    icone: "🍼",
  },
  {
    nome: "Fralda MamyPoko Fralda-Calça",
    categoria: "Fraldas",
    descricao: "1 pacote de cada marca para identificar alergias e não jogar dinheiro fora.",
    quantidade: "1 pacote",
    foto: "https://m.media-amazon.com/images/I/71LBEiSNcAL._AC_SL1500_.jpg",
    link: "https://www.amazon.com.br/dp/B088PB2FF1",
    icone: "🍼",
  },
  {
    nome: "Fralda Pampers Pants Ajuste Total P (46 un.)",
    categoria: "Fraldas",
    descricao: "Mercado Livre. Dica da Luana: pelo menos 8 pacotes de P no total; fralda M só em promoção.",
    quantidade: "1 pacote",
    foto: "",
    link: "",
    icone: "🍼",
  },
  {
    nome: "Fralda Personal Baby Premium Protection RN/P (40 un.)",
    categoria: "Fraldas",
    descricao: "Mercado Livre. Para testar outra marca.",
    quantidade: "1 pacote",
    foto: "",
    link: "",
    icone: "🍼",
  },

  // ---------- Banho ----------
  {
    nome: "Mustela Gel Lavante Suave 750 ml",
    categoria: "Banho",
    descricao: "Sabonete de cabelo e corpo. Rende vários meses. Escolha principal para o banho.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/61O8D9HGg+L._AC_SL1500_.jpg",
    link: "https://www.amazon.com.br/dp/B08MKNH3B4",
    icone: "🧴",
  },
  {
    nome: "Mustela Hidratante Calmante sem Fragrância",
    categoria: "Banho",
    descricao: "Para pele muito sensível.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/51OPWF9W34L._AC_SL1000_.jpg",
    link: "https://www.amazon.com.br/dp/B072MTS8VQ",
    icone: "🧴",
  },
  {
    nome: "Lenço de banho Cremer (100 un.)",
    categoria: "Banho",
    descricao: "Substitui o algodão na troca de fralda: super barato e rende muito.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/61RRTL7OybL._AC_SL1500_.jpg",
    link: "https://www.amazon.com.br/dp/B0CXY3T338",
    icone: "🧻",
  },
  {
    nome: "Potinho para água da troca",
    categoria: "Banho",
    descricao: "Um potinho aberto comum (a Luana usava um de porcelana). Não precisa de reservatório especial.",
    quantidade: 1,
    foto: "",
    link: "",
    icone: "🥣",
  },
  {
    nome: "Opção: Sabonete Johnson's Baby Derma Protect",
    categoria: "Banho",
    descricao: "Alternativa ao Mustela indicada pela Luana.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/4111H9SAD3L._AC_SL1000_.jpg",
    link: "https://www.amazon.com.br/dp/B0C9W3MZV2",
    icone: "🧼",
  },
  {
    nome: "Opção: Sabonete Líquido Johnson's Recém-Nascidos 200 ml",
    categoria: "Banho",
    descricao: "Alternativa ao Mustela indicada pela Luana.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/61p36wKIh6L._AC_SL1500_.jpg",
    link: "https://www.amazon.com.br/dp/B07D2FKWBT",
    icone: "🧼",
  },
  {
    nome: "Opção: Sabonete Glicerinado Natura Mamãe e Bebê",
    categoria: "Banho",
    descricao: "Alternativa ao Mustela. A Luana acha ótimo.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/41-PXHC0W5L._AC_SL1200_.jpg",
    link: "https://www.amazon.com.br/dp/B07XCGZJ1Z",
    icone: "🧼",
  },

  // ---------- Saúde e cuidados ----------
  {
    nome: "Tesourinha e protetor Chicco",
    categoria: "Saúde e cuidados",
    descricao: "Aço inoxidável, pontas arredondadas. Serve dos primeiros dias até grandinho.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/612dkvdEhHL._AC_SL1500_.jpg",
    link: "https://www.amazon.com.br/dp/B00I9UIRP8",
    icone: "✂️",
  },
  {
    nome: "Aspirador nasal de sucção Buba",
    categoria: "Saúde e cuidados",
    descricao: "Barato e eficiente. Ajudou a Luana desde a maternidade.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/411CDUGdV4L._AC_SL1000_.jpg",
    link: "https://www.amazon.com.br/dp/B07P617RCN",
    icone: "👃",
  },
  {
    nome: "Termômetro digital G-Tech",
    categoria: "Saúde e cuidados",
    descricao: "Termômetro clínico digital.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/612OK7-mWvL._AC_SL1500_.jpg",
    link: "https://www.amazon.com.br/dp/B07M6SD7KQ",
    icone: "🌡️",
  },
  {
    nome: "Escova e pente Buba (cerdas naturais)",
    categoria: "Saúde e cuidados",
    descricao: "Kit escova e pente para bebê.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/51XaFmLUM+L._AC_SL1000_.jpg",
    link: "https://www.amazon.com.br/dp/B07QBHVG4R",
    icone: "🪮",
  },
  {
    nome: "Inalador compressor Medicate MD1000",
    categoria: "Saúde e cuidados",
    descricao: "Há modelos mais caros, mas este resolve bem.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/41sxgfF21wL._AC_SL1000_.jpg",
    link: "https://www.amazon.com.br/dp/B07MK54DCX",
    icone: "💨",
  },

  // ---------- Sono e quarto ----------
  {
    nome: "Berço Side by Side Safety 1st (Grey)",
    categoria: "Sono e quarto",
    descricao: "Bercinho acoplado à cama, com mosquiteiro. Dica: OLX e Enjoei têm modelos parecidos, pouco usados e mais em conta.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/51XL7y6bquL._AC_SL1000_.jpg",
    link: "https://www.amazon.com.br/dp/B07BYWNSLY",
    icone: "🛏️",
  },
  {
    nome: "Mosquiteiro",
    categoria: "Sono e quarto",
    descricao: "Faz toda a diferença, ainda mais com a chuva de março. A Luana vai emprestar o da Luci.",
    quantidade: 1,
    foto: "",
    link: "",
    icone: "🦟",
  },
  {
    nome: "Saquinho de dormir (verão e inverno)",
    categoria: "Sono e quarto",
    descricao: "A mamãe vai mandar fazer: um de verão e um de inverno (com forro, 100% algodão).",
    quantidade: 2,
    foto: "",
    link: "",
    icone: "🌙",
  },
  {
    nome: "Charutinho (swaddle)",
    categoria: "Sono e quarto",
    descricao: "Melhor que fazer com cueiro. O modelo seguro custa cento e poucos reais e é usado por uns 3 meses.",
    quantidade: 1,
    foto: "",
    link: "",
    icone: "👶",
  },
  {
    nome: "Almofada de amamentação",
    categoria: "Sono e quarto",
    descricao: "A Luana indica a dela (vale super a pena). Ela vai procurar onde comprou.",
    quantidade: 1,
    foto: "",
    link: "",
    icone: "🤱",
  },
];
