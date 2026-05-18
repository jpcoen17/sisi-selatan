"use client";
import { motion } from "framer-motion";

const fasilitas = ["🚗 Parkir Luas","🕌 Musholla","❄️ Indoor AC","👥 Ruang Komunal","📶 WiFi Kenceng","🔌 Colokan"];

export default function VisitSection() {
  return (
    <section id="visit" style={{ padding:"96px 24px", background:"#F6F3EE" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ textAlign:"center", marginBottom:52 }}>
          <p style={{ color:"#556B5D", fontSize:12, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:12 }}>Visit Us</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px, 4vw, 48px)", color:"#2E2A26", margin:0 }}>
            Yuk, Mampir ke<br /><em style={{ color:"#3F4F44" }}>Sisi Selatan</em>
          </h2>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40, alignItems:"start" }} className="visit-grid">
          {/* Map */}
          <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
            style={{ borderRadius:28, overflow:"hidden", boxShadow:"0 12px 40px rgba(46,42,38,0.14)", height:460 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.745!2d110.3930!3d-7.8185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a579ce54d48e3%3A0x7c9f14d5f94c2f57!2sSisi%20Selatan%20Coffee%20and%20Eatery!5e0!3m2!1sen!2sid!4v1716000000000!5m2!1sen!2sid"
              width="100%" height="100%" style={{ border:0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Sisi Selatan Location"
            />
          </motion.div>

          {/* Info cards */}
          <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
            style={{ display:"flex", flexDirection:"column", gap:16 }}>

            {/* Address */}
            <div style={{ background:"#fff", borderRadius:20, padding:24, boxShadow:"0 2px 16px rgba(46,42,38,0.06)" }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:"#2E2A26", margin:"0 0 12px" }}>📍 Alamat</h3>
              <p style={{ color:"#5B5B5B", lineHeight:1.75, margin:"0 0 14px", fontSize:15 }}>
                Jl. Ngeksigondo No.54, Prenggan,<br />Kec. Kotagede, Kota Yogyakarta,<br />DIY 55172
              </p>
              <a href="https://maps.google.com/?q=Sisi+Selatan+Coffee+and+Eatery+Yogyakarta"
                target="_blank" rel="noopener noreferrer"
                style={{ color:"#3F4F44", fontSize:13, fontWeight:700, textDecoration:"none" }}>
                Buka di Google Maps →
              </a>
            </div>

            {/* Hours */}
            <div style={{ background:"#fff", borderRadius:20, padding:24, boxShadow:"0 2px 16px rgba(46,42,38,0.06)" }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:"#2E2A26", margin:"0 0 14px" }}>🕐 Jam Buka</h3>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #E8E1D7" }}>
                <span style={{ color:"#5B5B5B", fontSize:14 }}>Senin – Minggu</span>
                <span style={{ color:"#3F4F44", fontWeight:700, fontSize:14 }}>15.00 – 00.00</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:12 }}>
                <span className="pulse-dot" style={{ width:8, height:8, borderRadius:"50%", background:"#86efac", display:"inline-block" }} />
                <span style={{ fontSize:13, color:"#5B5B5B" }}>Buka setiap hari</span>
              </div>
            </div>

            {/* Social */}
            <div style={{ background:"#fff", borderRadius:20, padding:24, boxShadow:"0 2px 16px rgba(46,42,38,0.06)" }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:"#2E2A26", margin:"0 0 16px" }}>📲 Hubungi Kami</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <a href="https://www.instagram.com/sisiselatancoffee/" target="_blank" rel="noopener noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:8, padding:"12px 16px", background:"linear-gradient(135deg,#a855f7,#ec4899)", color:"#fff", borderRadius:14, fontSize:13, fontWeight:600, textDecoration:"none" }}>
                  📸 Instagram
                </a>
                <a href="https://wa.me/62?text=Halo+Sisi+Selatan!" target="_blank" rel="noopener noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:8, padding:"12px 16px", background:"#22c55e", color:"#fff", borderRadius:14, fontSize:13, fontWeight:600, textDecoration:"none" }}>
                  💬 WhatsApp
                </a>
              </div>
            </div>

            {/* Facilities */}
            <div style={{ background:"rgba(63,79,68,0.07)", borderRadius:20, padding:24, border:"1px solid rgba(63,79,68,0.14)" }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:"#2E2A26", margin:"0 0 14px" }}>Fasilitas</h3>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {fasilitas.map(f => (
                  <span key={f} style={{ fontSize:12, background:"#fff", border:"1px solid #E8E1D7", padding:"7px 14px", borderRadius:999, color:"#2E2A26" }}>{f}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.visit-grid{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}
