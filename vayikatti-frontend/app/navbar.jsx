"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, User } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  // Logic to apply the orange underline based on the current URL
  const getLinkClass = (path) => {
    const base = "transition-all pb-1 border-b-2 font-black uppercase tracking-[0.2em] text-[11px]";
    const active = "text-slate-900 border-orange-500";
    const inactive = "text-slate-400 border-transparent hover:text-slate-900 hover:border-slate-200";
    return `${base} ${pathname === path ? active : inactive}`;
  };

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-serif font-bold text-[#004d4d] italic">
          Vayikatti
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className={getLinkClass('/')}>
            Home
          </Link>
          <Link href="/explore" className={getLinkClass('/explore')}>
            Explore
          </Link>
          <Link href="/messages" className={getLinkClass('/messages')}>
            Messages
          </Link>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-6 text-slate-800">
          <button className="relative hover:text-orange-500 transition-colors">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-white"></span>
          </button>
          
          <Link href="/profile" className="hover:scale-110 transition-transform">
            <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 overflow-hidden shadow-sm">
              <User size={18} className="text-slate-500" />
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}