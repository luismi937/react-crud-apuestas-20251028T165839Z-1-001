// ============================================
// Importaciones de dependencias
// ============================================

// Importamos React y los hooks useEffect y useState
// useState: para manejar el estado local del componente
// useEffect: para ejecutar lógica al montar el componente
import React, { useEffect, useState } from 'react';

// Importamos el objeto 'api' encargado de hacer peticiones HTTP (por ejemplo, Axios)
import api from '../api';

// Importamos Link para la navegación entre páginas sin recargar el sitio
import { Link } from 'react-router-dom';

// ============================================
// Componente: Teams
// Descripción: Muestra una lista de equipos obtenidos desde la API
// con enlaces al detalle de cada equipo.
// ============================================
export default function Teams() {

  // Estado que almacena la lista de equipos obtenidos del backend
  const [teams, setTeams] = useState([]);

  // Estado que indica si los datos están siendo cargados
  const [loading, setLoading] = useState(true);

  // Estado que guarda posibles errores ocurridos durante la petición
  const [error, setError] = useState(null);

  // ============================================
  // useEffect: se ejecuta una sola vez al montar el componente
  // Llama a la API para obtener la lista de equipos
  // ============================================
  useEffect(() => {
    api.get('/Equipos')                    // Petición GET al endpoint de equipos
      .then(res => setTeams(res.data))     // Si tiene éxito, guardamos los equipos en el estado
      .catch(err => setError(err.message)) // Si ocurre un error, guardamos el mensaje
      .finally(() => setLoading(false));   // Terminamos la carga (éxito o error)
  }, []); // [] indica que solo se ejecuta una vez al montar el componente

  // ============================================
  // Renderizado condicional según el estado de la aplicación
  // ============================================

  // Si los datos están cargando
  if (loading) return <p>Cargando equipos...</p>;

  // Si ocurrió un error
  if (error) return <p>Error: {error}</p>;

  // ============================================
  // Renderizado principal del componente
  // ============================================
  return (
    <div>
      {/* Título principal */}
      <h2>Equipos</h2>

      {/* Contenedor principal en formato grid para mostrar los equipos */}
      <div className="grid">
        {/* Recorremos el array de equipos y renderizamos cada uno */}
        {teams.map(t => (
          <div className="card" key={t.id || t.Id || t.IdEquipo}>
            {/* Nombre del equipo (considerando distintas claves posibles según la API) */}
            <h3>{t.nombre || t.Nombre || t.nombreEquipo}</h3>

            {/* Imagen del equipo, si existe */}
            {t.imagen && <img src={t.imagen} alt={t.nombre || 'Imagen del equipo'} />}

            {/* Sección con acciones disponibles (por ahora, solo ver detalle) */}
            <div className="actions">
              {/* Enlace al detalle del equipo */}
              <Link to={`/equipos/${t.id || t.Id || t.IdEquipo}`}>
                Ver detalle
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
