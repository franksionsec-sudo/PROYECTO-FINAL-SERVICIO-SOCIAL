// src/controllers/ofertaController.js
const Oferta = require('../models/Oferta');

exports.obtenerOfertas = async (req, res) => {
    try {
        // 1. Capturamos el ID que viene en la URL (?carreraId=7)
        const { carreraId } = req.query; 

        // 2. Creamos un objeto de filtro vacío
        let filtro = {};

        // 3. Si el usuario mandó un ID, lo agregamos al filtro
        if (carreraId) {
            filtro = {
                where: {
                    id_carrera: carreraId // Debe coincidir con el nombre en tu tabla MySQL
                }
            };
        }

        // 4. Ejecutamos la búsqueda con el filtro (o sin él si no venía carreraId)
        const ofertas = await Oferta.findAll(filtro);
        
        res.json(ofertas);
    } catch (error) {
        res.status(500).json({ 
            mensaje: "Error al obtener las ofertas",
            error: error.message 
        });
    }
};