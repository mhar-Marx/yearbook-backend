import 'dotenv/config';                   // 1. PRIMEIRA LINHA OBRIGATÓRIA
import express from 'express';
import cors from 'cors';                  // <-- LINHA NOVA 1
import logger from './middlewares/logger.js';
import tratarErro from './middlewares/erro.js'; // 2. IMPORT DO MIDDLEWARE DE ERRO
import alunosRouter from './routes/alunos.js';
import mensagensRouter from './routes/mensagens.js';

const app = express();
const PORT = process.env.PORT || 3000;    // 3. LÊ A PORTA DO .ENV

app.use(cors());                          // <-- LINHA NOVA 2
app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ mensagem: 'Yearbook API está no ar! 🎓' });
});

app.get('/status', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.use('/alunos', alunosRouter);
app.use('/mensagens', mensagensRouter);

// 4. MIDDLEWARE DE ERRO – SEMPRE DEPOIS DAS ROTAS
app.use(tratarErro);

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

export default app;