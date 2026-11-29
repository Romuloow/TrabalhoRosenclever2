// Desenhos simples (SVG) usados como foto de cada produto.
const desenhos = {
  camiseta: '<svg viewBox="0 0 120 110"><path d="M32 14 L48 8 Q60 20 72 8 L88 14 L108 36 L94 46 L88 40 L88 100 L32 100 L32 40 L26 46 L12 36 Z" fill="#2f3e46"/></svg>',
  bone: '<svg viewBox="0 0 120 90"><path d="M24 62 Q24 18 64 18 Q98 18 98 62 Z" fill="#8a9a5b"/><path d="M92 60 Q120 58 118 70 Q112 74 70 70 L70 62 Z" fill="#6f7d46"/><circle cx="62" cy="18" r="4" fill="#6f7d46"/></svg>',
  tenis: '<svg viewBox="0 0 130 80"><path d="M8 52 L8 36 Q30 34 40 18 L54 26 Q70 40 100 44 Q124 48 124 62 L124 68 L8 68 Z" fill="#e9e6df" stroke="#9c9890" stroke-width="2"/><path d="M8 60 L124 60 L124 68 L8 68 Z" fill="#c8402f"/><path d="M52 30 L60 36 M60 24 L68 30" stroke="#9c9890" stroke-width="2"/></svg>',
  mochila: '<svg viewBox="0 0 120 120"><path d="M46 28 Q46 10 60 10 Q74 10 74 28" fill="none" stroke="#3b4a5a" stroke-width="5"/><rect x="26" y="24" width="68" height="86" rx="20" fill="#3b4a5a"/><rect x="40" y="68" width="40" height="30" rx="8" fill="#2c3844"/><path d="M40 52 H80" stroke="#6b7c8c" stroke-width="3"/></svg>'
};

// Lista de produtos que aparecem na loja.
const produtos = [
  { nome: "Camiseta", categoria: "Roupas",     preco: 50,  desenho: "camiseta" },
  { nome: "Boné",     categoria: "Acessórios", preco: 30,  desenho: "bone" },
  { nome: "Tênis",    categoria: "Calçados",   preco: 100, desenho: "tenis" },
  { nome: "Mochila",  categoria: "Acessórios", preco: 250, desenho: "mochila" }
];

// Formata um número como dinheiro: 90 -> "R$ 90,00"
function formatarDinheiro(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Desenha os cartões de produto na tela.
function mostrarProdutos() {
  const area = document.getElementById("produtos");

  for (const produto of produtos) {
    const cartao = document.createElement("div");
    cartao.className = "produto";
    cartao.innerHTML = `
      <div class="foto">${desenhos[produto.desenho]}</div>
      <div class="categoria">${produto.categoria}</div>
      <div class="nome">${produto.nome}</div>
      <div class="preco">${formatarDinheiro(produto.preco)}</div>
      <button class="btn-comprar">Adicionar ao carrinho</button>
    `;
    cartao.querySelector("button").onclick = () => adicionarProduto(produto);
    area.appendChild(cartao);
  }
}

// Atualiza o carrinho na tela com os dados que vieram do C#.
function mostrarCarrinho(carrinho) {
  const lista = document.getElementById("lista-itens");
  lista.innerHTML = "";

  let totalUnidades = 0;
  for (const item of carrinho.itens) {
    totalUnidades = totalUnidades + item.quantidade;
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.nome} <span class="qtd">Quantidade: ${item.quantidade}</span></span>
      <span>${formatarDinheiro(item.preco * item.quantidade)}</span>
    `;
    lista.appendChild(li);
  }

  document.getElementById("qtd-carrinho").textContent = totalUnidades;
  document.getElementById("vazio").style.display = carrinho.itens.length === 0 ? "block" : "none";
  document.getElementById("subtotal").textContent = formatarDinheiro(carrinho.subtotal);
  document.getElementById("desconto").textContent = "- " + formatarDinheiro(carrinho.desconto);
  document.getElementById("total").textContent = formatarDinheiro(carrinho.total);
}

function mostrarMensagem(texto, tipo) {
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}

// ---------- Conversa com o servidor C# (API) ----------

async function carregarCarrinho() {
  const resposta = await fetch("/api/carrinho");
  mostrarCarrinho(await resposta.json());
}

async function adicionarProduto(produto) {
  const resposta = await fetch("/api/carrinho/produtos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome: produto.nome, preco: produto.preco, quantidade: 1 })
  });
  mostrarCarrinho(await resposta.json());
}

async function aplicarCupom() {
  const codigo = document.getElementById("cupom").value;

  const resposta = await fetch("/api/carrinho/cupom", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ codigo: codigo })
  });
  const dados = await resposta.json();

  if (resposta.ok) {
    mostrarCarrinho(dados);
    mostrarMensagem("Cupom aplicado com sucesso!", "ok");
  } else {
    mostrarMensagem(dados.erro, "erro");
  }
}

async function limparCarrinho() {
  const resposta = await fetch("/api/carrinho", { method: "DELETE" });
  mostrarCarrinho(await resposta.json());
  mostrarMensagem("", "");
  document.getElementById("cupom").value = "";
}

// ---------- Início ----------
document.getElementById("btn-cupom").onclick = aplicarCupom;
document.getElementById("btn-limpar").onclick = limparCarrinho;

mostrarProdutos();
carregarCarrinho();
