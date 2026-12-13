import { Router } from 'express';
import { getUsuarios, crearUsuario, actualizarUsuario } from '../controllers/usuario.controller';

const router = Router();

router.get('/', getUsuarios);
router.post('/', crearUsuario);
router.put('/:id', actualizarUsuario);

export default router;
