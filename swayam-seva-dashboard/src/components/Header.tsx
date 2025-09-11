'use client';

import { useAuth } from '@/context/AuthContext';
import { LogOut, Menu } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
    onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { logout } = useAuth();

  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b dark:border-gray-700 sticky top-0 z-20">
      {/* Left side: Contains the hamburger menu for mobile */}
      <div className="flex items-center">
        <button
          onClick={onMenuClick}
          className="md:hidden mr-3 p-1 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
        {/* The "Swayam Seva" Link component has been removed from here */}
      </div>
      
      {/* Right side: Contains theme toggle and logout button */}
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

