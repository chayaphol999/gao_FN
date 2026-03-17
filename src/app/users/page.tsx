'use client';

import { useUsers } from '@/hooks/useUsers';
import { UserCard } from '@/components/UserCard';
import { Users as UsersIcon, Loader2, AlertCircle } from 'lucide-react';

export default function UserPage() {
  const { users, isLoading, error } = useUsers();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-indigo-500" size={48} />
        <p className="text-gray-400 animate-pulse">Loading active users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-red-500">
        <AlertCircle size={48} />
        <p className="font-semibold">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="btn-primary mt-4"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
            <UsersIcon size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">ข้อมูลผู้ใช้</h1>
            <p className="text-gray-400">แสดงสมาชิกที่ active อยู่ พร้อมชื่อ อีเมล เบอร์โทร และบทบาท ตาม requirement ระบบจัดการผู้ใช้</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {users.length > 0 ? (
            users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))
          ) : (
            <div className="premium-card text-center py-20 text-gray-500">
              <p className="text-lg">No active users found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
