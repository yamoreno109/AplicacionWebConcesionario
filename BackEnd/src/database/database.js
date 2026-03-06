import mysql from 'mysql2/promise';
import config from '../confing.js';

export const createConnection = async () => {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'root',
            database: 'concesionaria',
            port: 3306 
        });
        console.log('Conexión a la base de datos exitosa');
        return connection;
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error.message);
        throw error;
    }
};

//export {createConnection};