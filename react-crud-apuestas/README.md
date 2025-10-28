
# React CRUD Apuestas (Teams / Players / Bets)

Proyecto React creado con Create React App que implementa un CRUD para equipos, jugadores y apuestas.
Usa axios para llamadas HTTP y react-router para rutas.

**Cómo usar**
1. Descomprimir el ZIP.
2. `npm install`
3. Crear un archivo `.env` en la raíz con:
   REACT_APP_API_URL=https://apuestas.azurewebsites.net/api
   (o tu URL de API)
4. `npm start`

Endpoints esperados (configurable con REACT_APP_API_URL):
- GET  /Equipos
- GET  /Equipos/:id
- GET  /Equipos/:id/jugadores
- GET  /Jugadores/:id
- GET  /Apuestas
- POST /Apuestas
- DELETE /Apuestas/:id

Ajusta las rutas en `src/api.js` si tu API difiere.
