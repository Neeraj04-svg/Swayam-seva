'use client';

import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Map,
  Settings,
  ChevronsLeft,
  BarChart2, // 1. Import new icon
  Building,   // 2. Import new icon
} from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();

  // 3. Update the links array
  const navLinks = [
    { name: 'Overview', href: '/', icon: LayoutDashboard }, // Renamed
    { name: 'Reports', href: '/reports', icon: FileText },
    { name: 'Analytics', href: '/analytics', icon: BarChart2 }, // Added
    { name: 'Departments', href: '/departments', icon: Building }, // Added
    { name: 'Live Map', href: '/map', icon: Map },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={`relative bg-white text-gray-700 shadow-xl transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-4">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <span className={`text-2xl font-bold ${isCollapsed ? 'hidden' : 'inline'}`}>
            Swayam Seva
          </span>
        </div>
      </div>

      <nav className="mt-8">
        <ul>
          {navLinks.map((link) => (
            <li key={link.name} className="mt-2">
              <Link
                href={link.href}
                className={`flex items-center p-4 rounded-lg mx-2 transition-colors ${
                  isCollapsed ? 'justify-center' : ''
                } ${
                  pathname === link.href
                    ? 'bg-gray-100 font-bold'
                    : 'hover:bg-gray-100'
                }`}
              >
                <link.icon className="h-6 w-6 flex-shrink-0" />
                <span className={`ml-4 ${isCollapsed ? 'hidden' : 'inline'}`}>
                  {link.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Collapse Button */}
      <div className="absolute bottom-4 right-[-12px]">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="bg-white p-1.5 rounded-full border shadow-md hover:bg-gray-100"
        >
          <ChevronsLeft
            className={`transition-transform duration-300 ${
              isCollapsed ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>
    </aside>
  );
}