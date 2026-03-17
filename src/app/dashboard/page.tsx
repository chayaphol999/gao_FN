'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Shield, LogOut, User as UserIcon, LayoutDashboard, BusFront, Wallet, Ticket as TicketIcon } from 'lucide-react';
import { getReportSummary, ReportSummary } from '@/services/report.service';
import { format } from 'date-fns';

export default function Dashboard() {
  const { user, logout, isHydrated } = useAuth();
  const [summary, setSummary] = useState<ReportSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReportSummary()
      .then(setSummary)
      .finally(() => setLoading(false));
  }, []);

  const canViewSummary = user?.role === 'ADMIN' || user?.role === 'MANAGER';

  return (
    <div className="min-h-screen bg-[#0f172a]">
      <nav className="glass-nav h-16 flex items-center justify-between px-8">
        <div className="flex items-center gap-2 font-bold text-xl text-indigo-400">
          <Shield size={24} />
          <span>SecurePortal</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <UserIcon size={18} />
            <span>{user?.name || user?.email || 'Guest'}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <main className="p-8 max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400">สรุปรายได้ จำนวนตั๋ว และสถิติเที่ยวรถตาม requirement ฝั่งผู้ดูแลและผู้บริหาร</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="premium-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Revenue</h3>
              <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400">
                <Wallet size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold">฿{summary?.totals.revenue ?? 0}</p>
            <p className="text-sm text-indigo-400 mt-2">รายได้จากการชำระเงินสำเร็จ</p>
          </div>

          <div className="premium-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Tickets</h3>
              <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-400">
                <TicketIcon size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold">{summary?.totals.tickets ?? 0}</p>
            <p className="text-sm text-cyan-400 mt-2">จำนวนการจองทั้งหมด</p>
          </div>

          <div className="premium-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Trips</h3>
              <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400">
                <BusFront size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold">{summary?.totals.trips ?? 0}</p>
            <p className="text-sm text-emerald-400 mt-2">เที่ยวรถที่เปิดให้จอง</p>
          </div>
        </div>

        <div className="premium-card mt-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">รายงานเที่ยวรถ</h2>
              <p className="text-gray-400">ตารางสรุปรายได้และจำนวนการจองรายเที่ยวรถ</p>
            </div>
            <div className="text-sm text-gray-400">ผู้ใช้ทั้งหมด {summary?.totals.users ?? 0} คน</div>
          </div>


          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-700 text-gray-400 text-sm">
                  <th className="py-3 pr-4">Trip</th>
                  <th className="py-3 pr-4">Departure</th>
                  <th className="py-3 pr-4">Bus</th>
                  <th className="py-3 pr-4">Bookings</th>
                  <th className="py-3">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {summary?.revenueByTrip.length ? (
                  summary.revenueByTrip.map((item) => (
                    <tr key={item.tripId} className="border-b border-slate-800">
                      <td className="py-4 pr-4 font-medium">{item.tripId.slice(0, 8)}</td>
                      <td className="py-4 pr-4">{format(new Date(item.departureTime), 'dd/MM/yyyy HH:mm')}</td>
                      <td className="py-4 pr-4">{item.busType}</td>
                      <td className="py-4 pr-4">{item.bookings}</td>
                      <td className="py-4 font-semibold text-emerald-400">฿{item.revenue}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">ยังไม่มีรายการชำระเงินสำเร็จ</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
