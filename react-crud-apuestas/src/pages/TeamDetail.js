// ============================================
// Importaciones de dependencias y utilidades
// ============================================

// Importamos React y los hooks useEffect y useState para manejar estados y efectos secundarios
import React, { useEffect, useState } from 'react';

// Importamos:
// - useParams: para obtener parámetros dinámicos de la URL (por ejemplo, el ID del equipo)
// - Link: para crear enlaces de navegación
// - useNavigate: para redirigir al usuario de forma programática
import { useParams, Link, useNavigate } from 'react-router-dom';

// Importamos el objeto 'api', que contiene la configuración de peticiones HTTP (por ejemplo, Axios)
import api from '../api';

// ============================================
// Componente: TeamDetail
// Descripción: Muestra la información detallada de un equipo específico,
// obtenida desde la API según el ID indicado en la URL.
// ============================================
export default function TeamDetail() {

  // Obtenemos el parámetro 'id' desde la URL (ejemplo: /equipos/3 → id = 3)
  const { id } = useParams();

  // Estado para guardar los datos del equipo (nombre, descripción, imagen, etc.)
  const [team, setTeam] = useState(null);

  // Estado para indicar si los datos están siendo cargados
  const [loading, setLoading] = useState(true);

  // Estado para almacenar errores ocurridos durante la carga de datos
  const [error, setError] = useState(null);

  // Hook de React Router para redirigir al usuario de forma programática
  const navigate = useNavigate();

  // ============================================
  // useEffect: se ejecuta al montar el componente o cuando cambia el 'id'
  // Su propósito es obtener la información del equipo desde la API.
  // ============================================
  useEffect(() => {
    api.get(`/Equipos/${id}`) // Realizamos una petición GET al endpoint del equipo
      .then(response => setTeam(response.data))   // Si la petición es exitosa, guardamos los datos del equipo
      .catch(err => setError(err.message))        // Si ocurre un error, lo almacenamos
      .finally(() => setLoading(false));          // Al finalizar (éxito o error), detenemos el estado de carga
  }, [id]); // Dependencia: se ejecuta de nuevo si el ID cambia

  // ============================================
  // Renderizado condicional: se muestra contenido diferente
  // según el estado de carga, error o disponibilidad de datos.
  // ============================================

  // Mientras los datos están cargando
  if (loading) return <p>Cargando...</p>;

  // Si ocurre un error en la carga de datos
  if (error) return <p>Error: {error}</p>;

  // Si no se encuentra el equipo o la respuesta está vacía
  if (!team) return <p>No se encontró el equipo</p>;

  // Obtenemos el ID del equipo (dependiendo de cómo venga del backend)
  const teamId = team.id || team.Id || id;

  // ============================================
  // Renderizado principal: muestra los datos del equipo
  // ============================================
  return (
    <div>
      {/* Nombre del equipo */}
      <h2>{team.nombre || team.Nombre}</h2>

      {/* Descripción del equipo (si existe) */}
      {team.descripcion && <p>{team.descripcion}</p>}

      {/* Sección con detalles del equipo */}
      <div className="detail">
        
        {/* Imagen del equipo */}
        <img 
          src={team.imagen} 
          alt={team.nombre || 'Imagen del equipo'} 
        />

        <div>
          {/* Año de fundación del equipo */}
          <p>
            <strong>Fundado:</strong> {team.fundacion || team.fundado || '—'}
          </p>

          {/* Botón para navegar a la página de jugadores del equipo */}
          <button onClick={() => navigate(`/equipos/${teamId}/jugadores`)}>
            Ver jugadores
          </button>

          {/* Alternativa con enlace (en lugar de usar navigate): */}
          {/* <Link to={`/equipos/${teamId}/jugadores`}>Ver jugadores</Link> */}
        </div>
      </div>
    </div>
  );
}
