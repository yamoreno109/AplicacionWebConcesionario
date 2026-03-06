import { createConnection } from '../database/database.js';

const getCliente = async (req, res) => {
    const consult  = 'SELECT * FROM concesionaria.cliente;'

    try {
        const connection = await createConnection(); // Intenta obtener la conexión a la base de datos
        const [rows, fields] = await connection.query(consult); // Ejecuta la consulta SQL

        console.log(rows); // Registra los resultados en la consola

        res.json(rows); // Envía los resultados como respuesta JSON
    } catch (error) {
        console.error('Error al obtener clientes:', error.message);
        res.status(500).json({ error: 'Error interno del servidor' }); // Envía una respuesta de error al cliente
    }
};

export const clienteController = {
    getCliente
};