//Métodos Principais de um Set:
// Método               	        Descrição
// new Set()	            Cria um novo Set vazio.
// set.add(valor)	        Adiciona um novo valor ao Set.
// set.has(valor)	        Retorna true se o valor existir no Set.
// set.delete(valor)	    Remove um valor do Set.
// set.clear()	            Remove todos os valores do Set.
//
//
// Criando Conjunto
const categoriaUnica = new Set();
categoriaUnica.add("Notebook");
categoriaUnica.add("Smartphone");
console.log(categoriaUnica.has("Smartphone"));
