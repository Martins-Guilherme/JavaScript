let aluno =
{
  nome: "Maria Silva",
  idade: 18,
  curso: "Engenharia de Software",
  materias: ["Algoritmo", "Estrutura de dados", "Programação web"]
}

// Exercicio 1
console.log("Nome: ", aluno.nome);
console.log("Idade: ", aluno.idade);
console.log("Curso: ", aluno.curso);
console.log("Materia: ", aluno.materias.join(", "));


// Exercicio 2
aluno.status = true
aluno.idade = 20;
aluno.materias[0] = "Lógica de programação"
console.log(aluno);

