import React from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle2, ArrowRight, LayoutDashboard, Users, Info } from 'lucide-react';
import Link from './Link';

const Schools: React.FC = () => {
  return (
    <section id="schools" className="py-16 md:py-24 bg-[#020617]/90 backdrop-blur-sm relative overflow-hidden border-y border-white/5">
      {/* Background Gradient - subtle deep glow */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-blue-950/20 blur-[120px] -z-10"></div>
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 backdrop-blur-sm">
              <Building2 size={14} className="text-blue-400" />
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wide">Für Bildungseinrichtungen</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold font-display mb-6 text-white">
              Digitale Notenverwaltung <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">für die ganze Schule.</span>
            </h2>
            
            <p className="text-slate-400 text-lg md:text-xl mb-8 leading-relaxed">
              Schullizenzen für den NotenManager: Abi-Rechner, FOS/BOS-Vorlagen und Datenschutz made in Germany – inklusive Verwaltungsportal.
            </p>

            {/* Detailed List */}
            <div className="bg-[#0b1221]/80 border border-white/5 rounded-2xl p-6 mb-8 backdrop-blur-md text-left">
                <ul className="space-y-4">
                  {[
                    'Alle Premium-Features inkl. Abi-Notenrechner für alle Schüler',
                    'Mengenrabatt ab 50 Lizenzen mit flexibler Laufzeit',
                    'Eigenes Admin-Portal und Teacher Connect Verwaltung',
                    'Serverstandort Deutschland & DSGVO-Konformität',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-0.5 rounded-full bg-green-500/10 p-1 flex-shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                      </div>
                      <span className="text-slate-300 font-medium text-base md:text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/schools#contact" className="bg-white text-slate-950 font-bold px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105 transition-all flex items-center justify-center gap-2 text-base group">
                Angebot anfordern <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/schools#hero" className="bg-white/5 text-white font-medium px-8 py-4 rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-base">
                Mehr erfahren <Info size={18} />
              </Link>
            </div>
          </motion.div>

          {/* Visual - Animated Rich Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative hidden lg:block perspective-1000"
          >
            {/* Card Stack Effect */}
            <div className="absolute top-4 left-4 right-0 bottom-0 bg-blue-600/5 rounded-3xl -z-10 rotate-3 border border-blue-500/10"></div>
            
            <div className="bg-[#0b1221]/90 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden transform transition-transform hover:scale-[1.02] duration-500">
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
               
               <div className="relative z-10 flex flex-col gap-6">
                  
                  {/* Admin Portal Card - Floating */}
                  <motion.div 
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-full bg-[#020617] border border-white/10 rounded-xl p-5 shadow-lg group hover:border-blue-500/30 transition-colors"
                  >
                    <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-blue-500/10 rounded-lg text-blue-400">
                                <LayoutDashboard size={16}/>
                            </div>
                            <span className="text-base font-bold text-slate-200">Schul-Admin</span>
                        </div>
                        <div className="text-xs text-green-400 font-medium px-2 py-0.5 bg-green-500/10 rounded flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            Live
                        </div>
                    </div>
                    <div className="flex justify-between items-center text-sm text-slate-400 mb-2">
                      <span>Lizenz Nutzung</span>
                      <span className="text-white font-medium">87%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 mb-1 overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-600 to-blue-400 w-[87%] h-full relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                    <div className="text-right text-xs text-slate-500">350 / 400 vergeben</div>
                  </motion.div>

                  {/* Feature Upgrade */}
                  <div className="grid grid-cols-2 gap-4">
                     <motion.div 
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        className="bg-slate-900 border border-purple-500/40 rounded-xl p-4 shadow-[0_0_25px_rgba(168,85,247,0.15)] relative overflow-hidden z-10"
                     >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 blur-xl rounded-full -mr-10 -mt-10"></div>
                        <div className="flex items-center gap-2 mb-2 relative z-10">
                            <Users size={16} className="text-purple-400" />
                            <span className="text-xs font-bold text-white">Lehrer</span>
                        </div>
                        <div className="text-2xl font-bold text-white relative z-10">28</div>
                        <div className="text-[10px] text-purple-200/70 relative z-10">Accounts aktiv</div>
                     </motion.div>

                     <motion.div 
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="bg-slate-900 border border-green-500/40 rounded-xl p-4 shadow-[0_0_25px_rgba(34,197,94,0.15)] relative overflow-hidden z-10"
                     >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 blur-xl rounded-full -mr-10 -mt-10"></div>
                        <div className="flex items-center gap-2 mb-2 relative z-10">
                            <CheckCircle2 size={16} className="text-green-400" />
                            <span className="text-xs font-bold text-white">Sync</span>
                        </div>
                         <div className="text-xs font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded w-fit relative z-10 border border-green-500/20">
                            Datenschutz OK
                         </div>
                     </motion.div>
                  </div>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Schools;
