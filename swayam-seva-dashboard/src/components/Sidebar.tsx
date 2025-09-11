'use client';

import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Map,
  Settings,
  BarChart2,
  Building,
  X,
  PanelLeftClose,
  PanelRightClose
} from 'lucide-react';
import Link from 'next/link';
import React from 'react';

// The interface remains the same
interface SidebarProps {
  onClose?: () => void;
  isCollapsed: boolean;
  onCollapseToggle: () => void;
}

export default function Sidebar({ onClose, isCollapsed, onCollapseToggle }: SidebarProps) {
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
    <aside className="relative h-full flex flex-col bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-r dark:border-gray-700">
      
      {/* Desktop Collapse Button - Larger and more prominent */}
      <button
        onClick={onCollapseToggle}
        className="hidden md:flex items-center justify-center absolute -right-4 top-7 h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 z-50"
        aria-label="Toggle sidebar"
      >
        {isCollapsed ? <PanelRightClose size={20} /> : <PanelLeftClose size={20} />}
      </button>

      {/* Header with "Swayam Seva" title and Mobile Close Button */}
      <div className="flex items-center justify-between h-16 px-6 border-b dark:border-gray-700 flex-shrink-0">
          <div className={`font-bold text-2xl transition-all duration-300 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
              Swayam Seva
          </div>
          <div className="flex justify-end md:hidden">
            <button 
              onClick={onClose}
              className="p-1 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
      </div>
      
      <nav className="mt-4 flex-grow px-2">
        <ul>
          {navLinks.map((link) => (
            <li key={link.name} className="mt-2">
              <Link
                href={link.href}
                className={`flex items-center p-3 rounded-lg transition-colors ${isCollapsed ? 'justify-center' : ''} ${
                  pathname === link.href
                    ? 'bg-gray-100 dark:bg-gray-700 font-semibold'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={onClose} 
                title={isCollapsed ? link.name : ''}
              >
                <link.icon className="h-6 w-6 flex-shrink-0" />
                <span className={`ml-4 whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'opacity-0 hidden' : 'opacity-100'}`}>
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

