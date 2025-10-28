import axios from 'axios';

const baseURL = process.env.REACT_APP_API_URL || 'https://apuestas.azurewebsites.net/api';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' }
});

export default api;
