// Importamos React y los hooks useEffect y useState
import React, { useEffect, useState } from 'react';

// Importamos el objeto 'api' que probablemente tiene configurado Axios o similar para llamadas HTTP
import api from '../api';

// Importamos el componente BetForm que gestiona la creación de apuestas
import BetForm from '../components/BetForm';

// Componente principal que muestra y gestiona la lista de apuestas
export default function Bets(){

  // Estado que guarda las apuestas obtenidas del servidor
  const [bets, setBets] = useState([]);

  // Estado para controlar si se están cargando los datos
  const [loading, setLoading] = useState(true);

  // Estado para manejar posibles errores de carga
  const [error, setError] = useState(null);

  // Función que obtiene las apuestas desde la API
  function fetchBets(){
    setLoading(true); // Mostramos el indicador de carga
    api.get('/Apuestas') // Llamada GET al endpoint de apuestas
      .then(r => setBets(r.data)) // Guardamos los datos recibidos
      .catch(e => setError(e.message)) // Si ocurre un error, lo guardamos
      .finally(()=> setLoading(false)); // Terminamos la carga (éxito o error)
  }

  // useEffect ejecuta fetchBets al montar el componente
  useEffect(()=> { fetchBets(); }, []);

  // Función que maneja la creación de una nueva apuesta
  function handleCreate(bet){
    api.post('/Apuestas', bet) // Enviamos la nueva apuesta a la API
      .then(()=> fetchBets()) // Si todo va bien, recargamos la lista
      .catch(e => alert('Error: ' + e.message)); // Mostramos el error si ocurre
  }

  // Función que maneja la eliminación de una apuesta por ID
  function handleDelete(id){
    if(!window.confirm('Eliminar apuesta?')) return; // Confirmación del usuario
    api.delete(`/Apuestas/${id}`) // Llamada DELETE a la API
      .then(()=> fetchBets()) // Si se elimina correctamente, recargamos la lista
      .catch(e => alert('Error: ' + e.message)); // Mostramos el error si ocurre
  }

  // Renderizado del componente
  return (
    <div>
      <h2>Apuestas</h2>

      {/* Formulario para crear nuevas apuestas */}
      <BetForm onCreate={handleCreate} />

      {/* Indicadores de carga y error */}
      {loading && <p>Cargando...</p>}
      {error && <p>Error: {error}</p>}

      {/* Tabla que muestra las apuestas */}
      <table className="table">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Resultado</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {/* Recorremos el array de apuestas y las mostramos */}
          {bets.map(b => (
            <tr key={b.id || b.IdApuesta || b.Id}>
              <td>{b.usuario || b.Usuario}</td>
              <td>{b.resultado || b.Resultado}</td>
              <td>{b.fecha || b.Fecha}</td>
              <td>
                {/* Botón para eliminar la apuesta */}
                <button onClick={()=> handleDelete(b.id || b.IdApuesta || b.Id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
