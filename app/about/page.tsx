"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";

export default function AboutPage() {
  return (
    <div style={{ background: "#ffffff", color: "#111" }}>

      {/* HEADER */}
      <section style={header}>
        <h1 style={{ fontSize: "42px" }}>About Us</h1>
        <div style={line} />
        <p style={{ color: "#aaa", marginTop: "10px" }}>
          Learn more about our journey, values, and expertise
        </p>
      </section>

      <div style={{ padding: "60px 20px" }}>
        <div style={{ maxWidth: "1150px", margin: "auto" }}>

          {/* ABOUT SECTION */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "40px",
              alignItems: "center",
              marginBottom: "80px",
            }}
          >
            <motion.div whileHover={{ scale: 1.02 }}>
              <img
                src="/aboutus.png"
                alt="ShivX Industries"
                style={{
                  width: "100%",
                  height: "300px",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            </motion.div>

            <div>
              <p style={{ fontWeight: 600, fontSize: "18px" }}>
                Where precision meets purpose, ShivX Industries builds the tools that keep industry running.
              </p>

              <p style={{ marginTop: "15px", color: "#444", lineHeight: 1.8 }}>
                At ShivX Industries, we make high-quality PET and HDPE moulds, CNC-machined parts, and industrial tooling solutions. Every product we make is built to last, built to perform, and built to exact standards. We use advanced CNC machines and a strict quality process to make sure every part that leaves our facility is exactly right — no shortcuts, no compromise.
              </p>

              <p style={{ marginTop: "10px", color: "#666", lineHeight: 1.8 }}>
                We understand that our clients need products they can depend on. No delays, no defects, no second chances. That is why manufacturers and industrial buyers trust us — because we deliver what we promise, every single time. At ShivX, we do not just supply parts. We build long-term relationships based on trust, consistency, and results.
              </p>
            </div>
          </div>

          {/* FOUNDER SECTION */}
          <div
            style={{
              background: "#1a1a1a",
              padding: "50px",
              borderRadius: "14px",
              border: "1px solid #2a2a2a",
              display: "grid",
              gridTemplateColumns: "350px 1fr",
              gap: "50px",
              alignItems: "center",
            }}
          >
            {/* IMAGE */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                background: "#111",
                padding: "20px",
                borderRadius: "12px",
              }}
            >
              <div style={{ position: "relative", width: "100%" }}>
                <img
                  src="/founder.png"
                  alt="Founder ShivX Industries"
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "10px",
                  }}
                />

                {/* OVERLAY */}
                <div style={overlay}>
                  Shivam <br />
                  <span style={{ color: "#ff4d00", fontSize: "12px" }}>
                    Founder &amp; Owner
                  </span>
                </div>
              </div>
            </div>

            {/* TEXT */}
            <div>
              <h2 style={{ fontSize: "28px", color: "#fff" }}>
                Meet Our Founder
              </h2>

              <p style={{ color: "#ccc", marginTop: "15px", lineHeight: 1.8 }}>
                Our founder started his career in 2014 at Aashish Mould and Dies, where he spent over 10 years working hands-on on the shop floor — machining, problem-solving, and learning the craft from the ground up. In 2024, he started ShivX Industries with one goal: to deliver better quality tooling solutions to the industry. Over the years, he has worked directly with trusted industry names like Bharat PET Limited, JP Machinery, Ishwari, SBR Machinery, Sidel, and Star PET — relationships built through hard work and reliable delivery, not just business dealings.
              </p>

              <p style={{ color: "#aaa", marginTop: "10px", lineHeight: 1.8 }}>
                He holds a B.Tech engineering degree and has a genuine passion for machines and manufacturing. The same focus and discipline he brings to his personal fitness is what he brings to every single order at ShivX Industries — because good work requires both skill and dedication.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* HEADER STYLE */
const header: CSSProperties = {
  background: "#0a0a0a",
  color: "#fff",
  padding: "90px 20px",
  textAlign: "center",
};

const line: CSSProperties = {
  width: "60px",
  height: "2px",
  background: "#ff4d00",
  margin: "15px auto",
};

/* OVERLAY */
const overlay: CSSProperties = {
  position: "absolute",
  bottom: "15px",
  left: "15px",
  background: "rgba(0,0,0,0.85)",
  color: "#fff",
  padding: "8px 12px",
  borderRadius: "6px",
};