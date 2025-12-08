import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Lock, FileText, Server, Eye, Cookie } from 'lucide-react';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      
      <main className="pt-32 pb-24 relative overflow-hidden">
         {/* Background Elements */}
         <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] -z-10 animate-blob" />
         <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] -z-10 animate-blob animation-delay-4000" />

        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-6 backdrop-blur-sm">
                    <Lock size={14} className="text-purple-400" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Datenschutz</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
                    Deine Daten gehören dir.
                </h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Wir sammeln nur das Nötigste, um die App am Laufen zu halten. <br className="hidden md:block"/>Hier erklären wir dir genau, was passiert.
                </p>
            </motion.div>
          </div>

          {/* Quick Overview Cards */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2, duration: 0.5 }}
             className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          >
              <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl backdrop-blur-sm">
                  <Server className="text-blue-400 mb-3" size={24} />
                  <h3 className="text-white font-bold mb-1">Local First</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">In der Web-Version verlassen deine Noten dein Gerät nie, solange du keinen Account erstellst.</p>
              </div>
              <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl backdrop-blur-sm">
                  <Cookie className="text-yellow-400 mb-3" size={24} />
                  <h3 className="text-white font-bold mb-1">Kein Tracking</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">Wir nutzen keine aggressiven Werbe-Tracker. Analysen sind rein technisch und anonym.</p>
              </div>
              <div className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl backdrop-blur-sm">
                  <Eye className="text-green-400 mb-3" size={24} />
                  <h3 className="text-white font-bold mb-1">Transparenz</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">Du kannst jederzeit deine Daten exportieren oder deinen Account vollständig löschen.</p>
              </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4, duration: 0.5 }}
             className="bg-[#020617]/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Gradient Header inside card */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none"></div>

            <div className="relative z-10 space-y-10 text-slate-300">
              <p className="text-sm text-slate-500 font-mono">Stand: 01.01.2025</p>

              <section className="space-y-3 border-l border-blue-500/30 pl-5">
                <h3 className="text-2xl font-display font-bold text-white">1. Datenschutz auf einen Blick</h3>
                <p className="leading-relaxed">
                  <span className="font-semibold text-white">Allgemeine Hinweise:</span> Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen oder unsere App nutzen.
                </p>
                <p className="leading-relaxed">
                  <span className="font-semibold text-white">Datenerfassung in der Web-Version:</span> In der Basis-Webversion speichern wir Ihre Notendaten ausschließlich <span className="text-white font-semibold">lokal auf Ihrem Endgerät</span>. Es findet keine Übertragung dieser Daten an unsere Server statt, solange Sie kein Benutzerkonto erstellen.
                </p>
              </section>

              <section className="space-y-3 border-l border-purple-500/30 pl-5">
                <h3 className="text-2xl font-display font-bold text-white">2. Hosting</h3>
                <p className="leading-relaxed">
                  Wir hosten die Inhalte unserer Website bei einem externen Anbieter. Personenbezogene Daten, die auf dieser Website erfasst werden, können dort gespeichert werden (z.B. IP-Adressen, Meta- und Kommunikationsdaten).
                </p>
              </section>

              <section className="space-y-3 border-l border-green-500/30 pl-5">
                <h3 className="text-2xl font-display font-bold text-white">3. Allgemeine Hinweise und Pflichtinformationen</h3>
                <p className="leading-relaxed">
                  <span className="font-semibold text-white">Datenschutz:</span> Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
                </p>
                <div className="rounded-2xl bg-slate-900/60 border border-white/5 p-4 text-sm leading-relaxed">
                  <p className="font-semibold text-white mb-1">Verantwortliche Stelle</p>
                  <p>NotenManager Pro<br />Max Mustermann<br />Musterstraße 1<br />12345 Musterstadt<br />E-Mail: support@fosbos-notenmanager.de</p>
                </div>
              </section>

              <section className="space-y-4 border-l border-yellow-500/30 pl-5">
                <h3 className="text-2xl font-display font-bold text-white">4. Datenerfassung auf dieser Website</h3>
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-white">Cookies & Local Storage</h4>
                  <p className="leading-relaxed">
                    Unsere Internetseiten verwenden Cookies und den lokalen Speicher (Local Storage) Ihres Browsers. Sie richten auf Ihrem Endgerät keinen Schaden an.
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-slate-300">
                    <li><span className="font-semibold text-white">Technisch notwendige Cookies:</span> Erforderlich für Grundfunktionen der App (z.B. Speichern Ihrer Fächerauswahl).</li>
                    <li><span className="font-semibold text-white">Analyse-Tools:</span> Mit Ihrer Einwilligung anonymisierte Auswertung zur Verbesserung der App.</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-white">Kontaktformular</h4>
                  <p className="leading-relaxed">
                    Angaben aus Kontaktanfragen (inkl. Kontaktdaten) speichern wir zur Bearbeitung und für Anschlussfragen. Eine Weitergabe erfolgt nicht ohne Ihre Einwilligung.
                  </p>
                </div>
              </section>

              <section className="space-y-3 border-l border-pink-500/30 pl-5">
                <h3 className="text-2xl font-display font-bold text-white">5. Analyse-Tools und Werbung</h3>
                <p className="leading-relaxed">
                  Soweit Sie eingewilligt haben, nutzen wir Webanalyse-Dienste (z.B. Google Analytics) mit anonymisierten Daten. Ein Widerruf ist jederzeit im Cookie-Banner möglich.
                </p>
              </section>

              <section className="space-y-3 border-l border-slate-500/40 pl-5">
                <h3 className="text-2xl font-display font-bold text-white">6. Ihre Rechte</h3>
                <p className="leading-relaxed">
                  Sie haben jederzeit das Recht auf unentgeltliche Auskunft, Berichtigung oder Löschung Ihrer gespeicherten personenbezogenen Daten sowie Informationen zu Herkunft, Empfänger und Zweck der Datenverarbeitung.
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

export default Privacy;
