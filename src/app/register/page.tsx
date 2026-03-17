'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function RegisterPage() {
  const { register, isLoading, error } = useAuth();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await register(form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="premium-card w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center mb-8">สมัครสมาชิก</h1>

        {error ? (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">ชื่อ - นามสกุล</label>
            <input
              type="text"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">เบอร์โทร</label>
            <input
              type="text"
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              className="input-field"
              minLength={6}
              required
            />
          </div>
          <div className="md:col-span-2">
            <button type="submit" disabled={isLoading} className="btn-primary w-full">
              {isLoading ? 'กำลังสมัครสมาชิก...' : 'สร้างบัญชีผู้ใช้'}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          มีบัญชีอยู่แล้ว? <Link href="/login" className="text-indigo-400 hover:text-indigo-300">เข้าสู่ระบบ</Link>
        </p>
      </div>
    </div>
  );
}