import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Schools from '../components/Schools';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { STATS } from '../constants';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Smartphone } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Stats Section Banner */}
        <section className="border-y border-slate-900 bg-slate-950/50 backdrop-blur-sm py-12 relative z-20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {STATS.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="text-4xl font-bold text-white mb-2 font-display">{stat.value}</div>
                <div className="text-base text-slate-500 uppercase tracking-wider font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <HowItWorks />

        <Features />
        
        <Testimonials />
        
        <Pricing />

        <Schools />

        <FAQ />
        
        <Contact />

        {/* Reworked CTA Section: "The Aurora Box" - High Contrast */}
        <section className="py-12 md:py-20 px-4 md:px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-indigo-600 shadow-[0_20px_100px_-20px_rgba(79,70,229,0.5)]"
            >
              {/* Vibrant Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
              
              {/* Moving Orbs */}
              <motion.div 
                 animate={{ 
                   scale: [1, 1.2, 1], 
                   x: [0, 50, 0], 
                   y: [0, -50, 0] 
                 }}
                 transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute -top-1/2 -right-1/4 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-blue-500 rounded-full blur-[80px] md:blur-[120px] mix-blend-overlay opacity-50"
              />
              <motion.div 
                 animate={{ 
                   scale: [1, 1.3, 1], 
                   x: [0, -30, 0], 
                   y: [0, 30, 0] 
                 }}
                 transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                 className="absolute -bottom-1/2 -left-1/4 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-pink-400 rounded-full blur-[80px] md:blur-[100px] mix-blend-overlay opacity-50"
              />

              {/* Grid Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:80px_80px] opacity-20"></div>

              {/* Content */}
              <div className="relative z-10 py-16 px-4 md:py-24 md:px-6 text-center">
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 md:mb-8 shadow-xl"
                >
                    <Sparkles size={14} className="text-yellow-300 fill-yellow-300 md:w-4 md:h-4" />
                    <span className="text-xs md:text-base font-bold text-white tracking-wide">FOS / BOS 13 Update Live</span>
                </motion.div>

                <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight mb-6 md:mb-8 drop-shadow-sm leading-[1.45]">
                   Abi-Notenrechner. <br className="hidden md:block" />
                   Immer im Blick.
                </h2>
                
                <p className="text-lg md:text-2xl text-indigo-100 max-w-2xl mx-auto leading-relaxed mb-8 md:mb-12 font-medium px-2">
                   Hol dir jetzt die NotenManager App für iOS und Android. <br className="hidden sm:block"/>
                   Trage Punkte aus Klausuren, Seminararbeit oder Praktikum ein – der Abi-Rechner liefert sofort den offiziellen FOS/BOS-Schnitt.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5">
                   <button className="h-14 md:h-16 px-8 md:px-10 rounded-2xl bg-white text-indigo-900 font-extrabold text-lg md:text-xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.3)] hover:-translate-y-1 transition-all flex items-center gap-3 w-full sm:w-auto justify-center group">
                      <Smartphone size={20} className="md:w-6 md:h-6" />
                      App Laden
                   </button>
                   <button className="h-14 md:h-16 px-8 md:px-10 rounded-2xl bg-indigo-950/30 border border-white/30 text-white font-bold text-lg md:text-xl hover:bg-white/10 transition-colors backdrop-blur-sm flex items-center gap-3 w-full sm:w-auto justify-center">
                      Web Version
                   </button>
                </div>

                <div className="mt-8 md:mt-10 text-indigo-200 text-sm md:text-base font-medium opacity-80">
                   Ohne Account starten • Direkt loslegen
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
