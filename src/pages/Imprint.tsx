import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Globe, ShieldCheck } from 'lucide-react';

const Imprint: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      
      <main className="pt-32 pb-24 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] -z-10 animate-blob" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] -z-10 animate-blob animation-delay-2000" />
        
        <div className="max-w-4xl mx-auto px-6">
          
          {/* Header Section */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-6 backdrop-blur-sm">
                    <ShieldCheck size={14} className="text-blue-400" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Rechtliches</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
                  Impressum
                </h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                  Angaben gemäß § 5 TMG
                </p>
            </motion.div>
          </div>

          {/* Contact Cards Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12"
          >
             <div className="bg-slate-900/50 border border-white/5 p-6 rounded-2xl flex items-start gap-4 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/20">
                    <MapPin size={20} />
                </div>
                <div>
                    <h3 className="text-white font-bold mb-1">Anschrift</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        NotenManager Pro<br />
                        Max Mustermann<br />
                        Musterstraße 1<br />
                        12345 Musterstadt
                    </p>
                </div>
             </div>

             <div className="bg-slate-900/50 border border-white/5 p-6 rounded-2xl flex flex-col justify-center gap-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0 border border-purple-500/20">
                        <Mail size={16} />
                    </div>
                    <span className="text-slate-300 text-sm">support@fosbos-notenmanager.de</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0 border border-purple-500/20">
                        <Phone size={16} />
                    </div>
                    <span className="text-slate-300 text-sm">+49 (0) 123 456789</span>
                </div>
             </div>
          </motion.div>

          {/* Main Legal Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-[#020617]/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
             {/* Decorative Top Line */}
             <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50"></div>

             <div className="space-y-8 text-slate-300 relative z-10">
               <section className="space-y-3 border-l border-blue-500/40 pl-5">
                 <h3 className="text-2xl font-display font-bold text-white">Verantwortlich nach § 55 Abs. 2 RStV</h3>
                 <p className="leading-relaxed">
                   Max Mustermann<br />
                   Musterstraße 1<br />
                   12345 Musterstadt
                 </p>
               </section>

               <section className="space-y-3 border-l border-purple-500/40 pl-5">
                 <h3 className="text-2xl font-display font-bold text-white">Haftung für Inhalte</h3>
                 <p className="leading-relaxed">
                   Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                 </p>
               </section>

               <section className="space-y-3 border-l border-green-500/40 pl-5">
                 <h3 className="text-2xl font-display font-bold text-white">Haftung für Links</h3>
                 <p className="leading-relaxed">
                   Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                 </p>
               </section>

               <section className="space-y-3 border-l border-amber-500/40 pl-5">
                 <h3 className="text-2xl font-display font-bold text-white">Urheberrecht</h3>
                 <p className="leading-relaxed">
                   Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                 </p>
               </section>

               <section className="space-y-3 border-l border-pink-500/40 pl-5">
                 <h3 className="text-2xl font-display font-bold text-white">Online-Streitbeilegung</h3>
                 <p className="leading-relaxed">
                   Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
                   <br />
                   <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline decoration-transparent hover:decoration-blue-300">
                     https://ec.europa.eu/consumers/odr/
                   </a>
                   <br />
                   Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                 </p>
               </section>
             </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Imprint;
