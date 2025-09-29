// Busca Binária
const numerosOrdenados = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];

function buscarBinario(listaOrdenada, itemDesejado) {
  let inicio = 0,
    fim = listaOrdenada.length - 1;

  while (inicio <= fim) {
    const meio = Math.floor((inicio + fim) / 2);
    if (listaOrdenada[meio] === itemDesejado) {
      return meio;
    }
    if (listaOrdenada[meio] > itemDesejado) {
      fim = meio - 1;
    } else {
      inicio = meio + 1;
    }
  }
  return -1;
}

console.log(buscarBinario(numerosOrdenados, 14));
