import axios from 'axios';

// Instancia única de Axios: URL base y cabeceras comunes en un solo lugar.
const cliente = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://onrender.com',
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000, // 60s para darle tiempo a Render de despertar si estaba dormido
});

// Interceptor de petición: agrega el token JWT si hay sesión iniciada.
cliente.interceptors.request.use((config) => {
  const token = localStorage.getItem('agroturno_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Convierte cualquier error HTTP en un mensaje legible para la interfaz.
export function mensajeDeError(err) {
  const errorMsg = err.response?.data?.error;
  if (typeof errorMsg === 'string') return errorMsg;
  return err.response?.data?.message || 'No fue posible conectar con el servidor';
}

export default cliente;
