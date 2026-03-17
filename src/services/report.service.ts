import api from './api';

export interface ReportSummary {
  totals: {
    revenue: number;
    tickets: number;
    trips: number;
    users: number;
  };
  revenueByTrip: Array<{
    tripId: string;
    revenue: number;
    bookings: number;
    departureTime: string;
    arrivalTime: string;
    busType: string;
  }>;
}

export async function getReportSummary() {
  const response = await api.get<ReportSummary>('/payment/report/summary');
  return response.data;
}