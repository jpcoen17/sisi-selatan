"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const subtitles = [
  "Brewing warm moments...",
  "Ngopi dulu yuk ☕",
  "Tempat cerita dimulai.",
  "Ready buat nongkrong?",
];

export default function LoadingScreen() {
  const [show, setShow] = useState(true);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => setIdx(i => (i + 1) % subtitles.length), 520);
    const t2 = setTimeout(() => setShow(false), 2300);
    return () => { clearInterval(t1); clearTimeout(t2); };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "#3F4F44",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}
        >
          {/* Cup */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: 24 }}
          >
            <svg width="80" height="88" viewBox="0 0 80 88" fill="none">
              <path className="steam-1" d="M27 18 Q24 10 27 3" stroke="#F6F3EE" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
              <path className="steam-2" d="M40 15 Q37 7 40 1" stroke="#F6F3EE" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
              <path className="steam-3" d="M53 18 Q50 10 53 3" stroke="#F6F3EE" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
              <path d="M13 27 L17 71 Q17 75 21 75 L59 75 Q63 75 63 71 L67 27 Z" fill="#F6F3EE" opacity="0.95"/>
              <ellipse cx="40" cy="77" rx="27" ry="4.5" fill="#E8E1D7" opacity="0.7"/>
              <path d="M63 37 Q79 37 79 52 Q79 67 63 62" stroke="#F6F3EE" strokeWidth="4" fill="none" strokeLinecap="round"/>
              <ellipse cx="40" cy="35" rx="19" ry="4.5" fill="#6E5845" opacity="0.45"/>
            </svg>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "#fff", letterSpacing: 1, marginBottom: 10 }}
          >
            Sisi Selatan Coffee
          </motion.h1>

          <AnimatePresence mode="wait">
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              style={{ color: "rgba(255,255,255,0.65)", fontSize: 14 }}
            >
              {subtitles[idx]}
            </motion.p>
          </AnimatePresence>

          {/* Progress */}
          <div style={{ position: "absolute", bottom: 40, width: 120, height: 2, background: "rgba(255,255,255,0.15)", borderRadius: 4, overflow: "hidden" }}>
            <div className="progress-bar" style={{ height: "100%", background: "rgba(255,255,255,0.55)", borderRadius: 4 }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
