import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';
import Link from './Link';
import appIcon from '../assets/appicon.png';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-slate-950/70 backdrop-blur-xl border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)] py-3' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Redesigned */}
          <Link href="/" className="flex items-center gap-3 cursor-pointer group relative z-50">
            <div className="relative w-10 h-10">
                {/* Glow behind */}
                <div className="absolute inset-0 bg-blue-600 rounded-xl blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Main Logo Container */}
                <div className="relative w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg group-hover:-translate-y-1 transition-transform duration-300 overflow-hidden border border-white/10">
                    
                    {/* Inner Texture */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.4),transparent)]" />
                    
                    {/* App Icon */}
                    <img
                      src={appIcon}
                      alt="NotenManager"
                      className="w-8 h-8 z-10 rounded-lg drop-shadow-md object-contain transform group-hover:scale-105 transition-transform"
                    />

                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:animate-shimmer z-20" />
                </div>
            </div>
            
            <div className="flex flex-col">
                <span className="text-lg font-bold font-display tracking-tight text-white leading-none group-hover:text-blue-100 transition-colors">
                  NotenManager
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mt-1 group-hover:text-blue-400 transition-colors">
                  FOS/BOS
                </span>
            </div>
          </Link>

          {/* Desktop Menu - Centered & Floating */}
          <div className="hidden md:flex items-center bg-slate-900/40 border border-white/5 rounded-full px-2 py-1.5 backdrop-blur-sm shadow-sm">
            {NAV_ITEMS.map((item) => (
              <Link 
                key={item.label} 
                href={item.href}
                className="relative px-5 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                onMouseEnter={() => setHoveredPath(item.href)}
                onMouseLeave={() => setHoveredPath(null)}
              >
                {hoveredPath === item.href && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex relative group overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-900">
                <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2E8F0_0%,#393BB2_50%,#E2E8F0_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-5 py-2 text-sm font-bold text-white backdrop-blur-3xl transition-all group-hover:bg-slate-900 group-hover:text-blue-200">
                  <Sparkles size={14} className="mr-2 text-blue-400" /> App Starten
                </span>
            </button>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800/50 text-white hover:bg-slate-700 transition-colors"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-40 bg-slate-950/90 md:hidden flex flex-col pt-32 px-6"
          >
             <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, i) => (
                    <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.1 }}
                    >
                         <Link 
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 text-xl font-bold text-white mb-2 active:scale-95 transition-transform"
                        >
                            {item.label}
                            <ChevronRight size={20} className="text-slate-500" />
                        </Link>
                    </motion.div>
                ))}
             </div>
             
             <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8"
             >
                 <button className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg shadow-lg shadow-blue-900/20 active:scale-95 transition-transform">
                     Jetzt App Laden
                 </button>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
