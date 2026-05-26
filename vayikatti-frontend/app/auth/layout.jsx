import React from 'react';

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center font-sans overflow-hidden px-4">
      {/* Background with responsive focus */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1593179241557-bce1eb92e47e?auto=format&fit=crop&q=80&w=2000" 
          alt="Kerala Sunset" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[3px]"></div>
      </div>

      {/* Responsive Glass Card */}
      <div className="relative z-10 w-full max-w-[480px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-serif text-white italic">Vayikatti</h1>
          <p className="text-white/60 text-[10px] uppercase tracking-[0.2rem] mt-2">The Soul of the South</p>
        </div>
        
        {children}

        {/* Footer Quote */}
        <div className="mt-10 text-center">
          <p className="text-white/80 font-serif italic text-sm">"Where every ripple tells a story."</p>
          <p className="text-white/40 text-[9px] uppercase tracking-widest mt-2">Kerala Tourism Partner</p>
        </div>
      </div>
    </div>
  );
}