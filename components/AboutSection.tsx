"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const badges = ["Cozy Corner","Good Food","Night Vibes","WFC Friendly","IG Aesthetic"];

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: "96px 24px", background: "#F6F3EE", overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>

        {/* Left: images */}
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ position: "relative" }}
        >
          <div style={{ borderRadius: 28, overflow: "hidden", aspectRatio: "4/5", position: "relative", boxShadow: "0 24px 60px rgba(46,42,38,0.18)" }}>
            <Image src="/images/gallery/gallery-2.png" alt="About" fill style={{ objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(63,79,68,0.3), transparent)" }} />
          </div>

          {/* Small floating image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.6 }}
            style={{ position: "absolute", bottom: -24, right: -24, width: 152, height: 200, borderRadius: 20, overflow: "hidden", boxShadow: "0 12px 40px rgba(46,42,38,0.22)", border: "4px solid #F6F3EE", transform: "rotate(3deg)" }}
          >
            <Image src="/images/gallery/gallery-3.png" alt="Coffee" fill style={{ objectFit: "cover" }} />
          </motion.div>

          {/* Rating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.5 }}
            style={{ position: "absolute", top: 24, left: -24, background: "#fff", borderRadius: 20, padding: "12px 18px", boxShadow: "0 8px 32px rgba(46,42,38,0.14)", display: "flex", alignItems: "center", gap: 10 }}
          >
            <span style={{ fontSize: 28 }}>⭐</span>
            <div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: "#2E2A26", lineHeight: 1 }}>4.7</div>
              <div style={{ fontSize: 11, color: "#5B5B5B", marginTop: 2 }}>600+ Reviews</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <p style={{ color: "#556B5D", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>Our Story</p>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(32px, 4vw, 48px)", color: "#2E2A26", lineHeight: 1.15, margin: "0 0 24px" }}>
            Lebih dari sekadar<br />
            <em style={{ color: "#3F4F44" }}>tempat ngopi.</em>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, color: "#5B5B5B", lineHeight: 1.75, fontSize: 15 }}>
            <p>Sisi Selatan lahir dari keinginan sederhana — menciptakan ruang yang bikin orang betah. Di sini, satu cangkir kopi bisa jadi pembuka percakapan panjang, dan sore hari bisa tiba-tiba berubah jadi malam tanpa disadari.</p>
            <p>Dengan suasana earthy yang cozy, menu yang bikin nagih, dan sudut yang instagrammable, kami menyambut kamu yang mau nongkrong, kerja santai, makan bareng, atau sekadar menyendiri dengan kopi di tangan.</p>
            <p style={{ fontWeight: 600, color: "#2E2A26" }}>Ini bukan cuma coffee shop. Ini tempat cerita dimulai.</p>
          </div>

          {/* Badges */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28 }}>
            {badges.map(b => (
              <span key={b} style={{ padding: "7px 14px", background: "rgba(63,79,68,0.09)", color: "#3F4F44", fontSize: 12, fontWeight: 700, borderRadius: 999, border: "1px solid rgba(63,79,68,0.2)" }}>{b}</span>
            ))}
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 36, paddingTop: 28, borderTop: "1px solid #E8E1D7" }}>
            {[["600+","Happy Reviews"],["9hr","Open Daily"],["2018","Since"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, color: "#3F4F44" }}>{n}</div>
                <div style={{ fontSize: 11, color: "#5B5B5B", marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mobile grid fallback */}
      <style>{`@media(max-width:768px){#about > div{grid-template-columns:1fr !important; gap: 48px !important;}}`}</style>
    </section>
  );
}
