import { ScreenType } from '../types';

interface NavbarProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
}

export default function Navbar({ currentScreen, setScreen }: NavbarProps) {
  return (
    <header className="bg-[#121212]/95 backdrop-blur-md border-b border-[#334155] sticky top-0 z-50 transition-colors duration-300">
      <div className="flex justify-between items-center px-4 md:px-8 py-4 w-full max-w-7xl mx-auto h-20">
        <button 
          onClick={() => setScreen('HOME')}
          className="flex items-center gap-4 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full border border-[#ff7eb9] overflow-hidden flex-shrink-0 relative">
            <img 
              alt="Profile" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFukUtj-1QU58hZgzkf9O8nHntZiZ9KYXKHNLCzRiAcWjrYuQ_dkkK_hKjRwaCVFnCQBgg8lA557apaXpQcWvp3nZr-DdpcCbC-6vpwXfNPTl1VFXl8ProrYmF8_IMpI45KtFzGS4th299b8C75HNZw-eWg_GXtAv_b4Wrx4cVNMSFlnYkbOsyBwQOBqxTxHQ3NCbFGKGYcXlcwa5UgzPZv5xqz5sb79CGo4ITwE9WJMTprTfQqWkWR0H_Xag34PqU2WUZysKpMA"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="font-headline font-black text-lg md:text-xl text-[#e5e2e1] uppercase tracking-tight group-hover:text-[#ff7eb9] transition-colors">
            LOOKSMAXXING HUB
          </h1>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center">
          <button 
            onClick={() => setScreen('FEMBOY')}
            className={`font-mono text-xs uppercase tracking-widest font-bold py-2 px-3 transition-colors ${
              currentScreen === 'FEMBOY' 
                ? 'text-[#ff7eb9] border-b-2 border-[#ff7eb9]' 
                : 'text-[#bac9cd] hover:text-[#ff7eb9]'
            }`}
          >
            FEMBOY MAXXING
          </button>
          
          <button 
            onClick={() => setScreen('SCANNER')}
            className={`font-mono text-xs uppercase tracking-widest font-bold py-2 px-3 transition-colors ${
              currentScreen === 'SCANNER' 
                ? 'text-[#00daf8] border-b-2 border-[#00daf8]' 
                : 'text-[#bac9cd] hover:text-[#00daf8]'
            }`}
          >
            SCANNER
          </button>

          <button 
            onClick={() => setScreen('LEADERBOARD')}
            className={`font-mono text-xs uppercase tracking-widest font-bold py-2 px-3 transition-colors ${
              currentScreen === 'LEADERBOARD' 
                ? 'text-[#00daf8] border-b-2 border-[#00daf8]' 
                : 'text-[#bac9cd] hover:text-[#00daf8]'
            }`}
          >
            LEADERBOARD
          </button>
          
          <button 
            onClick={() => setScreen('HOME')}
            className={`font-mono text-xs uppercase tracking-widest font-bold py-2 px-3 transition-colors ${
              currentScreen === 'HOME' 
                ? 'text-[#00daf8] border-b-2 border-[#00daf8]' 
                : 'text-[#bac9cd] hover:text-[#00daf8]'
            }`}
          >
            BYE BYE (MOGGER)
          </button>
        </nav>

        {/* Mobile quick menu icon status/indicator */}
        <div className="md:hidden flex items-center">
          <span className="font-mono text-[10px] text-green-400 border border-green-400 px-2 py-1 flex items-center gap-1.5 uppercase font-bold bg-green-950/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            SYNC
          </span>
        </div>
      </div>
    </header>
  );
}
