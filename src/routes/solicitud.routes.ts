import { Router } from 'express';
import { getSolicitudes, crearSolicitud, actualizarSolicitud } from '../controllers/solicitud.controller';

const router = Router();

router.get('/', getSolicitudes);
router.post('/', crearSolicitud);
router.put('/:id', actualizarSolicitud);

export default router;
