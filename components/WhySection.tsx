"use client";
import { motion } from "framer-motion";

const cards = [
  { icon:"☕", title:"Cozy Banget", desc:"Betah duduk lama tanpa merasa terburu-buru. Tiap sudut dirancang untuk bikin kamu nyaman." },
  { icon:"👥", title:"Cocok Nongkrong", desc:"Ngobrol rame makin seru. Space luas yang friendly buat grup besar maupun dua orang." },
  { icon:"📸", title:"Aesthetic Spot", desc:"Sudut foto yang nggak ngebosenin — setiap sudut photogenic dari pagi sampai malam." },
  { icon:"🍽", title:"Comfort Food", desc:"Ngopi + makan = combo sempurna. Menu yang bikin kamu balik lagi dan lagi." },
  { icon:"💻", title:"Bisa WFC", desc:"Kerja santai tetap nyaman. WiFi kenceng, colokan ada, suasana produktif." },
  { icon:"🌙", title:"Warm Night Vibes", desc:"Susah pulang karena terlalu nyaman. Buka sampai tengah malam buat malam panjang." },
];

export default function WhySection() {
  return (
    <section style={{ padding:"96px 24px", background:"#3F4F44" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ textAlign:"center", marginBottom:52 }}>
          <p style={{ color:"#738A79", fontSize:12, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:12 }}>Why Us</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px, 4vw, 48px)", color:"#fff", margin:0 }}>
            Kenapa Orang<br /><em style={{ color:"#B7A28A" }}>Balik Terus</em>
          </h2>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }} className="why-grid">
          {cards.map((c, i) => (
            <motion.div key={c.title}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: i*0.08, duration:0.5 }}
              whileHover={{ y:-6, transition:{ duration:0.2 } }}
              style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:20, padding:28, backdropFilter:"blur(4px)", transition:"background 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.11)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
            >
              <div style={{ fontSize:40, marginBottom:16 }}>{c.icon}</div>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:"#fff", margin:"0 0 10px" }}>{c.title}</h3>
              <p style={{ color:"rgba(255,255,255,0.58)", fontSize:14, lineHeight:1.7, margin:0 }}>{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.why-grid{grid-template-columns:repeat(2,1fr) !important;}} @media(max-width:480px){.why-grid{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}
