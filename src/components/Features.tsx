import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Zap, Smartphone, BarChart3, Cloud, Check, FileText, GraduationCap } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered headline on mobile/tablet, left aligned on desktop */}
        <div className="mb-12 md:mb-20 text-center lg:text-left">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
            Gemacht für <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">FOS & BOS Schüler.</span>
          </h2>
        </div>

        {/* Grid: 1 col mobile, 2 cols tablet (md), 3 cols desktop (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 md:auto-rows-fr">
          
          {/* Card 1: Calculator (15-Punkte System) */}
          <BentoCard className="md:col-span-2 lg:col-span-2 lg:col-start-2">
            <div className="absolute right-0 top-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform rotate-12 translate-x-10 -translate-y-10 hidden sm:block">
                <Calculator size={180} />
            </div>
            <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-400">
                      <Calculator size={24} className="md:w-7 md:h-7" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3">15-Punkte System</h3>
                  <p className="text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed">
                    Gib 0-15 Punkte ein, sieh sofort den offiziellen Abi-Notenschnitt. Der Rechner nutzt den FOS/BOS Notenschlüssel – ganz ohne Kopfrechnen.
                  </p>
                </div>
                <div className="mt-8 flex gap-2 md:gap-3 flex-wrap">
                   <div className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs md:text-sm font-bold">13 Punkte</div>
                   <div className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs md:text-sm font-bold">11 Punkte</div>
                   <div className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs md:text-sm font-bold">08 Punkte</div>
                </div>
            </div>
          </BentoCard>

          {/* Card 2: Chart (Leistungsnachweis) */}
          <BentoCard className="md:col-span-1 lg:col-span-1">
             <div className="flex flex-col h-full justify-between">
               <div>
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-yellow-500/20 rounded-2xl flex items-center justify-center mb-6 text-yellow-400">
                      <BarChart3 size={24} className="md:w-7 md:h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Leistungsnachweis</h3>
                  <p className="text-slate-400 text-base md:text-lg">Visualisiere deine Notenentwicklung je Halbjahr und erkenne, wie nah du deinem Ziel-Schnitt bist.</p>
               </div>
               <div className="h-24 mt-6 flex items-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                  {[60, 80, 70, 90, 85].map((h, i) => (
                      <div key={i} className="flex-1 bg-yellow-400 rounded-t-sm" style={{ height: `${h}%` }}></div>
                  ))}
               </div>
             </div>
          </BentoCard>

          {/* Card 3: Phone (App Store) */}
          <BentoCard className="md:col-span-1 md:row-span-2 lg:col-span-1 lg:row-span-2 lg:col-start-1 lg:row-start-1">
             <div className="p-6 md:p-8 pb-0 z-10 flex flex-col h-full">
                <div>
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6 text-green-400">
                        <Smartphone size={24} className="md:w-7 md:h-7" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">App Store & Play Store</h3>
                    <p className="text-slate-400 text-base md:text-lg mb-6">Die volle Power gibt es nur in der App: native FOS/BOS-Notenverwaltung mit Abi-Rechner, Widgets und Offline-Modus.</p>
                </div>
                
                {/* Phone Graphic */}
                <div className="h-64 md:h-auto flex-grow mt-4 flex justify-center items-end relative overflow-hidden">
                    <div className="w-[85%] bg-black border-[6px] border-slate-800 rounded-t-[2rem] border-b-0 shadow-2xl relative -bottom-2 transition-transform group-hover:-translate-y-2">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-800 rounded-b-xl z-20"></div>
                        <div className="p-4 pt-10 space-y-3">
                            <div className="h-8 bg-slate-800/50 rounded w-1/2 mb-6"></div>
                            <div className="flex justify-between items-center bg-slate-800/30 p-3 rounded-xl">
                                <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-xs text-white">M</div>
                                <div className="text-white text-sm font-bold">12 Pkt</div>
                            </div>
                            <div className="flex justify-between items-center bg-slate-800/30 p-3 rounded-xl">
                                <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-xs text-white">D</div>
                                <div className="text-white text-sm font-bold">09 Pkt</div>
                            </div>
                            <div className="flex justify-between items-center bg-slate-800/30 p-3 rounded-xl opacity-50">
                                <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-xs text-white">E</div>
                                <div className="text-white text-sm font-bold">11 Pkt</div>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
          </BentoCard>

          {/* Card 4: Cloud Sync */}
          <BentoCard className="md:col-span-1 lg:col-span-1">
            <div className="flex flex-col h-full">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 text-indigo-400">
                    <Cloud size={24} className="md:w-7 md:h-7" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Sync & Backup</h3>
                <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-6">
                    Dein Fortschritt liegt verschlüsselt in Deutschland – DSGVO-konformer Cloud Sync und Backup.
                </p>
                <div className="mt-auto space-y-2">
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <Check size={14} className="text-indigo-400" /> <span>Automatisch</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <Check size={14} className="text-indigo-400" /> <span>Verschlüsselt</span>
                    </div>
                </div>
            </div>
          </BentoCard>

          {/* Card 5: Fachreferat & Seminar */}
          <BentoCard className="md:col-span-1 lg:col-span-1">
             <div className="flex flex-col h-full">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-pink-500/20 rounded-2xl flex items-center justify-center mb-6 text-pink-400">
                    <FileText size={24} className="md:w-7 md:h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Fachreferat & Seminar</h3>
                <p className="text-slate-400 text-base md:text-lg mb-6">Spezielle Eingabefelder für Seminararbeit, Fachreferat und fpA – automatisch richtig gewichtet.</p>
                
                {/* Mockup Inputs instead of progress bar */}
                <div className="mt-auto flex flex-col gap-2 w-full opacity-90">
                   <div className="bg-slate-800/60 rounded-lg p-2.5 flex items-center justify-between border border-white/5">
                      <span className="text-xs text-slate-400 font-medium">Seminararbeit</span>
                      <div className="bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-bold px-2 py-0.5 rounded">28 Pkt</div>
                   </div>
                   <div className="bg-slate-800/60 rounded-lg p-2.5 flex items-center justify-between border border-white/5">
                      <span className="text-xs text-slate-400 font-medium">Fachreferat</span>
                      <div className="bg-slate-700/50 text-slate-500 text-xs font-bold px-2 py-0.5 rounded border border-slate-600/30">--</div>
                   </div>
                </div>
             </div>
          </BentoCard>

          {/* Card 6: FOS/BOS Spezialisiert */}
          <BentoCard className="md:col-span-1 lg:col-span-2">
             <div className="flex flex-col h-full items-start">
               <div className="text-left w-full">
                   <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center mb-6 text-blue-400">
                       <GraduationCap size={24} className="md:w-7 md:h-7" />
                   </div>
                   <h3 className="text-xl md:text-2xl font-bold text-white mb-3">FOS & BOS Spezialisiert</h3>
                   <p className="text-slate-400 text-base md:text-lg">
                       Wir kennen die Strukturen. Egal ob Technik, Wirtschaft oder Sozial – der Rechner passt sich deinem Zweig und den BayFOBOSO-Vorgaben an.
                   </p>
                </div>
                
                {/* Pills below text now */}
                <div className="mt-8 flex gap-2 flex-wrap justify-start">
                    <span className="px-3 py-1.5 bg-slate-800/60 hover:bg-slate-800 transition-colors rounded-lg text-xs md:text-sm font-medium text-slate-300 border border-slate-700/50">Technik</span>
                    <span className="px-3 py-1.5 bg-slate-800/60 hover:bg-slate-800 transition-colors rounded-lg text-xs md:text-sm font-medium text-slate-300 border border-slate-700/50">Wirtschaft</span>
                    <span className="px-3 py-1.5 bg-slate-800/60 hover:bg-slate-800 transition-colors rounded-lg text-xs md:text-sm font-medium text-slate-300 border border-slate-700/50">Sozial</span>
                    <span className="px-3 py-1.5 bg-slate-800/60 hover:bg-slate-800 transition-colors rounded-lg text-xs md:text-sm font-medium text-slate-300 border border-slate-700/50">Gesundheit</span>
                    <span className="px-3 py-1.5 bg-slate-800/60 hover:bg-slate-800 transition-colors rounded-lg text-xs md:text-sm font-medium text-slate-300 border border-slate-700/50">Kunst</span>
                    <span className="px-3 py-1.5 bg-slate-800/60 hover:bg-slate-800 transition-colors rounded-lg text-xs md:text-sm font-medium text-slate-300 border border-slate-700/50">Internationale W.</span>
                </div>
             </div>
          </BentoCard>

        </div>
      </div>
    </section>
  );
};

interface BentoCardProps {
    children: React.ReactNode;
    className?: string;
}

const BentoCard: React.FC<BentoCardProps> = ({ children, className = "" }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -5 }}
            className={`group relative overflow-hidden bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-3xl p-6 md:p-8 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all duration-300 ${className}`}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            {children}
        </motion.div>
    );
};

export default Features;
