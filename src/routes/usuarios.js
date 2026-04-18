// src/routes/usuarios.js
const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// ====================
// 1. GET - Obtener todos los usuarios
// ====================
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios');
        res.json({
            cantidad: rows.length,
            usuarios: rows
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            mensaje: "Error al obtener los usuarios",
            error: error.message 
        });
    }
});

// ====================
// 2. POST - Crear un nuevo usuario
// ====================
router.post('/', async (req, res) => {
    const { nombre, email, edad } = req.body;

    if (!nombre || !email) {
        return res.status(400).json({
            mensaje: "El nombre y el email son obligatorios"
        });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO usuarios (nombre, email, edad) VALUES (?, ?, ?)',
            [nombre, email, edad]
        );

        res.status(201).json({
            mensaje: "Usuario creado exitosamente",
            id: result.insertId,
            usuario: { nombre, email, edad }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al crear el usuario",
            error: error.message
        });
    }
});

// ====================
// 3. PUT - Actualizar un usuario por ID
// ====================
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, email, edad } = req.body;

    if (!nombre || !email) {
        return res.status(400).json({ mensaje: "Nombre y email son obligatorios" });
    }

    try {
        const [result] = await pool.query(
            'UPDATE usuarios SET nombre = ?, email = ?, edad = ? WHERE id = ?',
            [nombre, email, edad, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
        }

        res.json({
            mensaje: "Usuario actualizado correctamente",
            id: parseInt(id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al actualizar el usuario",
            error: error.message
        });
    }
});

// ====================
// 4. DELETE - Borrar un usuario por ID
// ====================
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
        }

        res.json({
            mensaje: "Usuario eliminado correctamente",
            id: parseInt(id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al eliminar el usuario",
            error: error.message
        });
    }
});

// ====================
// 5. POST - Login (Inicio de Sesión)
// ====================
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    // Validación básica
    if (!username || !password) {
        return res.status(400).json({
            mensaje: "Usuario y contraseña son obligatorios"
        });
    }

    try {
        const [rows] = await pool.query(
            'SELECT * FROM usuarios_login WHERE username = ? AND password = ?',
            [username, password]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                mensaje: "Error en la autenticación",
                detalle: "Usuario o contraseña incorrectos"
            });
        }

        // Si llega aquí, la autenticación fue exitosa
        const usuario = rows[0];

        res.json({
            mensaje: "Autenticación satisfactoria",
            usuario: {
                id: usuario.id,
                username: usuario.username,
                nombre: usuario.nombre
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error en el servidor",
            error: error.message
        });
    }
});

module.exports = router;