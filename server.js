const express = require('express');
const path = require('path');
const app = express();

// Puerto para el servidor
const PORT = process.env.PORT || 3000;

// Middlewares necesarios
// Parsea el JSON que viene del frontend
app.use(express.json()); 
// Sirve los archivos estáticos (HTML, CSS, JS) de la carpeta actual
app.use(express.static(path.join(__dirname))); 

// Endpoint de la API para recibir el formulario
app.post('/api/contacto', (req, res) => {
    const { nombre, telefono, mensaje } = req.body;

    // Validación básica
    if (!nombre || !telefono) {
        return res.status(400).json({ error: 'Nombre y teléfono son obligatorios' });
    }

    // Aquí es donde procesarías los datos (ej. guardar en DB, enviar email)
    console.log('--- NUEVA SOLICITUD DE CLIENTE ---');
    console.log(`Nombre: ${nombre}`);
    console.log(`Teléfono: ${telefono}`);
    console.log(`Mensaje: ${mensaje}`);
    console.log('----------------------------------');

    // Responder al frontend que todo salió bien
    res.status(200).json({ success: true, message: 'Solicitud recibida correctamente' });
});

// Ruta principal para servir el index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});