// console.log("Olá, mundo!");
// console.log(1996);
//
//
//
//
// // VARIAVEIS
// const comidaFavorita = "Juliete";
// const precoProduto = 100000;
// console.log(`${comidaFavorita} ${precoProduto}`);
//
//
//
//
// CONDICIONAIS
// const pontuacao = 50;
// if (pontuacao >= 100) {
//   console.log(`Parabéns, atingiu uma pontuação alta! ${pontuacao.toFixed(2)}`);
// } else {
//   console.log(`Pontuação menor: ${pontuacao.toFixed(2)}`);
// }

// const humorDia = "feliz";
// if (humorDia === "feliz") {
//   console.log("Hoje vai ser um bom dia!");
// } else {
//   console.log("Preciso tomar um café...");
// }
//
//
//
//
//
// ARRAYS
// const listaDeCompras = ["Pão", "Leite", "Ovo", "Manteiga"];

// console.log(`Lista: \n1°-${listaDeCompras[0]}\n3°-${listaDeCompras[2]}`);

// listaDeCompras[3] = "Café";

// console.log("\n", listaDeCompras);
//
//
//
//
// FOR
// Usar a array anterior
// for (let i = 0; i < listaDeCompras.length; i++) {
//   console.log(listaDeCompras[i]);
// }

// const numeros = [9, 50, 2, 44, 8];
// for (let i = 0; i < numeros.length; i++) {
//   if (numeros[i] > 10) {
//     console.log(`Números maiores: ${numeros[i]}`);
//   }
// }
//
//
//
//
// FUNÇÔES
// function dizerNome(elemnt) {
//   console.log(`Olá, ${elemnt}!`);
// }
// dizerNome("Guilherme");

// function multiplicar(num1, num2) {
//   return num1 * num2;
// }

// const resultado = multiplicar(5, 10);
// console.log(resultado);
//
//
//
//
// ESTRUTURA DE DADOS
// const produto = { nome: "Lavadora", preco: 250, disponivel: false };

// console.log(
//   `Nome do produto: ${produto.nome}, preço: R$${produto.preco.toFixed(2)}.`
// );
// produto.categoria = "Eletrónico";
// console.log(produto);
//
//
//
//
// forEach()
// const numeros = [1, 2, 3, 4, 5];
// numeros.forEach((number) => console.log(number * number));
// const pessoa = [
//   { nome: "Joao", idade: 50 },
//   { nome: "Guilherme", idade: 24 },
//   { nome: "Ana", idade: 20 },
//   { nome: "Maria", idade: 30 },
// ];

// pessoa.forEach((person) =>
//   console.log(`O nome da pessoa é: ${person.nome} e ela tem: ${person.idade}`)
// );
//
//
//
//
// Map & Filter
// MAP
// Ele percorre cada elemento de um array, faz algo com ele e devolve um **novo array** com o resultado de cada transformação.
// O array original não é alterado.
//
// FILTER
// Ele percorre cada elemento de um array e cria um novo array apenas com os
// elementos que passam num teste ou numa condição que você define.
// const nome = pessoa.map((person) => person.nome);
// console.log(nome);
// const maiorVinte = pessoa.filter((person) => person.idade >= 25);
// console.log(maiorVinte);
//
//
//
//
//
// DESAFIO
// 1. - Encontre os Aprovados: Use o método .filter() para criar um novo array contendo apenas os
//      alunos cuja nota seja maior ou igual a 7.0.

// 2. - Parabenize os Aprovados: Use o método .map() sobre o array de alunos aprovados para criar um novo array
//      que contenha apenas uma mensagem de parabéns para cada um, no formato: "Parabéns, [nome]! Você foi aprovado(a)!"

// 3. - Mostre os Resultados: Use o método .forEach() para percorrer o array de mensagens e mostrar cada uma delas na consola.

const alunos = [
  { nome: "Ana", nota: 8.5 },
  { nome: "João", nota: 6.0 },
  { nome: "Maria", nota: 9.5 },
  { nome: "Pedro", nota: 5.0 },
  { nome: "Lucas", nota: 7.5 },
];

const aprovados = alunos.filter((person) => person.nota >= 7.0);

function Aprovados(person) {
  return person.map((p) => `Parabéns, ${p.nome}! Você foi aprovado(a)!`);
}

function MostrarPerson(person) {
  person.forEach((p) => console.log(p));
}

let mensagem = Aprovados(aprovados);

MostrarPerson(mensagem);
