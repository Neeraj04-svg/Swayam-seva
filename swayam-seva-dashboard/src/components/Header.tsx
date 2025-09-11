'use client';

import { useAuth } from '@/context/AuthContext';
import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';

export default function Header() {
  const { logout } = useAuth();

  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b dark:border-gray-700 sticky top-0 z-30">
      <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-white">
        Swayam Seva
      </Link>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <button
          onClick={logout}
          className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}