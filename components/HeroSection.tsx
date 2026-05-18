"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0 }}>
        <Image src="/images/gallery/gallery-1.png" alt="Sisi Selatan" fill style={{ objectFit: "cover" }} priority />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(46,42,38,0.55) 0%, rgba(63,79,68,0.5) 50%, rgba(46,42,38,0.8) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(110,88,69,0.18), transparent)" }} />
      </div>

      {/* Particles */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        {[...Array(6)].map((_, i) => (
          <motion.div key={i}
            style={{ position: "absolute", width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.25)", left: `${18 + i*11}%`, bottom: `${18 + (i%3)*8}%` }}
            animate={{ y: [-8, -90], opacity: [0.4, 0], x: [0, i%2===0 ? 18 : -18] }}
            transition={{ duration: 3+i*0.5, delay: i*0.9, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 24px", maxWidth: 860, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.6 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.22)", borderRadius: 999, padding: "7px 18px", marginBottom: 28, color: "rgba(255,255,255,0.9)", fontSize: 12, fontWeight: 600 }}
        >
          <span className="pulse-dot" style={{ width: 7, height: 7, borderRadius: "50%", background: "#86efac", display: "inline-block" }} />
          Open Hari Ini • 15.00 – 00.00
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.65, duration: 0.8 }}
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(48px, 9vw, 96px)", color: "#fff", lineHeight: 1.05, margin: "0 0 16px" }}
        >
          Sisi Selatan<br />
          <em style={{ color: "#B7A28A" }}>Coffee</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.9, duration: 0.6 }}
          style={{ color: "rgba(255,255,255,0.85)", fontSize: "clamp(16px, 2.5vw, 20px)", maxWidth: 600, margin: "0 auto 12px", fontWeight: 300, lineHeight: 1.6 }}
        >
          Tempat ngopi, ngobrol, makan, dan cerita sampai lupa waktu.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.1, duration: 0.6 }}
          style={{ color: "rgba(255,255,255,0.58)", fontSize: 14, maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.7 }}
        >
          Cozy coffee & eatery dengan suasana hangat, aesthetic, nyaman buat nongkrong rame-rame, kerja santai, atau quality time bareng teman.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.2, duration: 0.6 }}
          style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}
        >
          <button onClick={() => document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "14px 32px", borderRadius: 999, background: "#3F4F44", color: "#fff", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer", boxShadow: "0 8px 24px rgba(63,79,68,0.5)" }}
            onMouseEnter={e => (e.currentTarget.style.background = "#556B5D")}
            onMouseLeave={e => (e.currentTarget.style.background = "#3F4F44")}
          >Explore Menu</button>
          <button onClick={() => document.querySelector("#visit")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "14px 32px", borderRadius: 999, background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)", color: "#fff", fontWeight: 700, fontSize: 14, border: "1px solid rgba(255,255,255,0.3)", cursor: "pointer" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.22)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
          >Visit Us</button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }}
          className="scroll-bounce"
          style={{ position: "absolute", bottom: -60, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, color: "rgba(255,255,255,0.45)" }}
        >
          <span style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600 }}>Scroll</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5"/>
            <motion.circle cx="8" cy="7" r="2.5" fill="currentColor"
              animate={{ cy: [7, 14, 7] }} transition={{ duration: 1.8, repeat: Infinity }} />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
