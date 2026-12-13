import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import usuarioRoutes from './routes/usuario.routes';
import inmuebleRoutes from './routes/inmueble.routes';
import incidenciaRoutes from './routes/incidencia.routes';
import solicitudRoutes from './routes/solicitud.routes';
import { loginUsuario } from './controllers/usuario.controller';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/inmuebles', inmuebleRoutes);
app.use('/api/incidencias', incidenciaRoutes);
app.use('/api/solicitudes', solicitudRoutes);
app.post('/api/login', loginUsuario);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en el puerto ${PORT}`);
});
