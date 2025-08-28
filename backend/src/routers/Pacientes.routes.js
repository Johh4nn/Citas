import { Router } from 'express';
import * as PacienteController from '../controllers/Paciente.controller.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', PacienteController.getAll);
router.post('/', PacienteController.create);
router.put('/:id', PacienteController.update);
router.delete('/:id', PacienteController.remove);
router.get('/cedula/:cedula', PacienteController.searchByCedula);

export default router;
