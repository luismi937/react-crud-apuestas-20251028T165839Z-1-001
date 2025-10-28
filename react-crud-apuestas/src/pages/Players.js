// Importamos React y los hooks useEffect y useState para manejar estado y efectos secundarios
import React, { useEffect, useState } from 'react';

// Importamos useParams para obtener parámetros dinámicos desde la URL (por ejemplo: /jugadores/3)
import { useParams } from 'react-router-dom';

// Importamos el objeto 'api', que se encarga de realizar las peticiones HTTP (probablemente usando Axios)
import api from '../api';

// ===============================
// Componente: PlayerDetail
// Descripción: Muestra la información detallada de un jugador
// obtenida desde la API según su ID en la URL.
// ===============================
export default function PlayerDetail() {

  // Obtenemos el parámetro 'id' de la URL usando useParams()
  // Ejemplo: si la URL es /jugadores/3, entonces id = 3
  const { id } = useParams();

  // Estado para almacenar los datos del jugador
  const [player, setPlayer] = useState(null);

  // Estado para indicar si los datos aún están cargando
  const [loading, setLoading] = useState(true);

  // Estado para almacenar un posible mensaje de error
  const [error, setError] = useState(null);

  // ===============================
  // useEffect
  // Se ejecuta cuando el componente se monta o cambia el parámetro 'id'
  // Llama a la API para obtener la información del jugador correspondiente
  // ===============================
  useEffect(() => {
    api.get(`/Jugadores/${id}`)          // Petición GET al endpoint del jugador
      .then(response => setPlayer(response.data)) // Si tiene éxito, guardamos los datos en el estado
      .catch(err => setError(err.message))        // Si ocurre un error, guardamos el mensaje
      .finally(() => setLoading(false));          // Al finalizar (éxito o error), dejamos de cargar
  }, [id]); // Se vuelve a ejecutar si cambia el ID

  // ===============================
  // Renderizado condicional según el estado de la petición
  // ===============================

  // Si los datos están cargando
  if (loading) return <p>Cargando...</p>;

  // Si ocurrió un error al cargar los datos
  if (error) return <p>Error: {error}</p>;

  // Si no se encontró el jugador
  if (!player) return <p>No encontrado</p>;

  // ===============================
  // Renderización principal del componente
  // ===============================
  return (
    <div className="player-detail">
      {/* Mostramos el nombre del jugador */}
      <h2>{player.nombre || player.Nombre}</h2>

      {/* Mostramos la imagen del jugador, si está disponible */}
      {player.imagen && (
        <img 
          src={player.imagen} 
          alt={player.nombre || 'Imagen del jugador'} 
        />
      )}

      {/* Mostramos la posición del jugador */}
      <p>
        <strong>Posición:</strong> {player.posicion || player.Posicion || '—'}
      </p>

      {/* Mostramos la fecha de nacimiento del jugador */}
      <p>
        <strong>Fecha de nacimiento:</strong> {player.nacimiento || player.FechaNacimiento || '—'}
      </p>
    </div>
  );
}
