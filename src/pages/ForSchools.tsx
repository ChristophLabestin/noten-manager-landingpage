import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  Building2, 
  LayoutDashboard, 
  ShieldCheck, 
  CalendarClock, 
  GraduationCap, 
  EyeOff, 
  Lock, 
  Check, 
  ArrowRight, 
  Server, 
  Key, 
  CheckCircle2,
  School,
  Users,
  Mail,
  Phone,
  Send,
  FileText,
  Smartphone
} from 'lucide-react';
import Link from '../components/Link';

const ForSchools: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      
      <main>
        <SchoolHero />
        <CoreFeatures />
        <TeacherConnect />
        <SchoolContactForm />
      </main>

      <Footer />
    </div>
  );
};

// --- Sub-Components for cleaner structure ---

const SchoolHero: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 40, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 40, damping: 25 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-8deg", "8deg"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        x.set((e.clientX / width) - 0.5);
        y.set((e.clientY / height) - 0.5);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-950 perspective-1000 min-h-[90vh] flex items-center">
       {/* Background Elements */}
       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen opacity-50 animate-blob"></div>
       <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full mix-blend-screen opacity-50 animate-blob animation-delay-2000"></div>

       <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full relative z-10">
         <motion.div
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="text-center lg:text-left pt-6 lg:pt-0"
         >
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 md:mb-8 backdrop-blur-sm">
             <School size={16} className="text-blue-400" />
             <span className="text-xs font-bold text-blue-400 uppercase tracking-wide">NotenManager Education</span>
           </div>
           
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display leading-tight mb-6 md:mb-8 text-white max-w-3xl mx-auto lg:mx-0">
            Notenverwaltung <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 animate-gradient-x">für FOS/BOS</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-8 md:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed px-2 lg:px-0">
            Entlasten Sie Ihr Kollegium mit der NotenManager Schullizenz: Abi-Rechner für FOS/BOS, zentrale Lizenzverwaltung und DSGVO-konforme Server in Deutschland.
          </p>
           
           <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center lg:justify-start">
             {/* Fixed Link: Points to /schools#contact instead of just #contact */}
             <Link href="/schools#contact" className="h-12 md:h-14 px-8 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_50px_rgba(37,99,235,0.5)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
               Jetzt anfragen <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
             </Link>
             {/* Fixed Link: Points to /schools#features instead of just #features */}
             <Link href="/schools#features" className="h-12 md:h-14 px-8 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-lg backdrop-blur-sm transition-all flex items-center justify-center gap-2">
               Mehr erfahren
             </Link>
           </div>
           
           <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                 <ShieldCheck size={18} className="text-green-400" />
                 <span>DSGVO Konform</span>
              </div>
              <div className="flex items-center gap-2">
                 <Server size={18} className="text-blue-400" />
                 <span>Server in DE</span>
              </div>
           </div>
         </motion.div>

         {/* Interactive 3D Dashboard Visual - More Dynamic */}
         <motion.div
           style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
           className="relative hidden lg:block h-[500px] w-full perspective-1000"
         >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, rotateY: 15 }}
              animate={{ 
                  scale: 1, 
                  opacity: 1, 
                  rotateY: 0,
                  y: [0, -20, 0], // Increased floating amplitude
                  rotateZ: [0, 1, 0, -1, 0] // Subtle tilt
              }}
              transition={{ 
                  default: { duration: 1, delay: 0.2 },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  rotateZ: { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 flex flex-col transform-gpu overflow-hidden"
              style={{ transform: "translateZ(0px)" }}
            >
                {/* Dynamic Scanner Effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-50 animate-[shimmer_3s_infinite] pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none"></div>

                {/* Header Mockup */}
                <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/20">
                        <LayoutDashboard size={20} />
                      </div>
                      <div>
                         <div className="text-white font-bold">Admin Konsole</div>
                         <div className="text-xs text-slate-400">Staatliche FOS/BOS</div>
                      </div>
                   </div>
                   <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30"></div>
                   </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                   <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5 relative group overflow-hidden">
                      <div className="text-slate-400 text-xs mb-1 uppercase tracking-wider">Aktive Lizenzen</div>
                      <div className="text-3xl font-bold text-white flex items-end gap-2">
                         452 <span className="text-sm text-green-400 mb-1 font-medium bg-green-500/10 px-1.5 rounded">+12%</span>
                      </div>
                      <div className="absolute inset-0 border border-blue-500/0 group-hover:border-blue-500/20 rounded-xl transition-all"></div>
                      {/* Glow effect on hover */}
                      <div className="absolute -right-10 -bottom-10 w-20 h-20 bg-blue-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   </div>
                   <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5">
                      <div className="text-slate-400 text-xs mb-1 uppercase tracking-wider">Lehrer Accounts</div>
                      <div className="text-3xl font-bold text-white">28</div>
                   </div>
                </div>

                {/* List Mockup */}
                <div className="flex-grow space-y-3">
                   <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Letzte Aktivitäten</div>
                   {[1, 2, 3].map((i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + (i * 0.2) }}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-default border border-transparent hover:border-white/5"
                      >
                         <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i === 1 ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                               {i === 1 ? 'M' : i === 2 ? 'K' : 'L'}
                            </div>
                            <div className="flex flex-col">
                               <span className="text-sm text-white font-medium">Neue Lizenz aktiviert</span>
                               <span className="text-xs text-slate-500">vor {i * 12} Minuten</span>
                            </div>
                         </div>
                         <div className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded flex items-center gap-1">
                            <Check size={10} /> Erfolg
                         </div>
                      </motion.div>
                   ))}
                </div>
            </motion.div>

            {/* Floating Elements (Parallax) - Enhanced Motion */}
            <motion.div 
               style={{ transform: "translateZ(60px)", x: useTransform(mouseX, [-0.5, 0.5], [30, -30]) }}
               animate={{ y: [0, 15, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute -right-12 top-24 bg-slate-800 border border-white/10 p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-4 z-20 backdrop-blur-md"
            >
               <div className="bg-green-500/20 p-2 rounded-lg text-green-400 relative">
                  <ShieldCheck />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
               </div>
               <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Status</div>
                  <div className="text-white font-bold">System Online</div>
               </div>
            </motion.div>

            <motion.div 
               style={{ transform: "translateZ(40px)", x: useTransform(mouseX, [-0.5, 0.5], [-30, 30]) }}
               animate={{ y: [0, -12, 0] }}
               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
               className="absolute -left-8 bottom-32 bg-slate-800 border border-white/10 p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20 backdrop-blur-md"
            >
                <div className="flex items-center gap-3 mb-2">
                   <div className="text-xs text-slate-400 font-bold uppercase">Sync Speed</div>
                </div>
                <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500 w-[80%] animate-pulse"></div>
                </div>
            </motion.div>
         </motion.div>
       </div>
    </section>
  );
};

const CoreFeatures: React.FC = () => {
  const features = [
    {
      icon: Key,
      title: "Zentrale Verwaltung",
      desc: "Verwalten Sie Schullizenzen für Schüler und Lehrer über ein Portal und verteilen Sie Codes oder Teacher Connect Einladungen mit einem Klick."
    },
    {
      icon: Server,
      title: "Datenschutz & Cloud",
      desc: "Alle Noten- und Nutzungsdaten liegen verschlüsselt auf Servern in Deutschland. Volle DSGVO-Konformität ist garantiert."
    },
    {
      icon: CalendarClock,
      title: "Faire Abrechnung",
      desc: "Unser Lizenzjahr läuft parallel zum Schuljahr. Späteinkäufe werden anteilig berechnet – fair fürs Budget."
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-slate-950 relative">
       {/* Manual Anchor for robust scrolling */}
      <div className="absolute -top-32 left-0 w-full h-1 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6 text-white">Maßgeschneidert für <br/> <span className="text-blue-400">Bildungsträger</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl">NotenManager verbindet Abi-Rechner, FOS/BOS-Vorlagen und Verwaltung – genau zugeschnitten auf Ihre Schule.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-slate-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-3xl hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-800/80 flex items-center justify-center text-blue-400 mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-500/10">
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed text-base">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TeacherConnect: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-900 border-y border-white/5 relative overflow-hidden">
       {/* Background Pattern */}
       <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,rgba(255,255,255,0.05)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.05)_50%,rgba(255,255,255,0.05)_75%,transparent_75%,transparent)] bg-[length:60px_60px]"></div>

       <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6 backdrop-blur-sm">
                <GraduationCap size={14} className="text-purple-400" />
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wide">Premium Add-on</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-display mb-6 text-white">
                Teacher Connect <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Privacy First.</span>
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Ermöglichen Sie Lehrkräften, FOS/BOS-Noten direkt digital zu erfassen – ohne die Privatsphäre der Schüler zu verletzen.
              </p>

              <div className="space-y-6 text-left max-w-lg mx-auto lg:mx-0">
                <div className="flex gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center border border-white/10 text-purple-400 group-hover:scale-110 transition-transform shadow-lg">
                    <Lock size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Privacy by Design</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Lehrer sehen nur Noten ihres eigenen Fachs. Kein Zugriff auf Gesamtschnitt oder andere Fächer.</p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center border border-white/10 text-blue-400 group-hover:scale-110 transition-transform shadow-lg">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Einfache Integration</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Verbindung via QR-Code oder Einladungs-Link. Keine komplizierte IT-Integration nötig.</p>
                  </div>
                </div>
              </div>
          </motion.div>

          {/* Privacy Visual Mockup */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
             whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.7 }}
             className="relative hidden lg:block"
          >
               <div className="absolute -inset-4 bg-purple-500/20 blur-3xl rounded-full opacity-40"></div>
               <div className="bg-[#0f172a] border border-slate-700/50 rounded-2xl p-8 shadow-2xl relative">
                  <div className="flex items-center justify-between mb-8">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 font-bold">HM</div>
                        <div>
                            <span className="text-sm font-bold text-purple-400 uppercase tracking-wider block">Lehrer Ansicht</span>
                            <span className="text-white text-xs">Herr Müller</span>
                        </div>
                     </div>
                     <div className="bg-slate-800 px-3 py-1 rounded text-xs text-slate-400 border border-slate-700">Read-Write Access</div>
                  </div>

                  <div className="space-y-3">
                    {/* Active Subject */}
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-slate-900/80 border border-purple-500/30 rounded-xl p-5 flex items-center justify-between shadow-lg shadow-purple-900/10"
                    >
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">M</div>
                          <div>
                            <div className="text-white font-bold">Mathematik</div>
                            <div className="text-xs text-green-400 flex items-center gap-1"><Check size={10}/> Zugriff erlaubt</div>
                          </div>
                       </div>
                       <button className="bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-purple-500 transition-colors shadow-lg shadow-purple-600/20">
                           Noten verwalten
                       </button>
                    </motion.div>

                    {/* Blocked Subjects */}
                    {[
                      { name: 'Englisch', short: 'E' },
                      { name: 'Geschichte', short: 'G' },
                    ].map((sub, i) => (
                      <div key={i} className="bg-slate-900/30 border border-slate-800 rounded-xl p-5 flex items-center justify-between opacity-60 grayscale-[0.5]">
                         <div className="flex items-center gap-4 blur-[1px] select-none">
                            <div className="w-10 h-10 rounded-lg bg-slate-800 text-slate-500 flex items-center justify-center font-bold">{sub.short}</div>
                            <div>
                              <div className="text-slate-300 font-bold">{sub.name}</div>
                              <div className="text-xs text-slate-500">Klasse 12W</div>
                            </div>
                         </div>
                         <div className="flex items-center gap-2 text-slate-500 text-xs bg-slate-950 px-3 py-1.5 rounded border border-slate-800/50">
                            <EyeOff size={14} />
                            <span>Gesperrt</span>
                         </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                      <Lock size={10} /> End-to-End Privacy
                  </div>
               </div>
          </motion.div>
       </div>
    </section>
  );
};

const SchoolContactForm: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [contactMethod, setContactMethod] = useState<'email' | 'phone'>('email');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
        {/* Manual Anchor for robust scrolling */}
        <div id="contact" className="absolute -top-32 left-0 w-full h-1 pointer-events-none"></div>

        {/* Decorative Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-900/10 blur-[100px] rounded-full -z-10 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-5 gap-12 lg:gap-24">
            
            {/* Left Info Column */}
            <div className="lg:col-span-2 space-y-8 text-center lg:text-left">
                <div>
                   <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Wir digitalisieren Ihre Notenverwaltung.</h2>
                   <p className="text-slate-400 leading-relaxed text-lg">
                       Fordern Sie jetzt Ihr unverbindliches Angebot zur NotenManager Schullizenz an – wir melden uns innerhalb von 24 Stunden.
                   </p>
                </div>

                <div className="space-y-6 flex flex-col items-center lg:items-start">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400">
                            <Mail size={20} />
                        </div>
                        <div className="text-left">
                            <div className="text-sm font-bold text-slate-500 uppercase">Email</div>
                            <div className="text-white font-medium">schulen@fosbos-notenmanager.de</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-purple-400">
                            <Phone size={20} />
                        </div>
                        <div className="text-left">
                            <div className="text-sm font-bold text-slate-500 uppercase">Rückrufservice</div>
                            <div className="text-white font-medium">Via Formular anfordern</div>
                        </div>
                    </div>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5 text-left">
                    <div className="text-white font-bold mb-2 flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-green-400"/> Testzugang
                    </div>
                    <p className="text-sm text-slate-400">
                        Gerne stellen wir Ihnen einen kostenlosen Admin-Testzugang für 30 Tage zur Verfügung. Wählen Sie dies einfach im Formular aus.
                    </p>
                </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-3">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#0b1221] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
                >
                    {formState === 'success' ? (
                         <div className="absolute inset-0 bg-[#0b1221] z-20 flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in">
                             <div className="w-20 h-20 bg-green-500/10 text-green-400 rounded-full flex items-center justify-center mb-6 border border-green-500/20">
                                 <CheckCircle2 size={40} />
                             </div>
                             <h3 className="text-2xl font-bold text-white mb-2">Anfrage erhalten!</h3>
                             <p className="text-slate-400 max-w-sm mx-auto">Vielen Dank für Ihr Interesse. Unser Schul-Team wird sich in Kürze mit Ihrem Angebot bei Ihnen melden.</p>
                             <button onClick={() => setFormState('idle')} className="mt-8 text-blue-400 hover:text-blue-300 font-bold text-sm">Neue Anfrage senden</button>
                         </div>
                    ) : null}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Name der Schule</label>
                                <div className="relative">
                                    <School className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    <input required type="text" placeholder="Gymnasium Musterstadt" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-600" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Ihr Name</label>
                                <input required type="text" placeholder="Max Mustermann" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-600" />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Email (Dienstlich)</label>
                                <input required type="email" placeholder="max@schule.de" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-600" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Telefon</label>
                                <input type="tel" placeholder="+49 ..." className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-600" />
                            </div>
                        </div>

                        {/* Preferred Contact Method Selection */}
                        <div className="space-y-2">
                             <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Bevorzugter Kontaktweg</label>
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

                        <div className="grid md:grid-cols-2 gap-6">
                             <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Anzahl Schüler (ca.)</label>
                                <div className="relative">
                                    <select className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer">
                                        <option>Unter 200</option>
                                        <option>200 - 500</option>
                                        <option>500 - 1000</option>
                                        <option>Über 1000</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                        <ArrowRight size={14} className="rotate-90"/>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Ihre Position</label>
                                <div className="relative">
                                    <select className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer">
                                        <option>Schulleitung</option>
                                        <option>Systemadministrator</option>
                                        <option>Lehrer</option>
                                        <option>Schülersprecher</option>
                                        <option>Sonstiges</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                        <ArrowRight size={14} className="rotate-90"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Interesse an</label>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {['Schullizenz', 'Testzugang', 'Teacher Connect', 'Beratung'].map((opt) => (
                                    <label key={opt} className="flex items-center gap-2 cursor-pointer bg-slate-950 border border-slate-800 rounded-lg p-3 hover:border-slate-600 transition-colors">
                                        <input type="checkbox" className="rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500 focus:ring-offset-slate-900" />
                                        <span className="text-sm text-slate-300">{opt}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                             <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Nachricht (Optional)</label>
                             <textarea rows={3} className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-600 resize-none"></textarea>
                        </div>

                        <button 
                            type="submit" 
                            disabled={formState === 'submitting'}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                        >
                            {formState === 'submitting' ? (
                                <span className="animate-pulse">Wird gesendet...</span>
                            ) : (
                                <>Anfrage absenden <Send size={18} className="group-hover:translate-x-1 transition-transform" /></>
                            )}
                        </button>
                        
                        <p className="text-center text-xs text-slate-500 mt-4">
                            Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten gemäß unserer <Link href="#" className="underline hover:text-slate-400">Datenschutzerklärung</Link> zu.
                        </p>
                    </form>
                </motion.div>
            </div>
        </div>
    </section>
  );
};

export default ForSchools;
