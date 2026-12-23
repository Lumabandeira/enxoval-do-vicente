// =====================================================================
//  HISTÓRICO DE PREÇOS
//  Cada item (pelo nome exato usado em itens.js) tem uma lista de preços
//  com a data em que foram vistos na loja. Para registrar um preço novo,
//  acrescente { data: "AAAA-MM-DD", valor: 00.00 } na lista do item.
//
//  Itens da Amazon também mostram o gráfico de 1 ano do Keepa
//  (campo "amazon" em itens.js é preenchido automaticamente pelo link).
// =====================================================================

const PRECOS = {
  // ---------- Amazon (15/12/2026) ----------
  "Fralda Pampers Primeiros Dias RN (36 un.)": [{ data: "2026-12-15", valor: 45.17 }],
  "Fralda Pampers Premium Care Pants P": [{ data: "2026-12-15", valor: 57.99 }],
  "Fralda MamyPoko Fralda-Calça": [{ data: "2026-12-15", valor: 168.80 }],
  "Mustela Gel Lavante Suave 750 ml": [{ data: "2026-12-15", valor: 105.99 }],
  "Mustela Hidratante Calmante sem Fragrância": [{ data: "2026-12-15", valor: 73.80 }],
  "Lenço de banho Cremer (100 un.)": [{ data: "2026-12-15", valor: 49.90 }],
  "Opção: Sabonete Johnson's Baby Derma Protect": [{ data: "2026-12-15", valor: 37.79 }],
  "Opção: Sabonete Líquido Johnson's Recém-Nascidos 200 ml": [{ data: "2026-12-15", valor: 17.98 }],
  "Opção: Sabonete Glicerinado Natura Mamãe e Bebê": [{ data: "2026-12-15", valor: 65.90 }],
  "Tesourinha e protetor Chicco": [{ data: "2026-12-15", valor: 20.39 }],
  "Aspirador nasal de sucção Buba": [{ data: "2026-12-15", valor: 19.27 }],
  "Termômetro digital G-Tech": [{ data: "2026-12-15", valor: 18.19 }],
  "Escova e pente Buba (cerdas naturais)": [{ data: "2026-12-15", valor: 34.10 }],
  "Inalador compressor Medicate MD1000": [{ data: "2026-12-15", valor: 229.90 }],
  "Berço Side by Side Safety 1st (Grey)": [{ data: "2026-12-15", valor: 787.19 }],
  "Banheira Smile com suporte Safety 1st (Grey)": [{ data: "2026-12-15", valor: 559.00 }],

  // ---------- Mercado Livre (15/12/2026) ----------
  "Fralda Pampers Pants Ajuste Total P (46 un.)": [{ data: "2026-12-15", valor: 72.90 }],
  "Fralda Pampers Pants Ajuste Total P (26 un.)": [{ data: "2026-12-15", valor: 78.90 }],
  "Fralda Personal Baby Premium Protection RN/P (40 un.)": [{ data: "2026-12-15", valor: 59.38 }],
  "Rede de segurança Buba Reducer para banheira": [{ data: "2026-12-15", valor: 45.90 }],
  "Kit aspirador nasal manual Buba com seringa": [{ data: "2026-12-15", valor: 21.99 }],
  "Cesto organizador bebê (fraldas, mamadeira e farmacinha)": [{ data: "2026-12-15", valor: 37.90 }],
  "Trocador para cômoda americano anatômico": [{ data: "2026-12-15", valor: 139.00 }],
  "Sling canguru de vestir": [{ data: "2026-12-15", valor: 57.99 }],

  // ---------- Roupinhas e cama (Mercado Livre, 15/12/2026) ----------
  "Body manga curta Carter's (kit 5)": [{ data: "2026-12-15", valor: 164.99 }],
  "Body manga longa Carter's (kit 4)": [{ data: "2026-12-15", valor: 179.69 }],
  "Calça / mijão Carter's (kit 4)": [{ data: "2026-12-15", valor: 259.90 }],
  "Macacão curto (romper) Carter's": [{ data: "2026-12-15", valor: 119.00 }],
  "Macacão vira-pé com zíper Amore (kit 3, RN)": [{ data: "2026-12-15", valor: 72.50 }],
  "Meias Carter's (kit 6 pares)": [{ data: "2026-12-15", valor: 152.00 }],
  "Luvinhas Carter's 0-3 meses (kit 3)": [{ data: "2026-12-15", valor: 91.63 }],
  "Fralda de pano estampada (kit 5)": [{ data: "2026-12-15", valor: 49.99 }],
  "Fraldinha de boca estampada 35x35 (kit 10)": [{ data: "2026-12-15", valor: 29.99 }],
  "Lençol com elástico para berço Side by Side (82x52x8)": [{ data: "2026-12-15", valor: 36.70 }],
  "Poltrona de amamentação giratória com balanço e puff": [{ data: "2026-12-15", valor: 1507.21 }, { data: "2026-12-23", valor: 1437.90 }],
  // ---------- Pedidos de 23/12/2026 (Mercado Livre) ----------
  "Cesto de roupa suja infantil": [{ data: "2026-12-23", valor: 42.90 }],
  "Lixeira antiodor para fraldas Maxi Baby (10 L)": [{ data: "2026-12-23", valor: 111.80 }],
  "Aparelho de ruído branco": [{ data: "2026-12-23", valor: 74.90 }],
  "Camisola de amamentação com robe": [{ data: "2026-12-23", valor: 75.99 }],
  "Sutiã de amamentação (kit 3)": [{ data: "2026-12-23", valor: 96.03 }],
  "Absorvente para seios Cremer (90 un.)": [{ data: "2026-12-23", valor: 51.39 }],
  "Cadeirinha para carro Eternity 360º Maxi Baby (0 a 36 kg)": [{ data: "2026-12-23", valor: 717.70 }],
};
