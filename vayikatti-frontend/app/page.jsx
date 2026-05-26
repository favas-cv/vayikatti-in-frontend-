"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { 
  Bell, 
  User, 
  MessageCircle, 
  Search, 
  MapPin, 
  ChevronRight, 
  Send,
  Loader2
} from 'lucide-react';

export default function TravelPage() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, postRes] = await Promise.all([
          axios.get('http://localhost:8000/profile/all/'),
          axios.get('http://localhost:8000/posts/all/')
        ]);
        setUsers(userRes.data);
        setPosts(postRes.data);
      } catch (err) {
        console.error("Fetch failed:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-orange-100">
      
      {/* --- FIXED NAVBAR: Renders Instantly --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-serif font-bold text-[#004d4d] italic">
            Vayikatti
          </Link>

          <div className="hidden md:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
            <Link href="/" className="text-slate-900 border-b-2 border-orange-500 pb-1">Home</Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">Explore</Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">Messages</Link>
          </div>

          <div className="flex items-center gap-6 text-slate-800">
            <button className="relative hover:text-orange-500 transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full border-2 border-white"></span>
            </button>
            <Link href="/profile" className="hover:scale-110 transition-transform">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                <User size={18} />
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION: Renders Instantly --- */}
      <header className="relative h-[600px] flex items-center justify-center text-center px-4 pt-16">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=2000" 
            alt="Kerala Houseboat" 
            className="w-full h-full object-cover brightness-[0.75]"
            loading="eager" // Load this first!
          />
        </div>
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white leading-[1.1] drop-shadow-sm">
            Find Your <span className="text-orange-500">Road <br /> Companion.</span>
          </h1>
          <p className="text-white/90 mt-6 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed italic">
            "Connect with fellow travelers and explore the beauty of Kerala and beyond together."
          </p>
          
          <div className="mt-12 bg-white rounded-2xl p-2 shadow-2xl max-w-2xl mx-auto flex items-center border border-white/20">
            <div className="flex-grow flex items-center px-5 gap-3 text-slate-400">
              <MapPin size={20} className="text-[#004d4d]" />
              <input 
                type="text" 
                placeholder="Where are you going?" 
                className="w-full outline-none py-3 text-slate-800 placeholder:text-slate-400 font-medium bg-transparent" 
              />
            </div>
            <button className="bg-[#004d4d] text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-teal-900 transition-all active:scale-95 shadow-lg shadow-teal-900/20">
              <Search size={18} /> Search
            </button>
          </div>
        </div>
      </header>

      {/* --- CONTENT SECTION: Handled with internal loading --- */}
      <main>
        {/* SUGGESTED TRAVEL MATES */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-orange-600 uppercase text-[10px] font-black tracking-[0.4em] mb-2">Community</p>
              <h2 className="text-4xl font-serif font-bold text-slate-900">Suggested Travel Mates</h2>
            </div>
            <button className="flex items-center gap-2 text-slate-400 font-bold text-sm hover:text-orange-600 transition-colors">
              See All <ChevronRight size={18} />
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20 bg-slate-50 rounded-[3rem]">
              <Loader2 className="animate-spin text-orange-500" size={32} />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-12">
              {users.map((profile) => (
                <div key={profile.id} className="flex flex-col items-center group cursor-pointer">
                  <div className="relative mb-6">
                    <div className="w-28 h-28 md:w-36 md:h-36 rounded-[2.5rem] overflow-hidden bg-slate-100 shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2 group-hover:shadow-orange-100">
                      <img 
                        src={profile.profile_picture || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}`} 
                        className="w-full h-full object-cover"
                        alt={profile.name}
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-[#004d4d] p-2 rounded-xl border-4 border-white shadow-lg">
                      <MessageCircle size={14} className="text-white" />
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg">{profile.name}</h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Varkala, Kerala</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* JOURNEY BOARD */}
        <section className="bg-slate-50/50 py-24 px-8 border-y border-slate-100">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-orange-600 uppercase text-[10px] font-black tracking-[0.4em] mb-2">Journey Board</p>
              <h2 className="text-5xl font-serif font-bold text-slate-900">Recent Travel Requests</h2>
            </div>

            {loading ? (
              <div className="space-y-6">
                {[1, 2].map((n) => (
                  <div key={n} className="h-48 w-full bg-white animate-pulse rounded-[3rem]"></div>
                ))}
              </div>
            ) : (
              <div className="space-y-8">
                {posts.map((post) => (
                  <div key={post.id} className="bg-white p-8 md:p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 hover:shadow-xl transition-all group">
                    <div className="w-16 h-16 rounded-2xl bg-orange-50 flex-shrink-0 overflow-hidden border-2 border-white shadow-sm">
                       <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${post.author}`} alt="author" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-slate-900 text-lg">Author #{post.author}</h4>
                        <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest">
                          {new Date(post.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                        </span>
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-slate-800 mb-4 group-hover:text-orange-500 transition-colors">{post.title}</h3>
                      <p className="text-slate-500 leading-relaxed font-medium mb-8 line-clamp-2">{post.content}</p>
                      
                      <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                        <div className="flex gap-8 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                          <span className="flex items-center gap-2">📍 {post.destination}</span>
                          <span className="flex items-center gap-2">📅 {post.status}</span>
                        </div>
                        <button className="flex items-center gap-2 text-[#004d4d] font-black text-[10px] uppercase tracking-[0.2em] hover:text-orange-500 transition-colors">
                          <MessageCircle size={16} /> Connect
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-[#002e2e] text-white pt-28 pb-12 px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20 border-b border-white/5 pb-24">
          <div className="col-span-1">
            <h2 className="text-3xl font-serif font-bold mb-8 italic">Vayikatti</h2>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              A tribute to the traveler's soul, curated with the principles of Tropical Modernism. Exploring Kerala, one heart at a time.
            </p>
          </div>
          <div>
            <h5 className="font-black mb-8 text-orange-500 uppercase text-[10px] tracking-[0.3em]">Explore</h5>
            <ul className="space-y-4 text-slate-400 text-sm font-bold">
              <li className="hover:text-white cursor-pointer transition-colors">Hidden Gems</li>
              <li className="hover:text-white cursor-pointer transition-colors">Cultural Trails</li>
              <li className="hover:text-white cursor-pointer transition-colors">Homestays</li>
            </ul>
          </div>
          <div>
            <h5 className="font-black mb-8 text-orange-500 uppercase text-[10px] tracking-[0.3em]">Community</h5>
            <ul className="space-y-4 text-slate-400 text-sm font-bold">
              <li className="hover:text-white cursor-pointer transition-colors">Find Mates</li>
              <li className="hover:text-white cursor-pointer transition-colors">Travel Stories</li>
              <li className="hover:text-white cursor-pointer transition-colors">Safety Tips</li>
            </ul>
          </div>
          <div>
            <h5 className="font-black mb-8 text-orange-500 uppercase text-[10px] tracking-[0.3em]">Newsletter</h5>
            <div className="flex items-center border-b border-white/20 py-3">
              <input type="email" placeholder="Email Address" className="bg-transparent outline-none flex-grow text-sm text-white placeholder:text-white/20" />
              <button className="text-orange-500 hover:translate-x-1 transition-transform">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
        <p className="text-center text-[10px] text-slate-600 mt-12 font-black uppercase tracking-[0.5em]">
          © 2026 Vayikatti Creations. Roots in Kerala.
        </p>
      </footer>
    </div>
  );
}