import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, ShieldCheck, ChevronRight } from 'lucide-react';
import Link from './Link';
import { useCookieConsent } from '../context/cookieContext/useCookieConsent';

const CookieBanner: React.FC = () => {
  const { bannerVisible, setConsent } = useCookieConsent();
  const [showDetails, setShowDetails] = useState(false);

  const handleAcceptAll = () => {
    setConsent(true);
  };

  const handleEssentialOnly = () => {
    setConsent(false);
  };

  return (
    <AnimatePresence>
      {bannerVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-[100] md:max-w-md"
        >
          <div className="bg-[#0f172a]/90 backdrop-blur-xl border border-white/10 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.5)] rounded-2xl overflow-hidden relative">
            {/* Top Gradient Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

            <div className="p-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/20">
                  <Cookie size={24} />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-1 flex items-center gap-2">
                    Cookies & Datenschutz
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    Wir nutzen Cookies, um die App funktionsfähig zu machen und dein Nutzungserlebnis zu verbessern (z.B. Merken deiner Einstellungen).
                  </p>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={handleAcceptAll}
                      className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-95"
                    >
                      Alle akzeptieren
                    </button>
                    <button 
                      onClick={handleEssentialOnly}
                      className="flex-1 bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-bold py-2.5 px-4 rounded-xl border border-white/5 transition-all active:scale-95"
                    >
                      Nur notwendige
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                     <button 
                        onClick={() => setShowDetails(!showDetails)}
                        className="text-xs text-slate-500 hover:text-blue-400 font-medium flex items-center gap-1 transition-colors"
                     >
                        Details anzeigen <ChevronRight size={12} className={`transition-transform ${showDetails ? 'rotate-90' : ''}`} />
                     </button>
                     <div className="flex gap-3 text-xs text-slate-600">
                        <Link href="/privacy" className="hover:text-slate-400 transition-colors">Datenschutz</Link>
                        <Link href="/imprint" className="hover:text-slate-400 transition-colors">Impressum</Link>
                     </div>
                  </div>
                </div>
              </div>

              {/* Expandable Details */}
              <AnimatePresence>
                {showDetails && (
                    <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        className="overflow-hidden border-t border-white/5 pt-0"
                    >
                        <div className="space-y-3 pt-4">
                            <div className="flex items-start gap-3">
                                <ShieldCheck size={16} className="text-green-400 mt-0.5" />
                                <div>
                                    <div className="text-white text-xs font-bold">Notwendig</div>
                                    <p className="text-slate-500 text-[10px] leading-tight mt-0.5">Essenziell für die Grundfunktionen der App (z.B. Speichern deiner Noten im Browser).</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 opacity-60">
                                <div className="w-4 h-4 rounded border border-slate-600 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-slate-600 rounded-sm"></div>
                                </div>
                                <div>
                                    <div className="text-slate-300 text-xs font-bold">Analyse (Optional)</div>
                                    <p className="text-slate-500 text-[10px] leading-tight mt-0.5">Anonyme Statistiken, um Fehler zu finden und die App zu verbessern.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
