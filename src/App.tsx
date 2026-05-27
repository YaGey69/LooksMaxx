import { useState, useEffect } from 'react';
import { ScreenType, LeaderboardEntry, ScanResult } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FemboyMaxxing from './components/FemboyMaxxing';
import FaceScanner from './components/FaceScanner';
import LeaderboardPage from './components/LeaderboardPage';
import ByeByePage from './components/ByeByePage';

// Lucide icon imports for mobile responsive bottom bar
import { Heart, Scan, Trophy, Skull } from 'lucide-react';

export default function App() {
  const [screen, setScreen] = useState<ScreenType>('FEMBOY');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(true);

  // Re-fetch leaderboard data from the Express backend
  const fetchLeaderboard = async () => {
    setLoadingLeaderboard(true);
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data = await res.json();
        setLeaderboard(data);
      }
    } catch (err) {
      console.error("Failed to fetch looksmaxxing leaderboard:", err);
    } finally {
      setLoadingLeaderboard(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  // When a scan completes and the user successfully uploads their record
  const handleScanCompleted = (result: ScanResult, name: string, base64: string) => {
    fetchLeaderboard();
    // Redirect instantly to the leaderboard screen after successful upload!
    setTimeout(() => {
      setScreen('LEADERBOARD');
    }, 1800);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0b0b0b] text-[#e5e2e1] pb-20 md:pb-0">
      
      {/* Absolute Head Header Branding */}
      <Navbar currentScreen={screen} setScreen={setScreen} />

      {/* Primary Container Viewports */}
      <main className="flex-grow px-4 md:px-8 py-8 w-full max-w-7xl mx-auto">
        <div className="animate-fade-in duration-300">
          {screen === 'FEMBOY' && (
            <FemboyMaxxing setScreen={setScreen} />
          )}

          {screen === 'SCANNER' && (
            <FaceScanner onScanComplete={handleScanCompleted} />
          )}

          {screen === 'LEADERBOARD' && (
            <LeaderboardPage 
              entries={leaderboard} 
              loading={loadingLeaderboard} 
              refreshLeaderboard={fetchLeaderboard}
              setScreen={setScreen}
            />
          )}

          {screen === 'HOME' && (
            <ByeByePage setScreen={setScreen} />
          )}
        </div>
      </main>

      {/* Standard bottom sponsorship footnotes */}
      <Footer />

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#121212]/95 backdrop-blur-md border-t border-[#334155] z-40 flex justify-around items-center px-6">
        {/* FEMBOY MAXXING BUTTON */}
        <button 
          onClick={() => setScreen('FEMBOY')}
          className={`flex flex-col items-center justify-center p-2 rounded-sm focus:outline-none ${
            screen === 'FEMBOY' ? 'text-[#ff7eb9]' : 'text-[#bac9cd]/50'
          }`}
        >
          <Heart className="w-5 h-5 mb-1" />
          <span className="font-mono text-[8px] font-black uppercase tracking-wider">FEMBOY</span>
        </button>

        {/* SCANNER BUTTON */}
        <button 
          onClick={() => setScreen('SCANNER')}
          className={`flex flex-col items-center justify-center p-2 rounded-sm focus:outline-none ${
            screen === 'SCANNER' ? 'text-[#00daf8]' : 'text-[#bac9cd]/50'
          }`}
        >
          <Scan className="w-5 h-5 mb-1" />
          <span className="font-mono text-[8px] font-black uppercase tracking-wider text-center">SCANNER</span>
        </button>

        {/* LEADERBOARD BUTTON */}
        <button 
          onClick={() => setScreen('LEADERBOARD')}
          className={`flex flex-col items-center justify-center p-2 rounded-sm focus:outline-none ${
            screen === 'LEADERBOARD' ? 'text-[#00daf8]' : 'text-[#bac9cd]/50'
          }`}
        >
          <Trophy className="w-5 h-5 mb-1" />
          <span className="font-mono text-[8px] font-black uppercase tracking-wider">MOGGERS</span>
        </button>

        {/* BYE BYE BUTTON */}
        <button 
          onClick={() => setScreen('HOME')}
          className={`flex flex-col items-center justify-center p-2 rounded-sm focus:outline-none ${
            screen === 'HOME' ? 'text-[#00daf8]' : 'text-[#bac9cd]/50'
          }`}
        >
          <Skull className="w-5 h-5 mb-1" />
          <span className="font-mono text-[8px] font-black uppercase tracking-wider">BYE BYE</span>
        </button>
      </div>

    </div>
  );
}
