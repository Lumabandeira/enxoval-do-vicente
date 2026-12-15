const CHAVE = "enxoval-vicente-comprados";
const comprados = new Set(JSON.parse(localStorage.getItem(CHAVE) || "[]"));
let categoriaAtiva = "Todos";

const grade = document.getElementById("grade");
const filtros = document.getElementById("filtros");

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify([...comprados]));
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
      const ok = comprados.has(item.nome);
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
      conteudo.querySelector(".quantidade").textContent = `Quantidade: ${item.quantidade}`;

      const link = conteudo.querySelector(".botao-comprar");
      if (item.link) {
        link.href = item.link;
      } else {
        const aviso = document.createElement("span");
        aviso.className = "sem-link";
        aviso.textContent = "Link em breve";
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

      const check = conteudo.querySelector("input");
      check.checked = ok;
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
  const feitos = ITENS.filter((i) => comprados.has(i.nome)).length;
  document.getElementById("barra").style.width = `${total ? (feitos / total) * 100 : 0}%`;
  document.getElementById("progresso-texto").textContent = `${feitos} de ${total} itens garantidos`;
}

criarFiltros();
mostrarItens();
