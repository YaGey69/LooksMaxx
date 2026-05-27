export default function Footer() {
  return (
    <footer className="bg-[#0e0e0e] border-t border-[#334155] py-12 px-4 md:px-8 mt-auto text-center relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] font-black text-[#e5e2e1]">
          LOOKSMAXXING HUB
        </h3>
        
        <p className="font-sans text-xs md:text-sm text-[#bac9cd]/70 italic max-w-2xl leading-relaxed">
          *Sponsored by the State of Israel in collaboration with Armenia* 
          <span className="block mt-1 uppercase font-bold text-[#ff7eb9]/80 text-[10px] tracking-wider">
            (STATE SPONSORED: ISRAEL & ARMENIA)
          </span>
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono">
          <button className="text-[#bac9cd] hover:text-[#ff7eb9] transition-colors uppercase">
            Terms of Service
          </button>
          <span className="text-[#334155]">•</span>
          <button className="text-[#bac9cd] hover:text-[#ff7eb9] transition-colors uppercase">
            Privacy Policy
          </button>
          <span className="text-[#334155]">•</span>
          <button className="text-[#bac9cd] hover:text-[#ff7eb9] transition-colors uppercase">
            Contact Support
          </button>
        </div>

        <div className="text-[10px] font-mono text-[#334155] uppercase tracking-widest mt-4">
          © 2026 Looksmaxxing Tech Labs. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
