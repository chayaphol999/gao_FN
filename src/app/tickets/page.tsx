'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { format } from 'date-fns';
import { Ticket, BusFront, CreditCard, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { getMyTickets, TicketRecord } from '@/services/ticket.service';

export default function MyTickets() {
  const { user, isAuthenticated, isHydrated } = useAuth();
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    getMyTickets()
      .then(setTickets)
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [isAuthenticated, isHydrated]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 text-white pt-24 px-6 text-center">
        <h1 className="text-3xl font-bold mb-4">My Tickets</h1>
        <p className="text-gray-400">Please login to view your tickets.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 flex items-center gap-3">
          <Ticket className="text-indigo-400 w-8 h-8" />
          My Tickets
        </h1>

        {tickets.length === 0 ? (
          <div className="premium-card text-center py-16">
            <BusFront className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-xl text-gray-400 mb-6">You haven&apos;t booked any trips yet.</p>
            <Link href="/" className="btn-primary inline-flex">Search Trips</Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {tickets.map((ticket: any) => (
              
              <div key={ticket.id} className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex flex-col md:flex-row shadow-xl">
                <div className="p-6 md:p-8 flex-1 border-b md:border-b-0 md:border-r border-slate-700 border-dashed">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-sm text-indigo-400 font-semibold uppercase tracking-wider mb-1">
                        {format(new Date(ticket.trip.departureTime), 'MMM dd, yyyy')}
                      </p>
                      <h3 className="text-2xl font-bold">เที่ยวรถ {ticket.trip.id.slice(0, 8)}</h3>
                    </div>
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Confirmed
                    </span>
                  </div>

                  <div className="flex items-center gap-8">
                    <div>
                      <p className="text-xl font-bold">{format(new Date(ticket.trip.departureTime), 'HH:mm')}</p>
                      <p className="text-sm text-gray-400">Departure</p>
                    </div>
                    <div className="text-gray-500">-----</div>
                    <div>
                      <p className="text-xl font-bold">{format(new Date(ticket.trip.arrivalTime), 'HH:mm')}</p>
                      <p className="text-sm text-gray-400">Arrival</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 bg-slate-800/50 min-w-[250px] flex flex-col justify-center">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Passenger</span>
                      <span className="font-medium text-right">{user.name || user.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Seat</span>
                      <span className="font-bold text-amber-400 text-lg">{ticket.seatNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Class</span>
                      <span className="font-medium capitalize">{ticket.trip.bus.type}</span>
                    </div>
                    <div className="pt-4 mt-2 border-t border-slate-700 flex justify-between items-center">
                      <span className="text-gray-400 flex items-center gap-1">
                        <CreditCard className="w-4 h-4" /> {ticket.payments[0]?.status || 'PENDING'}
                      </span>
                      <span className="text-2xl font-bold text-indigo-400">฿{ticket.payments[0]?.amount || ticket.trip.price}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>วิธีชำระเงิน</span>
                      <span>{ticket.payments[0]?.method || '-'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
