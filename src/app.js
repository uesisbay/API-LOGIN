// src/app.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Cargamos variables de entorno
dotenv.config();

// Importamos la conexión a MySQL (para que pruebe la conexión al iniciar)
require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        mensaje: "¡Bienvenido a mi API REST con MySQL!",
        estado: "Servidor funcionando correctamente ✅"
    });
});

// Rutas de usuarios
const usuariosRoutes = require('./routes/usuarios');
app.use('/api/usuarios', usuariosRoutes);

// Ruta 404
app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});