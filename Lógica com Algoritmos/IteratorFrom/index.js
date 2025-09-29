const iter = Iterator.from([1, 2, 3, 4, 5, 6]);

const result = iter
  // FILTRA OS PARES
  .filter((x) => x % 2 === 0)
  // PEGA OS DOIS PRIMEIROS
  .take(2)
  // MULTIPLICA POR 10
  .map((x) => x * 10)
  // TRANSFORMA EM ARRAY
  .toArray();

// [20, 40]
// console.log(result);

const ficha = Iterator.from([1, 2, 3, 4]);

console.log(ficha.next());
console.log(ficha.next());
console.log(ficha.next());
console.log(ficha.next());
