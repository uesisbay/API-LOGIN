// importamos el paquete MySQL moderno
const mysql = require ("MySQL2/promise");

//configuracion de la conexion a la base de datos
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

//funcion para probar si la coneccion funciona

const testConection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Conexión a MySQL Exitosa");
        connection.release();
    } catch (error) {
        console.log ("❌ Error al conectar con MySQL:", error.message);
        process.exit(1);
    }
}

testConection();


//exportamos las conexiones
module.exports = pool;