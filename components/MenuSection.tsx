"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const TOTAL = 17;
const SPREADS = Math.ceil(TOTAL / 2); // 9

export default function MenuSection() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState<"next"|"prev">("next");
  const [flipping, setFlipping] = useState(false);

  const flip = (d: "next"|"prev") => {
    if (flipping) return;
    if (d === "next" && page >= SPREADS - 1) return;
    if (d === "prev" && page <= 0) return;
    setDir(d);
    setFlipping(true);
    setTimeout(() => { setPage(p => d === "next" ? p+1 : p-1); setFlipping(false); }, 480);
  };

  const leftNum = page * 2 + 1;
  const rightNum = page * 2 + 2;

  const variants = {
    enterNext: { rotateY: -90, opacity: 0 },
    enterPrev: { rotateY: 90, opacity: 0 },
    center:    { rotateY: 0, opacity: 1 },
    exitNext:  { rotateY: 90, opacity: 0 },
    exitPrev:  { rotateY: -90, opacity: 0 },
  };

  return (
    <section id="menu" style={{ padding: "96px 24px", background: "#E8E1D7", overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ textAlign:"center", marginBottom: 56 }}>
          <p style={{ color:"#556B5D", fontSize:12, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:12 }}>Our Menu</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px, 4vw, 48px)", color:"#2E2A26", margin:"0 0 16px" }}>
            Pilihan yang Bikin<br /><em style={{ color:"#3F4F44" }}>Susah Milih</em>
          </h2>
          <p style={{ color:"#5B5B5B", maxWidth:420, margin:"0 auto", fontSize:15 }}>
            Dari signature coffee sampai comfort food — semuanya dirancang buat menemani momen nongkrong kamu.
          </p>
        </motion.div>

        {/* Book */}
        <motion.div initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>

          <div className="book-perspective" style={{ width:"100%", maxWidth: 860, position:"relative" }}>
            {/* Shadow */}
            <div style={{ position:"absolute", bottom:-20, left:"50%", transform:"translateX(-50%)", width:"70%", height:28, background:"rgba(46,42,38,0.18)", filter:"blur(20px)", borderRadius:"50%" }} />

            {/* Pages */}
            <div className="preserve-3d" style={{ display:"flex", justifyContent:"center" }}>
              {/* Left page */}
              <AnimatePresence mode="wait">
                <motion.div key={`L${page}`}
                  initial={dir === "next" ? { rotateY: -14, opacity:0.6 } : variants.enterPrev}
                  animate={variants.center}
                  exit={dir === "next" ? variants.exitNext : { rotateY: -14, opacity:0.6 }}
                  transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                  style={{ position:"relative", width:"100%", maxWidth:420, aspectRatio:"3/4", borderRadius:"20px 0 0 20px", overflow:"hidden", boxShadow:"0 24px 60px rgba(46,42,38,0.28)", transformOrigin:"right center", transformStyle:"preserve-3d" }}
                >
                  <Image src={`/images/menu/menu-${leftNum}.jpg`} alt={`Menu ${leftNum}`} fill style={{ objectFit:"cover" }} />
                  <div style={{ position:"absolute", inset:0, right:0, width:40, background:"linear-gradient(to left, rgba(46,42,38,0.18), transparent)", pointerEvents:"none" }} />
                  <div style={{ position:"absolute", bottom:12, left:14, color:"rgba(255,255,255,0.55)", fontSize:12, fontWeight:600 }}>{leftNum}</div>
                </motion.div>
              </AnimatePresence>

              {/* Spine */}
              <div style={{ width:10, background:"linear-gradient(to bottom, #3F4F44, #556B5D, #3F4F44)", flexShrink:0, zIndex:5, boxShadow:"0 0 12px rgba(46,42,38,0.3)" }} />

              {/* Right page */}
              <AnimatePresence mode="wait">
                <motion.div key={`R${page}`}
                  initial={dir === "next" ? variants.enterNext : { rotateY: 14, opacity:0.6 }}
                  animate={variants.center}
                  exit={dir === "next" ? { rotateY: 14, opacity:0.6 } : variants.exitPrev}
                  transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                  style={{ position:"relative", width:"100%", maxWidth:420, aspectRatio:"3/4", borderRadius:"0 20px 20px 0", overflow:"hidden", boxShadow:"0 24px 60px rgba(46,42,38,0.28)", transformOrigin:"left center", transformStyle:"preserve-3d" }}
                >
                  {rightNum <= TOTAL ? (
                    <>
                      <Image src={`/images/menu/menu-${rightNum}.jpg`} alt={`Menu ${rightNum}`} fill style={{ objectFit:"cover" }} />
                      <div style={{ position:"absolute", inset:0, left:0, width:40, background:"linear-gradient(to right, rgba(46,42,38,0.18), transparent)", pointerEvents:"none" }} />
                      <div style={{ position:"absolute", bottom:12, right:14, color:"rgba(255,255,255,0.55)", fontSize:12, fontWeight:600 }}>{rightNum}</div>
                    </>
                  ) : (
                    <div style={{ width:"100%", height:"100%", background:"#F6F3EE", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <p style={{ fontFamily:"'Playfair Display',serif", color:"rgba(63,79,68,0.35)", fontSize:20, fontStyle:"italic" }}>The End ☕</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display:"flex", alignItems:"center", gap:24, marginTop:36 }}>
            <motion.button whileTap={{ scale: 0.93 }} onClick={() => flip("prev")} disabled={page === 0}
              style={{ padding:"12px 28px", borderRadius:999, background:"#fff", color:"#2E2A26", fontWeight:600, fontSize:14, border:"none", cursor: page === 0 ? "not-allowed" : "pointer", opacity: page === 0 ? 0.35 : 1, boxShadow:"0 4px 16px rgba(46,42,38,0.1)" }}
            >← Prev</motion.button>

            {/* Dots */}
            <div style={{ display:"flex", gap:6, alignItems:"center" }}>
              {Array.from({ length: SPREADS }).map((_, i) => (
                <button key={i} onClick={() => { setDir(i>page?"next":"prev"); setFlipping(true); setTimeout(()=>{setPage(i);setFlipping(false);},420); }}
                  style={{ borderRadius:999, background:"#3F4F44", border:"none", cursor:"pointer", transition:"all 0.3s", width: i===page ? 28 : 10, height: 10, opacity: i===page ? 1 : 0.3 }}
                />
              ))}
            </div>

            <motion.button whileTap={{ scale: 0.93 }} onClick={() => flip("next")} disabled={page >= SPREADS-1}
              style={{ padding:"12px 28px", borderRadius:999, background:"#3F4F44", color:"#fff", fontWeight:600, fontSize:14, border:"none", cursor: page >= SPREADS-1 ? "not-allowed" : "pointer", opacity: page >= SPREADS-1 ? 0.35 : 1, boxShadow:"0 4px 16px rgba(63,79,68,0.4)" }}
            >Next →</motion.button>
          </div>

          <p style={{ marginTop:12, color:"#5B5B5B", fontSize:12 }}>Halaman {page+1} dari {SPREADS}</p>
        </motion.div>
      </div>

      {/* Mobile responsive */}
      <style>{`@media(max-width:600px){.book-perspective > .preserve-3d > div{max-width:calc(50vw - 20px) !important;}}`}</style>
    </section>
  );
}
