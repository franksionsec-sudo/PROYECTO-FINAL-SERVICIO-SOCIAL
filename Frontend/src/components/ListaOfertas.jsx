import { useState, useEffect } from 'react';

const ListaOfertas = ({ carreraId }) => { // Recibimos el ID de la carrera como prop
    const [ofertas, setOfertas] = useState([]);

    useEffect(() => {
        // Hacer la petición al backend para obtener las ofertas filtradas por carrera
        fetch(`http://localhost:3000/api/ofertas?carreraId=${carreraId}`)
            .then(res => res.json())
            .then(data => setOfertas(data))
            .catch(err => console.error("Error:", err));
    }, [carreraId]); // Si la carrera cambia, se vuelve a ejecutar

    return (
        <div className="ofertas-container">
            {ofertas.map(oferta => (
                <div key={oferta.id_oferta} className="card">
                    <img src={oferta.imagen_url} alt={oferta.titulo} />
                    <h3>{oferta.titulo}</h3>
                    <p>{oferta.descripcion}</p>
                    <span>Cupos: {oferta.cupo_maximo}</span>
                </div>
            ))}
        </div>
    );
};
export default ListaOfertas;