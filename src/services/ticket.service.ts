import api from './api';

export interface TicketPayment {
  id: string;
  amount: string;
  method: string;
  status: 'SUCCESS' | 'PENDING';
  paymentDate: string;
}

export interface TicketRecord {
  id: string;
  bookingDate: string;
  seatNumber: string;
  trip: {
    id: string;
    price: string;
    departureTime: string;
    arrivalTime: string;
    bus: {
      id: string;
      type: string;
    };
  };
  payments: TicketPayment[];
}

export interface BookTripPayload {
  tripId: string;
  seatNumber: string;
  paymentMethod: string;
  paymentStatus: 'SUCCESS' | 'PENDING';
}

export async function bookTrip(payload: BookTripPayload) {
  const response = await api.post<TicketRecord>('/ticket/book', payload);
  return response.data;
}

export async function getMyTickets() {
  const response = await api.get<TicketRecord[]>('/ticket/my');
  return response.data;
}