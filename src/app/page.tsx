"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, Camera, Mail, Sparkles, Gift, ChevronLeft, ChevronRight 
} from "lucide-react";
import confetti from "canvas-confetti";
import { Dancing_Script, Playfair_Display } from 'next/font/google';

// Premium Fonts
const dancingScript = Dancing_Script({ subsets: ['latin'], weight: ['400', '700'] });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '700'], style: ['italic'] });

// --- Types ---
type AppState = "home" | "gallery" | "wishes" | "compliments" | "surprise";

// --- Constants ---
const MOM_PHOTOS = [
  "/img/mom1.jpg",
  "/img/mom2.jpg",
  "/img/mom3.jpg",
  "/img/mom4.jpg",
  "/img/mom5.jpg",
];

const COMPLIMENTS = [
  "Siz dunyodagi eng mehribon insonsiz! ✨",
  "Sizning tabassumingiz — bizning baxtimiz! 😊",
  "Siz bizning oilamizning quyoshisiz! ☀️",
  "Sizning mehringiz chegara bilmaydi! ❤️",
  "Dunyodagi eng go'zal ona — bu mening onam! 👑",
  "Siz bizga har doim kuch berasiz! 💪",
  "Sizning duolaringiz bizni asraydi! 🙏",
];

// --- Sub-components ---

const MeshBackground = () => (
  <div className="mesh-bg-container">
    <div className="mesh-bg-gradient" />
    <div className="absolute inset-0 bg-white/10" />
  </div>
);

const FloatingParticles = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/20 blur-xl"
          style={{
            width: Math.random() * 100 + 50,
            height: Math.random() * 100 + 50,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const GlobalBackButton = ({ onClick }: { onClick: () => void }) => (
  <motion.button
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="fixed top-8 left-6 z-50 glass-premium px-5 py-2.5 flex items-center gap-2 text-pink-600 font-bold shadow-sm border border-white/40"
  >
    <ArrowLeft className="w-5 h-5" />
    <span>Ortga</span>
  </motion.button>
);

export default function Home() {
  const [hasMounted, setHasMounted] = useState(false);
  const [state, setState] = useState<AppState>("home");
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [complimentIdx, setComplimentIdx] = useState(0);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const triggerConfetti = useCallback(() => {
    const end = Date.now() + 4 * 1000;
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ffb6c1', '#ff69b4', '#ff1493']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ffb6c1', '#ff69b4', '#ff1493']
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  if (!hasMounted) return null;

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden">
      <MeshBackground />
      <FloatingParticles />
      
      <AnimatePresence mode="wait">
        {state !== "home" && <GlobalBackButton onClick={() => setState("home")} />}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {state === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="z-10 w-full max-w-md flex flex-col gap-12"
          >
            <header className="text-center px-4">
              <motion.h1 
                className={`${playfair.className} text-4xl md:text-5xl font-black text-pink-600 mb-3 leading-tight`}
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                Onajon, Tavallud Kuningiz Muborak Bo'lsin!
              </motion.h1>
              <p className="text-pink-400 uppercase tracking-[0.3em] text-[10px] font-black">Bizning baxtimizga sog' bo'ling</p>
            </header>

            <div className="grid grid-cols-2 gap-5 px-4">
              {[
                { id: "gallery", title: "Xotiralar", icon: Camera, color: "bg-white/30" },
                { id: "wishes", title: "Tilaklarim", icon: Mail, color: "bg-white/30" },
                { id: "compliments", title: "Siz uchun", icon: Sparkles, color: "bg-white/30" },
                { id: "surprise", title: "Sovg'a", icon: Gift, color: "bg-pink-100/40", pulse: true }
              ].map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.03, y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setState(item.id as AppState)}
                  className={`glass-premium p-8 flex flex-col items-center justify-center gap-4 border border-white/50 shadow-xl ${item.pulse ? 'ring-2 ring-pink-400 ring-offset-4 ring-offset-transparent animate-pulse' : ''}`}
                >
                  <item.icon className="w-10 h-10 text-pink-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-pink-700">{item.title}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {state === "gallery" && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="z-10 w-full max-w-sm flex flex-col gap-8 items-center"
          >
            <h2 className={`${dancingScript.className} text-5xl text-pink-600 mt-20`}>Shirin Xotiralar</h2>
            
            <div className="relative w-full aspect-[3/4] glass-premium p-3 shadow-2xl group">
              <div className="w-full h-full rounded-2xl overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={galleryIdx}
                    src={MOM_PHOTOS[galleryIdx]} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ type: "spring", damping: 20 }}
                    alt="Memory" 
                    className="w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.src = `https://via.placeholder.com/600x800/fce4ec/ad1457?text=Xotira+${galleryIdx + 1}`)}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-bold text-xl tracking-widest">#{galleryIdx + 1}</p>
              </div>

              {/* Navigation Controls */}
              <div className="absolute -bottom-6 left-0 right-0 flex justify-between px-2">
                <motion.button 
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setGalleryIdx((prev) => (prev - 1 + MOM_PHOTOS.length) % MOM_PHOTOS.length)}
                  className="p-4 glass-premium text-pink-600 shadow-lg border border-white/60"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
                <motion.button 
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setGalleryIdx((prev) => (prev + 1) % MOM_PHOTOS.length)}
                  className="p-4 glass-premium text-pink-600 shadow-lg border border-white/60"
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
              </div>
              
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-pink-500 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-tighter">
                Tugmalar orqali rasmni o'zgartiring
              </div>
            </div>
          </motion.div>
        )}

        {state === "wishes" && (
          <motion.div
            key="wishes"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="z-10 w-full max-w-sm flex flex-col gap-8 items-center mt-20"
          >
            <h2 className={`${dancingScript.className} text-5xl text-pink-600`}>Onajonimga tilaklarim</h2>
            <div className="glass-premium p-10 md:p-12 w-full shadow-2xl border border-white/60 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-300 via-pink-500 to-pink-300" />
              <p className={`${playfair.className} text-pink-800 text-xl md:text-2xl leading-relaxed italic`}>
                "Onajon, siz borligingiz — dunyoning eng buyuk mo'jizasi. Har bir tabassumingiz hayotimizni nurga to'ldiradi. Sizni dunyodagi barcha narsadan ko'proq yaxshi ko'ramiz. Tavallud kuningiz muborak bo'lsin, qalbimiz quyoshi!"
              </p>
              <div className={`${dancingScript.className} mt-10 text-right text-pink-500 text-3xl`}>- Farzandlaringizdan ❤️</div>
            </div>
          </motion.div>
        )}

        {state === "compliments" && (
          <motion.div
            key="compliments"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="z-10 flex flex-col items-center gap-12 p-8 mt-20"
          >
            <div className="glass-premium p-12 w-full max-w-xs text-center shadow-2xl border border-white/60 min-h-[250px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={complimentIdx}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(10px)" }}
                  className={`${playfair.className} text-2xl md:text-3xl text-pink-700 font-bold italic drop-shadow-sm`}
                >
                  {COMPLIMENTS[complimentIdx]}
                </motion.div>
              </AnimatePresence>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setComplimentIdx((prev) => (prev + 1) % COMPLIMENTS.length)}
              className="px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-pink-200"
            >
              Yana bir bor ✨
            </motion.button>
          </motion.div>
        )}

        {state === "surprise" && (
          <motion.div
            key="surprise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onAnimationComplete={triggerConfetti}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/60 backdrop-blur-3xl p-6"
          >
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 12, stiffness: 100 }}
              className="text-center"
            >
              <h2 className={`${playfair.className} text-6xl md:text-8xl font-black text-pink-600 leading-tight uppercase pop-text-3d`}>
                Sizni Sevamiz, Dunyoda Bitta!
              </h2>
              <motion.div 
                animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-9xl mt-12 drop-shadow-2xl"
              >
                💐👑💐
              </motion.div>
            </motion.div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setState("home")}
              className="mt-20 px-12 py-5 glass-premium text-pink-600 font-black text-2xl shadow-2xl uppercase italic border-2 border-pink-200 hover:bg-white/50 transition-colors"
            >
              ORQAGA ❤️
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
