const numeros = [50, 5, 20, 15, 8];

function particionar(arr) {
  let pivo;
  pivo = arr[arr.length - 1];
  let menores = [],
    maiores = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivo) {
      menores.push(arr[i]);
    } else {
      maiores.push(arr[i]);
    }
  }

  return [...menores, pivo, ...maiores];
}
// console.log(particionar(numeros));
//
//
//
//
const number = [10, 5, 20, 15, 8];
function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }
  let pivo = arr[arr.length - 1], // Separando o pivô do ultimo elemento
    menores = [],
    maiores = [];
  for (let index = 0; index < arr.length - 1; index++) {
    if (arr[index] < pivo) {
      menores.push(arr[index]);
    } else {
      maiores.push(arr[index]);
    }
  }
  return [...quickSort(menores), pivo, ...quickSort(maiores)];
}

console.log(numeros.peek());
