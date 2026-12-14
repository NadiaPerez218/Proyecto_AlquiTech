import { Router } from 'express';
import { getInmuebles, crearInmueble, actualizarInmueble } from '../controllers/inmueble.controller';

const router = Router();

router.get('/', getInmuebles);
router.post('/', crearInmueble);
router.put('/:id', actualizarInmueble);

export default router;
