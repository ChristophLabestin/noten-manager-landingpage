import React, { useEffect, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Download, ChevronRight, Star, Building2, CheckCircle2, TrendingUp } from 'lucide-react';
import Link from './Link';

const Hero: React.FC = () => {
  // Stagger variants for text content
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } 
    }
  };

  // Generate random particles for the background - Reduced count
  const bgParticles = useMemo(() => {
    return Array.from({ length: 15 }).map(() => ({
        top: Math.random() * 100 + '%',
        left: Math.random() * 100 + '%',
        size: Math.random() * 6 + 3 + 'px', // Larger: 3px to 9px
        duration: Math.random() * 15 + 15, // Slower, more relaxing: 15s to 30s
        delay: Math.random() * 5,
        moveX: Math.random() * 150 - 75, // Bigger movement range
        moveY: Math.random() * 150 - 75,
        color: Math.random() > 0.6 ? 'bg-blue-500' : (Math.random() > 0.5 ? 'bg-purple-500' : 'bg-white'),
        opacity: Math.random() * 0.3 + 0.15 // Base opacity between 0.15 and 0.45
    }));
  }, []);

  return (
    <section className="relative pt-24 pb-12 lg:pt-36 lg:pb-24 overflow-hidden flex items-center justify-center min-h-[90vh]">
      
      {/* Enhanced Background Particles spanning the whole section */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
         {bgParticles.map((p, i) => (
            <motion.div
                key={i}
                className={`absolute rounded-full blur-[2px] ${p.color}`}
                style={{
                    top: p.top,
                    left: p.left,
                    width: p.size,
                    height: p.size,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                    x: [0, p.moveX, 0],
                    y: [0, p.moveY, 0],
                    opacity: [p.opacity, p.opacity * 1.5, p.opacity], // Pulsating opacity
                    scale: [1, 1.3, 1] // Pulsating size
                }}
                transition={{
                    duration: p.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: p.delay
                }}
            />
         ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full relative z-10">
        
        {/* Left: Content */}
        {/* Added mb-16 to create space before the card on mobile */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left pt-6 lg:pt-0 mb-16 lg:mb-0"
        >
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 md:mb-8 backdrop-blur-sm hover:bg-blue-500/20 transition-colors cursor-pointer group"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-xs md:text-sm font-bold text-blue-300 tracking-wide uppercase group-hover:text-blue-200 transition-colors">Neu: FOS 13 Update</span>
            <ChevronRight size={14} className="text-blue-400 group-hover:translate-x-1 transition-transform" />
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 md:mb-8 leading-[1.3] text-white">
            Dein Manager <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient-x bg-[length:200%_auto]">
              für FOS & BOS.
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-400 mb-8 md:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 px-2 md:px-0">
            NotenManager berechnet deinen Abi-Schnitt live nach dem 0-15-Punkte-System. Simuliere Prüfungen, plane Seminararbeit und Fachreferat und sieh jederzeit, welche Punkte dir noch fehlen.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center lg:justify-start w-full sm:w-auto">
            <button className="h-12 md:h-14 px-8 md:px-10 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base md:text-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] hover:-translate-y-1 flex items-center justify-center gap-2 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer"></div>
              <Download size={20} className="group-hover:scale-110 transition-transform" /> App Laden
            </button>
            <Link href="#schools" className="h-12 md:h-14 px-8 md:px-10 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-300 font-bold text-base md:text-lg hover:bg-slate-800 hover:text-white hover:border-slate-500 transition-all flex items-center justify-center gap-2 backdrop-blur-sm group hover:-translate-y-1">
              Als Schule anfragen <Building2 size={20} className="group-hover:scale-110 transition-transform" />
            </Link>
          </motion.div>
          
          <motion.div variants={itemVariants} className="mt-10 md:mt-12 flex items-center justify-center lg:justify-start gap-4 text-sm md:text-base text-slate-500">
             <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] md:text-xs text-white font-bold ring-2 ring-slate-900 z-10">
                        {String.fromCharCode(64+i)}
                    </div>
                 ))}
             </div>
             <p>Bereits <span className="text-white font-bold">5.000+</span> FOS/BOS Schüler</p>
          </motion.div>
        </motion.div>

        {/* Right: Interactive 3D Visual */}
        <TiltCard />

      </div>
    </section>
  );
};

const TiltCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 40, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 40, damping: 25 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  // Parallax effects
  const floatX1 = useTransform(mouseX, [-0.5, 0.5], ["30px", "-30px"]);
  const floatY1 = useTransform(mouseY, [-0.5, 0.5], ["30px", "-30px"]);
  
  const floatX2 = useTransform(mouseX, [-0.5, 0.5], ["-20px", "20px"]);
  const floatY2 = useTransform(mouseY, [-0.5, 0.5], ["-20px", "20px"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const normalizedX = (e.clientX / width) - 0.5;
        const normalizedY = (e.clientY / height) - 0.5;
        x.set(normalizedX);
        y.set(normalizedY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, type: "spring" }}
      className="relative flex items-center justify-center perspective-1000 h-[380px] sm:h-[450px] lg:h-[500px] w-full"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-[280px] sm:w-[320px] md:w-[340px] aspect-[3/4]"
      >
        {/* 1. THICKNESS LAYERS (Simulation of 3D slab) */}
        {Array.from({ length: 12 }).map((_, i) => (
            <div 
               key={i}
               className="absolute inset-0 bg-slate-800 rounded-[2.5rem] border border-white/5"
               style={{ 
                   transform: `translateZ(-${i * 2.5}px)`, 
               }}
            ></div>
        ))}
        {/* Back Plate */}
        <div 
           className="absolute inset-0 bg-slate-950 rounded-[2.5rem]"
           style={{ transform: "translateZ(-32px)" }}
        ></div>


        {/* 2. MAIN FACE Layer (Background) */}
        <div 
           className="absolute inset-0 bg-slate-900 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden"
           style={{ transform: "translateZ(0px)" }}
        >
             {/* Animated Background Gradients */}
             <motion.div 
               animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
               transition={{ duration: 8, repeat: Infinity }}
               className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[60px] rounded-full -mr-20 -mt-20"
             />
             <motion.div 
               animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
               transition={{ duration: 10, repeat: Infinity, delay: 1 }}
               className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 blur-[60px] rounded-full -ml-20 -mb-20"
             />
             <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-slate-950/80 rounded-[2.5rem]"></div>
             
             {/* Shimmer Effect overlay */}
             <motion.div
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ repeat: Infinity, duration: 4, delay: 2, ease: "easeInOut", repeatDelay: 1 }}
             />
        </div>

        {/* 3. CONTENT Layer (FLAT ON SURFACE) */}
        <div 
            className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between rounded-[2.5rem]"
            style={{ transform: "translateZ(2px)", transformStyle: "preserve-3d" }}
        >
            {/* Header */}
            <div className="relative flex justify-between items-start" style={{ transform: "translateZ(1px)" }}>
              <div>
                  <div className="text-slate-400 text-sm font-medium">Dein Abi Schnitt</div>
                  <div className="text-5xl sm:text-6xl font-extrabold text-white tracking-tighter mt-1 drop-shadow-lg flex items-center gap-1">
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                    >2,1</motion.span>
                  </div>
                  <motion.div 
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    className="flex items-center gap-1 text-green-400 text-xs font-bold bg-green-500/10 w-fit px-2 py-1 rounded mt-2 backdrop-blur-md border border-green-500/20 whitespace-nowrap overflow-hidden"
                  >
                      <TrendingUp size={12} />
                      <span>Ziel erreicht</span>
                  </motion.div>
              </div>
              <motion.div 
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shadow-inner backdrop-blur-sm cursor-pointer"
              >
                  <Star size={18} className="text-yellow-400 fill-yellow-400" />
              </motion.div>
            </div>

            {/* Center Visual (Chart) */}
            <div className="relative my-4 h-28 sm:h-32 flex items-end justify-between px-2 gap-2" style={{ transform: "translateZ(1px)", transformStyle: "preserve-3d" }}>
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <motion.div 
                        key={i}
                        initial={{ height: 0, z: 0 }}
                        animate={{ 
                          height: [`0%`, `${h}%`, `${h - 5}%`, `${h}%`], 
                          z: 0
                        }}
                        style={{ transformOrigin: "bottom" }}
                        whileHover={{ 
                          scaleY: 1.15, 
                          z: 30,
                          filter: "brightness(1.2)",
                          boxShadow: "0 0 20px rgba(59,130,246,0.5)"
                        }}
                        transition={{ 
                          default: { duration: 0.2 },
                          height: { duration: 2, times: [0, 0.6, 0.8, 1], delay: 0.5 + (i * 0.1) }
                        }}
                        className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-md opacity-90 shadow-[0_0_15px_rgba(59,130,246,0.4)] relative overflow-hidden cursor-pointer"
                    >
                       <motion.div 
                          animate={{ opacity: [0, 0.5, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                          className="w-full h-full bg-white/20"
                       />
                    </motion.div>
                ))}
            </div>

            {/* List with Enhanced Hover Effects */}
            <div className="relative space-y-2 sm:space-y-3" style={{ transformStyle: 'preserve-3d' }}>
               <motion.div 
                 initial={{ x: -20, opacity: 0, z: 20 }}
                 animate={{ x: 0, opacity: 1, z: 20 }}
                 whileHover={{ 
                   scale: 1.05, 
                   z: 50,
                   x: 5,
                   backgroundColor: "rgba(255,255,255,0.15)",
                   boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)"
                 }}
                 transition={{ duration: 0.2 }}
                 className="bg-white/5 border border-white/5 p-2 sm:p-3 rounded-xl flex items-center justify-between cursor-pointer transition-colors backdrop-blur-sm group"
               >
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs group-hover:scale-110 group-hover:rotate-6 transition-transform">M</div>
                     <span className="text-white text-base font-bold opacity-90 group-hover:opacity-100">Mathe</span>
                  </div>
                  <span className="text-white font-bold text-lg opacity-90 group-hover:opacity-100 group-hover:text-blue-300 transition-colors">11 Pkt</span>
               </motion.div>

               <motion.div 
                 initial={{ x: -20, opacity: 0, z: 20 }}
                 animate={{ x: 0, opacity: 1, z: 20 }}
                 whileHover={{ 
                   scale: 1.05, 
                   z: 50,
                   x: 5,
                   backgroundColor: "rgba(255,255,255,0.15)",
                   boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)"
                 }}
                 transition={{ duration: 0.2 }}
                 className="bg-white/5 border border-white/5 p-2 sm:p-3 rounded-xl flex items-center justify-between cursor-pointer transition-colors backdrop-blur-sm group"
               >
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-xs group-hover:scale-110 group-hover:-rotate-6 transition-transform">B</div>
                     <span className="text-white text-base font-bold opacity-90 group-hover:opacity-100">BWR</span>
                  </div>
                  <span className="text-white font-bold text-lg opacity-90 group-hover:opacity-100 group-hover:text-purple-300 transition-colors">13 Pkt</span>
               </motion.div>
            </div>
        </div>

        {/* 4. FLOATING ELEMENTS (EXTREME FOREGROUND WITH PARALLAX) */}
        
        {/* Top Left Widget */}
        <motion.div 
           className="absolute -top-12 -left-4 sm:-left-16 z-[100] scale-90 sm:scale-100" 
           style={{ 
             transform: "translateZ(180px)",
             x: floatX1,
             y: floatY1
           }} 
        >
           <motion.div
             animate={{ 
               y: [0, -10, 0],
               rotate: [0, -2, 0, 2, 0]
             }}
             transition={{ 
               duration: 4, repeat: Infinity, ease: "easeInOut"
             }}
             className="bg-slate-800 border border-white/10 p-4 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex items-center gap-3 w-48 relative"
           >
             <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                <CheckCircle2 size={16} />
             </div>
             <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Seminararbeit</div>
                <div className="text-white text-sm font-bold">14 Punkte</div>
             </div>
             {/* Connecting Line (Decorative) */}
             <div className="absolute right-4 -bottom-8 w-px h-8 bg-gradient-to-b from-white/20 to-transparent"></div>
           </motion.div>
        </motion.div>

        {/* Bottom Right Widget */}
        <motion.div 
           className="absolute bottom-20 -right-4 sm:-right-16 z-[100] scale-90 sm:scale-100"
           style={{ 
             transform: "translateZ(160px)",
             x: floatX2,
             y: floatY2
            }}
        >
           <motion.div
             animate={{ 
               y: [0, 15, 0],
               rotate: [0, 3, 0, -3, 0]
             }}
             transition={{ 
               duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1
             }}
             className="bg-slate-800 border border-white/10 p-4 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
           >
             <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Prognose</span>
             </div>
             <div className="text-white font-bold text-lg">2,0 Schnitt</div>
           </motion.div>
        </motion.div>

        {/* Floating Particles around card (Keeping original detailed ones for card focus) */}
        {[...Array(8)].map((_, i) => (
           <motion.div
              key={i}
              className="absolute rounded-full bg-blue-400/40 blur-[1px] z-50"
              style={{ 
                  transform: `translateZ(${60 + i * 15}px)`,
                  width: Math.random() * 4 + 2 + "px",
                  height: Math.random() * 4 + 2 + "px",
                  top: "40%", 
                  left: "40%"
              }}
              animate={{
                 x: [
                    (Math.random() - 0.5) * 50, 
                    (Math.random() - 0.5) * 200, 
                    (Math.random() - 0.5) * 50
                 ],
                 y: [
                    (Math.random() - 0.5) * 50, 
                    (Math.random() - 0.5) * 200, 
                    (Math.random() - 0.5) * 50
                 ],
                 opacity: [0, 0.6, 0],
                 scale: [0.5, 1.2, 0.5]
              }}
              transition={{
                 duration: 8 + Math.random() * 4,
                 repeat: Infinity,
                 ease: "easeInOut",
                 delay: i * 0.5,
              }}
           />
        ))}

        {/* Outer Glow */}
        <motion.div 
          animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 bg-blue-500/30 blur-[100px] -z-10 rounded-full" 
          style={{ transform: "translateZ(-40px)" }}
        ></motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Hero;
