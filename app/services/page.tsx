"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ServicesPage() {
  return (
    <div style={{ background: "#f5f5f5", color: "#111" }}>

      {/* 🔥 HEADER */}
      <section style={header}>
        <h1 style={{ fontSize: "42px" }}>Our Products</h1>
        <div style={line} />
        <p style={{ color: "#aaa", marginTop: "10px" }}>
          High precision moulds for industrial applications
        </p>
      </section>

      {/* 🔥 PRODUCTS */}
      <section style={section}>
        <div style={grid}>
          {products.map((item, i) => (
            <ProductCard key={i} item={item} />
          ))}
        </div>
      </section>

      {/* 🔥 CTA */}
      <section style={cta}>
        <h2>Need Custom Mould Solutions?</h2>
        <p style={{ color: "#bbb", marginTop: "10px" }}>
          Get in touch for high-quality, precision-engineered moulds.
        </p>
        <Link href="/contact" style={btnPrimary}>
          Request a Quote
        </Link>
      </section>

    </div>
  );
}

/* 🔥 PRODUCT CARD WITH SLIDER */
function ProductCard({ item }) {
  const [index, setIndex] = useState(0);
  let startX = 0;

  const next = () => {
    setIndex((prev) => (prev + 1) % item.images.length);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? item.images.length - 1 : prev - 1
    );
  };

  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      style={card}
    >
      <div
        style={imgWrapper}
        onTouchStart={(e) => (startX = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const endX = e.changedTouches[0].clientX;
          if (startX - endX > 50) next();
          if (endX - startX > 50) prev();
        }}
      >
        <img src={item.images[index]} alt={item.title} style={img} />

        {/* LEFT ARROW */}
        <button onClick={prev} style={arrowLeft}>‹</button>

        {/* RIGHT ARROW */}
        <button onClick={next} style={arrowRight}>›</button>
      </div>

      <h3>{item.title}</h3>
      <p>{item.desc}</p>

      <ul style={specs}>
        {item.specs.map((s, idx) => (
          <li key={idx}>• {s}</li>
        ))}
      </ul>

      <Link href="/contact" style={btnPrimary}>
        Get Quote
      </Link>
    </motion.div>
  );
}

/* 🔥 DATA */

const products = [
  {
    title: "PET Blow Mould",
    images: ["/pet1.png", "/pet2.png", "/pet3.png", "/pet4.png"],
    desc: "High-performance moulds for water bottles and beverage packaging.",
    specs: [
      "High cavity precision",
      "Long production life",
      "Suitable for all systems"
    ]
  },
  {
    title: "HDPE Blow Mould",
    images: ["/hdpe1.png", "/hdpe2.png", "/hdpe3.png"],
    desc: "Durable moulds for detergent, oil and industrial containers.",
    specs: [
      "Robust structure",
      "High durability",
      "Smooth surface finishing"
    ]
  },
  {
    title: "Precision Lip Cavity",
    images: ["/lip1.png", "/lip2.png"],
    desc: "Ensures perfect neck finish and sealing performance.",
    specs: [
      "High accuracy threading",
      "Leak-proof design",
      "Consistent output quality"
    ]
  },
  {
    title: "Heavy Duty HR Block",
    images: ["/hr1.png", "/hr2.png"],
    desc: "Engineered for strength, durability and long cycles.",
    specs: [
      "Heat resistant material",
      "Long service life",
      "Precision machining"
    ]
  }
];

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
  background: "#b02a2a",
  margin: "15px auto"
};

const section = {
  padding: "90px 20px",
  maxWidth: "1100px",
  margin: "auto"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
  gap: "30px"
};

const card = {
  background: "#fff",
  padding: "25px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
  border: "1px solid #eee",
  transition: "all 0.3s ease",
  cursor: "pointer"
};

const imgWrapper = {
  position: "relative",
  overflow: "hidden",
  borderRadius: "10px",
  marginBottom: "15px"
};

const img = {
  width: "100%",
  height: "200px",
  objectFit: "contain"
};

const arrowLeft = {
  position: "absolute",
  top: "50%",
  left: "10px",
  transform: "translateY(-50%)",
  background: "rgba(0,0,0,0.5)",
  color: "#fff",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer",
  borderRadius: "4px"
};

const arrowRight = {
  position: "absolute",
  top: "50%",
  right: "10px",
  transform: "translateY(-50%)",
  background: "rgba(0,0,0,0.5)",
  color: "#fff",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer",
  borderRadius: "4px"
};

const specs = {
  marginTop: "15px",
  textAlign: "left",
  color: "#555",
  fontSize: "14px",
  lineHeight: 1.6
};

const cta = {
  background: "#0a0a0a",
  color: "#fff",
  textAlign: "center",
  padding: "70px 20px"
};

const btnPrimary = {
  padding: "10px 20px",
  background: "#b02a2a",
  color: "#fff",
  borderRadius: "6px",
  textDecoration: "none",
  display: "inline-block",
  marginTop: "15px"
};