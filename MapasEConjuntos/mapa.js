// Métodos Principais de um Map:

// Método	                            Descrição
// new Map()                	Cria um novo Map vazio.
// map.set(chave, valor)	    Adiciona ou atualiza um par chave-valor.
// map.get(chave)	            Retorna o valor associado à chave.
// map.has(chave)           	Retorna true se a chave existir no Map.
// map.delete(chave)	        Remove o par chave-valor pela chave.
// map.clear()	                Remove todos os pares do Map.

// Criando mapa
const catalogo = new Map();

catalogo.set("Galaxy A56", [{ preco: 2500, Disponibilidade: 5 }]);

console.log(catalogo.get("Galaxy A56"));

// Objetivo:

// Sua tarefa é usar Mapas e Conjuntos para resolver um problema de
//  duplicação e contagem de itens em um sistema de inventário.
