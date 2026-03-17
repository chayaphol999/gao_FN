'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Search, ArrowRight, BusFront, Users, Wallet } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';
import { getTrips, Trip } from '@/services/trip.service';

export default function Home() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [travelDate, setTravelDate] = useState(() => new Date().toISOString().slice(0, 10));

  const loadTrips = async (date: string) => {
    setLoading(true);
    try {
      const data = await getTrips(date);
      setTrips(data);
    } catch (err) {
      console.error('Failed to fetch trips', err);
      setTrips([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTrips(travelDate);
  }, [travelDate]);

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-20">
      <div className="relative h-[500px] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-b from-blue-900/30 via-slate-900/80 to-slate-900 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop" 
            alt="Bus Journey" 
            className="w-full h-full object-cover opacity-40 blur-sm"
          />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-white to-gray-400">
            ระบบจองตั๋วรถ
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            ค้นหาเที่ยวรถ เลือกที่นั่ง ชำระเงิน และติดตามตั๋วของคุณได้ในที่เดียว ตามขอบเขตงานในเอกสารระบบจองตั๋วรถ
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-30 -mt-20">
        <div className="premium-card mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  className="input-field pl-10 h-12"
                  value={travelDate}
                  onChange={(event) => setTravelDate(event.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-4">
                <p className="text-sm text-gray-400">เที่ยวรถ</p>
                <p className="text-2xl font-bold">{trips.length}</p>
              </div>
              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-4">
                <p className="text-sm text-gray-400">ที่นั่งว่างรวม</p>
                <p className="text-2xl font-bold">
                  {trips.reduce((sum, trip) => sum + trip.availableSeats, 0)}
                </p>
              </div>
            </div>
            <button onClick={() => void loadTrips(travelDate)} className="btn-primary h-12 flex items-center justify-center gap-2 w-full text-lg shadow-lg shadow-indigo-500/30">
              <Search className="w-5 h-5" />
              ค้นหาเที่ยวรถ
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">เที่ยวรถประจำวันที่ {format(new Date(travelDate), 'dd/MM/yyyy')}</h2>
          <div className="text-sm text-gray-400 badge bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            {trips.length} เที่ยว
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : trips.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {trips.map((trip) => (
              <div key={trip.id} className="bg-slate-800/50 hover:bg-slate-800/80 transition-colors border border-slate-700 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between group">
                <div className="flex items-center gap-8 w-full md:w-auto">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {format(new Date(trip.departureTime), 'HH:mm')}
                    </p>
                    <p className="text-sm text-gray-400">ออกเดินทาง</p>
                  </div>
                  
                  <div className="flex-1 min-w-[150px] relative px-4 flex flex-col items-center justify-center">
                    <div className="w-full h-px border-t border-dashed border-gray-600 my-2" />
                    <ArrowRight className="absolute text-gray-500 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5" />
                    <span className="text-xs bg-slate-800 px-2 rounded-full absolute -top-1 text-gray-400 border border-slate-700">
                      {Math.round((new Date(trip.arrivalTime).getTime() - new Date(trip.departureTime).getTime()) / 3600000)}h
                    </span>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">
                      {format(new Date(trip.arrivalTime), 'HH:mm')}
                    </p>
                    <p className="text-sm text-gray-400">ถึง</p>
                  </div>
                </div>

                <div className="mt-6 md:mt-0 flex w-full md:w-auto items-center justify-between md:justify-end gap-8 bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                  <div className="text-left md:text-right">
                    <p className="text-sm text-gray-400">ประเภทรถ</p>
                    <p className="font-medium text-amber-400 capitalize flex items-center gap-1">
                      {trip.bus?.type}
                    </p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                      <Users className="w-4 h-4" /> ที่นั่งว่าง
                    </p>
                    <p className="font-medium text-cyan-300">{trip.availableSeats}/{trip.seatCapacity}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400 flex items-center justify-end gap-1"><Wallet className="w-4 h-4" /> ราคา</p>
                    <p className="text-2xl font-bold text-emerald-400">฿{trip.price}</p>
                  </div>
                  {trip.availableSeats > 0 ? (
                    <Link href={`/book/${trip.id}`} className="bg-white text-slate-900 hover:bg-indigo-50 font-bold py-3 px-8 rounded-lg shadow-lg shadow-white/10 hover:shadow-white/20 transition-all active:scale-95 text-center">
                      จองตั๋ว
                    </Link>
                  ) : (
                    <span className="bg-slate-700 text-gray-300 font-bold py-3 px-8 rounded-lg text-center">
                      เต็มแล้ว
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-800/30 rounded-2xl border border-slate-700 border-dashed">
            <BusFront className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-xl text-gray-400">ไม่พบเที่ยวรถในวันที่เลือก</p>
          </div>
        )}
      </div>
    </div>
  );
}
