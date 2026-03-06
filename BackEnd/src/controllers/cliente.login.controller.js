import { createConnection } from '../database/database.js';

const getLogin = async (req, res) => {
    try {
        const { username, password } = req.body; 
        const consult = 'SELECT * FROM cliente WHERE Usuario = ? AND Contraseña = ?';
        const connection = await createConnection();
        const [rows] = await connection.query(consult, [username, password]);
        connection.end();
        
        if (rows.length > 0) {
            console.log(rows);
            res.status(200).json({ success: true, message: 'Inicio de sesión exitoso', user: rows[0] });
        } else {
            console.log('Usuario o contraseña incorrectos');
            res.status(404).json({ success: false, message: 'Usuario o contraseña incorrectos' });
        }
    } catch (error) {
        console.error('Error al procesar la solicitud de inicio de sesión:', error);
        res.status(500).json({ success: false, message: 'Error interno del servidor' }); 
    }
};

export const clienteController = {
    getLogin
};