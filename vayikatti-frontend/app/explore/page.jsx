"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Search, MapPin, Calendar, Car, Bike, 
  ChevronRight, Camera, Users, Loader2 
} from 'lucide-react';

export default function ExplorePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExploreData = async () => {
      try {
        const res = await axios.get('http://localhost:8000/posts/all/');
        setPosts(res.data);
      } catch (err) {
        console.error("Explore fetch failed:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchExploreData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFA] pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* --- LEFT SIDEBAR: Filters --- */}
        <aside className="lg:col-span-3 space-y-8">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Timing</h3>
            <button className="w-full flex items-center gap-3 bg-[#004d4d] text-white p-4 rounded-2xl shadow-lg shadow-teal-900/10 transition-transform active:scale-95">
              <Calendar size={18} />
              <span className="font-bold text-sm">This Weekend</span>
            </button>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Mode of Travel</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 hover:border-orange-500 transition-colors text-slate-600 font-bold text-sm">
                <Bike size={18} /> By Bike
              </button>
              <button className="w-full flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 hover:border-orange-500 transition-colors text-slate-600 font-bold text-sm">
                <Car size={18} /> By Car
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Top Destinations</h3>
            <div className="flex flex-wrap gap-2">
              {['Kochi', 'Munnar', 'Wayanad', 'Alleppey'].map((loc) => (
                <button key={loc} className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-xs font-bold text-slate-500 hover:bg-orange-50 hover:text-orange-600 transition-all">
                  {loc}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* --- MAIN FEED: Request Cards --- */}
        <main className="lg:col-span-9 space-y-6">
          {/* Search Header */}
          <div className="bg-white p-2 rounded-[2rem] shadow-sm border border-slate-100 flex items-center mb-10">
            <div className="flex-grow flex items-center px-6 gap-4 text-slate-400">
              <Search size={20} />
              <input 
                type="text" 
                placeholder="Search for co-travelers or destinations..." 
                className="w-full outline-none py-4 text-slate-800 bg-transparent font-medium" 
              />
            </div>
            <button className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-orange-200">
              Discover
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center py-20"><Loader2 className="animate-spin text-[#004d4d]" /></div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {posts.map((post) => (
                <div key={post.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 flex flex-col md:flex-row hover:shadow-2xl transition-all group">
                  {/* Image Part */}
                  <div className="md:w-2/5 h-64 md:h-auto relative">
                    <img 
                      src={`https://images.unsplash.com/photo-1593179241557-bce1eb92e47e?q=80&w=800&auto=format&fit=crop`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      alt={post.destination}
                    />
                    <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[9px] font-black uppercase px-3 py-1 rounded-lg tracking-widest">
                      {post.status || 'Backpacker'}
                    </div>
                  </div>
                  
                  {/* Content Part */}
                  <div className="md:w-3/5 p-8 flex flex-col">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-orange-100 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${post.author}`} alt="author" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">Author #{post.author}</h4>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Gold Contributor</p>
                      </div>
                    </div>

                    <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">{post.title}</h2>
                    <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-2">{post.content}</p>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex gap-6">
                        <div className="text-center">
                          <p className="text-[10px] font-black text-slate-300 uppercase mb-1">Distance</p>
                          <div className="flex items-center gap-1 font-bold text-slate-700 text-sm">
                            <MapPin size={14} className="text-orange-500" /> {post.destination}
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] font-black text-slate-300 uppercase mb-1">Slots</p>
                          <div className="flex items-center gap-1 font-bold text-slate-700 text-sm">
                            <Users size={14} className="text-teal-600" /> 2/4 Joined
                          </div>
                        </div>
                      </div>
                      <button className="bg-[#004d4d] text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-teal-900 transition-all shadow-lg active:scale-95">
                        Connect
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-orange-500 text-white rounded-2xl shadow-2xl shadow-orange-300 flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
        <span className="text-3xl">+</span>
      </button>
    </div>
  );
}