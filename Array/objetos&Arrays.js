// // 3. Iterando sobre as propriedades de um objeto
// const pontuacoes = {
//   joao: 150,
//   maria: 220,
//   ana: 180,
//   carlos: 195,
// };

// for (chave in pontuacoes) {
//   console.log(`${chave}: ${pontuacoes[chave]}`);
// }

// // 4. Combinando Objetos e Arrays
// const catalogo = [
//   { nome: "Monitor", categoria: "Eletrônicos" },
//   { nome: "Cadeira", categoria: "Móveis" },
//   { nome: "Notebook", categoria: "Eletrônicos" },
//   { nome: "Mesa", categoria: "Móveis" },
//   { nome: "Smartphone", categoria: "Eletrônicos" },
// ];

// function agruparProdutosPorCategoria(catalogo) {
//   const agrupar = catalogo.reduce((acumulador, item) => {
//     const categoria = item.categoria;

//     if (!acumulador[categoria]) {
//       acumulador[categoria] = [];
//     }
//     acumulador[categoria].push(item);

//     return acumulador;
//   }, {});
//   return agrupar;
// }
// const consultaProduto = agruparProdutosPorCategoria(catalogo);
// console.log(consultaProduto);

// Exercício: Encontrando e Calculando o Preço Total de um Pedido
// const listaDePedidos = [
//   {
//     id: "P001",
//     pago: true,
//     itens: [
//       { nome: "Celular", preco: 1200 },
//       { nome: "Capa", preco: 50 },
//     ],
//   },
//   {
//     id: "P002",
//     pago: false,
//     itens: [{ nome: "Fone de ouvido", preco: 200 }],
//   },
//   {
//     id: "P003",
//     pago: true,
//     itens: [
//       { nome: "Monitor", preco: 800 },
//       { nome: "Teclado", preco: 150 },
//       { nome: "Mouse", preco: 80 },
//     ],
//   },
// ];

// function calcularTotalDoPedido(pedidos, idPedido) {
//   const pedidoColetado = pedidos.find((pedido) => pedido.id == idPedido);
//   if (!pedidoColetado) {
//     return "Pedido não encontrado";
//   }
//   if (pedidoColetado.pago === true) {
//     const valorTotal = pedidoColetado.itens.reduce(
//       (total, item) => total + item.preco,
//       0
//     );
//     return valorTotal;
//   } else {
//     return "O pedido não está pago.";
//   }
// }

// const response = calcularTotalDoPedido(listaDePedidos, "P003");
// console.log(response);
// const response2 = calcularTotalDoPedido(listaDePedidos, "P002");
// console.log(response2);

// Encontrando um Produto e Calculando o Valor Total em Estoque
// const catalogo = [
//   { id: 101, nome: "Monitor Gamer", preco: 1500, estoque: 5 },
//   { id: 102, nome: "Teclado Mecânico", preco: 450, estoque: 10 },
//   { id: 103, nome: "Mouse sem fio", preco: 200, estoque: 15 },
//   { id: 104, nome: "Webcam Full HD", preco: 280, estoque: 8 },
// ];
// function calcularValorTotalEmEstoque(catalogo, idDesejado) {
//   const productId = catalogo.find((item) => item.id === idDesejado);

//   if (!productId) {
//     return "Produto não encontrado";
//   }
//   return `O valor do produto em estoque para o ${productId.nome} é: R$${(
//     productId.preco * productId.estoque
//   ).toFixed(2)}`;
// }

// let valortotal = calcularValorTotalEmEstoque(catalogo, 101);
// console.log(valortotal);

// Exercício: Verificando a Disponibilidade e Calculando o Preço Total do Carrinho
// Objetivo:
// Você tem um catálogo de produtos e um carrinho de compras, ambos representados por arrays de objetos.
// 1. Sua tarefa é criar uma função que valide o carrinho,
// 2. verifique se todos os itens estão disponíveis no catálogo,
// 3. em caso afirmativo, calcule o valor total do carrinho.
const catalogoDeProdutos = [
  { id: "p01", nome: "Monitor", preco: 1500 },
  { id: "p02", nome: "Teclado", preco: 450 },
  { id: "p03", nome: "Mouse", preco: 200 },
  { id: "p04", nome: "Webcam", preco: 300 },
];

const carrinhoDeCompras = [
  { id: "p01", quantidade: 1 },
  { id: "p03", quantidade: 2 },
];

const carrinhoIndisponivel = [
  { id: "p01", quantidade: 1 },
  { id: "p05", quantidade: 1 }, // p05 não existe no catálogo
];

function verificarCarrinho(catalogo, carrinho) {
  // 1,2. Verificar se cada item do carrinho passa no nosso teste e validar.
  let itemNoCarrinho = carrinho.every((itemCarrinho) =>
    catalogo.find((product) => product.id == itemCarrinho.id)
  );
  if (itemNoCarrinho) {
    const reduzido = carrinho.reduce((acc, curr) => {
      const produtoEncontrado = catalogo.find(
        (itemCatalogo) => itemCatalogo.id == curr.id
      );
      return acc + produtoEncontrado.preco * curr.quantidade;
    }, 0);
    return `Valor total a ser pago no carrinho R$${reduzido.toFixed(2)}`;
  }
  return "Algun produto não foi encontrado.";
}

const resnponse = verificarCarrinho(catalogoDeProdutos, carrinhoDeCompras);
console.log(resnponse);

const resnponse2 = verificarCarrinho(catalogoDeProdutos, carrinhoIndisponivel);
console.log(resnponse2);
