import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:4000/api',
  timeout: 10000
})

export function getErrorMessage(error) {
  return error.response?.data?.message ||
    (error.response ? 'Layanan mengembalikan kesalahan.' : 'API tidak dapat dijangkau. Periksa server Modul 7.')
}
