/**
 * Rotas HTTP — Endpoints da API REST
 *
 * Express recebe requisições HTTP e devolve respostas JSON.
 * Aqui definimos o que o servidor faz quando o celular bate na porta.
 */

import express from 'express';
import cors from 'cors';
import axios from 'axios';

// ─── Tipos locais ────────────────────────────────────────────────────────────

type Equipe = 'VERMELHO' | 'AZUL';

interface Jogador {
  nome: string;
  equipe: Equipe;
}

// ─── Estado em memória ────────────────────────────────────────────────────────

// Lista de jogadores conectados (fica em memória enquanto o servidor roda)
const jogadores: Jogador[] = [];

// Balanceia as equipes: coloca o próximo jogador na equipe com menos membros
function atribuirEquipe(): Equipe {
  const vermelho = jogadores.filter(j => j.equipe === 'VERMELHO').length;
  const azul = jogadores.filter(j => j.equipe === 'AZUL').length;
  if (vermelho < azul) return 'VERMELHO';
  if (azul < vermelho) return 'AZUL';
  return Math.random() < 0.5 ? 'VERMELHO' : 'AZUL';
}

// ─── App Express ─────────────────────────────────────────────────────────────

export const app = express();
app.use(cors());          // permite chamadas de outros domínios/apps
app.use(express.json()); // habilita leitura de req.body como JSON

// ─── Rotas ───────────────────────────────────────────────────────────────────

// POST /api/login — Registra o jogador e retorna a equipe atribuída
app.post('/api/login', (req, res) => {
  const { nome } = req.body;
  console.log('nome', nome);
  

  // TODO: validar que `nome` foi enviado e não está vazio
  //       se estiver vazio, retorne: res.status(400).json({ error: 'nome é obrigatório' })

  // TODO: chamar atribuirEquipe() para obter a equipe

  // TODO: criar o objeto jogador { nome: nome.trim(), equipe }
  //       e adicionar em jogadores[] com jogadores.push(jogador)

  // TODO: retornar res.json({ nome: jogador.nome, equipe: jogador.equipe })
});

// GET /health — Verifica se o servidor está de pé
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// GET /api/teste-axios — Demonstração: axios funciona no backend também!
// O servidor usa axios para chamar sua própria rota /health
// Mesma biblioteca, mesmo código — rodando em Node.js em vez de React Native
app.get('/api/teste-axios', async (req, res) => {
  const porta = process.env.PORTA_HTTP || 3000;
  const resposta = await axios.get(`http://localhost:${porta}/health`);
  res.json({
    mensagem: 'axios funciona no backend também! 🎉',
    health: resposta.data,
  });
});
