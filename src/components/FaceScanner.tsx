import React, { useState, useRef, useEffect } from 'react';
import { Camera, UploadCloud, RefreshCw, Award, ShieldCheck, UserCheck } from 'lucide-react';
import { ScanResult } from '../types';

interface ScannerProps {
  onScanComplete: (result: ScanResult, name: string, base64: string) => void;
}

export default function FaceScanner({ onScanComplete }: ScannerProps) {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [moggerName, setMoggerName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadingMessages = [
    "INITIALIZING HIGH-PRECISION PSL GEOMETRY SCANNER...",
    "ISOLATING FACIAL BOUNDS & CROPPING VECTOR MATRICES...",
    "COMPUTING CANTHAL ALIGNMENT CO-ORDINATES...",
    "PROCESSING JAWLINE/MANDIBLE SUB-GEOMETRY...",
    "CALCULATING TRICHION-TO-MENTON TRIPLE FRACTIONS...",
    "COMPILING NEURAL MOGGING CHARACTERISTICS...",
    "VERIFYING RESULTS AGAINST GLOBAL GIGACHAD BASELINE..."
  ];

  // Simulated typing console text phase changes
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingPhase((prev) => {
          if (prev < loadingMessages.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            return prev;
          }
        });
      }, 900);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const startCamera = async () => {
    try {
      setCameraActive(true);
      setImage(null);
      setResult(null);
      setSubmitted(false);
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 400, height: 400 } 
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access failed:", err);
      alert("Could not access standard camera. Please specify standard file uploads instead.");
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataUrl('image/png');
        setImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImage(event.target.result as string);
          setResult(null);
          setSubmitted(false);
          stopCamera();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    setLoadingPhase(0);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ image })
      });

      const parsedResult: ScanResult = await response.json();
      
      // Delay to allow loading simulation animations to finish with perfect visual tension
      setTimeout(() => {
        setResult(parsedResult);
        setLoading(false);
      }, 6200);

    } catch (err) {
      console.error("Analysis route error:", err);
      setLoading(false);
    }
  };

  const handleLeaderboardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result || !moggerName.trim() || !image) return;

    try {
      const resp = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: moggerName.trim(),
          score: result.score,
          avatarUrl: image
        })
      });

      if (resp.ok) {
        setSubmitted(true);
        onScanComplete(result, moggerName.trim(), image);
      }
    } catch (err) {
      console.error("Leaderboard submit error:", err);
    }
  };

  // Clean camera connection on dismount
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  return (
    <div className="space-y-8">
      {/* Main Layout: Bento Style Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive Scanning Zone */}
        <div className="lg:col-span-7 space-y-6">
          <section className="glass-card cyan-accent-border p-6 md:p-8 rounded-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-headline font-black text-2xl uppercase tracking-tight text-[#00daf8]">
                INTERACTIVE ZONE
              </h2>
              <span className="font-mono text-[10px] bg-[#00e0ff]/20 border border-[#00daf8] text-[#00daf8] px-2.5 py-1 uppercase rounded-sm font-bold animate-pulse">
                SYSTEM: ONLINE
              </span>
            </div>

            {/* Camera / Upload Placeholder Portal */}
            <div className="relative aspect-square w-full bg-[#0e0e0e] border-2 border-dashed border-[#3b494c] rounded-lg overflow-hidden group hover:border-[#00daf8] transition-colors flex flex-col items-center justify-center">
              {/* Overlay Holographic Grid Background */}
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <img 
                  alt="Scanner Tech Blueprint Overlay" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz_Jck6Oac_L2ft1J8vA6SEimd6F_P1meRiGtOXaAyWWPRUQo5koMGFW70GGBOr9pvGJrusyd5PULNWTTUJ2mUxMw_v2X-t_gIdnTVp1W0Wv0gaIeYZ9idPB81TmPFjz6dqPnu_ujOvNcd7qWwClVm-YGb-Ec200-F7hMqxk_Ud0I_QYM14ef0gCk_JkLlexePPZRrsUKoeO6SP9BFW7vhM31k-aAeo-FvqAhCMVM76_vJjTXv-kDp_GaTJ5-_Wl1MXzdHsn9N-A"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Laser Scanning Loop */}
              {(loading || cameraActive) && <div className="scan-line"></div>}

              {/* Dynamic Sub-Viewports (Camera Connection vs. Image Preview vs. Upload Prompt) */}
              {cameraActive ? (
                <div className="absolute inset-0 z-10 flex flex-col justify-between items-center bg-[#000]">
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                  <div className="absolute bottom-4 flex gap-4 z-20">
                    <button 
                      onClick={capturePhoto}
                      className="px-6 py-2.5 bg-[#00daf8] text-[#0b0b0b] font-headline font-extrabold text-xs uppercase cursor-pointer"
                    >
                      SHUTTER CAPTURE
                    </button>
                    <button 
                      onClick={stopCamera}
                      className="px-6 py-2.5 bg-gray-700 text-white font-headline text-xs uppercase border border-gray-500 cursor-pointer"
                    >
                      CANCEL
                    </button>
                  </div>
                </div>
              ) : image ? (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black">
                  <img src={image} className="max-w-full max-h-full object-contain" alt="Target facial capture" />
                  <button 
                    onClick={() => { setImage(null); setResult(null); }}
                    className="absolute top-4 right-4 p-2 bg-[#121212]/80 hover:bg-[#ff7eb9] hover:text-[#0b0b0b] border border-[#334155] rounded-full text-white transition-colors"
                    title="Clear capture"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="relative text-center p-6 z-10 flex flex-col items-center">
                  <Camera className="w-16 h-16 text-[#859397] mb-4 group-hover:text-[#00daf8] transition-colors" />
                  <p className="font-headline text-base font-bold text-[#e5e2e1] uppercase mb-1">
                    Drag-and-Drop Image File
                  </p>
                  <p className="font-mono text-[10px] text-[#bac9cd] uppercase mb-6">
                    MPEG, PNG, or high-fidelity JPEG standard formats
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="px-5 py-2.5 border border-[#334155] hover:border-[#00daf8] text-[#e5e2e1] hover:text-[#00daf8] font-mono font-bold text-xs uppercase tracking-wider bg-[#121212]/50 cursor-pointer"
                    >
                      UPLOAD LOCAL PHOTO
                    </button>
                    <button 
                      onClick={startCamera}
                      className="px-5 py-2.5 bg-[#00e0ff]/15 hover:bg-[#00daf8] border border-[#00daf8] text-[#00daf8] hover:text-[#0b0b0b] font-mono font-bold text-xs uppercase tracking-wider cursor-pointer"
                    >
                      ACTIVATE LIVE WEBCAM
                    </button>
                  </div>
                </div>
              )}

              {/* Hidden Local Upload Connector */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
                accept="image/*"
              />
              <canvas ref={canvasRef} className="hidden" />
            </div>

            {/* Analysis Loader Progress Panel */}
            {loading && (
              <div className="mt-6 p-4 bg-[#0e0e0e] border border-[#ff7eb9]/20 font-mono text-xs text-left text-[#ff7eb9] uppercase space-y-2">
                <div className="flex items-center justify-between text-[10px] text-[#bac9cd]">
                  <span>MOGGER CORE STATUS PRINT</span>
                  <span className="animate-pulse">ANALYSIS LEVEL: {Math.min(Math.floor((loadingPhase + 1) * 14.5), 100)}%</span>
                </div>
                <div className="h-1 bg-gray-800 w-full overflow-hidden">
                  <div className="h-full bg-[#ff7eb9] transition-all duration-300" style={{ width: `${(loadingPhase + 1) * 14.2}%` }}></div>
                </div>
                <div className="pt-2 text-[10px] text-[#ff7eb9] font-medium animate-pulse space-y-1">
                  <div>&gt;&gt; {loadingMessages[loadingPhase]}</div>
                  {loadingPhase > 0 && <div className="text-gray-500 font-normal">&gt;&gt; COMPLETE... METER LOG SECURED</div>}
                </div>
              </div>
            )}

            {/* Trigger Button */}
            {!cameraActive && (
              <button 
                onClick={triggerAnalyze}
                disabled={!image || loading}
                className={`mt-6 w-full py-4 font-headline text-lg font-black uppercase tracking-tighter border-2 select-none duration-150 ${
                  image && !loading
                    ? 'bg-[#00daf8] text-[#0b0b0b] border-[#00daf8] hover:bg-transparent hover:text-[#00daf8] active:scale-95 cursor-pointer'
                    : 'bg-[#1c1b1b] text-gray-600 border-[#334155] cursor-not-allowed'
                }`}
              >
                {loading ? "SCANNING FACIAL SYMMETRY..." : "ANALYZE MY FACE"}
              </button>
            )}
          </section>
        </div>

        {/* Right Column: Dynamic Analysis Stats Sheet */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Output PSL Rating Card */}
          <section className="glass-card p-6 md:p-8 rounded-lg relative overflow-hidden">
            <h3 className="font-mono text-[10px] font-bold text-[#bac9cd] uppercase tracking-wider mb-2">
              CURRENT STATUS
            </h3>
            
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-mono text-5xl md:text-6xl text-[#00daf8] font-black tracking-tighter">
                [ {result ? result.score.toFixed(1) : "7.5"} 
                <span className="text-xl md:text-2xl text-[#bac9cd]/30 font-bold ml-2">/ 10</span> ]
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-[#00daf8] text-[#0b0b0b] font-mono text-[10px] font-black px-3.5 py-1.5 uppercase rounded-sm tracking-widest leading-none">
                {result ? result.status : "GIGACHAD"}
              </span>
              <span className="text-[#bac9cd] font-sans text-xs italic">
                {result 
                  ? (result.status === 'GIGACHAD PRIME' ? 'Divine S-Tier Ascendance' : result.status === 'GIGACHAD' ? 'Elite Tier Achievement' : result.status === 'CHAD' ? 'Positive Aesthetic Stature' : 'In Need of Rigorous Mewing')
                  : 'Elite Tier Achievement'
                }
              </span>
            </div>
          </section>

          {/* Technical breakdown bar scales */}
          <section className="glass-card p-6 md:p-8 rounded-lg space-y-5">
            <h3 className="font-mono text-[10px] font-bold text-[#bac9cd] uppercase tracking-wider">
              FACIAL METRICS
            </h3>

            {/* JAWLINE DEFINITION */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] font-bold tracking-wide">
                <span>JAWLINE DEFINITION</span>
                <span className="text-[#00daf8]">{result ? result.metrics.jawlineDefinition : "94"}%</span>
              </div>
              <div className="h-1 bg-[#1c1b1b] w-full overflow-hidden">
                <div 
                  className="h-full bg-[#00daf8] transition-all duration-1000 ease-out" 
                  style={{ width: `${result ? result.metrics.jawlineDefinition : 94}%` }}
                ></div>
              </div>
            </div>

            {/* CANTHAL TILT */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] font-bold tracking-wide">
                <span>CANTHAL TILT</span>
                <span className="text-[#00daf8] uppercase">{result ? result.metrics.canthalTilt : "POSITIVE"}</span>
              </div>
              <div className="h-1 bg-[#1c1b1b] w-full overflow-hidden">
                <div 
                  className="h-full bg-[#00daf8] transition-all duration-1000 ease-out" 
                  style={{ 
                    width: result 
                      ? (result.metrics.canthalTilt === 'POSITIVE' ? '100%' : result.metrics.canthalTilt === 'NEUTRAL' ? '50%' : '15%') 
                      : '100%' 
                  }}
                ></div>
              </div>
            </div>

            {/* MIDFACE RATIO */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] font-bold tracking-wide">
                <span>MIDFACE RATIO</span>
                <span className="text-[#00daf8]">{result ? result.metrics.midfaceRatio.toFixed(2) : "0.98"}</span>
              </div>
              <div className="h-1 bg-[#1c1b1b] w-full overflow-hidden">
                <div 
                  className="h-full bg-[#00daf8] transition-all duration-1000 ease-out" 
                  style={{ width: `${result ? Math.min((result.metrics.midfaceRatio / 1.3) * 100, 100) : 85}%` }}
                ></div>
              </div>
            </div>

            {/* Extra analytical details (only visible after real AI analyzes it) */}
            {result && (
              <div className="pt-2 border-t border-[#334155]/50 grid grid-cols-2 gap-3 text-left font-mono text-[10px] text-[#bac9cd]/80 leading-relaxed uppercase">
                <div>&gt;&gt; SYMMETRIC: {result.metrics.symmetry.toFixed(1)}</div>
                <div>&gt;&gt; MANDIBLE: {result.metrics.jawAngle}°</div>
                <div>&gt;&gt; EYE SPACING: {result.metrics.eyeSpacing}</div>
                <div>&gt;&gt; PHILTRUM: {result.metrics.philtrum}</div>
                <div>&gt;&gt; BROW RIDGE: {result.metrics.browRidge}</div>
                <div>&gt;&gt; TEXTURE: {result.metrics.skinTexture}</div>
              </div>
            )}
          </section>

          {/* Aesthetic mastery badge portal */}
          <section className="glass-card p-6 rounded-lg flex items-center gap-4">
            <div className="w-12 h-12 bg-[#201f1f] rounded-sm flex items-center justify-center border border-[#334155] flex-shrink-0">
              <Award className="text-[#00daf8] w-6 h-6" />
            </div>
            <div>
              <h4 className="font-headline font-black text-sm text-[#e5e2e1] uppercase tracking-tight">ASCENDED MEMBER</h4>
              <p className="font-sans text-xs text-[#bac9cd]">Top 0.1% of global scans this month.</p>
            </div>
          </section>

          {/* Submit Scanned Face to Leaderboard (Only if Scan Complete) */}
          {result && !submitted && (
            <section className="glass-card p-6 rounded-lg border border-[#00daf8]/40 space-y-4 animate-fade-in">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-[#00daf8] w-5 h-5" />
                <h4 className="font-headline font-black text-sm text-[#e5e2e1] uppercase tracking-tight">
                  MOG THE GLOBAL HALL OF FAME
                </h4>
              </div>
              
              <p className="font-sans text-xs text-[#bac9cd] leading-relaxed">
                Your PSL Score puts you in elite territory. Register your coordinates to appear on the global leaderboard directly.
              </p>

              <form onSubmit={handleLeaderboardSubmit} className="space-y-3">
                <input 
                  type="text" 
                  value={moggerName}
                  onChange={(e) => setMoggerName(e.target.value)}
                  placeholder="ENTER MOGGER HANDLE NAME"
                  required
                  maxLength={20}
                  className="w-full bg-[#0e0e0e] border border-[#334155] focus:border-[#00daf8] p-3 text-xs font-mono text-[#e5e2e1] placeholder:text-[#bac9cd]/30 focus:outline-none uppercase"
                />
                
                <button 
                  type="submit" 
                  className="w-full py-3 bg-[#00daf8] text-[#0b0b0b] font-headline font-black text-xs uppercase tracking-wider hover:bg-transparent hover:text-[#00daf8] border border-[#00daf8] duration-150 active:scale-95 cursor-pointer"
                >
                  UPLOAD RECORD &amp; ASCEND
                </button>
              </form>
            </section>
          )}

          {submitted && (
            <div className="flex gap-2.5 items-center p-3.5 bg-green-950/20 border border-green-500 rounded-lg text-green-400 font-mono text-xs uppercase">
              <UserCheck className="w-5 h-5 flex-shrink-0" />
              <span>CO-ORDINATES SENT SECURELY! CHECK THE LEADERBOARD TAB.</span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
