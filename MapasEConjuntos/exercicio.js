// --- 1. CONFIGURAÇÃO ---

// Criação de um Map para armazenar os detalhes do produto (ID -> Nome)
const pedidos = new Map();

// Criação de um Set para armazenar os clientes que fizeram pedidos (únicos)
const clientesAtivos = new Set();

// --- 2. OPERAÇÕES COM MAP (pedidos) ---

console.log("--- Operações com o Map (Pedidos) ---");

// Adicionar produtos ao Map (ID do Produto como chave)
pedidos.set(101, "Smartphone");
pedidos.set(102, "Smartwatch");
pedidos.set(103, "Auscultadores Sem Fios");
pedidos.set(102, "Smartwatch Pro"); // Tentativa de adicionar um ID existente (102) - O valor será ATUALIZADO

// 1. Obter o nome de um produto pelo seu ID
const nomeProduto = pedidos.get(103);
console.log(`Produto com ID 103: ${nomeProduto}`); // Saída: Auscultadores Sem Fios

// 2. Verificar se um ID de produto existe
const existeID101 = pedidos.has(101);
console.log(`Existe o ID 101? ${existeID101}`); // Saída: true

// 3. Mostrar o número total de produtos no Map
console.log(`Total de produtos (pares): ${pedidos.size}`); // Saída: 3

// 4. Iterar sobre o Map
console.log("\nLista de Produtos:");
pedidos.forEach((nome, id) => {
  console.log(`  ID: ${id}, Nome: ${nome}`);
});

// --- 3. OPERAÇÕES COM SET (clientesAtivos) ---

console.log("\n--- Operações com o Set (Clientes Ativos) ---");

// Adicionar clientes ao Set
clientesAtivos.add("Ana");
clientesAtivos.add("Bruno");
clientesAtivos.add("Carla");
clientesAtivos.add("Ana"); // Tentativa de adicionar um cliente duplicado - Será IGNORADA!
clientesAtivos.add("Bruno"); // Outra tentativa duplicada - IGNORADA!

// 1. Mostrar o número total de clientes únicos
console.log(`Total de clientes ativos (únicos): ${clientesAtivos.size}`); // Saída: 3

// 2. Verificar se um cliente específico está no Set
const estaCarla = clientesAtivos.has("Carla");
console.log(`A Carla fez um pedido? ${estaCarla}`); // Saída: true

// 3. Remover um cliente
clientesAtivos.delete("Bruno");

// 4. Iterar sobre o Set
console.log("\nLista de Clientes:");
clientesAtivos.forEach((cliente) => {
  console.log(`  - ${cliente}`);
});

console.log(`Total de clientes após remoção: ${clientesAtivos.size}`); // Saída: 2
