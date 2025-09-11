'use client';

import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Map,
  Settings,
  BarChart2,
  Building,
} from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function Sidebar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Overview', href: '/', icon: LayoutDashboard },
    { name: 'Reports', href: '/reports', icon: FileText },
    { name: 'Analytics', href: '/analytics', icon: BarChart2 },
    { name: 'Departments', href: '/departments', icon: Building },
    { name: 'Live Map', href: '/map', icon: Map },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-xl h-full flex flex-col border-r dark:border-gray-700">
      {/* The site title and theme toggle have been removed from here */}
      <nav className="mt-4 flex-grow">
        <ul>
          {navLinks.map((link) => (
            <li key={link.name} className="mt-2">
              <Link
                href={link.href}
                className={`flex items-center p-4 rounded-lg mx-2 transition-colors ${
                  pathname === link.href
                    ? 'bg-gray-100 dark:bg-gray-700 font-bold'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <link.icon className="h-6 w-6 flex-shrink-0" />
                <span className="ml-4">
                  {link.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}