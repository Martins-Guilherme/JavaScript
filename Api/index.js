import express, { json } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let pratos = [
  { id: 1, nome: "Feijoada", preco: 25.0 },
  { id: 2, nome: "Churrasco", preco: 40.0 },
  { id: 3, nome: "Moqueca", preco: 35.0 },
  { id: 4, nome: "Acarajé", preco: 20.0 },
];
// Rota padrão
app.get("/", (req, res) => {
  return res.json({ message: "Bem vindo a minha API" });
});

// Pegar todos os pratos na rota
app.get("/pratos", (req, res) => {
  return res.json(pratos);
});

// Enviar um novo prato
app.post("/pratos", (req, res) => {
  // É uma boa prática o servidor gerar o ID para garantir que seja único.
  const ultimoId = pratos.length > 0 ? Math.max(...pratos.map((p) => p.id)) : 0;
  const novoId = ultimoId + 1;

  const prato = {
    id: novoId,
    ...req.body, // Pega o resto das propriedades do corpo da requisição
  };
  pratos.push(prato);
  return res
    .status(201)
    .json({ message: "Prato adicionado com sucesso!", prato });
});

// Deletar prato
app.delete("/pratos/:id", (req, res) => {
  const id = Number(req.params.id);
  pratos = pratos.filter((prato) => prato.id !== id);

  return res.json({ message: "Prato removido." });
});

// Modificar um prato
app.put("/pratos/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nome, preco } = req.body;

  console.log(nome, preco);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
