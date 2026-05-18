"use client";
import Image from "next/image";

const links = ["Home","About","Menu","Gallery","Visit"];

export default function Footer() {
  const go = (id: string) => document.querySelector(`#${id.toLowerCase()}`)?.scrollIntoView({ behavior:"smooth" });

  return (
    <footer style={{ background:"#3F4F44", color:"#fff" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"64px 24px 32px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:48, marginBottom:48 }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
              <div style={{ width:48, height:48, borderRadius:"50%", overflow:"hidden", border:"2px solid rgba(255,255,255,0.25)", flexShrink:0 }}>
                <Image src="/images/logo.jpg" alt="Logo" width={48} height={48} style={{ objectFit:"cover" }} />
              </div>
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:"#fff" }}>Sisi Selatan</div>
                <div style={{ color:"rgba(255,255,255,0.48)", fontSize:11 }}>Coffee & Eatery</div>
              </div>
            </div>
            <p style={{ color:"rgba(255,255,255,0.58)", fontSize:14, lineHeight:1.75, maxWidth:280, margin:"0 0 24px" }}>
              Tempat ngopi, ngobrol, makan, dan cerita sampai lupa waktu. Kotagede, Yogyakarta.
            </p>
            <div style={{ display:"flex", gap:10 }}>
              {[
                { href:"https://www.instagram.com/sisiselatancoffee/", icon:"📸", label:"Instagram" },
                { href:"https://wa.me/62?text=Halo!", icon:"💬", label:"WhatsApp" },
                { href:"https://maps.google.com/?q=Sisi+Selatan+Coffee+Yogyakarta", icon:"📍", label:"Maps" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ width:38, height:38, borderRadius:"50%", background:"rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, textDecoration:"none", transition:"background 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.22)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                  aria-label={s.label}
                >{s.icon}</a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:"rgba(255,255,255,0.45)", marginBottom:20 }}>Navigation</h4>
            <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:10 }}>
              {links.map(l => (
                <li key={l}>
                  <button onClick={() => go(l)}
                    style={{ background:"none", border:"none", color:"rgba(255,255,255,0.68)", fontSize:14, cursor:"pointer", padding:0, transition:"color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.68)")}
                  >{l}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:"rgba(255,255,255,0.45)", marginBottom:20 }}>Info</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:10, color:"rgba(255,255,255,0.65)", fontSize:13, lineHeight:1.65 }}>
              <p style={{ margin:0 }}>📍 Jl. Ngeksigondo No.54, Kotagede, Yogyakarta</p>
              <p style={{ margin:0 }}>🕐 15.00 – 00.00 (Setiap Hari)</p>
              <p style={{ margin:0 }}>⭐ 4.7 / 5 (600+ Reviews)</p>
            </div>
          </div>
        </div>

        <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <span style={{ color:"rgba(255,255,255,0.38)", fontSize:12 }}>© 2025 Sisi Selatan Coffee & Eatery. All rights reserved.</span>
          <span style={{ fontFamily:"'Playfair Display',serif", fontStyle:"italic", color:"rgba(255,255,255,0.38)", fontSize:13 }}>Tempat cerita selalu punya tempat di sini.</span>
        </div>
      </div>
      <style>{`@media(max-width:768px){.footer-grid{grid-template-columns:1fr !important; gap:32px !important;}}`}</style>
    </footer>
  );
}
