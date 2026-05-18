"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const C = { mossDark: "#3F4F44", mossMid: "#556B5D", cream: "#F6F3EE", white: "#fff" };
const links = ["Home","About","Menu","Gallery","Visit"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.querySelector(`#${id.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.6 }}
        style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", width: "94%", maxWidth: 880, zIndex: 50 }}
      >
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "10px 20px", borderRadius: 999,
          background: scrolled ? "rgba(63,79,68,0.92)" : "rgba(255,255,255,0.18)",
          backdropFilter: "blur(14px)",
          boxShadow: scrolled ? "0 8px 32px rgba(63,79,68,0.25)" : "none",
          transition: "all 0.4s ease",
        }}>
          {/* Logo */}
          <button onClick={() => go("home")} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(255,255,255,0.4)", flexShrink: 0 }}>
              <Image src="/images/logo.jpg" alt="Logo" width={34} height={34} style={{ objectFit: "cover" }} />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: C.white, fontWeight: 500 }}>Sisi Selatan</span>
          </button>

          {/* Desktop links */}
          <div style={{ display: "flex", gap: 4 }} className="hidden-mobile">
            {links.map(l => (
              <button key={l} onClick={() => go(l)}
                style={{ padding: "7px 16px", borderRadius: 999, background: "none", border: "none", color: "rgba(255,255,255,0.85)", fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
                onMouseLeave={e => (e.currentTarget.style.background = "none")}
              >{l}</button>
            ))}
          </div>

          {/* CTA */}
          <button onClick={() => go("visit")}
            className="hidden-mobile"
            style={{ padding: "8px 20px", borderRadius: 999, background: C.white, color: C.mossDark, fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}
          >Kunjungi Kami</button>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="show-mobile"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "none", flexDirection: "column", gap: 5 }}
          >
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} style={{ display: "block", width: 22, height: 2, background: C.white, borderRadius: 2 }} />
            <motion.span animate={{ opacity: open ? 0 : 1 }} style={{ display: "block", width: 22, height: 2, background: C.white, borderRadius: 2 }} />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} style={{ display: "block", width: 22, height: 2, background: C.white, borderRadius: 2 }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            style={{
              position: "fixed", top: 76, left: "50%", transform: "translateX(-50%)",
              width: "90%", maxWidth: 360, zIndex: 49,
              background: "rgba(63,79,68,0.97)", backdropFilter: "blur(20px)",
              borderRadius: 24, padding: "20px 24px",
              boxShadow: "0 20px 60px rgba(46,42,38,0.35)",
            }}
          >
            {links.map((l, i) => (
              <motion.button key={l} onClick={() => go(l)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                style={{ display: "block", width: "100%", textAlign: "left", padding: "14px 0", color: "rgba(255,255,255,0.88)", fontSize: 18, fontFamily: "'Playfair Display',serif", background: "none", border: "none", borderBottom: "1px solid rgba(255,255,255,0.08)", cursor: "pointer" }}
              >{l}</motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
              onClick={() => go("visit")}
              style={{ marginTop: 16, width: "100%", padding: "13px 0", background: C.white, color: C.mossDark, borderRadius: 999, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer" }}
            >Kunjungi Kami</motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
