import express from 'express';
import morgan from 'morgan';
import router from './routes/registro.cliente.js';
import loginRouter from './routes/login.cliente.js'; 
import cors from 'cors';

// Instancia de express
const app = express();

// Middlewares
app.use(morgan('dev')); // Logger de solicitudes HTTP
app.use(express.json()); // Parseo de JSON en solicitudes HTTP
app.use(express.urlencoded({ extended: true })); // Parseo de datos codificados en solicitudes HTTP


// Configuración de CORS
app.use(cors({
    origin: 'http://localhost:5173', // Origen permitido
    methods: ['GET', 'POST'], // Métodos permitidos
}));

// Puerto
app.set('port', process.env.PORT || 4000);

// Rutas
app.get('/', (req, res) => {
    res.send('Hello World');
});
app.use(router);
app.use(loginRouter);

export default app;