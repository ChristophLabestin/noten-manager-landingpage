import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, CheckCircle2, MessageSquare, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [contactMethod, setContactMethod] = useState<'email' | 'phone'>('email');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="contact" className="pt-12 pb-24 lg:py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-20 left-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Increased gap from 12 to 24 on mobile to fix spacing issue */}
        <div className="grid lg:grid-cols-2 gap-y-16 lg:gap-16 items-start">
          
          {/* Left: Contact Info - Centered on Tablet (md) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-24 flex flex-col md:items-center lg:items-start text-left md:text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 mb-6">
              <MessageSquare size={14} className="text-blue-400" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Kontakt</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Noch Fragen zum NotenManager? <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Schreib uns.</span>
            </h2>
            <p className="text-slate-400 mb-10 text-xl leading-relaxed max-w-xl">
              Wir sind ein Team aus Studenten und Entwicklern und helfen dir bei allen Themen rund um den NotenManager, den Abi-Rechner oder Schullizenzen.
            </p>

            <div className="grid gap-6 w-full md:max-w-md lg:w-full">
              <div className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-2xl border border-slate-800 text-left">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 shrink-0">
                  <Mail />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Email</h4>
                  <p className="text-slate-400 text-base">support@fosbos-notenmanager.de</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-2xl border border-slate-800 text-left">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 shrink-0">
                  <MapPin />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Standort</h4>
                  <p className="text-slate-400 text-base">Berlin, Deutschland</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#020617]/90 backdrop-blur-md border border-white/5 p-8 rounded-3xl shadow-2xl relative overflow-hidden"
          >
            {formState === 'success' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#020617] z-20 text-center p-8 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Nachricht gesendet!</h3>
                <p className="text-slate-400 text-lg mb-8">Wir melden uns so schnell wie möglich bei dir.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="text-base text-blue-400 hover:text-blue-300 font-bold bg-blue-900/20 px-6 py-3 rounded-xl hover:bg-blue-900/40 transition-colors"
                >
                  Neue Nachricht schreiben
                </button>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-700 text-lg"
                    placeholder="Max Mustermann"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-700 text-lg"
                    placeholder="max@beispiel.de"
                  />
                </div>
              </div>

              {/* Preferred Contact Method Selection */}
              <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Bevorzugter Kontaktweg</label>
                    <div className="grid grid-cols-2 gap-4">
                    <div 
                        onClick={() => setContactMethod('email')}
                        className={`cursor-pointer border rounded-xl p-3 flex items-center gap-3 transition-all ${contactMethod === 'email' ? 'bg-blue-600/10 border-blue-500 ring-1 ring-blue-500' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}
                    >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${contactMethod === 'email' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>
                            <Mail size={16} />
                        </div>
                        <span className={`text-sm font-bold ${contactMethod === 'email' ? 'text-white' : 'text-slate-400'}`}>Per Email</span>
                    </div>

                    <div 
                        onClick={() => setContactMethod('phone')}
                        className={`cursor-pointer border rounded-xl p-3 flex items-center gap-3 transition-all ${contactMethod === 'phone' ? 'bg-purple-600/10 border-purple-500 ring-1 ring-purple-500' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}
                    >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${contactMethod === 'phone' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-500'}`}>
                            <Phone size={16} />
                        </div>
                        <span className={`text-sm font-bold ${contactMethod === 'phone' ? 'text-white' : 'text-slate-400'}`}>Rückruf</span>
                    </div>
                    </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Betreff</label>
                <div className="relative">
                    <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer text-lg">
                    <option>Allgemeine Anfrage</option>
                    <option>Bug Report</option>
                    <option>Feature Vorschlag</option>
                    <option>Partnerschaft</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Nachricht</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-700 resize-none text-lg"
                  placeholder="Deine Nachricht an uns..."
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={formState === 'submitting'}
                className="w-full bg-white hover:bg-slate-200 text-slate-950 font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group text-lg"
              >
                {formState === 'submitting' ? (
                  <span className="animate-pulse">Sende...</span>
                ) : (
                  <>
                    Nachricht senden <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
