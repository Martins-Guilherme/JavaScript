// Exercício 1: Analisando uma String de Dados
const dadosDoProduto = "   123;  Camiseta de Algodão;  29.99   ";

function analisarDadosDoProduto(dados) {
  const separador = dados.split(";")
  const id = separador[0].trim()
  const nome = separador[1].trim().toUpperCase()
  const preco = Number(separador[2].trim())
  return `ID: ${id}\nNOME: ${nome}\nPRECO: R$${preco.toFixed(2)}`
}

const response = analisarDadosDoProduto(dadosDoProduto)

console.log(response);