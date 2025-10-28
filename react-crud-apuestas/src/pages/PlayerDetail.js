// Importamos React y los hooks useEffect y useState
import React, { useEffect, useState } from 'react';

// Importamos useParams para obtener parámetros de la URL (por ejemplo, el ID del jugador)
import { useParams } from 'react-router-dom';

// Importamos el objeto 'api', que gestiona las llamadas HTTP (como Axios)
import api from '../api';

// Componente que muestra los detalles de un jugador específico
export default function PlayerDetail(){

  // Obtenemos el parámetro 'id' de la URL (por ejemplo: /jugadores/3)
  const { id } = useParams();

  // Estado que almacena los datos del jugador
  const [player, setPlayer] = useState(null);

  // Estado para controlar si se están cargando los datos
  const [loading, setLoading] = useState(true);

  // Estado para guardar un posible mensaje de error
  const [error, setError] = useState(null);

  // useEffect se ejecuta cada vez que cambia el 'id'
  useEffect(()=> {
    // Llamada a la API para obtener los detalles del jugador según su ID
    api.get(`/Jugadores/${id}`)
      .then(r => setPlayer(r.data))     // Guardamos los datos recibidos en el estado
      .catch(e => setError(e.message))  // Si hay error, lo guardamos
      .finally(()=> setLoading(false)); // Cuando termina (éxito o error), quitamos el indicador de carga
  }, [id]); // Dependencia: se ejecuta cada vez que cambia el id del jugador

  // Si los datos aún se están cargando, mostramos un mensaje
  if(loading) return <p>Cargando...</p>;

  // Si ocurrió un error, lo mostramos
  if(error) return <p>Error: {error}</p>;

  // Si no se encuentra el jugador, mostramos un mensaje
  if(!player) return <p>No encontrado</p>;

  // Renderizamos los detalles del jugador
  return (
    <div className="player-detail">
      {/* Nombre del jugador */}
      <h2>{player.nombre || player.Nombre}</h2>

      {/* Imagen del jugador (si existe en los datos) */}
      {player.imagen && <img src={player.imagen} alt={player.nombre} />}

      {/* Posición del jugador */}
      <p>
        <strong>Posición:</strong> {player.posicion || player.Posicion || '—'}
      </p>

      {/* Fecha de nacimiento del jugador */}
      <p>
        <strong>Fecha de nacimiento:</strong> {player.nacimiento || player.FechaNacimiento || '—'}
      </p>
    </div>
  );
}
