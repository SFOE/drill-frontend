import axios from 'axios'

/**
 * Axios instance for the drill backend API.
 * Base URL comes from VITE_BACKEND_URL env variable.
 */
export const backendHttp = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  // Must exceed the backend's worst case (geo.admin.ch lookup + cantonal
  // geoservice call). If the frontend gives up first, a cantonal geoservice
  // failure (98, with cantonal links) is shown as an application error (99).
  // Kept below the ~30 s API Gateway integration limit.
  timeout: 29000,
})

/**
 * Axios instance for the geo.admin.ch APIs (search, identify, etc.).
 */
export const geoAdminHttp = axios.create({
  baseURL: 'https://api3.geo.admin.ch',
  timeout: 10000,
})
