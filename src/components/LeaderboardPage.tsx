import { useState, useEffect } from 'react';
import { Search, Trophy, Medal, Star } from 'lucide-react';
import { LeaderboardEntry } from '../types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  loading: boolean;
  refreshLeaderboard: () => void;
  setScreen: (screen: any) => void;
}

export default function LeaderboardPage({ entries, loading, refreshLeaderboard, setScreen }: LeaderboardProps) {
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    refreshLeaderboard();
  }, []);

  const filteredEntries = entries.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.tier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Isolate top 3 podium if present
  const firstPlace = entries.find(item => item.rank === 1);
  const secondPlace = entries.find(item => item.rank === 2);
  const thirdPlace = entries.find(item => item.rank === 3);

  // Rest of the list
  const subsequentList = filteredEntries.filter(item => item.rank > 3);

  return (
    <div className="space-y-12">
      {/* Search Input Component */}
      <section className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-[#121212]/45 p-4 rounded-xl border border-[#334155]/40 max-w-7xl mx-auto w-full">
        <h2 className="font-headline font-black text-2xl uppercase tracking-tight text-[#00daf8]">
          ELITE DATABASE
        </h2>
        
        <div className="relative w-full sm:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="w-4 h-4 text-[#bac9cd]/50" />
          </span>
          <input 
            type="text" 
            placeholder="FILTER MOGGERS BY HANDLE OR TIER..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0e0e0e] border border-[#334155] focus:border-[#00daf8] py-2.5 pl-10 pr-4 text-xs font-mono text-[#e5e2e1] uppercase focus:outline-none placeholder:text-[#bac9cd]/30"
          />
        </div>
      </section>

      {/* Podium Showcase Section */}
      {!searchQuery && entries.length >= 3 && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto pt-6 px-4">
          
          {/* Rank 2 Podium */}
          {secondPlace && (
            <div className="glass-card border-[#334155] p-6 text-center rounded-xl md:order-1 flex flex-col justify-between h-[360px] relative hover:border-[#00daf8]/50 transition-colors">
              <div className="absolute top-4 left-4 bg-[#718096]/20 border border-gray-400 p-1.5 rounded-full flex items-center justify-center">
                <Medal className="text-gray-400 w-5 h-5" />
              </div>
              <div className="space-y-4 pt-4">
                <div className="w-24 h-24 rounded-full border-4 border-gray-400 overflow-hidden mx-auto">
                  <img src={secondPlace.avatarUrl} alt={secondPlace.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-headline font-black text-lg text-[#e5e2e1] uppercase leading-tight truncate">{secondPlace.name}</h4>
                  <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">{secondPlace.tier}</p>
                </div>
              </div>
              <div className="border-t border-[#334155]/40 pt-4 mt-4">
                <span className="font-mono text-3xl font-black text-gray-400">{secondPlace.score.toFixed(2)}</span>
                <span className="block text-[10px] font-mono text-gray-500 uppercase mt-1">PSL MOG SCORE</span>
              </div>
            </div>
          )}

          {/* Rank 1 Podium (Tallest / Centered) */}
          {firstPlace && (
            <div className="glass-card border-2 border-[#00daf8] shadow-[0_0_20px_rgba(0,218,248,0.15)] p-6 text-center rounded-xl md:order-2 flex flex-col justify-between h-[410px] relative md:-translate-y-6 hover:border-[#ff7eb9] transition-colors">
              <div className="absolute top-4 left-4 bg-yellow-500/20 border border-yellow-400 p-2 rounded-full flex items-center justify-center">
                <Trophy className="text-yellow-400 w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-4 pt-6">
                <div className="w-28 h-28 rounded-full border-4 border-yellow-400 overflow-hidden mx-auto relative">
                  <img src={firstPlace.avatarUrl} alt={firstPlace.name} className="w-full h-full object-cover" />
                  <span className="absolute bottom-0 right-2 bg-[#00daf8] p-1 rounded-full flex items-center justify-center">
                    <Star className="text-black fill-black w-3.5 h-3.5" />
                  </span>
                </div>
                <div>
                  <h4 className="font-headline font-black text-xl text-[#00daf8] uppercase leading-tight truncate">{firstPlace.name}</h4>
                  <p className="font-mono text-[11px] text-[#ff7eb9] font-bold uppercase tracking-widest">{firstPlace.tier}</p>
                </div>
              </div>
              <div className="border-t border-[#334155]/60 pt-4 mt-4">
                <span className="font-mono text-4xl font-black text-[#00daf8]">{firstPlace.score.toFixed(2)}</span>
                <span className="block text-[10px] font-mono text-[#00daf8] uppercase tracking-widest font-bold mt-1">GIGACHAD PRIME</span>
              </div>
            </div>
          )}

          {/* Rank 3 Podium */}
          {thirdPlace && (
            <div className="glass-card border-[#334155] p-6 text-center rounded-xl md:order-3 flex flex-col justify-between h-[340px] relative hover:border-[#00daf8]/50 transition-colors">
              <div className="absolute top-4 left-4 bg-amber-700/20 border border-amber-600 p-1.5 rounded-full flex items-center justify-center">
                <Medal className="text-amber-600 w-5 h-5" />
              </div>
              <div className="space-y-4 pt-4">
                <div className="w-20 h-20 rounded-full border-4 border-amber-600 overflow-hidden mx-auto">
                  <img src={thirdPlace.avatarUrl} alt={thirdPlace.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-headline font-black text-base text-[#e5e2e1] uppercase leading-tight truncate">{thirdPlace.name}</h4>
                  <p className="font-mono text-[10px] text-amber-600 uppercase tracking-widest">{thirdPlace.tier}</p>
                </div>
              </div>
              <div className="border-t border-[#334155]/40 pt-4 mt-4">
                <span className="font-mono text-3xl font-black text-amber-600">{thirdPlace.score.toFixed(2)}</span>
                <span className="block text-[10px] font-mono text-gray-500 uppercase mt-1">PSL MOG SCORE</span>
              </div>
            </div>
          )}

        </section>
      )}

      {/* Leaderboard Rankings Table */}
      <section className="glass-card max-w-5xl mx-auto rounded-lg overflow-hidden border border-[#334155]/40">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#121212] border-b border-[#334155] font-mono text-[10px] uppercase font-black text-[#bac9cd]/70 tracking-widest">
                <th className="py-4 px-6 text-center w-16">RANK</th>
                <th className="py-4 px-6">MOGGER PROFILE</th>
                <th className="py-4 px-6">PSL SCORE</th>
                <th className="py-4 px-6">TIER TYPE</th>
                <th className="py-4 px-6 text-right">SCAN DATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#334155]/40 font-mono text-xs">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500 tracking-wider">
                    DECRYPTING ELITE COORDINATE DATABASES...
                  </td>
                </tr>
              ) : filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500 tracking-wider">
                    NO MOGGERS LOGGED UNDER THESE CREDENTIALS
                  </td>
                </tr>
              ) : (
                (searchQuery ? filteredEntries : subsequentList).map((item) => (
                  <tr key={`${item.name}-${item.score}-${item.rank}`} className="hover:bg-[#121212]/40 transition-colors">
                    <td className="py-4 px-6 text-center font-black text-sm text-[#bac9cd]">
                      #{item.rank}
                    </td>
                    <td className="py-4 px-6 flex items-center gap-4 text-[#e5e2e1]">
                      <div className="w-9 h-9 rounded-full border border-[#334155] overflow-hidden flex-shrink-0">
                        <img src={item.avatarUrl} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-headline font-black uppercase text-[13px] tracking-tight">{item.name}</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-[#00daf8] text-sm">
                      {item.score.toFixed(2)}
                    </td>
                    <td className="py-4 px-6 text-[10px]">
                      <span className={`inline-block px-2.5 py-1 ${
                        item.tier.includes('GIGACHAD') ? 'bg-[#ff7eb9]/10 text-[#ff7eb9]' : 'bg-[#00daf8]/10 text-[#00daf8]'
                      } rounded-sm font-bold tracking-wider uppercase`}>
                        {item.tier}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right text-[#bac9cd]/50 text-[10px]">
                      {item.date}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="text-center py-6">
        <button 
          onClick={() => setScreen('SCANNER')}
          className="px-8 py-3 bg-[#00daf8] hover:bg-transparent hover:text-[#00daf8] border-2 border-[#00daf8] text-[#0b0b0b] font-headline font-black uppercase tracking-wider text-xs duration-150 active:scale-95 cursor-pointer"
        >
          SCAN TO CLIMB THE HALL OF FAME
        </button>
      </section>
    </div>
  );
}
