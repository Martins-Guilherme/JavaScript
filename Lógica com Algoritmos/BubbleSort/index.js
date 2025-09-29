// Ordenando com o Bubble Sort
// const numeros = [5, 3, 8, 4, 2];

// function bubbleSort(arr) {
//   let trocado;
//   do {
//     trocado = false;
//     for (let i = 0; i < arr.length - 1; i++) {
//       // Se o elemento atual for maior que o proximo altero a ordem
//       if (arr[i] > arr[i + 1]) {
//         // Compara 5 e 3. 5 > 3, então troca. Array se torna [3, 5, 8, 4, 2].
//         // Compara 5 e 8. Não troca
//         // Compara 8 e 4. então troca. Array se torna [3, 5, 4, 8, 2].
//         // Compara 8 e 2. então troca. Array se torna [3, 5, 4, 2, 8].
//         // A cada passagem, o maior elemento não ordenado "borbulha" para sua posição correta no final do array.

//         let temp = arr[i];
//         arr[i] = arr[i + 1];
//         arr[i + 1] = temp;
//         trocado = true;
//       }
//     }
//   } while (trocado); // Repete enquanto houver trocas
//   return arr;
// }

// console.log(bubbleSort(numeros));
//
//
//
//
// Bubble Sort
const lista = [5, 3, 8, 4, 2];
function bubbleSort(arr) {
  let contador;
  do {
    contador = false;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        let temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        contador = true;
      }
    }
  } while (contador);
  return arr;
}

console.log(bubbleSort(lista));
