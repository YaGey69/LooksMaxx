import React, { useState } from 'react';
import { ScreenType } from '../types';
import { Sparkles, Shirt, Flower2, ArrowRight, Flame } from 'lucide-react';

interface FemboyProps {
  setScreen: (screen: ScreenType) => void;
}

export default function FemboyMaxxing({ setScreen }: FemboyProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [authName, setAuthName] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authName.trim()) {
      setAuthenticated(true);
      setShowAuthModal(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#121212]/30 p-4 md:p-8 rounded-2xl border border-[#334155]/40">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-block px-3 py-1 bg-[#121212] border border-[#ff7eb9]/60 rounded-sm">
            <span className="font-mono text-[11px] font-bold text-[#ff7eb9] uppercase tracking-[0.15em]">
              PROTOCOL: AESTHETIC EVOLUTION
            </span>
          </div>
          
          <h2 className="font-headline font-black text-5xl md:text-7xl text-[#ff7eb9] uppercase leading-none tracking-tighter">
            FEMBOY<br />MAXXING
          </h2>
          
          <p className="font-sans text-base md:text-lg text-[#bac9cd] max-w-xl leading-relaxed">
            Unlock the peak of soft-masculine aesthetics. Our high-precision roadmap focuses on dermal clarity, silhouette refinement, and curated fashion protocols for the dedicated looksmaxxer.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button 
              onClick={() => setScreen('SCANNER')}
              className="px-8 py-3.5 bg-[#ff7eb9] text-[#0b0b0b] font-headline font-extrabold text-[#001f25] border-2 border-[#ff7eb9] hover:bg-transparent hover:text-[#ff7eb9] transition-all transform duration-150 active:scale-95 text-center cursor-pointer uppercase tracking-wider text-xs"
            >
              START PROTOCOL
            </button>
            <button 
              onClick={() => setScreen('LEADERBOARD')}
              className="px-8 py-3.5 bg-transparent text-[#e5e2e1] font-headline font-extrabold border-2 border-[#334155] hover:border-[#ff7eb9] hover:text-[#ff7eb9] transition-all transform duration-150 active:scale-95 text-center cursor-pointer uppercase tracking-wider text-xs"
            >
              VIEW DATABASES
            </button>
          </div>
        </div>

        {/* Hero Image Block */}
        <div className="lg:col-span-5 relative group">
          <div className="absolute -inset-2 bg-[#ff7eb9]/20 opacity-20 blur-xl group-hover:opacity-35 transition-opacity duration-300"></div>
          <div className="relative aspect-[4/5] glass-card overflow-hidden border-2 border-[#ff7eb9]/40">
            <img 
              alt="Femboy Aesthetic Prototype Model" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW6pg5pvQIJtKFfsNS9riPnGCC7V2dwL-2PiRYYbvyXEM60BNSQzbeIZCDNYAD6HmKnkr98VmJgYP6cBADG_68H_ccfh-4SUS-bKxVL8-_RSuubmnQu-vBNBdkXnYPtVx_d55dOOFQlneoqSF9IsjcrvluQ8XnpgzK5ChdUwFwfZvrLhScP0V3oJWQfdl4qYIqZAhzrBhdilBmbGMTFhPTwOkAt0jEpoYLwspRUTS3ZqQtJ0H0FakFXZZx7Db8N7dQFjI7P5uPxw"
              referrerPolicy="no-referrer"
            />
            {/* Pulsing Scan Line */}
            <div className="scan-line-pink"></div>
          </div>
        </div>
      </section>

      {/* Bento Grid Sections */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* SKINCARE Card */}
        <div className="md:col-span-8 glass-card p-6 md:p-8 pink-accent-border hover:border-[#ff7eb9] transition-all relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline font-extrabold text-2xl tracking-tight text-[#e5e2e1] uppercase">SKINCARE</h3>
                <p className="font-mono text-[11px] text-[#ff7eb9] uppercase tracking-wider">Dermal Clarity &amp; Glow</p>
              </div>
              <div className="p-2.5 bg-[#ff7eb9]/10 rounded-sm">
                <Flower2 className="text-[#ff7eb9] w-6 h-6" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#1c1b1b] border border-[#334155]/50 hover:border-[#ff7eb9]/40 transition-colors">
                <span className="font-mono font-black text-[#ff7eb9] block mb-1 tracking-widest text-lg">01</span>
                <p className="font-mono text-xs text-[#e5e2e1] font-bold uppercase tracking-wider mb-1">Hydration Protocol</p>
                <p className="font-sans text-xs text-[#bac9cd]">Triple-layer hyaluronic acid application for glass-skin texture.</p>
              </div>
              <div className="p-4 bg-[#1c1b1b] border border-[#334155]/50 hover:border-[#ff7eb9]/40 transition-colors">
                <span className="font-mono font-black text-[#ff7eb9] block mb-1 tracking-widest text-lg">02</span>
                <p className="font-mono text-xs text-[#e5e2e1] font-bold uppercase tracking-wider mb-1">Acid Resurfacing</p>
                <p className="font-sans text-xs text-[#bac9cd]">Weekly AHA/BHA chemical cycles to maintain a perfect baby-soft skin surface.</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button 
              onClick={() => setScreen('SCANNER')}
              className="text-[#ff7eb9] font-mono text-[11px] tracking-wider uppercase flex items-center gap-2 hover:translate-x-1.5 transition-transform"
            >
              ANALYZE MY DERMAL STATUS <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* FASHION Card */}
        <div className="md:col-span-4 glass-card p-6 md:p-8 pink-accent-border hover:border-[#ff7eb9] transition-all flex flex-col justify-between">
          <div>
            <div className="p-2 border border-[#ff7eb9]/30 rounded-full w-10 h-10 flex items-center justify-center mb-4 bg-[#ff7eb9]/5">
              <Shirt className="text-[#ff7eb9] w-5 h-5" />
            </div>
            <h3 className="font-headline font-extrabold text-2xl tracking-tight text-[#e5e2e1] uppercase mb-1">FASHION</h3>
            <p className="font-sans text-xs text-[#bac9cd] mb-6">
              Curated aesthetic archetypes: Techwear-Kawaii, Oversized Minimal, and Gothic Softness.
            </p>
          </div>
          
          <ul className="space-y-4">
            <li className="flex items-center gap-3 border-b border-[#334155]/60 pb-3">
              <span className="w-2 h-2 bg-[#ff7eb9]"></span>
              <span className="font-mono text-[11px] text-[#e5e2e1] uppercase tracking-wider">SILHOUETTE BALANCING</span>
            </li>
            <li className="flex items-center gap-3 border-b border-[#334155]/60 pb-3">
              <span className="w-2 h-2 bg-[#ff7eb9]"></span>
              <span className="font-mono text-[11px] text-[#e5e2e1] uppercase tracking-wider">PALETTE OPTIMIZATION</span>
            </li>
            <li className="flex items-center gap-3 border-b border-[#334155]/60 pb-3">
              <span className="w-2 h-2 bg-[#ff7eb9]"></span>
              <span className="font-mono text-[11px] text-[#e5e2e1] uppercase tracking-wider">ACCESSORY STACKING</span>
            </li>
          </ul>
        </div>

        {/* DIET Card */}
        <div className="md:col-span-5 glass-card p-6 md:p-8 pink-accent-border relative overflow-hidden flex flex-col justify-between group">
          <div className="scan-line-pink opacity-20"></div>
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline font-extrabold text-xl md:text-2xl tracking-tight text-[#e5e2e1] uppercase">DIET PROTOCOL</h3>
              <div className="px-2.5 py-1 bg-[#ff7eb9] text-[#0b0b0b] font-headline font-black text-[9px] uppercase tracking-widest leading-none">
                ELITE TRACKER
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[#201f1f] p-4 border border-[#334155]/40">
                <div className="flex justify-between font-mono text-[10px] mb-2 font-bold tracking-wider">
                  <span className="text-[#bac9cd]">LEAN INDEX</span>
                  <span className="text-[#ff7eb9]">98% OPTIMAL</span>
                </div>
                <div className="w-full bg-[#0b0b0b] h-1.5 overflow-hidden">
                  <div className="bg-[#ff7eb9] h-full" style={{ width: '98%' }}></div>
                </div>
              </div>
              
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                Focus on caloric deficit and high collagen / moderate protein intake to maintain a slender, aesthetic silhouette without adding unnecessary muscular bulk.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-6">
            <div className="border border-[#334155] p-3 text-center bg-[#0b0b0b]/30">
              <p className="text-[9px] text-[#bac9cd] uppercase font-mono tracking-wider mb-1">SUPPLEMENTS</p>
              <p className="font-mono text-base font-black text-[#ff7eb9]">COLLAGEN</p>
            </div>
            <div className="border border-[#334155] p-3 text-center bg-[#0b0b0b]/30">
              <p className="text-[9px] text-[#bac9cd] uppercase font-mono tracking-wider mb-1">MACRO SPLIT</p>
              <p className="font-mono text-base font-black text-[#ff7eb9]">40 / 30 / 30</p>
            </div>
          </div>
        </div>

        {/* HAIR REMOVAL Card */}
        <div className="md:col-span-7 glass-card p-6 md:p-8 pink-accent-border hover:border-[#ff7eb9] transition-all flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#ff7eb9]/5 border border-[#ff7eb9]/20 rounded-sm">
                <Flame className="text-[#ff7eb9] w-5 h-5" />
              </div>
              <h3 className="font-headline font-extrabold text-2xl tracking-tight text-[#e5e2e1] uppercase">HAIR REMOVAL</h3>
            </div>
            <p className="font-sans text-sm text-[#bac9cd] leading-relaxed max-w-xl">
              Permanent dermal smoothness protocols using medical-grade laser and advanced high-tier IPL maintenance cycles for zero hyperpigmentation.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#334155]/40 text-center">
            <div className="group/item hover:bg-[#ff7eb9]/5 p-2 transition-colors">
              <div className="mb-1 font-headline font-black text-xl text-[#e5e2e1]/30 group-hover/item:text-[#ff7eb9] transition-colors">01</div>
              <p className="font-mono text-[10px] text-[#e5e2e1] uppercase tracking-widest font-bold">IPL HOME</p>
            </div>
            <div className="group/item hover:bg-[#ff7eb9]/5 p-2 transition-colors">
              <div className="mb-1 font-headline font-black text-xl text-[#e5e2e1]/30 group-hover/item:text-[#ff7eb9] transition-colors">02</div>
              <p className="font-mono text-[10px] text-[#e5e2e1] uppercase tracking-widest font-bold">CLINIC</p>
            </div>
            <div className="group/item hover:bg-[#ff7eb9]/5 p-2 transition-colors">
              <div className="mb-1 font-headline font-black text-xl text-[#e5e2e1]/30 group-hover/item:text-[#ff7eb9] transition-colors">03</div>
              <p className="font-mono text-[10px] text-[#e5e2e1] uppercase tracking-widest font-bold">EPILATION</p>
            </div>
          </div>
        </div>

      </div>

      {/* Community Promo */}
      <section className="glass-card p-8 md:p-12 border-2 border-[#ff7eb9] text-center relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_#ff7eb9_0%,_transparent_70%)]"></div>
        <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
          <h2 className="font-headline font-black text-3xl md:text-5xl text-[#e5e2e1] tracking-tight uppercase">
            JOIN THE PINK REVOLUTION
          </h2>
          <p className="font-sans text-sm md:text-base text-[#bac9cd]">
            Access the private community of elite aesthetic seekers. Share your protocol roadmaps, trade secrets, track daily routines, and claim your place in the Hall of Fame.
          </p>
          
          <div className="pt-2">
            {authenticated ? (
              <div className="inline-block px-6 py-3 bg-[#ff7eb9]/10 border border-[#ff7eb9] text-[#ff7eb9] font-mono text-xs uppercase tracking-widest font-bold rounded-sm">
                ACCESS SYSTEM SECURED. WELCOME, {authName.slice(0, 20)}.
              </div>
            ) : (
              <button 
                onClick={() => setShowAuthModal(true)}
                className="px-10 py-4 bg-[#ff7eb9] text-[#0b0b0b] font-headline font-black uppercase tracking-wider text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer box-shadow duration-150"
              >
                AUTHENTICATE ACCESS
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Auth Modal Box */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-[#0b0b0b]/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-card w-full max-w-md p-6 border-t-4 border-t-[#ff7eb9] relative">
            <h4 className="font-headline font-black text-xl text-[#e5e2e1] uppercase tracking-tight mb-2">SECURE ENDPOINT ACCESS</h4>
            <p className="font-sans text-xs text-[#bac9cd] mb-6">Enter credentials to authenticate into the private Looksmaxxer network.</p>
            
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[10px] text-[#bac9cd] font-mono uppercase font-bold">MOGGER HANDLE / USERNAME</label>
                <input 
                  type="text" 
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder="e.g. GIGACHAD_99"
                  className="w-full bg-[#1c1b1b] border border-[#334155] focus:border-[#ff7eb9] p-3 text-sm font-mono text-[#e5e2e1] focus:outline-none placeholder:text-[#bac9cd]/30 uppercase"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] text-[#bac9cd] font-mono uppercase font-bold">ACCESS ENCRYPTION TOKEN</label>
                <input 
                  type="password" 
                  value="1293019310"
                  disabled
                  className="w-full bg-[#1c1b1b]/50 border border-[#334155]/50 p-3 text-sm font-mono text-[#bac9cd]/35 cursor-not-allowed uppercase"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowAuthModal(false)}
                  className="flex-1 py-3 text-xs font-mono uppercase border border-[#334155] text-[#bac9cd] hover:text-[#e5e2e1]"
                >
                  CANCEL
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 text-xs font-headline font-black bg-[#ff7eb9] text-[#0b0b0b] uppercase"
                >
                  AUTHENTICATE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
