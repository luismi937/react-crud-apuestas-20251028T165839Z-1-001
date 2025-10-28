// Importamos React y el hook useState
import React, { useState } from 'react';

// Componente BetForm recibe una función onCreate como prop desde el componente padre
export default function BetForm({ onCreate }){

  // Estados locales para controlar los campos del formulario
  const [usuario, setUsuario] = useState('');      // Nombre del usuario
  const [resultado, setResultado] = useState('');  // Resultado de la apuesta (ej. "2-1")
  const [fecha, setFecha] = useState('');          // Fecha de la apuesta

  // Función que se ejecuta al enviar el formulario
  function submit(e){
    e.preventDefault(); // Evitamos el comportamiento por defecto del formulario (recargar la página)

    // Validamos que todos los campos estén completos
    if(!usuario || !resultado || !fecha) { 
      alert('Rellena todos los campos'); 
      return; // Si falta alguno, detenemos la ejecución
    }

    // Creamos un objeto con los datos de la apuesta
    const payload = { 
      idApuesta: 0,  // Se asigna 0 porque el ID lo genera el backend
      usuario, 
      resultado, 
      fecha 
    };

    // Llamamos a la función onCreate pasada desde el componente padre
    onCreate(payload);

    // Reiniciamos los campos del formulario
    setUsuario(''); 
    setResultado(''); 
    setFecha('');
  }

  // Renderizado del formulario
  return (
    <form onSubmit={submit} className="bet-form">
      <h3>Nueva apuesta</h3>

      {/* Campo para el nombre del usuario */}
      <input 
        placeholder="Usuario" 
        value={usuario} 
        onChange={e => setUsuario(e.target.value)} 
      />

      {/* Campo para el resultado de la apuesta */}
      <input 
        placeholder="Resultado (Ej: 2-1)" 
        value={resultado} 
        onChange={e => setResultado(e.target.value)} 
      />

      {/* Campo para la fecha de la apuesta */}
      <input 
        placeholder="Fecha (DD/MM/YYYY)" 
        value={fecha} 
        onChange={e => setFecha(e.target.value)} 
      />

      {/* Botón para enviar el formulario */}
      <button type="submit">Guardar apuesta</button>
    </form>
  );
}
