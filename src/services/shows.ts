import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const api = axios.create({
  baseURL: API_BASE_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllShows = async () => {
  const response = await api.get("/shows")
  return response.data
}

export const getShowById = async (showId: string) => {
  const response = await api.get(`/shows/${showId}`)
  return response.data
}

export const getSeatsOfShow = async (showId: string) => {
  const response = await api.get(`/shows/${showId}/seats`)
  return response.data
}

export default api;
