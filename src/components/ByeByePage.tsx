import { useState } from 'react';
import { Sparkles, Calendar, ShieldAlert, Award, Eye } from 'lucide-react';

interface ByeByeProps {
  setScreen: (screen: 'SCANNER' | 'LEADERBOARD' | 'FEMBOY' | 'HOME') => void;
}

export default function ByeByePage({ setScreen }: ByeByeProps) {
  const [shhCount, setShhCount] = useState(0);

  return (
    <div className="space-y-12">
      {/* Hero Header Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#121212]/30 p-4 md:p-8 rounded-2xl border border-[#334155]/40">
        <div className="lg:col-span-8 space-y-6 text-left">
          <div className="inline-block px-3 py-1 bg-[#121212] border border-[#00daf8]/60 rounded-sm">
            <span className="font-mono text-[11px] font-bold text-[#00daf8] uppercase tracking-[0.15em] animate-pulse">
              🤫 MEWING STREAK: 999+ DAYS ACTIVE
            </span>
          </div>

          <h2 className="font-headline font-black text-5xl md:text-7xl text-[#00daf8] uppercase leading-none tracking-tighter">
            BYE BYE!<br />👋 MOGGER METHODOLOGY
          </h2>

          <p className="font-sans text-base md:text-lg text-[#bac9cd] max-w-2xl leading-relaxed">
            The ultimate blueprint for facial morphology. Mastery over bone structure, dental arch mechanics, lipid distribution, and localized micro-hypertrophy. Execute with religious consistency.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => { setShhCount(prev => prev + 1); }}
              className="px-6 py-3.5 bg-[#00daf8]/15 text-[#00daf8] font-mono font-black text-xs uppercase border-2 border-[#00daf8] hover:bg-[#00daf8] hover:text-[#0b0b0b] transition-all transform duration-150 active:scale-95 text-center cursor-pointer tracking-wider"
            >
              🤫 SHH (🤫 x {shhCount})
            </button>
            <button 
              onClick={() => setScreen('SCANNER')}
              className="px-6 py-3.5 bg-transparent text-[#e5e2e1] font-headline font-extrabold border-2 border-[#334155] hover:border-[#ff7eb9] hover:text-[#ff7eb9] transition-all transform duration-150 active:scale-95 text-center cursor-pointer uppercase tracking-wider text-xs"
            >
              CALIBRATE SCANNER
            </button>
          </div>
        </div>

        {/* Model Spotlight Card */}
        <div className="lg:col-span-4 relative group">
          <div className="absolute -inset-2 bg-[#00daf8]/20 opacity-20 blur-xl group-hover:opacity-35 transition-opacity duration-300"></div>
          <div className="relative aspect-[4/5] glass-card overflow-hidden border-2 border-[#00daf8]/40">
            <img 
              alt="Elite Alpha Model Representation" 
              className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFukUtj-1QU58hZgzkf9O8nHntZiZ9KYXKHNLCzRiAcWjrYuQ_dkkK_hKjRwaCVFnCQBgg8lA557apaXpQcWvp3nZr-DdpcCbC-6vpwXfNPTl1VFXl8ProrYmF8_IMpI45KtFzGS4th299b8C75HNZw-eWg_GXtAv_b4Wrx4cVNMSFlnYkbOsyBwQOBqxTxHQ3NCbFGKGYcXlcwa5UgzPZv5xqz5sb79CGo4ITwE9WJMTprTfQqWkWR0H_Xag34PqU2WUZysKpMA"
              referrerPolicy="no-referrer"
            />
            <div className="scan-line"></div>
            <div className="absolute bottom-3 left-3 bg-[#0b0b0b]/80 border border-[#00daf8]/30 px-3 py-1.5 font-mono text-[10px] uppercase text-[#00daf8] tracking-widest font-black rounded-sm backdrop-blur-md">
              MOGGER CODE: TRUE ADAM
            </div>
          </div>
        </div>
      </section>

      {/* Ultimate 6-Column Method Grid */}
      <section className="space-y-8">
        <div className="text-center md:text-left">
          <h3 className="font-headline font-black text-3xl uppercase tracking-tight text-[#e5e2e1]">
            THE ULTIMATE PROTOCOLS
          </h3>
          <p className="font-mono text-[11px] text-[#00daf8] uppercase tracking-widest font-bold mt-1">
            CORE BENTO DATABASE ELEMENTS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* 1. Mewing */}
          <div className="glass-card p-6 border-l-4 border-l-[#00daf8] hover:border-l-[#ff7eb9] transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-black text-lg text-gray-500">01</span>
                <span className="p-1 px-2.5 bg-[#00daf8]/15 text-[#00daf8] font-mono text-[9px] uppercase font-bold tracking-widest leading-none">MANDIBLE</span>
              </div>
              <h4 className="font-headline font-extrabold text-[#e5e2e1] uppercase text-lg mb-2">MEWING PROTOCOL</h4>
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                Suction standard tongue body fully against hard and soft palates. Retain dental arches in light contact for continuous orthotropic maxillary expansion.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#334155]/20 text-[10px] font-mono text-gray-500">
              FREQUENCY: 24/7 PASSIVE
            </div>
          </div>

          {/* 2. Hunter Eyes */}
          <div className="glass-card p-6 border-l-4 border-l-[#00daf8] hover:border-l-[#ff7eb9] transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-black text-lg text-gray-500">02</span>
                <span className="p-1 px-2.5 bg-[#00daf8]/15 text-[#00daf8] font-mono text-[9px] uppercase font-bold tracking-widest leading-none">ORBITAL</span>
              </div>
              <h4 className="font-headline font-extrabold text-[#e5e2e1] uppercase text-lg mb-2">HUNTER EYES DRILLS</h4>
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                Execute target orbicularis oculi contraction squinch adjustments. Maintain relaxed brow ridge posture to compression maximize the palpebral fissure ratio.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#334155]/20 text-[10px] font-mono text-gray-500">
              FREQUENCY: 3 SESSIONS / DAILY
            </div>
          </div>

          {/* 3. Towel Method */}
          <div className="glass-card p-6 border-l-4 border-l-[#00daf8] hover:border-l-[#ff7eb9] transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-black text-lg text-gray-500">03</span>
                <span className="p-1 px-2.5 bg-[#00daf8]/15 text-[#00daf8] font-mono text-[9px] uppercase font-bold tracking-widest leading-none">DERMAL</span>
              </div>
              <h4 className="font-headline font-extrabold text-[#e5e2e1] uppercase text-lg mb-2">HOT TOWEL RESECTION</h4>
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                Utilize steaming high-temperature compressed towel wraps over jaw definitions to initiate lymphatic drainage, clearing vascular visual retention.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#334155]/20 text-[10px] font-mono text-gray-500">
              FREQUENCY: POST-SLEEP ALWAYS
            </div>
          </div>

          {/* 4. Bone Smashing */}
          <div className="glass-card p-6 border-l-4 border-l-[#00daf8] hover:border-l-[#ff7eb9] transition-all flex flex-col justify-between relative group overflow-hidden">
            <div className="absolute inset-0 bg-[#3b0d1a]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-black text-lg text-red-500">04</span>
                <span className="p-1 px-2.5 bg-red-950/20 border border-red-900 text-red-400 font-mono text-[9px] uppercase font-bold tracking-widest leading-none">WARNING</span>
              </div>
              <h4 className="font-headline font-extrabold text-[#e5e2e1] uppercase text-lg mb-2">BONE SMASHING THEORY</h4>
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                *Theoretically* applies Wolff&apos;s Law via localized micro-impacts to improve zygomatics. Extremely high caution: unsafe overstimulation leads to facial distortion. Unsanctioned activity.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#334155]/20 text-[10px] font-mono text-red-400 font-bold uppercase tracking-wider">
              STATUS: HIGH DANGER / COPE
            </div>
          </div>

          {/* 5. Chewing */}
          <div className="glass-card p-6 border-l-4 border-l-[#00daf8] hover:border-l-[#ff7eb9] transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-black text-lg text-gray-500">05</span>
                <span className="p-1 px-2.5 bg-[#00daf8]/15 text-[#00daf8] font-mono text-[9px] uppercase font-bold tracking-widest leading-none">MASSATER</span>
              </div>
              <h4 className="font-headline font-extrabold text-[#e5e2e1] uppercase text-lg mb-2">MASTIC GUM HYPERTROPHY</h4>
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                Masticate solid organic mastic sap resins. Targets muscular hypertrophy of the lateral masseters, increasing skull width visual metrics. Do not overwork.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#334155]/20 text-[10px] font-mono text-gray-500">
              FREQUENCY: 40 MIN / ALTERNATING DAYS
            </div>
          </div>

          {/* 6. $25 Hullo Method */}
          <div className="glass-card p-6 border-l-4 border-l-[#00daf8] hover:border-l-[#ff7eb9] transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-black text-lg text-gray-500">06</span>
                <span className="p-1 px-2.5 bg-[#00daf8]/15 text-[#00daf8] font-mono text-[9px] uppercase font-bold tracking-widest leading-none">POSTURAL</span>
              </div>
              <h4 className="font-headline font-extrabold text-[#e5e2e1] uppercase text-lg mb-2">$25 HULLO COMPLIANCE</h4>
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                Deep forward head postural offsets are cleared through rigorous chin tuck extensions and cervical alignments. Perfect skull-neck geometry results.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#334155]/20 text-[10px] font-mono text-gray-500">
              FREQUENCY: MORNING PROTOCOL
            </div>
          </div>

        </div>
      </section>

      {/* Calibration Units bottom navigation trigger */}
      <section className="glass-card p-8 border border-[#334155]/60 text-center rounded-2xl relative overflow-hidden max-w-5xl mx-auto">
        <div className="relative z-10 space-y-4">
          <h4 className="font-headline font-black text-lg text-[#e5e2e1] uppercase tracking-tight">
            ACTIVATE SYSTEM SCANNER UNIT
          </h4>
          <p className="font-sans text-xs text-[#bac9cd] max-w-xl mx-auto">
            Holographic verification is online. Launch real-time calibration scanner to secure complete facial metrics tracking.
          </p>
          <div className="pt-2">
            <button 
              onClick={() => setScreen('SCANNER')}
              className="px-8 py-3 bg-[#00daf8] hover:bg-[#ff7eb9] text-[#0b0b0b] font-headline font-black uppercase tracking-wider text-xs duration-200 cursor-pointer"
            >
              LAUNCH CALIBRATION
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
