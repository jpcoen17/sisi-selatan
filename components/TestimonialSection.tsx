"use client";
import { motion } from "framer-motion";

const reviews = [
  { name:"Anya R.", text:"Sisi Selatan selalu jadi pilihan pertama kalau mau nongkrong di Jogja. Suasananya cozy banget, kopi enak, makanannya juga nggak mengecewakan. Recommended banget!" },
  { name:"Dimas P.", text:"WFC di sini tuh surga banget. Wifi kenceng, tempatnya nyaman, ada indoor AC juga. Bisa duduk berjam-jam tanpa merasa terganggu. Fix jadi tempat kerja favorit gue." },
  { name:"Sinta M.", text:"Parkir luas, ada musholla, ruang komunal yang oke — fasilitas lengkap banget untuk harga yang sangat terjangkau. Plus kopinya emang enak dari dulu." },
  { name:"Rizky A.", text:"Tiap foto di sini selalu bagus! Pencahayaan alaminya keren, interiornya aesthetic. Habis nongkrong langsung bisa upload story yang kece." },
  { name:"Bunga S.", text:"Menu comfort food-nya bikin nagih. Udah nyobain hampir semua menu dan belum ada yang mengecewakan. Plus pelayanannya ramah dan cepat." },
  { name:"Farel D.", text:"Buka sampai jam 12 malem, jadi cocok banget buat nongkrong panjang setelah kerja. Suasana malamnya warm banget, bikin betah dan susah pulang haha." },
];

export default function TestimonialSection() {
  return (
    <section style={{ padding:"96px 24px", background:"#E8E1D7" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ textAlign:"center", marginBottom:52 }}>
          <p style={{ color:"#556B5D", fontSize:12, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:12 }}>Reviews</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px, 4vw, 48px)", color:"#2E2A26", margin:0 }}>
            Kata Mereka yang<br /><em style={{ color:"#3F4F44" }}>Udah Kesini</em>
          </h2>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }} className="testi-grid">
          {reviews.map((r, i) => (
            <motion.div key={r.name}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: i*0.09 }}
              whileHover={{ y:-5, transition:{ duration:0.2 } }}
              style={{ background:"#fff", borderRadius:20, padding:24, boxShadow:"0 2px 16px rgba(46,42,38,0.06)", transition:"box-shadow 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 8px 32px rgba(46,42,38,0.12)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 16px rgba(46,42,38,0.06)")}
            >
              <div style={{ display:"flex", gap:3, marginBottom:16 }}>
                {[...Array(5)].map((_,j) => <span key={j} style={{ color:"#f59e0b", fontSize:14 }}>★</span>)}
              </div>
              <p style={{ color:"#5B5B5B", fontSize:14, lineHeight:1.75, margin:"0 0 20px" }}>"{r.text}"</p>
              <div style={{ display:"flex", alignItems:"center", gap:12, paddingTop:16, borderTop:"1px solid #E8E1D7" }}>
                <div style={{ width:38, height:38, borderRadius:"50%", background:"rgba(63,79,68,0.13)", display:"flex", alignItems:"center", justifyContent:"center", color:"#3F4F44", fontWeight:700, fontSize:15, flexShrink:0 }}>
                  {r.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight:700, color:"#2E2A26", fontSize:14 }}>{r.name}</div>
                  <div style={{ fontSize:11, color:"#5B5B5B" }}>Google Maps</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.testi-grid{grid-template-columns:repeat(2,1fr) !important;}} @media(max-width:480px){.testi-grid{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}
