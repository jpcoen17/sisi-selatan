"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const gallery = [
  { src:"/images/gallery/gallery-1.png", caption:"Tempat ngobrol yang tiba-tiba udah malam aja.", mood:"Morning Coffee" },
  { src:"/images/gallery/gallery-2.png", caption:"Golden hour di Sisi Selatan — selalu bikin betah.", mood:"Golden Hour" },
  { src:"/images/gallery/gallery-3.png", caption:"After work vibes yang susah ditolak.", mood:"After Work Chill" },
  { src:"/images/gallery/gallery-4.png", caption:"Malam makin seru bareng orang-orang tercinta.", mood:"Night Hangout" },
  { src:"/images/gallery/gallery-5.png", caption:"Sudut favorit buat foto sebelum minum.", mood:"Aesthetic Corner" },
  { src:"/images/gallery/gallery-6.png", caption:"Kumpul rame-rame, cerita nggak ada habisnya.", mood:"Friends Gathering" },
  { src:"/images/gallery/gallery-7.png", caption:"Kopi yang bikin pagi lebih bisa dinikmati.", mood:"Morning Coffee" },
  { src:"/images/gallery/gallery-8.png", caption:"Comfort food terbaik buat hari yang panjang.", mood:"Comfort Food" },
  { src:"/images/gallery/gallery-9.png", caption:"Suasana warm yang selalu bikin rindu.", mood:"Warm Vibes" },
];

const moods = ["All","Morning Coffee","Golden Hour","After Work Chill","Night Hangout","Friends Gathering","Aesthetic Corner"];

export default function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number|null>(null);

  const filtered = filter === "All" ? gallery : gallery.filter(g => g.mood === filter);

  return (
    <section id="gallery" style={{ padding:"96px 24px", background:"#F6F3EE", overflow:"hidden" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ textAlign:"center", marginBottom:40 }}>
          <p style={{ color:"#556B5D", fontSize:12, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:12 }}>Gallery</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px, 4vw, 48px)", color:"#2E2A26", margin:"0 0 16px" }}>
            Momen yang Bikin<br /><em style={{ color:"#3F4F44" }}>FOMO</em>
          </h2>
          <p style={{ color:"#5B5B5B", maxWidth:400, margin:"0 auto", fontSize:15 }}>
            Dari pagi sampai malam, setiap sudut Sisi Selatan punya ceritanya sendiri.
          </p>
        </motion.div>

        {/* Filter pills */}
        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
          style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:8, marginBottom:36 }}>
          {moods.map(m => (
            <button key={m} onClick={() => setFilter(m)}
              style={{ padding:"8px 18px", borderRadius:999, fontSize:13, fontWeight:600, border:"none", cursor:"pointer", transition:"all 0.2s",
                background: filter===m ? "#3F4F44" : "#E8E1D7",
                color: filter===m ? "#fff" : "#5B5B5B",
                boxShadow: filter===m ? "0 4px 14px rgba(63,79,68,0.35)" : "none",
              }}
            >{m}</button>
          ))}
        </motion.div>

        {/* Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:14 }} className="gallery-grid">
          <AnimatePresence>
            {filtered.map((item, i) => {
              const isWide = i === 0 || i === 3;
              return (
                <motion.div key={item.src}
                  layout
                  initial={{ opacity:0, scale:0.92 }}
                  animate={{ opacity:1, scale:1 }}
                  exit={{ opacity:0, scale:0.92 }}
                  transition={{ duration:0.4, delay: i*0.05 }}
                  whileHover={{ y:-5, transition:{ duration:0.2 } }}
                  onClick={() => setLightbox(gallery.indexOf(item))}
                  style={{ position:"relative", cursor:"pointer", borderRadius:20, overflow:"hidden",
                    aspectRatio: isWide ? "16/9" : "1/1",
                    gridColumn: isWide ? "span 2" : "span 1",
                    boxShadow:"0 4px 20px rgba(46,42,38,0.1)",
                  }}
                >
                  <Image src={item.src} alt={item.caption} fill style={{ objectFit:"cover", transition:"transform 0.5s" }}
                    className="gallery-img"
                  />
                  <div className="gallery-overlay" style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(46,42,38,0.7) 0%, transparent 55%)", opacity:0, transition:"opacity 0.3s" }} />
                  <div className="gallery-caption" style={{ position:"absolute", bottom:0, left:0, right:0, padding:20, transform:"translateY(12px)", opacity:0, transition:"all 0.3s" }}>
                    <span style={{ display:"block", fontSize:10, fontWeight:700, color:"#B7A28A", letterSpacing:2, textTransform:"uppercase", marginBottom:4 }}>{item.mood}</span>
                    <p style={{ color:"#fff", fontSize:13, lineHeight:1.5, margin:0 }}>{item.caption}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={() => setLightbox(null)}
            style={{ position:"fixed", inset:0, zIndex:200, background:"rgba(46,42,38,0.95)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}
          >
            <motion.div
              initial={{ scale:0.85 }} animate={{ scale:1 }} exit={{ scale:0.85 }}
              onClick={e => e.stopPropagation()}
              style={{ position:"relative", width:"100%", maxWidth:780, aspectRatio:"4/3", borderRadius:24, overflow:"hidden" }}
            >
              <Image src={gallery[lightbox].src} alt="" fill style={{ objectFit:"cover" }} />
              <button onClick={() => setLightbox(null)}
                style={{ position:"absolute", top:14, right:14, width:40, height:40, borderRadius:"50%", background:"rgba(255,255,255,0.2)", color:"#fff", fontSize:18, border:"none", cursor:"pointer" }}>✕</button>
              <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:24, background:"linear-gradient(to top, rgba(46,42,38,0.8), transparent)" }}>
                <p style={{ color:"#fff", fontSize:15, margin:0 }}>{gallery[lightbox].caption}</p>
              </div>
              {lightbox > 0 && (
                <button onClick={() => setLightbox(lightbox-1)}
                  style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", width:40, height:40, borderRadius:"50%", background:"rgba(255,255,255,0.2)", color:"#fff", border:"none", cursor:"pointer", fontSize:18 }}>←</button>
              )}
              {lightbox < gallery.length-1 && (
                <button onClick={() => setLightbox(lightbox+1)}
                  style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", width:40, height:40, borderRadius:"50%", background:"rgba(255,255,255,0.2)", color:"#fff", border:"none", cursor:"pointer", fontSize:18 }}>→</button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .gallery-img { transition: transform 0.5s ease; }
        .gallery-grid > div:hover .gallery-img { transform: scale(1.06); }
        .gallery-grid > div:hover .gallery-overlay { opacity: 1 !important; }
        .gallery-grid > div:hover .gallery-caption { opacity: 1 !important; transform: translateY(0) !important; }
        @media(max-width: 640px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .gallery-grid > div[style*="span 2"] { grid-column: span 2 !important; }
        }
      `}</style>
    </section>
  );
}
