const PRODUTOS = [
  {nome: "Tênis Vermelho", preco: 199.90, img: "TENIS VERMELHO.jfif", categoria: "tenis", cor: "vermelho", tamanho: [37,38,39]},
  {nome: "Sandália Prata", preco: 149.90, img: "SADALIA PRATA.jfif", categoria: "sandalia", cor: "prata", tamanho: [36,37,38]},
  {nome: "Salto Bege", preco: 229.90, img: "SALTO BEGE.jfif", categoria: "salto", cor: "bege", tamanho: [37,38]},
  {nome: "Salto Preto", preco: 249.90, img: "SALTO PRETO.jfif", categoria: "salto", cor: "preto", tamanho: [38,39]},
  {nome: "Sandália Bege", preco: 159.90, img: "SANDALÍA BEGE.jfif", categoria: "sandalia", cor: "bege", tamanho: [36,37]},
  {nome: "Sapato Preto", preco: 189.90, img: "SAPATO PRETO.jfif", categoria: "sapato", cor: "preto", tamanho: [38,39]},
  {nome: "Tênis Azul", preco: 179.90, img: "Tenis azul.png", categoria: "tenis", cor: "azul", tamanho: [37,38]},
  {nome: "Tênis Claro", preco: 169.90, img: "TENIS CLARO.jfif", categoria: "tenis", cor: "claro", tamanho: [36,37]},
  {nome: "Tênis Verde", preco: 189.90, img: "Tenis verde.png", categoria: "tenis", cor: "verde", tamanho: [39,40]},
];

let carrinho = [];

function renderizarProdutos() {
  const lista = document.getElementById("listaProdutos");
  const busca = document.getElementById("busca").value.toLowerCase();
  const categoria = document.getElementById("filtroCategoria").value;
  const tamanho = document.getElementById("filtroTamanho").value;
  const cor = document.getElementById("filtroCor").value;

  lista.innerHTML = "";

  PRODUTOS.filter(p =>
    (p.nome.toLowerCase().includes(busca)) &&
    (!categoria || p.categoria === categoria) &&
    (!cor || p.cor === cor) &&
    (!tamanho || p.tamanho.includes(parseInt(tamanho)))
  ).forEach(p => {
    lista.innerHTML += `
      <div class="produto">
        <img src="${p.img}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <p>R$ ${p.preco.toFixed(2)}</p>
        <button class="btn" onclick='adicionarAoCarrinho("${p.nome}", ${p.preco})'>Adicionar</button>
      </div>
    `;
  });
}

function adicionarAoCarrinho(nome, preco) {
  carrinho.push({nome, preco});
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const itens = document.getElementById("itensCarrinho");
  const total = document.getElementById("total");
  itens.innerHTML = "";
  let soma = 0;

  carrinho.forEach((item, i) => {
    soma += item.preco;
    itens.innerHTML += `<li>${item.nome} - R$ ${item.preco.toFixed(2)} <button onclick="removerItem(${i})">X</button></li>`;
  });

  total.textContent = soma.toFixed(2);
}

function removerItem(i) {
  carrinho.splice(i,1);
  atualizarCarrinho();
}

function finalizarCompra() {
  if(carrinho.length === 0) return alert("Carrinho vazio!");
  let msg = "Olá, gostaria de finalizar a compra com os seguintes itens:%0A";
  carrinho.forEach(item => {
    msg += `- ${item.nome} (R$ ${item.preco.toFixed(2)})%0A`;
  });
  const total = document.getElementById("total").textContent;
  msg += `%0ATotal: R$ ${total}`;

  window.open(`https://wa.me/5511999999999?text=${msg}`, "_blank");
}

document.getElementById("busca").addEventListener("input", renderizarProdutos);
document.getElementById("filtroCategoria").addEventListener("change", renderizarProdutos);
document.getElementById("filtroTamanho").addEventListener("change", renderizarProdutos);
document.getElementById("filtroCor").addEventListener("change", renderizarProdutos);

renderizarProdutos();