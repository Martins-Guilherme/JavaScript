// Implementando a Busca Linear
function buscarItem(lista, itemDesejado) {
  for (let list = 0; list <= lista.length; list++) {
    if (lista[list] === itemDesejado) {
      return list;
    }
  }
  return -1;
}
const numeros = [10, 5, 20, 15, 8, 25, 30];

// console.log(buscarItem(numeros, 20)); // Saída esperada: 2
// console.log(buscarItem(numeros, 7)); // Saída esperada: -1
//
//
//
// Busca em um Array de Objetos
// Sua tarefa é criar uma função que encontre um usuário em uma lista com base no seu id.
const usuarios = [
  { id: 101, nome: "Ana" },
  { id: 102, nome: "Bruno" },
  { id: 103, nome: "Carla" },
];

// Primeiro método para buscar usuarios
function buscarUsuario(lista, idDesejado) {
  const encontrado = lista.find((item) => item.id === idDesejado);
  return encontrado || null;
}
console.log(buscarUsuario(usuarios, 102));

// Segundo método para buscar usuarios
function buscarBusca(lista, idDesejado) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].id === idDesejado) {
      return lista[i];
    }
  }
  return null;
}
console.log(buscarBusca(usuarios, 104));
