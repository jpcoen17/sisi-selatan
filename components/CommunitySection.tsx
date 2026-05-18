"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CommunitySection() {
  return (
    <section style={{ padding:"96px 24px", background:"#F6F3EE", overflow:"hidden" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ textAlign:"center", marginBottom:52 }}>
          <p style={{ color:"#556B5D", fontSize:12, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:12 }}>Community</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px, 4vw, 48px)", color:"#2E2A26", margin:"0 0 16px" }}>
            Cerita selalu punya<br /><em style={{ color:"#3F4F44" }}>tempat di sini.</em>
          </h2>
          <p style={{ color:"#5B5B5B", maxWidth:420, margin:"0 auto", fontSize:15 }}>
            Sisi Selatan bukan hanya tempat — ini komunitas orang-orang yang suka nongkrong, cerita, dan berbagi momen.
          </p>
        </motion.div>

        {/* Collage */}
        <div style={{ display:"grid", gridTemplateColumns:"7fr 5fr", gap:14, height:480 }} className="community-grid">
          <motion.div initial={{ opacity:0, scale:0.95 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}
            style={{ position:"relative", borderRadius:24, overflow:"hidden", boxShadow:"0 8px 32px rgba(46,42,38,0.12)" }}>
            <Image src="/images/gallery/gallery-6.png" alt="Community" fill style={{ objectFit:"cover" }} />
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(46,42,38,0.55) 0%, transparent 55%)" }} />
            <div style={{ position:"absolute", bottom:24, left:24 }}>
              <p style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:"#fff", margin:"0 0 4px" }}>Friends & Stories</p>
              <p style={{ color:"rgba(255,255,255,0.68)", fontSize:13, margin:0 }}>Setiap pertemuan punya maknanya sendiri</p>
            </div>
          </motion.div>

          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            <motion.div initial={{ opacity:0, scale:0.95 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}
              transition={{ delay:0.1 }}
              style={{ position:"relative", flex:1, borderRadius:24, overflow:"hidden", boxShadow:"0 8px 32px rgba(46,42,38,0.12)" }}>
              <Image src="/images/gallery/gallery-7.png" alt="Coffee" fill style={{ objectFit:"cover" }} />
            </motion.div>
            <motion.div initial={{ opacity:0, scale:0.95 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}
              transition={{ delay:0.2 }}
              style={{ position:"relative", flex:1, borderRadius:24, overflow:"hidden", boxShadow:"0 8px 32px rgba(46,42,38,0.12)" }}>
              <Image src="/images/gallery/gallery-8.png" alt="Food" fill style={{ objectFit:"cover" }} />
              <div style={{ position:"absolute", inset:0, background:"rgba(63,79,68,0.42)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <a href="https://www.instagram.com/sisiselatancoffee/" target="_blank" rel="noopener noreferrer"
                  style={{ background:"#fff", color:"#3F4F44", fontSize:12, fontWeight:700, padding:"10px 20px", borderRadius:999, textDecoration:"none" }}>
                  📸 @sisiselatancoffee
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:640px){.community-grid{grid-template-columns:1fr !important; height:auto !important;}}`}</style>
    </section>
  );
}
