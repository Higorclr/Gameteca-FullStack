const express = require('express');

const app = express();
app.use(express.json());

// Array em memória simulando o banco de dados 
let jogos = [
  { id: 1, titulo: "The Last os Us II", plataforma: "PC", genero: "Ação-Aventura" },
  { id: 2, titulo: "God Of War", plataforma: "PS4", genero: "Ação-Aventura" },
  { id: 3, titulo: "Hades", plataforma: "Xbox", genero: "Roguelike" },
  { id: 4, titulo: "Zelda: Breath of the Wild", plataforma: "Switch", genero: "Aventura" }
];

// GET /jogos - Lista todos os jogos 
app.get('/jogos', (req, res) => {
  res.status(200).json(jogos);
});

// GET /jogos/:id - Retorna um jogo específico 
app.get('/jogos/:id', (req, res) => {
  const jogo = jogos.find(j => j.id === parseInt(req.params.id));
  
  if (!jogo) {
    return res.status(404).json({ erro: 'Jogo não encontrado' });
  }
  
  res.status(200).json(jogo);
});

// POST /jogos - Cadastra um novo jogo 
app.post('/jogos', (req, res) => {
  const { titulo, plataforma, genero } = req.body;
  
  // Gera um ID simples baseado no último elemento do array
  const novoId = jogos.length > 0 ? jogos[jogos.length - 1].id + 1 : 1;
  
  const novoJogo = {
    id: novoId,
    titulo,
    plataforma,
    genero
  };
  
  jogos.push(novoJogo);
  res.status(201).json(novoJogo);
});

// DELETE /jogos/:id - Remove um jogo 
app.delete('/jogos/:id', (req, res) => {
  const index = jogos.findIndex(j => j.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ erro: 'Jogo não encontrado' });
  }
  
  jogos.splice(index, 1);
  res.status(204).send(); // 204 significa "No Content" (sucesso sem corpo na resposta)
});

// PUT /jogos/:id - Atualiza um jogo existente
app.put('/jogos/:id', (req, res) => {
  const { titulo, plataforma, genero } = req.body;
  const jogo = jogos.find(j => j.id === parseInt(req.params.id));
  
  if (!jogo) {
    return res.status(404).json({ erro: 'Jogo não encontrado' });
  }
  
  // Atualiza apenas os campos que vieram na requisição
  if (titulo) jogo.titulo = titulo;
  if (plataforma) jogo.plataforma = plataforma;
  if (genero) jogo.genero = genero;
  
  res.status(200).json(jogo);
});

// Inicia o servidor na porta 3001 
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`catalogo-service rodando na porta ${PORT}`);
});