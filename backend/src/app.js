import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import usuariosRoutes from './routers/Usuarios.routes.js';
import pacientesRoutes from './routers/Pacientes.routes.js';
import especialidadesRoutes from './routers/Especialidades.routes.js';
import citasRoutes from './routers/Citas.routes.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());
app.use(compression());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Servidor conectado y backend desplegado correctamente.'
  });
});

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/pacientes', pacientesRoutes);
app.use('/api/especialidades', especialidadesRoutes);
app.use('/api/citas', citasRoutes);



export default app;
