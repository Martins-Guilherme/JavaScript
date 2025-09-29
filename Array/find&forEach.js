const produtos = [
  { id: 1, nome: "Mouse sem fio", preco: 150, estoque: 20 },
  { id: 2, nome: "Teclado mecânico", preco: 400, estoque: 5 },
  { id: 3, nome: "Monitor 4K", preco: 2500, estoque: 12 },
  { id: 4, nome: "Webcam HD", preco: 220, estoque: 30 },
];

function exibirDetalhesDoProduto(catalogo, idDesejado) {
  const produtoEncontrado = catalogo.find((user) => user.id === idDesejado);
  if (produtoEncontrado) {
    const objeto = Object.entries(produtoEncontrado).forEach(
      ([chave, valor]) => {
        console.log(`${chave}: ${valor}`);
      }
    );
  } else {
    console.log("Produto não encontrado.");
  }
}

const produto = exibirDetalhesDoProduto(produtos, 3);
