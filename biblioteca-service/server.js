const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

// Array em memória simulando a relação { usuarioId, jogoId }
let biblioteca = [
  { usuarioId: 1, jogoId: 1 }, // Higor tem The Last of Us II
  { usuarioId: 1, jogoId: 3 }, // Higor tem Hades
  { usuarioId: 2, jogoId: 2 }  // Yasmin tem God of War
];

// URLs base dos nossos outros microsserviços
const URL_CATALOGO = 'http://localhost:3001';
const URL_USUARIOS = 'http://localhost:3002';

// POST /biblioteca - Relaciona um jogo a um usuário
app.post('/biblioteca', (req, res) => {
  const { usuarioId, jogoId } = req.body;
  
  const novaRelacao = {
    usuarioId: parseInt(usuarioId),
    jogoId: parseInt(jogoId)
  };
  
  biblioteca.push(novaRelacao);
  res.status(201).json(novaRelacao);
});

// GET /biblioteca/:usuarioId - O "Maestro" que junta os dados
app.get('/biblioteca/:usuarioId', async (req, res) => {
  const usuarioId = parseInt(req.params.usuarioId);

  try {
    // 1. Bate na porta 3002 para buscar quem é o usuário
    const respostaUsuario = await axios.get(`${URL_USUARIOS}/usuarios/${usuarioId}`);
    const usuario = respostaUsuario.data;

    // 2. Descobre no nosso array local quais IDs de jogos esse usuário possui
    const relacoesDoUsuario = biblioteca.filter(b => b.usuarioId === usuarioId);

    // 3. Bate na porta 3001 para buscar os dados completos de CADA jogo.
    // Usamos o Promise.all para fazer todas as requisições ao mesmo tempo.
    const promessasJogos = relacoesDoUsuario.map(relacao => 
      axios.get(`${URL_CATALOGO}/jogos/${relacao.jogoId}`)
    );
    
    const respostasJogos = await Promise.all(promessasJogos);
    const jogosCompletos = respostasJogos.map(resposta => resposta.data);

    // 4. Monta o objeto final exatamente como o professor pediu
    const respostaFinal = {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      jogos: jogosCompletos
    };

    res.status(200).json(respostaFinal);

  } catch (error) {
    console.error("Erro na comunicação entre serviços:", error.message);
    
    // Se o axios retornar 404, significa que o usuário ou o jogo não existe lá do outro lado
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ erro: 'Usuário ou Jogo não encontrado nos serviços originais.' });
    }
    
    // Bônus 1: Retorna 503 com mensagem clara se um serviço estiver fora do ar
    res.status(503).json({ erro: 'Serviço de Catálogo ou Usuários indisponível no momento.' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`biblioteca-service rodando na porta ${PORT}`);
});