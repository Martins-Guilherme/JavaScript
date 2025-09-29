// A Pilha (ou "Stack").
// Ela segue a regra LIFO (Last-In, First-Out), que significa que o
// último item a ser adicionado é o primeiro a ser removido.
//  push() e pop() para pilhas, e push() e shift() para filas.
//
// Exercício: Implementando uma Pilha
class Carro {
  constructor(marca, modelo, ano, cor) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
    this.cor = cor;
  }
  ligar() {
    console.log("Carro ligado");
  }
}
// const carro = new Carro("toyota", "corolla", 2023, "vermelho");

class Pilha {
  constructor(arr = []) {
    this.arr = arr;
  }
  //   Addicionar elemento ao array
  push(element) {
    this.arr.push(element);
  }
  //   Remover e retornar o ultimo elemento da array
  pop() {
    return this.arr.pop();
  }
  //    Retornar o ultimo elemento da array, sem remover.
  peek() {
    return this.arr[this.arr.length - 1];
  }
  //   Verificar se a array esta vazia com operador ternario
  isEmpty() {
    return this.arr.length ? false : true;
  }
}

// Criando uma nova instancia da classe
const novaPilha = new Pilha();
const outraPilha = new Pilha([1, 2, 3]);

novaPilha.push("prato 1");
novaPilha.push("prato 2");

outraPilha.push("Macarrao");

console.log(novaPilha.peek());
console.log(novaPilha.isEmpty());

console.log(novaPilha.pop());
console.log(novaPilha.peek());

novaPilha.pop();
console.log(novaPilha.isEmpty());
