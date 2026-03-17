'use client';

interface UserCardProps {
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    role?: string;
    active: boolean;
  };
}

export function UserCard({ user }: UserCardProps) {
  return (
    <div className="premium-card transition-all hover:scale-[1.02]">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 font-bold">
          {user.name?.charAt(0) || user.email.charAt(0)}
        </div>
        <div>
          <h3 className="font-semibold text-lg">{user.name || 'Anonymous'}</h3>
          <p className="text-sm text-gray-400">{user.email}</p>
          <p className="text-sm text-gray-500">{user.phone || 'No phone number'}</p>
        </div>
        <div className="ml-auto">
          <span className="px-2 py-1 bg-indigo-500/10 text-indigo-300 text-xs rounded-full border border-indigo-500/20 mr-2">
            {user.role || 'USER'}
          </span>
          <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs rounded-full border border-emerald-500/20">
            {user.active ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>
    </div>
  );
}
