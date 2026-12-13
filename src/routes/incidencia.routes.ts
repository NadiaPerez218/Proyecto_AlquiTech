import { Router } from 'express';
import { getIncidencias, crearIncidencia, actualizarIncidencia } from '../controllers/incidencia.controller';

const router = Router();

router.get('/', getIncidencias);
router.post('/', crearIncidencia);
router.put('/:id', actualizarIncidencia);

export default router;
