"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CtaSection() {
  return (
    <section style={{ position:"relative", padding:"120px 24px", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0 }}>
        <Image src="/images/gallery/gallery-5.png" alt="CTA" fill style={{ objectFit:"cover" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg, rgba(63,79,68,0.88) 0%, rgba(63,79,68,0.75) 50%, rgba(110,88,69,0.82) 100%)" }} />
      </div>

      <div style={{ position:"relative", zIndex:10, maxWidth:740, margin:"0 auto", textAlign:"center" }}>
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <p style={{ color:"#B7A28A", fontSize:12, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:20 }}>Join the Vibe</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(32px, 5vw, 60px)", color:"#fff", lineHeight:1.15, margin:"0 0 20px" }}>
            Datang buat kopi,<br /><em style={{ color:"#B7A28A" }}>stay karena suasana.</em>
          </h2>
          <p style={{ color:"rgba(255,255,255,0.68)", fontSize:17, maxWidth:520, margin:"0 auto 44px", lineHeight:1.7 }}>
            Temukan tempat nongkrong yang bikin waktu terasa lebih santai. Mulai dari sore sampai tengah malam, kami selalu ada.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <motion.a whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
              href="https://maps.google.com/?q=Sisi+Selatan+Coffee+and+Eatery+Yogyakarta"
              target="_blank" rel="noopener noreferrer"
              style={{ padding:"16px 36px", borderRadius:999, background:"#fff", color:"#3F4F44", fontWeight:700, fontSize:15, textDecoration:"none", boxShadow:"0 8px 32px rgba(0,0,0,0.2)", display:"inline-block" }}
            >📍 Find Us</motion.a>
            <motion.a whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
              href="https://www.instagram.com/sisiselatancoffee/"
              target="_blank" rel="noopener noreferrer"
              style={{ padding:"16px 36px", borderRadius:999, background:"rgba(63,79,68,0.45)", backdropFilter:"blur(8px)", color:"#fff", fontWeight:700, fontSize:15, border:"1px solid rgba(255,255,255,0.3)", textDecoration:"none", display:"inline-block" }}
            >Nongkrong Sekarang</motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
