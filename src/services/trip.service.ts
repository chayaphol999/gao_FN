import api from './api';

export interface Trip {
  id: string;
  price: string;
  departureTime: string;
  arrivalTime: string;
  seatCapacity: number;
  availableSeats: number;
  bookedSeats: string[];
  bus: {
    id: string;
    type: string;
  };
}

export async function getTrips(date?: string) {
  const response = await api.get<Trip[]>('/trip', {
    params: date ? { date } : undefined,
  });
  return response.data;
}

export async function getTrip(id: string) {
  const response = await api.get<Trip>(`/trip/${id}`);
  return response.data;
}