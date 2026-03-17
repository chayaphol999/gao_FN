'use client';

import Link from 'next/link';
import { BusFront, LayoutDashboard, Ticket, User as UserIcon, Users } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <nav className="glass-nav flex items-center justify-between px-8 py-4">
      <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="bg-primary p-2 rounded-lg">
          <BusFront className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-gray-400">
          KornKanok Booking
        </span>
      </Link>
      
      <div className="flex items-center gap-6">
        <Link href="/tickets" className="text-gray-300 hover:text-white transition-colors font-medium flex items-center gap-2">
          <Ticket className="w-4 h-4" />
          My Tickets
        </Link>
        <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors font-medium flex items-center gap-2">
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </Link>
        <Link href="/users" className="text-gray-300 hover:text-white transition-colors font-medium flex items-center gap-2">
          <Users className="w-4 h-4" />
          Users
        </Link>
        {mounted && user ? (
          <div className="flex items-center gap-3">
            <div className="text-sm text-right hidden md:block">
              <p className="font-semibold text-white">{user.name || user.email}</p>
              <p className="text-gray-400">{user.role || 'USER'}</p>
            </div>
            <button onClick={logout} className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-full transition-all border border-red-500/10">
              <span>Logout</span>
            </button>
          </div>
        ) : mounted ? (
          <div className="flex items-center gap-3">
            <Link href="/register" className="text-gray-300 hover:text-white transition-colors font-medium">
              Register
            </Link>
            <Link href="/login" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all border border-white/5">
              <UserIcon className="w-4 h-4" />
              <span>Login</span>
            </Link>
          </div>
        ) : (
          <div className="w-20 h-10"></div>
        )}
      </div>
    </nav>
  );
}
