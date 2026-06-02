import React, { useEffect, useState, useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppContext } from '../types';
import { AppButton } from '../components/ui';
import { logoImg } from '../logoImage';
import { backpackImg } from '../backpackImg';

export function Splash() {
  const { replace, user } = useContext(AppContext);
  useEffect(() => {
    const t = setTimeout(() => replace(user ? 'Home' : 'Onboarding'), 3000);
    return () => clearTimeout(t);
  }, [replace, user]);

  return (
    <div className="absolute inset-0 bg-primary flex flex-col items-center justify-center">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 14, stiffness: 90 }}
        className="flex flex-col items-center px-12"
      >
        <img src={logoImg} alt="Mughtareb" className="w-[85%] max-w-[280px] h-auto brightness-0 invert drop-shadow-2xl" />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex gap-2"
        >
          {[0,1,2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              className="w-2 h-2 rounded-full bg-white"
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Onboarding() {
  const { replace } = useContext(AppContext);
  const [page, setPage] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleNext = () => {
    if (page < 2) setPage(p => p + 1);
    else replace('Welcome');
  };

  useEffect(() => {
    if (page === 0 && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [page]);

  const pages = [
    { bg: 'bg-black', indicator: 'bg-white', textDark: false },
    { bg: 'bg-primary', indicator: 'bg-white', textDark: false },
    { bg: 'bg-white dark:bg-gray-900', indicator: 'bg-primary dark:bg-accent', textDark: true },
  ];
  const cur = pages[page];

  return (
    <div className={`absolute inset-0 transition-colors duration-500 flex flex-col ${cur.bg}`}>

      {/* ── PAGE 0: Video fills the ENTIRE screen — rendered outside flex flow ── */}
      {page === 0 && (
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            src="https://res.cloudinary.com/dqfssku6h/video/upload/v1771601645/the-power-of-the-ancestors_on75me.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Gradient at bottom for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

{/* ✅ Text block + Logo positioned above footer */}
<div className="absolute bottom-40 left-0 right-0 px-8 text-center">

  {/* ✅ Logo */}
  <img
    src={logoImg}
    alt="Mughtareb"
    className="w-[60%] max-w-[220px] h-auto mx-auto mb-10 brightness-0 invert drop-shadow-2xl"
  />
  
            <h2 className="text-[28px] leading-snug font-bold text-white mb-5">
              Your new journey <span className="text-accent">starts now</span>
            </h2>
            <p className="text-white/75 text-[15px] leading-loose">
              Whether you're a student or employee —<br />
              Mughtareb is your companion from travel to settling down.
            </p>
          </div>
        </div>
      )}

      {/* Skip — always z-20, text white on page 0 */}
      <div className="flex justify-end px-6 pt-12 z-20 relative">
        <button
          className={`font-semibold text-sm ${!cur.textDark ? 'text-white/75' : 'text-gray-500 dark:text-gray-400'} active:opacity-60`}
          onClick={() => replace('Welcome')}
        >
          Skip
        </button>
      </div>

      {/* Content area — pages 1 & 2 */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.28 }}
            className="absolute inset-0 flex flex-col"
          >
            {/* Page 0 has no content here — video is absolute behind everything */}
            {page === 0 && <div className="flex-1" />}

            {/* ── PAGE 1 : Backpack Guy ── */}
            {page === 1 && (
              <>
                <div className="relative flex-1 flex items-end justify-center overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                  </div>
                  <motion.img
                    src={backpackImg}
                    alt="Backpack Guy"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="relative z-10 h-[300px] w-auto object-contain drop-shadow-2xl"
                  />
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute top-12 left-8 bg-white/90 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg"
                  >
                    <p className="text-xs font-bold text-primary">🏠 Housing</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    className="absolute top-24 right-8 bg-white/90 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg"
                  >
                    <p className="text-xs font-bold text-green-600">🏥 Facilities</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="absolute top-40 left-10 bg-accent/90 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg"
                  >
                    <p className="text-xs font-bold text-white">💬 Chat</p>
                  </motion.div>
                </div>

                <div className="px-8 pt-4 pb-2 text-center">
                  <h2 className="text-[26px] leading-tight font-bold text-white mb-4">
                    All you need, all in one place
                  </h2>
                  <p className="text-blue-100 text-[14px] leading-relaxed px-2">
                    Housing, facilities, chat — all delivered easily and at the right time.
                  </p>
                </div>
              </>
            )}

            {/* ── PAGE 2 : Phone notifications ── */}
            {page === 2 && (
              <>
                <div className="flex-1 flex flex-col items-center justify-center px-8 pt-4">
                  <div className="w-[200px] h-[360px] bg-black rounded-[36px] p-1.5 shadow-2xl border-4 border-gray-800 relative">
                    <div className="w-full h-full rounded-[28px] overflow-hidden bg-gradient-to-b from-blue-900 to-black relative">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-xl z-20" />
                      <div className="pt-14 px-3 flex flex-col gap-2 z-10 relative">
                        <p className="text-white/60 text-3xl font-light text-center mb-3">12:57</p>
                        {[
                          { msg: 'New housing near you!' },
                          { msg: '3 facilities found nearby' },
                          { msg: 'New message from owner' },
                        ].map((n, i) => (
                          <motion.div
                            key={i}
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: i * 0.25 }}
                            className="bg-white/90 backdrop-blur-md rounded-xl p-2 shadow-md"
                          >
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <div className="w-4 h-4 bg-primary rounded flex items-center justify-center shrink-0">
                                <span className="text-[8px] text-white font-cairo">م</span>
                              </div>
                              <span className="text-[9px] font-bold font-cairo text-gray-800">مغترب</span>
                              <span className="text-[8px] text-gray-400 ml-auto">now</span>
                            </div>
                            <p className="text-[9px] text-gray-700 font-medium leading-tight">{n.msg}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-8 pt-4 pb-2 text-center">
                  <h2 className="text-[26px] leading-tight font-bold text-gray-900 dark:text-white mb-4">
                    You're not alone <span className="text-accent">abroad</span>
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-[14px] leading-relaxed">
                    Smart alerts keep you updated on housing, facilities and messages — in real time.
                  </p>
                </div>
              </>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer — z-20 so it floats on top of video on page 0 */}
      <div className="px-8 pb-10 pt-4 flex flex-col items-center gap-6 z-20 relative">
        <AppButton
          onPress={handleNext}
          variant={page === 1 ? 'white' : page === 0 ? 'white' : 'primary'}
          className={page === 0 || page === 1 ? 'text-primary' : ''}
        >
          {page === 2 ? "Get Started 🚀" : "Next"}
        </AppButton>
        <div className="flex gap-2">
          {[0,1,2].map(i => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                page === i
                  ? `w-6 ${cur.indicator}`
                  : `w-2 ${cur.textDark ? 'bg-gray-300 dark:bg-gray-700' : 'bg-white/30'}`
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}