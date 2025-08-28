import { Router } from "express";
import * as CitasController from "../controllers/Citas.controller.js";
import { requireAuth } from '../middlewares/auth.js';
import Paciente from '../models/Pacientes.js';

const router = Router();

router.use(requireAuth);

router.get("/", CitasController.getAll);
router.post("/", CitasController.create);
router.put("/:id", CitasController.update);
router.delete("/:id", CitasController.remove);

export default router;
