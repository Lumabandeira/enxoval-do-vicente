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
//   outrasLojas -> (opcional) outras lojas, ex.:
//                 [{ nome: "Drogasil", link: "https://..." }]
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
    descricao: "Dica da Luana: pelo menos 8 pacotes de P no total; fralda M só em promoção.",
    quantidade: "1 pacote",
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_854076-MLB117146761424_102026-O.webp",
    link: "https://produto.mercadolivre.com.br/MLB-7725426198-fralda-infantil-pampers-pants-ajuste-total-p-46-pacoto-pequeno-p-_JM",
    icone: "🍼",
  },
  {
    nome: "Fralda Pampers Pants Ajuste Total P (26 un.)",
    categoria: "Fraldas",
    descricao: "Tamanho P (3 a 8 kg), fralda-calça. Pacote de 26 unidades.",
    quantidade: "1 pacote",
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_715512-MLA99923138015_112025-O.webp",
    link: "https://www.mercadolivre.com.br/fralda-descartavel-pampers-pants-ajuste-total-p-26-unidades/p/MLB17336101",
    icone: "🍼",
  },
  {
    nome: "Fralda Personal Baby Premium Protection RN/P (40 un.)",
    categoria: "Fraldas",
    descricao: "Para testar outra marca.",
    quantidade: "1 pacote",
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_820318-MLB114601462423_072026-O.webp",
    link: "https://produto.mercadolivre.com.br/MLB-4898330781-fralda-personal-baby-premium-protection-rn-p-com-40-fraldas-recem-nascido-rn-_JM",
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
    foto: "imagens/potinho-porcelana.png",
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
    outrasLojas: [
      { nome: "Bemol Farma", link: "https://www.bemol.com.br/tesoura%20chicco?_q=tesoura%20chicco&map=ft" },
      { nome: "Pague Menos", link: "https://www.paguemenos.com.br/busca?termo=tesoura%20chicco" },
      { nome: "Drogasil", link: "https://www.drogasil.com.br/search?w=tesoura%20chicco" },
    ],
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
  // ---------- Do carrinho da Amazon ----------
  {
    nome: "Banheira Smile com suporte Safety 1st (Grey)",
    categoria: "Banho",
    descricao: "Banheira com suporte, na cor cinza.",
    quantidade: 1,
    foto: "https://m.media-amazon.com/images/I/41ALEqeZv7L._AC_SL1000_.jpg",
    link: "https://www.amazon.com.br/dp/B09WG2D7DC",
    icone: "🛁",
  },

  // ---------- Do carrinho do Mercado Livre ----------
  {
    nome: "Rede de segurança Buba Reducer para banheira",
    categoria: "Banho",
    descricao: "Rede que apoia o bebê dentro da banheira. Cor azul.",
    quantidade: 1,
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_602846-MLA80359034413_102024-O.webp",
    link: "https://www.mercadolivre.com.br/buba-rede-de-seguranca-buba-reducer-para-banheiras-de-bebe-a-azul/p/MLB28821480",
    icone: "🛁",
  },
  {
    nome: "Kit aspirador nasal manual Buba com seringa",
    categoria: "Saúde e cuidados",
    descricao: "Com seringa e filtro, sem BPA.",
    quantidade: 1,
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_842071-MLA100061053893_122025-O.webp",
    link: "https://www.mercadolivre.com.br/kit-aspirador-nasal-manual-buba-com-seringa-e-filtro-sem-bpa/p/MLB24679612",
    icone: "👃",
  },
  {
    nome: "Farmacinha (caixa organizadora de remédios)",
    categoria: "Saúde e cuidados",
    descricao: "Gaveteiro para organizar os remédios e itens de cuidado.",
    quantidade: 1,
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_665799-MLB119491180170_112026-O.webp",
    link: "https://www.mercadolivre.com.br/caixa-organizadora-gaveteiro-remedios-farmacinha-farmacia/up/MLBU3209490601",
    icone: "💊",
  },
  {
    nome: "Trocador para cômoda americano anatômico",
    categoria: "Sono e quarto",
    descricao: "Impermeável, para colocar em cima da cômoda.",
    quantidade: 1,
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_627482-MLB119549772704_112026-O.webp",
    link: "https://produto.mercadolivre.com.br/MLB-5377928736-trocador-beb-para-cmoda-americano-anatmico-impermeavel-_JM",
    icone: "🧷",
  },
  {
    nome: "Travesseiro anti-refluxo (rampa)",
    categoria: "Sono e quarto",
    descricao: "Para berço ou carrinho. Vem com 2 fronhas.",
    quantidade: 1,
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_782598-MLB85705566879_062025-O.webp",
    link: "https://www.mercadolivre.com.br/bebe-travesseiro-anti-refluxo-rampa-berco-carrinho-2-fronhas/up/MLBU3192280828",
    icone: "😴",
  },
  {
    nome: "Sling canguru de vestir",
    categoria: "Passeio",
    descricao: "Para recém-nascido, ajustável, cor cinza.",
    quantidade: 1,
    foto: "https://http2.mlstatic.com/D_NQ_NP_2X_741997-MLA117527442885_092026-O.webp",
    link: "https://www.mercadolivre.com.br/sling-de-bebe-recem-nascido-bebe-canguru-de-vestir-cinza-ajustavel-marca-de-corazon/p/MLB64305342",
    icone: "🤱",
  },
];
