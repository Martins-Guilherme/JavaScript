// Atividade 1
const usuarios = [
  { id: 1, nome: 'Ana', idade: 25, assinaturaAtiva: true },
  { id: 2, nome: 'Bruno', idade: 32, assinaturaAtiva: false },
  { id: 3, nome: 'Carlos', idade: 45, assinaturaAtiva: true },
  { id: 4, nome: 'Daniela', idade: 28, assinaturaAtiva: true },
  { id: 5, nome: 'Eduardo', idade: 35, assinaturaAtiva: true },
  { id: 6, nome: 'Fernanda', idade: 40, assinaturaAtiva: false }
];
const usuariosPremium = usuarios.filter((user) => user.idade >= 30 && user.assinaturaAtiva)
console.log(usuariosPremium);


// Atividade 2
const produtos = [
  { id: 10, nome: 'Monitor Gamer', categoria: 'Eletrônicos', preco: 1500, disponivel: true },
  { id: 11, nome: 'Teclado Mecânico', categoria: 'Acessórios', preco: 450, disponivel: false },
  { id: 12, nome: 'Mouse sem fio', categoria: 'Acessórios', preco: 200, disponivel: true },
  { id: 13, nome: 'Cadeira Gamer', categoria: 'Móveis', preco: 900, disponivel: true },
  { id: 14, nome: 'Smartwatch', categoria: 'Eletrônicos', preco: 800, disponivel: true },
  { id: 15, nome: 'Mesa de escritório', categoria: 'Móveis', preco: 550, disponivel: false }
];
const produtosEletronicosDisponiveis = produtos.filter((produto) => produto.categoria == 'Eletrônicos' && produto.disponivel).map((item) => `${item.nome}: R$${(item.preco).toFixed(2)}`)
console.log(produtosEletronicosDisponiveis);


