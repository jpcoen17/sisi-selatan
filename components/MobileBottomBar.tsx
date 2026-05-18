"use client";
import { motion } from "framer-motion";

export default function MobileBottomBar() {
  return (
    <>
      <motion.div
        initial={{ y: 80 }} animate={{ y: 0 }}
        transition={{ delay: 2.8, duration: 0.5 }}
        className="mobile-bottom-bar"
        style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:40, background:"rgba(255,255,255,0.97)", backdropFilter:"blur(16px)", borderTop:"1px solid #E8E1D7", boxShadow:"0 -4px 24px rgba(46,42,38,0.1)", display:"none" }}
      >
        <div style={{ display:"flex" }}>
          {[
            { label:"Menu", icon:"📋", href:"#menu", onClick: () => document.querySelector("#menu")?.scrollIntoView({ behavior:"smooth" }) },
            { label:"Maps", icon:"📍", href:"https://maps.google.com/?q=Sisi+Selatan+Coffee+Yogyakarta", external:true, bg:"#3F4F44", color:"#fff" },
            { label:"WhatsApp", icon:"💬", href:"https://wa.me/62?text=Halo+Sisi+Selatan!", external:true },
          ].map((item) => (
            item.external ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", padding:"12px 0 10px", gap:3, textDecoration:"none",
                  background: item.bg || "transparent", color: item.color || "#3F4F44" }}>
                <span style={{ fontSize:20 }}>{item.icon}</span>
                <span style={{ fontSize:10, fontWeight:700 }}>{item.label}</span>
              </a>
            ) : (
              <button key={item.label} onClick={item.onClick}
                style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", padding:"12px 0 10px", gap:3, background:"transparent", border:"none", cursor:"pointer", color:"#3F4F44" }}>
                <span style={{ fontSize:20 }}>{item.icon}</span>
                <span style={{ fontSize:10, fontWeight:700 }}>{item.label}</span>
              </button>
            )
          ))}
        </div>
      </motion.div>
      <style>{`@media(max-width:768px){ .mobile-bottom-bar { display: block !important; } }`}</style>
    </>
  );
}
