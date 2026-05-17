// Importar Express
const express = require('express');

// Crear aplicación
const app = express();

// Puerto del servidor
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Arreglo para guardar usuarios
let usuarios = [];

/*
========================================
REGISTRO DE USUARIO
========================================
*/
app.post('/registro', (req, res) => {

    // Obtener datos enviados
    const { usuario, contraseña } = req.body;

    // Validar campos vacíos
    if (!usuario || !contraseña) {

        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    // Verificar si usuario existe
    const existeUsuario = usuarios.find(
        user => user.usuario === usuario
    );

    // Validar usuario repetido
    if (existeUsuario) {

        return res.status(400).json({
            mensaje: 'El usuario ya existe'
        });
    }

    // Crear usuario nuevo
    const nuevoUsuario = {
        usuario,
        contraseña
    };

    // Guardar usuario
    usuarios.push(nuevoUsuario);

    // Respuesta exitosa
    res.status(201).json({
        mensaje: 'Usuario registrado correctamente'
    });
});

/*
========================================
LOGIN
========================================
*/
app.post('/login', (req, res) => {

    // Obtener datos
    const { usuario, contraseña } = req.body;

    // Buscar usuario
    const usuarioEncontrado = usuarios.find(
        user =>
            user.usuario === usuario &&
            user.contraseña === contraseña
    );

    // Validar autenticación
    if (usuarioEncontrado) {

        // Login exitoso
        res.status(200).json({
            mensaje: 'Autenticación satisfactoria'
        });

    } else {

        // Error autenticación
        res.status(401).json({
            mensaje: 'Error en la autenticación'
        });
    }
});

/*
========================================
INICIAR SERVIDOR
========================================
*/
app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});