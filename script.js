const CHAVE = "enxoval-vicente-comprados";
const comprados = new Set(JSON.parse(localStorage.getItem(CHAVE) || "[]"));
let categoriaAtiva = "Todos";

const grade = document.getElementById("grade");
const filtros = document.getElementById("filtros");

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify([...comprados]));
}

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dataBR = (d) => d.split("-").reverse().join("/");
const temItem = (item) => item.jaTenho || comprados.has(item.nome);
const qtd = (item) => parseInt(item.quantidade, 10) || 1;
const historico = (item) => (typeof PRECOS !== "undefined" && PRECOS[item.nome]) || [];
const precoAtual = (item) => { const h = historico(item); return h.length ? h[h.length - 1] : null; };
const asin = (item) => ((item.link || "").match(/amazon\.com\.br\/dp\/(\w{10})/) || [])[1];
const loja = (item) => /amazon/.test(item.link || "") ? "Amazon" : /mercadoli/.test(item.link || "") ? "Mercado Livre" : "";

function graficoSVG(h) {
  const W = 260, H = 90, P = 6;
  const vals = h.map((p) => p.valor);
  const min = Math.min(...vals), max = Math.max(...vals), faixa = max - min || 1;
  const pts = h.map((p, i) => [
    P + (i * (W - 2 * P)) / (h.length - 1),
    H - P - ((p.valor - min) * (H - 2 * P)) / faixa,
  ]);
  const linha = pts.map((p) => p.join(",")).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" class="grafico" role="img" aria-label="Histórico de preço">
    <polyline points="${linha}" fill="none" stroke="#3d7bb6" stroke-width="2" />
    ${pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#3d7bb6" />`).join("")}
  </svg>
  <p class="nota">Mín. ${brl(min)} · Máx. ${brl(max)} · Média ${brl(vals.reduce((a, b) => a + b, 0) / vals.length)}</p>`;
}

function blocoPreco(item) {
  if (item.valorPago) {
    const pago = document.createElement("div");
    pago.className = "preco";
    pago.innerHTML = `<span class="valor">${brl(item.valorPago)}</span><span class="nota">valor pago</span>`;
    return pago;
  }
  const atual = precoAtual(item);
  if (!atual) return null;
  const box = document.createElement("div");
  box.className = "preco";
  const n = qtd(item);
  box.innerHTML = `<span class="valor">${brl(atual.valor)}</span>
    <span class="nota">em ${dataBR(atual.data)}${loja(item) ? " · " + loja(item) : ""}${n > 1 ? ` · ${n}× = <strong>${brl(atual.valor * n)}</strong>` : ""}</span>`;

  const det = document.createElement("details");
  det.innerHTML = "<summary>Ver histórico de preço</summary>";
  const corpo = document.createElement("div");
  const h = historico(item);
  const a = asin(item);
  if (a) {
    corpo.innerHTML += `<img class="keepa" loading="lazy" alt="Histórico de preço de 1 ano na Amazon"
      src="https://graph.keepa.com/pricehistory.png?asin=${a}&domain=com.br&range=365" />
      <p class="nota">Últimos 12 meses na Amazon. Fonte: <a href="https://keepa.com/#!product/12-${a}" target="_blank" rel="noopener">Keepa</a></p>`;
  }
  if (h.length > 1) {
    corpo.innerHTML += graficoSVG(h);
  } else if (!a) {
    corpo.innerHTML += `<p class="nota">Histórico começou em ${dataBR(h[0].data)}. Os próximos preços registrados vão formar o gráfico aqui.</p>`;
  }
  det.appendChild(corpo);
  box.appendChild(det);
  return box;
}

function criarFiltros() {
  const categorias = ["Todos", ...new Set(ITENS.map((i) => i.categoria))];
  filtros.innerHTML = "";
  categorias.forEach((cat) => {
    const b = document.createElement("button");
    b.textContent = cat;
    b.className = cat === categoriaAtiva ? "ativo" : "";
    b.onclick = () => { categoriaAtiva = cat; criarFiltros(); mostrarItens(); };
    filtros.appendChild(b);
  });
}

function mostrarItens() {
  grade.innerHTML = "";
  ITENS
    .filter((i) => categoriaAtiva === "Todos" || i.categoria === categoriaAtiva)
    .forEach((item) => {
      const ok = temItem(item);
      const card = document.createElement("article");
      card.className = "cartao" + (ok ? " comprado" : "");

      const foto = document.createElement("div");
      foto.className = "foto";
      if (item.foto) {
        const img = document.createElement("img");
        img.src = item.foto;
        img.alt = item.nome;
        img.onerror = () => { img.remove(); foto.prepend(item.icone || "🎁"); };
        foto.appendChild(img);
      } else {
        foto.textContent = item.icone || "🎁";
      }
      if (ok) {
        const selo = document.createElement("span");
        selo.className = "selo";
        selo.textContent = "Já tenho";
        foto.appendChild(selo);
      }

      const conteudo = document.createElement("div");
      conteudo.className = "conteudo";
      conteudo.innerHTML = `
        <span class="categoria"></span>
        <h2></h2>
        <p class="descricao"></p>
        <span class="quantidade"></span>
        <div class="acoes">
          <a class="botao-comprar" target="_blank" rel="noopener">Ver na loja</a>
          <label class="marcar"><input type="checkbox" /> Já tenho</label>
        </div>`;
      conteudo.querySelector(".categoria").textContent = item.categoria;
      conteudo.querySelector("h2").textContent = item.nome;
      conteudo.querySelector(".descricao").textContent = item.descricao;
      conteudo.querySelector(".quantidade").textContent = item.quantidade ? `Quantidade: ${item.quantidade}` : "";

      const link = conteudo.querySelector(".botao-comprar");
      if (item.link) {
        link.href = item.link;
      } else if (item.semPreco) {
        link.remove();
      } else {
        const aviso = document.createElement("span");
        aviso.className = "sem-link";
        aviso.textContent = item.jaTenho ? "Já comprado" : "Link em breve";
        link.replaceWith(aviso);
      }

      if (item.outrasLojas && item.outrasLojas.length) {
        const outras = document.createElement("p");
        outras.className = "outras-lojas";
        outras.append("Também procure em: ");
        item.outrasLojas.forEach((loja, i) => {
          const a = document.createElement("a");
          a.href = loja.link;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = loja.nome;
          if (i) outras.append(" · ");
          outras.append(a);
        });
        conteudo.querySelector(".acoes").before(outras);
      }

      if (item.detalhes && item.detalhes.length) {
        const det = document.createElement("details");
        det.className = "detalhes";
        const sum = document.createElement("summary");
        sum.textContent = item.detalhesTitulo || "Mais detalhes";
        const ul = document.createElement("ul");
        item.detalhes.forEach((d) => {
          const li = document.createElement("li");
          li.textContent = d;
          ul.appendChild(li);
        });
        det.append(sum);
        if (item.detalhesImagens) {
          const galeria = document.createElement("div");
          galeria.className = "galeria";
          item.detalhesImagens.forEach((src) => {
            const a = document.createElement("a");
            a.href = src;
            a.target = "_blank";
            a.innerHTML = `<img src="${src}" alt="" loading="lazy" />`;
            galeria.appendChild(a);
          });
          det.appendChild(galeria);
          const dica = document.createElement("p");
          dica.className = "nota";
          dica.textContent = "Toque na imagem para abrir em tamanho grande e salvar.";
          det.appendChild(dica);
        }
        det.append(ul);
        conteudo.querySelector(".quantidade").after(det);
      }

      const preco = blocoPreco(item);
      if (preco) conteudo.querySelector(".quantidade").after(preco);

      const check = conteudo.querySelector("input");
      check.checked = ok;
      if (item.jaTenho) check.disabled = true;
      check.onchange = () => {
        check.checked ? comprados.add(item.nome) : comprados.delete(item.nome);
        salvar();
        mostrarItens();
      };

      card.append(foto, conteudo);
      grade.appendChild(card);
    });
  atualizarProgresso();
}

function atualizarProgresso() {
  const total = ITENS.length;
  const feitos = ITENS.filter(temItem).length;
  document.getElementById("barra").style.width = `${total ? (feitos / total) * 100 : 0}%`;
  document.getElementById("progresso-texto").textContent = `${feitos} de ${total} itens garantidos`;

  // Opções alternativas (nome começa com "Opção:") não entram na soma.
  const somar = (lista) => lista
    .filter((i) => !i.nome.startsWith("Opção:") && (i.valorPago || precoAtual(i)))
    .reduce((s, i) => s + (i.valorPago || precoAtual(i).valor * qtd(i)), 0);
  const principais = ITENS.filter((i) => !i.nome.startsWith("Opção:"));
  const semPreco = principais.filter((i) => !i.semPreco && !i.valorPago && !precoAtual(i)).length;
  document.getElementById("total").innerHTML =
    `Total estimado: <strong>${brl(somar(ITENS))}</strong> · Falta gastar: <strong>${brl(somar(ITENS.filter((i) => !temItem(i))))}</strong>` +
    (semPreco ? `<br><span class="nota">${semPreco} itens ainda sem preço não entram na conta.</span>` : "");
}

criarFiltros();
mostrarItens();
