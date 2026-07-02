import prisma from '../prisma/client.js'; // importa o singleton do Prisma

// GET /mensagens — lista todas as mensagens (mais recentes primeiro, com dados do autor)
export async function listarMensagens(req, res) {
  try {
    const mensagens = await prisma.mensagem.findMany({
      orderBy: { criadoEm: 'desc' },  // mais recente primeiro
      include: {
        autor: {                        // traz dados do autor junto
          select: {
            nome: true,                 // nome do autor
            fotoUrl: true,              // foto do autor
          },
        },
      },
    });
    res.json(mensagens); // retorna a lista com autor embutido
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar mensagens" });
  }
}

// 🎯 POST /mensagens — cria uma nova mensagem
export async function criarMensagem(req, res) {
  const { texto, imagemUrl, autorId } = req.body;

  // Validação: se texto não existir ou for vazio, retorna 400
  if (!texto || texto.trim() === "") {
    return res.status(400).json({ erro: "O campo texto é obrigatório" });
  }

  try {
    const novaMensagem = await prisma.mensagem.create({
      data: {
        texto,
        imagemUrl,
        autorId: Number(autorId), // Converte o autorId para número inteiro conforme o aviso
      },
    });
    
    // Retorna status 201 com o objeto criado
    return res.status(201).json(novaMensagem);
  } catch (error) {
    return res.status(500).json({ erro: "Erro ao criar mensagem" });
  }
}

// 🎯 DELETE /mensagens/:id — deleta uma mensagem
export async function deletarMensagem(req, res) {
  const { id } = req.params;

  try {
    await prisma.mensagem.delete({
      where: {
        id: Number(id), // Converte o ID da URL para número inteiro
      },
    });

    // Retorna status 204 sem corpo (No Content)
    return res.status(204).send();
  } catch (error) {
    // Se o ID não existir no banco, o Prisma vai lançar um erro e cair aqui
    return res.status(404).json({ erro: "Mensagem não encontrada" });
  }
}