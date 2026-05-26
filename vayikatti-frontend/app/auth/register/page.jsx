"use client";
import Link from 'next/link';
import { Mail, Lock, User, MapPin, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  return (
    <>
      <div className="flex bg-white/10 rounded-xl p-1 mb-8 border border-white/10">
        <Link href="/auth/login" className="flex-1 py-2.5 rounded-lg text-sm font-bold text-white/60 hover:text-white text-center">Login</Link>
        <div className="flex-1 py-2.5 rounded-lg text-sm font-bold bg-[#004d4d] text-white text-center shadow-lg">Register</div>
      </div>

      <form className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
              <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-white/40" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest ml-1">Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
              <input type="text" placeholder="Kerala" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-white/40" />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest ml-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input type="email" placeholder="voyager@kerala.com" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-white/40" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest ml-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-white/40" />
          </div>
        </div>

        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 mt-4">
          Create Account <ArrowRight size={20} />
        </button>
      </form>
    </>
  );
}
