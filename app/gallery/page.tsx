"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);

  const images = Array.from({ length: 20 }, (_, i) => `/photo${i + 1}.png`);

  return (
    <div style={{ background: "#ffffff", color: "#111" }}>

      {/* 🔥 HEADER */}
      <section style={header}>
        <h1 style={{ fontSize: "42px" }}>
          Our Gallery
        </h1>
        <div style={line} />
        <p style={{ color: "#aaa", marginTop: "10px" }}>
          A glimpse into our precision engineering and manufacturing work.
        </p>
      </section>

      {/* 🔥 GALLERY */}
      <section style={{ padding: "60px 20px 100px" }}>
        <div style={container}>
          <div style={grid}>
            {images.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                style={card}
                onClick={() => setSelected(img)}
              >
                <img src={img} alt={`Gallery ${i + 1}`} style={imgStyle} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔥 MODAL */}
      {selected && (
        <div style={modal} onClick={() => setSelected(null)}>
          <img src={selected} style={modalImg} />
          <span style={closeBtn}>×</span>
        </div>
      )}

    </div>
  );
}

/* 🔥 STYLES */

const header = {
  background: "#0a0a0a",
  color: "#fff",
  padding: "90px 20px",
  textAlign: "center"
};

const line = {
  width: "60px",
  height: "2px",
  background: "#ff4d00",
  margin: "15px auto"
};

const container = {
  maxWidth: "1100px",
  margin: "auto",
  background: "#f5f5f5",
  padding: "50px",
  borderRadius: "12px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px",
};

const card = {
  overflow: "hidden",
  borderRadius: "10px",
  cursor: "pointer",
};

const imgStyle = {
  width: "100%",
  height: "220px",
  objectFit: "cover",
  transition: "0.4s",
};

const modal = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.85)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 999,
};

const modalImg = {
  maxWidth: "90%",
  maxHeight: "90%",
  borderRadius: "10px",
};

const closeBtn = {
  position: "absolute",
  top: "20px",
  right: "30px",
  fontSize: "40px",
  color: "#fff",
  cursor: "pointer",
};