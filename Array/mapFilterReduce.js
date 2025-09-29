// Desafio: Processando Carrinho de Compras
const produtos = [
  { id: 1, nome: 'Smartphone', categoria: 'Eletrônicos', preco: 1500, emPromocao: true },
  { id: 2, nome: 'Notebook', categoria: 'Eletrônicos', preco: 4000, emPromocao: false },
  { id: 3, nome: 'Liquidificador', categoria: 'Eletrodomésticos', preco: 250, emPromocao: true },
  { id: 4, nome: 'Microondas', categoria: 'Eletrodomésticos', preco: 600, emPromocao: false },
  { id: 5, nome: 'Televisão', categoria: 'Eletrônicos', preco: 2200, emPromocao: true },
  { id: 6, nome: 'Monitor Gamer', categoria: 'Eletrônicos', preco: 1500, emPromocao: false },
  { id: 7, nome: 'Teclado Mecânico', categoria: 'Acessórios', preco: 450, emPromocao: false },
  { id: 8, nome: 'Mouse sem fio', categoria: 'Acessórios', preco: 200, emPromocao: true },
  { id: 9, nome: 'Cadeira Gamer', categoria: 'Móveis', preco: 900, emPromocao: false },
  { id: 10, nome: 'Smartwatch', categoria: 'Eletrônicos', preco: 800, emPromocao: false },
  { id: 11, nome: 'Mesa de escritório', categoria: 'Móveis', preco: 550, emPromocao: true }
];
function calcularValorTotalDaCategoria(catalogo, categoriaAlvo) {
  // 1. Utilizando o 'filter' Selecionar a categoria desejada
  // 2. Utilizando o 'map' para verificar se os produtos em promoção e retorna os valores mas o produto com o desconto de 15%
  // 3. Utilizando o 'reduce' para somar o valor por categoria
  const valorTotal = catalogo.filter((category) => category.categoria == categoriaAlvo).map((produto) => {
    if (produto.emPromocao) {
      return produto.preco * 0.85
    } else {
      return produto.preco
    }
  }).reduce((valorAcumulado, valorAtual) => valorAcumulado + valorAtual, 0)
  return valorTotal
}

const valorEletronicos = calcularValorTotalDaCategoria(produtos, "Eletrônicos")
console.log(`O valor total é: R$${(valorEletronicos).toFixed(2)}`);




// Desafio: Calculando o Preço Total de Livros de um Autor Específico
const livros = [
  { titulo: 'O Senhor dos Anéis', autor: 'J.R.R. Tolkien', preco: 85 },
  { titulo: 'A Culpa é das Estrelas', autor: 'John Green', preco: 35 },
  { titulo: 'O Hobbit', autor: 'J.R.R. Tolkien', preco: 60 },
  { titulo: 'Harry Potter e a Pedra Filosofal', autor: 'J.K. Rowling', preco: 50 },
  { titulo: 'Cidades de Papel', autor: 'John Green', preco: 40 },
  { titulo: 'A Sociedade do Anel', autor: 'J.R.R. Tolkien', preco: 70 }
];

function calcularPrecoTotalLivros(livros, autor) {
  // 1. Utilizando o 'filter
  //  2. Utilizando o 'map
  //   3. Utilizando o 'reduce'
  const valorTotalAutor = livros.filter((livro) => livro.autor == autor).map((book) => book.preco).reduce((acc, curr) => acc + curr, 0)

  return `O valor total de livros de ${autor} é: R$${(valorTotalAutor).toFixed(2)}`;

}

const resposta = calcularPrecoTotalLivros(livros, 'J.R.R. Tolkien')

console.log(resposta);
