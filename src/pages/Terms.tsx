import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Scale, ScrollText } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      
      <main className="pt-32 pb-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] -z-10 animate-blob" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] -z-10 animate-blob animation-delay-2000" />

        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-6 backdrop-blur-sm">
                    <Scale size={14} className="text-indigo-400" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">AGB</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
                  Nutzungsbedingungen
                </h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                  Das "Kleingedruckte". Fair, transparent und verständlich.
                </p>
            </motion.div>
          </div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2, duration: 0.5 }}
             className="bg-[#020617]/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
             {/* Icon Watermark */}
             <ScrollText className="absolute -top-10 -right-10 text-white/5 w-64 h-64 rotate-12 pointer-events-none" />

             <div className="relative z-10 space-y-10 text-slate-300">
                <section className="space-y-3 border-l border-indigo-500/40 pl-5">
                  <h3 className="text-2xl font-display font-bold text-white">1. Geltungsbereich</h3>
                  <p className="leading-relaxed">
                    Diese Allgemeinen Geschäftsbedingungen (nachfolgend "AGB") gelten für alle Verträge über die Nutzung der App "NotenManager Pro" sowie der zugehörigen Webseiten zwischen dem Anbieter (siehe Impressum) und dem Nutzer.
                  </p>
                </section>

                <section className="space-y-3 border-l border-blue-500/40 pl-5">
                  <h3 className="text-2xl font-display font-bold text-white">2. Leistungsgegenstand</h3>
                  <p className="leading-relaxed">
                    Der Anbieter stellt eine Software zur Verwaltung von Schulnoten speziell für das deutsche FOS/BOS-System zur Verfügung.
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-slate-300">
                    <li><span className="font-semibold text-white">Basis-Version (Web):</span> Kostenlose Nutzung im Browser mit lokaler Datenspeicherung.</li>
                    <li><span className="font-semibold text-white">Premium-Version (App):</span> Kostenpflichtige Nutzung über App-Stores mit Cloud-Synchronisation und erweiterten Funktionen.</li>
                  </ul>
                </section>

                <section className="space-y-3 border-l border-green-500/40 pl-5">
                  <h3 className="text-2xl font-display font-bold text-white">3. Vertragsschluss</h3>
                  <p className="leading-relaxed">
                    Der Vertrag über die Nutzung der kostenlosen Web-Version kommt durch den Aufruf der Webseite und die Nutzung der Funktionen zustande. Bei der kostenpflichtigen App-Version kommt der Vertrag über den jeweiligen App-Store (Apple App Store oder Google Play Store) nach deren Bedingungen zustande.
                  </p>
                </section>

                <section className="space-y-3 border-l border-amber-500/40 pl-5">
                  <h3 className="text-2xl font-display font-bold text-white">4. Pflichten des Nutzers</h3>
                  <p className="leading-relaxed">
                    Der Nutzer ist verpflichtet, bei der Erstellung eines Accounts (sofern genutzt) wahrheitsgemäße Angaben zu machen. Passwörter sind geheim zu halten. Der Nutzer ist dafür verantwortlich, regelmäßig Backups seiner Daten zu erstellen, insbesondere bei Nutzung der lokalen Web-Version.
                  </p>
                </section>

                <section className="space-y-3 border-l border-pink-500/40 pl-5">
                  <h3 className="text-2xl font-display font-bold text-white">5. Gewährleistung und Haftung</h3>
                  <p className="leading-relaxed">
                    Der Anbieter bemüht sich um eine ständige Verfügbarkeit und Korrektheit der Berechnungsalgorithmen. Dennoch kann keine Garantie dafür übernommen werden, dass die App jederzeit fehlerfrei funktioniert oder die berechneten Schnitte (z.B. aufgrund von Änderungen in Schulordnungen) zu 100% korrekt sind. Die rechtsverbindliche Notenberechnung obliegt ausschließlich der jeweiligen Schule.
                  </p>
                  <p className="leading-relaxed">
                    Die Haftung des Anbieters beschränkt sich auf Vorsatz und grobe Fahrlässigkeit, soweit keine wesentlichen Vertragspflichten verletzt wurden.
                  </p>
                </section>

                <section className="space-y-3 border-l border-teal-500/40 pl-5">
                  <h3 className="text-2xl font-display font-bold text-white">6. Laufzeit und Kündigung</h3>
                  <p className="leading-relaxed">
                    Die kostenlose Version kann jederzeit durch Beenden der Nutzung gekündigt werden. Für kostenpflichtige Abonnements gelten die Kündigungsfristen des jeweiligen App-Stores.
                  </p>
                </section>

                <section className="space-y-3 border-l border-slate-500/40 pl-5">
                  <h3 className="text-2xl font-display font-bold text-white">7. Schlussbestimmungen</h3>
                  <p className="leading-relaxed">
                    Es gilt das Recht der Bundesrepublik Deutschland. Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt der Vertrag im Übrigen wirksam.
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

export default Terms;
