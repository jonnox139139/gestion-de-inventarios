const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const { auth } = require('../middleware/auth');

const router = express.Router();

// VULN-02 (CWE-639 / A01:2021-Broken Access Control - IDOR): cualquier usuario
// autenticado puede consultar los datos de CUALQUIER otro usuario (incluido el
// hash de la contraseña) simplemente cambiando el :id, sin verificar que sea su
// propio perfil ni su rol. Ver docs/VULNERABILIDADES.md.
router.get('/usuario/:id', auth, async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.params.id);
        if (!usuario) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }

        res.json({
            success: true,
            data: usuario
        });
    } catch (error) {
        console.error('Error obteniendo usuario:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Registro
router.post('/registro', async (req, res) => {
    try {
        const { nombre, email, contraseña } = req.body;

        // VULN-05 (CWE-532 / A09:2021-Security Logging Failures): se registra la
        // contraseña en texto plano en los logs del servidor. Ver docs/VULNERABILIDADES.md.
        console.log(`📝 Intento de registro: ${email} / contraseña: ${contraseña}`);

        // Verificar si el usuario ya existe
        const usuarioExistente = await Usuario.findOne({ where: { email } });
        if (usuarioExistente) {
            return res.status(400).json({
                success: false,
                message: 'Ya existe un usuario con este email'
            });
        }

        // Crear nuevo usuario
        await Usuario.create({ nombre, email, contraseña });

        res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente'
        });
    } catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, contraseña } = req.body;

        // VULN-05 (CWE-532 / A09:2021-Security Logging Failures): idem, contraseña
        // en texto plano en los logs.
        console.log(`🔑 Intento de login: ${email} / contraseña: ${contraseña}`);

        // Buscar usuario
        const usuario = await Usuario.findOne({ where: { email } });
        if (!usuario) {
            return res.status(400).json({
                success: false,
                message: 'Credenciales incorrectas'
            });
        }

        // Verificar contraseña
        const esValida = await bcrypt.compare(contraseña, usuario.contraseña);
        if (!esValida) {
            return res.status(400).json({
                success: false,
                message: 'Credenciales incorrectas'
            });
        }

        // VULN-05b (CWE-798 / A07:2021-Identification and Authentication Failures):
        // si JWT_SECRET no está definido, se firma con un secreto débil y
        // hardcodeado en el código fuente. Además no hay límite de intentos de
        // login (fuerza bruta). Ver docs/VULNERABILIDADES.md.
        const token = jwt.sign(
            { id: usuario.id, nombre: usuario.nombre },
            process.env.JWT_SECRET || 'secreto',
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Login exitoso',
            data: {
                token,
                usuario: {
                    id: usuario.id,
                    nombre: usuario.nombre,
                    email: usuario.email
                }
            }
        });
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

module.exports = router;
