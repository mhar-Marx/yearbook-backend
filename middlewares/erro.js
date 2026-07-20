// middlewares/erro.js

// Middleware de erro global — recebe 4 parâmetros (err, req, res, next)
export default function tratarErro(err, req, res, next) {
  console.error('[ERRO]', err);
  res.status(500).json({
    erro: 'Erro interno do servidor',
  });
}