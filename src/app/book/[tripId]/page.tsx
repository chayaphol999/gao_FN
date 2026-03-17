'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { format } from 'date-fns';
import { CreditCard, BusFront, ShieldCheck } from 'lucide-react';
import { getTrip, Trip } from '@/services/trip.service';
import { bookTrip } from '@/services/ticket.service';

function buildSeats(capacity: number) {
  const seats: string[] = [];
  const rows = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  for (let index = 0; index < capacity; index += 1) {
    const row = rows[Math.floor(index / 4)];
    const seatNumber = (index % 4) + 1;
    seats.push(`${row}${seatNumber}`);
  }

  return seats;
}

export default function CheckoutPage({ params }: { params: Promise<{ tripId: string }> }) {
  const router = useRouter();
  const { tripId } = React.use(params);
  const { user, isAuthenticated, isHydrated } = useAuth();
  
  const [trip, setTrip] = useState<Trip | null>(null);
  const [seat, setSeat] = useState('A1');
  const [paymentMethod, setPaymentMethod] = useState('Mobile Banking');
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (!isAuthenticated) {
      router.push(`/login?redirect=/book/${tripId}`);
      return;
    }

    getTrip(tripId)
      .then((data) => {
        setTrip(data);
        const firstSeat = buildSeats(data.seatCapacity).find(
          (seatOption) => !data.bookedSeats.includes(seatOption),
        );
        if (firstSeat) {
          setSeat(firstSeat);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [tripId, isAuthenticated, isHydrated, router]);

  const handlePayment = async () => {
    if (!trip) {
      return;
    }

    setProcessing(true);
    try {
      await bookTrip({
        tripId: trip.id,
        seatNumber: seat,
        paymentMethod,
        paymentStatus: 'SUCCESS',
      });

      router.push('/tickets?success=true');
    } catch (err) {
      console.error(err);
      alert('จองตั๋วไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
      setProcessing(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-slate-900 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div></div>;
  if (!trip) return <div className="min-h-screen bg-slate-900 text-white pt-24 text-center">Trip not found</div>;

  const seatOptions = buildSeats(trip.seatCapacity);

  return (
    <div className="min-h-screen bg-slate-900 text-white pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-extrabold mb-8 flex items-center gap-3">
            <CreditCard className="text-indigo-400 w-8 h-8" />
            ยืนยันการจองตั๋ว
          </h1>

          <div className="premium-card mb-6">
            <h2 className="text-xl font-bold mb-4 border-b border-slate-700 pb-2">ข้อมูลผู้โดยสาร</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1">ชื่อ</label>
                <input type="text" className="input-field bg-slate-800" value={user?.name || ''} readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1">Email</label>
                <input type="email" className="input-field bg-slate-800" value={user?.email || ''} readOnly />
              </div>
            </div>
            <div className="mt-4">
              <label className="text-sm text-gray-400 block mb-1">เลือกที่นั่ง</label>
              <select 
                className="input-field bg-slate-800 cursor-pointer"
                value={seat}
                onChange={(e) => setSeat(e.target.value)}
              >
                {seatOptions.map((seatOption) => {
                  const isBooked = trip.bookedSeats.includes(seatOption);

                  return (
                    <option key={seatOption} value={seatOption} disabled={isBooked}>
                      {seatOption} {isBooked ? '(Booked)' : '(Available)'}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="premium-card">
            <h2 className="text-xl font-bold mb-4 border-b border-slate-700 pb-2">วิธีการชำระเงิน</h2>
            
            <button type="button" onClick={() => setPaymentMethod('Credit Card')} className={`w-full border rounded-xl p-4 flex items-center gap-4 cursor-pointer mb-4 text-left ${paymentMethod === 'Credit Card' ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700 bg-slate-800/50 hover:border-slate-500'}`}>
              <div className={`w-6 h-6 rounded-full bg-slate-900 ${paymentMethod === 'Credit Card' ? 'border-4 border-indigo-500' : 'border border-gray-500'}`}></div>
              <div>
                <p className="font-semibold">Credit/Debit Card</p>
                <p className="text-sm text-gray-400">Visa, Mastercard, JCB</p>
              </div>
            </button>
            
            <button type="button" onClick={() => setPaymentMethod('Mobile Banking')} className={`w-full border rounded-xl p-4 flex items-center gap-4 cursor-pointer mb-6 text-left ${paymentMethod === 'Mobile Banking' ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700 bg-slate-800/50 hover:border-slate-500'}`}>
              <div className={`w-6 h-6 rounded-full bg-slate-900 ${paymentMethod === 'Mobile Banking' ? 'border-4 border-indigo-500' : 'border border-gray-500'}`}></div>
              <div>
                <p className="font-semibold">Mobile Banking (QR PromptPay)</p>
                <p className="text-sm text-gray-400">Scan to pay directly</p>
              </div>
            </button>

            <button 
              onClick={handlePayment}
              disabled={processing}
              className="btn-primary w-full h-14 text-lg flex items-center justify-center gap-2"
            >
              {processing ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" /> 
                  ชำระเงิน ฿{trip.price}
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3" /> ระบบจะบันทึกตั๋วและการชำระเงินพร้อมกันทันที
            </p>
          </div>
        </div>

        <div>
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">สรุปการจอง</h2>
            
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-700 border-dashed">
              <div className="bg-slate-700 p-3 rounded-xl">
                <BusFront className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <p className="font-semibold">เที่ยวรถหมายเลข {trip.id.slice(0, 8)}</p>
                <p className="text-sm text-gray-400 capitalize">{trip.bus.type}</p>
              </div>
            </div>

            <div className="space-y-4 mb-6 pb-6 border-b border-slate-700 border-dashed">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">วันที่</span>
                <span className="font-medium">{format(new Date(trip.departureTime), 'dd MMM yyyy')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">เวลา</span>
                <span className="font-medium">
                  {format(new Date(trip.departureTime), 'HH:mm')} - {format(new Date(trip.arrivalTime), 'HH:mm')}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">ที่นั่ง</span>
                <span className="font-medium text-amber-400">{seat}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">ที่นั่งว่างคงเหลือ</span>
                <span className="font-medium text-cyan-300">{trip.availableSeats}</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">ราคาตั๋ว</span>
                <span>฿{trip.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">ช่องทางชำระเงิน</span>
                <span className="text-emerald-400">{paymentMethod}</span>
              </div>
            </div>

            <div className="flex justify-between items-end pt-4 border-t border-slate-700">
              <span className="text-gray-300 font-medium">ยอดรวม</span>
              <span className="text-3xl font-bold text-indigo-400">฿{trip.price}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
