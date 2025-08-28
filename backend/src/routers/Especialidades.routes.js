import { Router } from 'express';
import * as EspecialidadesController from '../controllers/Especialidades.controller.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', EspecialidadesController.getAll);
router.post('/', EspecialidadesController.create);
router.put('/:id', EspecialidadesController.update);
router.delete('/:id', EspecialidadesController.remove);

export default router;