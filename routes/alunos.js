import { Router } from 'express';
import {
  listarAlunos,
  buscarAluno,
  criarAluno,
  atualizarAluno,
  deletarAluno,
} from '../controllers/alunosController.js';

const router = Router();

router.get('/', listarAlunos);         // GET /alunos
router.get('/:id', buscarAluno);       // GET /alunos/:id
router.post('/', criarAluno);          // POST /alunos
router.put('/:id', atualizarAluno);    // PUT /alunos/:id
router.delete('/:id', deletarAluno);   // DELETE /alunos/:id

export default router;