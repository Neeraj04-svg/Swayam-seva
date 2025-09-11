'use client';

import { useAuth } from '@/context/AuthContext';
import { LogOut } from 'lucide-react';

export default function LogoutButton() {
    const { logout } = useAuth();
    
    return (
        <button
          onClick={logout}
          className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
    );
}