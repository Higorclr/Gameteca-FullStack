const express = require('express');

const app = express();
app.use(express.json());

// Array em memória simulando o banco de dados de usuários
let usuarios = [
  { id: 1, nome: "Higor", email: "higor@email.com" },
  { id: 2, nome: "Yasmin", email: "yasmin@email.com" }
];

// GET /usuarios - Lista todos os usuários
app.get('/usuarios', (req, res) => {
  res.status(200).json(usuarios);
});

// GET /usuarios/:id - Retorna um usuário específico
app.get('/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  
  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  
  res.status(200).json(usuario);
});

// POST /usuarios - Cadastra um novo usuário
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;
  
  // Gera um ID simples
  const novoId = usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1;
  
  const novoUsuario = {
    id: novoId,
    nome,
    email
  };
  
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

// DELETE /usuarios/:id - Remove um usuário
app.delete('/usuarios/:id', (req, res) => {
  const index = usuarios.findIndex(u => u.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  
  usuarios.splice(index, 1);
  res.status(204).send(); // 204 significa "No Content" (sucesso sem devolver nada na tela)
});

// PUT /usuarios/:id - Atualiza um usuário existente
app.put('/usuarios/:id', (req, res) => {
  const { nome, email } = req.body;
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  
  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  
  // Atualiza apenas os campos que vieram na requisição
  if (nome) usuario.nome = nome;
  if (email) usuario.email = email;
  
  res.status(200).json(usuario);
});

// Inicia o servidor na porta 3002
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`usuarios-service rodando na porta ${PORT}`);
});