const express = require('express');
const cors = require('cors');
const db = require('./src/config/database');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// prueba de error
app.get('/test', (req, res) => res.send('El servidor responde correctamente'));// prueba de error

// Probar conexión a la Base de Datos
db.authenticate()
    .then(() => console.log('Conexión a MySQL exitosa...'))
    .catch(err => console.log(' Error al conectar a MySQL: ' + err));

const PORT = process.env.PORT; // Puerto definido en .env

// agregando e importando la ruta
// Importar rutas
const authRoutes = require('./src/routes/usuarioRoutes');

// Usar rutas
app.use('/api/auth', authRoutes);

// Importar rutas de oferta
const ofertaRoutes = require('./src/routes/ofertaRoutes');
app.use('/api/ofertas', ofertaRoutes);



app.listen(PORT, () => {
    console.log(` Servidor corriendo en el puerto ${PORT}`);
});