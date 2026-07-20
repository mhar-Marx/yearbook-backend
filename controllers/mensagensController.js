import prisma from '../prisma/client.js';

// GET /mensagens — lista todas as mensagens
export async function listarMensagens(req, res, next) {
  try {
    const mensagens = await prisma.mensagem.findMany({
      orderBy: { criadoEm: 'desc' },
      include: {
        autor: {
          select: {
            nome: true,
            fotoUrl: true,
          },
        },
      },
    });
    res.json(mensagens);
  } catch (error) {
    next(error); // Delega erro 500 para o middleware global
  }
}

// POST /mensagens — cria uma nova mensagem
export async function criarMensagem(req, res, next) {
  try {
    const { texto, imagemUrl, autorId } = req.body;

    // Validação de erro esperado (400) permanece aqui dentro
    if (!texto || texto.trim() === '') {
      return res.status(400).json({ erro: 'O campo texto é obrigatório' });
    }

    const novaMensagem = await prisma.mensagem.create({
      data: {
        texto,
        imagemUrl,
        autorId: Number(autorId),
      },
    });

    return res.status(201).json(novaMensagem);
  } catch (error) {
    next(error); // Delega erro inesperado (500) para o middleware global
  }
}

// DELETE /mensagens/:id — deleta uma mensagem
export async function deletarMensagem(req, res, next) {
  const { id } = req.params;

  try {
    await prisma.mensagem.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(204).send();
  } catch (error) {
    // Erro esperado 404 (Prisma lança erro se a mensagem não existir)
    return res.status(404).json({ erro: 'Mensagem não encontrada' });
  }
}