// Uma fila de dados funciona exatamente como uma fila em um banco ou supermercado. Ela segue o princípio FIFO (First-In,
// First-Out). O primeiro elemento a ser adicionado é o primeiro a ser removido.
//
// push() e pop() para pilhas, e push() e shift() para filas.
//
//
// Próximo Desafio: Filas (Queues)

class Fila {
  constructor(arr = []) {
    this.arr = arr;
  }

  //   Adicionar a fila
  enqueue(element) {
    this.arr.push(element);
    return this.arr;
  }

  //   Remover o primeiro da fila e apresentar
  dequeue() {
    return this.arr.shift();
  }

  //   Apresentar o primeiro da fila sem remover
  peek() {
    return this.arr[0];
  }

  isEmpty() {
    return this.arr.length ? false : true;
  }
}

const minhaFila = new Fila();

minhaFila.enqueue("prato 1");
minhaFila.enqueue("prato 2");

console.log(minhaFila.peek());
console.log(minhaFila.isEmpty());

console.log(minhaFila.dequeue());
console.log(minhaFila.peek());

minhaFila.dequeue();
console.log(minhaFila.isEmpty());

// console.log(0 in minhaFila.arr);
