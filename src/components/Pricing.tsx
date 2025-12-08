import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Download, Sparkles } from 'lucide-react';
import { PRICING } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
            Einfache Preise. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Dein Erfolg.</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
             Starte kostenlos im Browser oder teste alle Notenrechner-Features 14 Tage lang in der App – perfekt für FOS/BOS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mx-auto">
          {PRICING.map((tier, index) => {
            const isPopular = tier.recommended;
            const isFree = tier.price === 'Kostenlos';
            
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl p-1 flex flex-col h-full ${
                    isPopular 
                    ? 'z-10 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 shadow-[0_0_40px_rgba(59,130,246,0.15)]' 
                    : 'bg-slate-800/50 border border-white/5'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                   <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1 z-20 whitespace-nowrap">
                     <Sparkles size={12} className="text-purple-600" /> Am Beliebtesten
                   </div>
                )}

                {/* Inner Card Content */}
                <div className={`w-full bg-[#020617] rounded-[1.8rem] flex flex-col relative overflow-hidden h-full ${isPopular ? 'p-6 py-8 lg:py-10' : 'p-6 py-6'}`}>
                    
                    {/* Header */}
                    <div className="mb-6 text-center lg:text-left">
                        <h3 className={`text-lg font-bold mb-2 uppercase tracking-wide ${isPopular ? 'text-blue-400' : 'text-slate-400'}`}>{tier.name}</h3>
                        <div className="flex items-baseline justify-center lg:justify-start gap-1">
                            <span className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">{tier.price}</span>
                            {!isFree && <span className="text-slate-500 font-medium">/Jahr</span>}
                        </div>
                        <p className="text-slate-400 text-sm mt-3 min-h-[auto] lg:min-h-[40px] leading-relaxed">{tier.description}</p>
                    </div>

                    <div className="w-full h-px bg-slate-800/50 mb-6"></div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8 flex-grow">
                        {tier.features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div className={`mt-0.5 rounded-full p-0.5 flex-shrink-0 ${isPopular ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                                    <Check size={10} strokeWidth={3} />
                                </div>
                                <span className={`text-sm leading-snug ${feat.includes('14 Tage') ? 'text-green-400 font-bold' : 'text-slate-300'}`}>{feat}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Action Button */}
                    <button className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] ${
                        isPopular 
                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20' 
                        : 'bg-slate-800 text-white border border-slate-700 hover:bg-slate-700'
                    }`}>
                        {isFree ? (
                             <>Kostenlos starten <ArrowRight size={16} /></>
                        ) : (
                             <>Jetzt downloaden <Download size={16} /></>
                        )}
                    </button>
                    
                    {/* Subtext */}
                    {!isFree && <p className="text-center text-[10px] text-slate-600 mt-3">Kauf in der App</p>}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
