import axios from "axios";
import type { SeatHeldRequest } from "../Utils/general.types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const api = axios.create({
    baseURL:API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
})

export const heldBooking = async (showId: string, seatData: SeatHeldRequest) => {
    const response = await api.post(`/seats/shows/${showId}/hold`, seatData)
    return response.data
}

export const bookingConfirm = async (bookingId: string) => {
    const response = await api.post(`/seats/bookings/${bookingId}/confirm`)
    return response.data
}

