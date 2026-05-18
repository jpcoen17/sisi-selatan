"use client";

const items = ["☕ Cozy Coffee","🍽 Comfort Food","📍 Jogja Hangout Spot","📸 Instagrammable Corner","👥 Nongkrong Sampai Malam","✨ Warm Ambience","🌿 Earthy Vibes","🌙 Night Conversations","💬 Cerita & Ngobrol","🎵 Good Mood Always"];

export default function MoodStrip() {
  return (
    <div style={{ background: "#3F4F44", padding: "16px 0", overflow: "hidden" }}>
      <div className="marquee-inner">
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: 24, marginRight: 32, whiteSpace: "nowrap" }}>
            <span style={{ color: "rgba(255,255,255,0.82)", fontSize: 14, fontWeight: 500 }}>{item}</span>
            <span style={{ color: "#738A79", fontSize: 18 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
