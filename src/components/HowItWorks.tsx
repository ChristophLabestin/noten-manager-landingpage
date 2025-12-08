import React from 'react';
import { motion } from 'framer-motion';
import { STEPS } from '../constants';
import { ArrowRight } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative background line */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
            So funktioniert NotenManager
          </h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            In drei Schritten zum berechneten Abi-Schnitt für FOS / BOS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {STEPS.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Step Number Background */}
              <div className="absolute -top-10 text-[120px] font-bold text-slate-800/20 select-none z-0 font-display">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center mb-6 shadow-lg shadow-blue-900/10 group-hover:scale-110 group-hover:border-blue-500/50 transition-all duration-300 relative z-10">
                <step.icon className="w-8 h-8 text-blue-400" />
              </div>

              {/* Connector Arrow (Desktop only, not on last item) */}
              {index < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-[50%] transform translate-x-1/2 text-slate-700">
                  <ArrowRight size={24} />
                </div>
              )}

              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed text-lg relative z-10 px-4">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
