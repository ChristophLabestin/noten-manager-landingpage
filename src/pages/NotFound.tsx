import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from '../components/Link';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Home, Search, Ghost, RotateCcw } from 'lucide-react';

const NotFound: React.FC = () => {
  const [points, setPoints] = useState(15);
  const [showGhost, setShowGhost] = useState(false);
  const controls = useAnimation();

  // Restart Animation
  const startAnimation = async () => {
    setShowGhost(false);
    setPoints(15);
    
    // Reset Ring
    controls.set({ strokeDashoffset: 0, stroke: '#4ade80' }); // Green

    // Wait a moment
    await new Promise(r => setTimeout(r, 500));

    // Animate Ring to Red and Empty
    controls.start({
        strokeDashoffset: 700, // Empty
        stroke: '#ef4444', // Red
        transition: { duration: 2, ease: "easeInOut" }
    });

    // Animate Numbers
    const duration = 2000;
    const steps = 15;
    const stepTime = duration / steps;
    
    let current = 15;
    const timer = setInterval(() => {
        current -= 1;
        if (current <= 0) {
            setPoints(0);
            clearInterval(timer);
            setTimeout(() => setShowGhost(true), 200); // Reveal ghost shortly after 0
        } else {
            setPoints(current);
        }
    }, stepTime);
  };

  useEffect(() => {
    startAnimation();
  }, []);

  // Helper for text color during countdown
  const getTextColor = () => {
      if (points > 10) return 'text-green-400';
      if (points > 5) return 'text-yellow-400';
      return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 flex flex-col overflow-hidden">
      <Navbar />

      <main className="flex-grow relative flex flex-col items-center justify-center pt-24 pb-20 px-6">
        
        {/* --- Dynamic Background --- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Soft spotlight behind center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 blur-[100px] rounded-full" />
            
            {/* Floating Grades Background */}
            <div className="absolute inset-0 opacity-10">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-4xl font-bold text-slate-500 select-none"
                        initial={{ 
                            x: Math.random() * window.innerWidth, 
                            y: Math.random() * window.innerHeight,
                            opacity: 0 
                        }}
                        animate={{ 
                            y: [0, -100], 
                            opacity: [0, 0.5, 0] 
                        }}
                        transition={{ 
                            duration: 10 + Math.random() * 10, 
                            repeat: Infinity, 
                            delay: Math.random() * 5 
                        }}
                    >
                        {['15', '00', '08', '12', '04', '14'][i]}
                    </motion.div>
                ))}
            </div>
        </div>

        <div className="relative z-10 flex flex-col items-center max-w-2xl w-full">
            
            {/* --- The Grade HUD --- */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 mb-10 group cursor-pointer" onClick={startAnimation}>
                {/* Glass Container */}
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xl rounded-full shadow-2xl border border-white/5 group-hover:scale-105 transition-transform duration-500"></div>
                
                {/* SVG Ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-90 p-4 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]" viewBox="0 0 300 300">
                    {/* Background Track */}
                    <circle cx="150" cy="150" r="120" fill="none" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
                    {/* Animated Progress */}
                    <motion.circle 
                        cx="150" cy="150" r="120" 
                        fill="none" 
                        strokeWidth="12" 
                        strokeLinecap="round"
                        strokeDasharray="754" // 2 * PI * 120
                        strokeDashoffset="0"
                        animate={controls}
                        className="drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                    />
                </svg>

                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                        {showGhost ? (
                            <motion.div
                                key="ghost"
                                initial={{ scale: 0, opacity: 0, rotate: -45 }}
                                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={{ type: "spring", bounce: 0.5 }}
                                className="flex flex-col items-center"
                            >
                                <div className="text-slate-300 mb-2 filter drop-shadow-[0_0_20px_rgba(148,163,184,0.3)]">
                                    <Ghost size={80} strokeWidth={1.5} />
                                </div>
                                <span className="text-xl font-bold text-slate-400">404</span>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="points"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 1.5, opacity: 0 }}
                                className="flex flex-col items-center"
                            >
                                <span className={`text-7xl md:text-8xl font-bold font-display tracking-tighter tabular-nums ${getTextColor()} drop-shadow-lg`}>
                                    {points.toString().padStart(2, '0')}
                                </span>
                                <span className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mt-2">Punkte</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                
                {/* Replay Hint */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <div className="bg-slate-800/80 p-2 rounded-full text-slate-400 hover:text-white transition-colors">
                        <RotateCcw size={16} />
                     </div>
                </div>
            </div>

            {/* --- Text Content --- */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="text-center"
            >
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                    Seite nicht gefunden.
                </h1>
                <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-md mx-auto leading-relaxed">
                    Diese Seite hat leider <span className="text-red-400 font-bold">0 Punkte</span> erzielt und wurde nicht gefunden.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 group">
                        <Home size={18} />
                        Zurück zum Start
                    </Link>
                    <Link href="/helpcenter" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800/50 border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                        <Search size={18} />
                        Suche im Help Center
                    </Link>
                </div>
            </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;