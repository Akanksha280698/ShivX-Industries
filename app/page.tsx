"use client";

import Link from "next/link";

export default function HomePage() {

  return (
    <div style={{ background: "#f5f5f5", color: "#111" }}>

      {/* 🔥 HERO - FULL BANNER */}
      <section style={{
        position: "relative",
        width: "100%",
        height: "900px",
        backgroundImage: "url('/banner.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center"
      }}>

        {/* DARK OVERLAY */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.2))"
        }} />

        {/* CONTENT */}
        <div style={{
          position: "relative",
          zIndex: 2,
          padding: "0 6%",
          maxWidth: "600px"
        }}>
          <h1 style={{ fontSize: "52px", fontWeight: 700, color: "#fff" }}>
            PET & HDPE Moulds <br />
            <span style={{ color: "#b02a2a" }}>Built for Precision</span>
          </h1>

          <p style={{ color: "#ccc", marginTop: "15px", lineHeight: 1.6 }}>
            High-performance industrial moulds designed for durability,
            accuracy, and mass production efficiency.
          </p>

          <div style={{ marginTop: "25px" }}>
            <Link href="/services" style={btnPrimary}>View Products</Link>
            <Link href="/contact" style={btnDark}>Get Quote</Link>
          </div>
        </div>

      </section>

      {/* 🔥 ABOUT */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "40px",
        padding: "80px 20px",
        maxWidth: "1100px",
        margin: "auto",
        alignItems: "center"
      }}>
        <img src="/whoweare.png" style={{ width: "100%", borderRadius: "10px" }} />

        <div>
          <h2>Who We Are</h2>

          <p style={{ color: "#555", lineHeight: 1.8, marginBottom: "20px" }}>
          At <strong>ShivX Industries</strong>, we specialize in precision-engineered PET and HDPE moulds designed to meet the evolving demands of modern manufacturing. Backed by advanced CNC technology and a skilled workforce, we focus on delivering products that ensure durability, accuracy, and consistent high performance.
        </p>
<p style={{ color: "#555", lineHeight: 1.8 }}>
  Our approach is rooted in quality, reliability, and long-term partnerships. By understanding our clients’ unique requirements, we provide tailored solutions that enhance production efficiency and meet industry standards. At ShivX Industries, we are committed to delivering excellence in every mould we create.
</p>

          <Link href="/about" style={btnPrimary}>Know More</Link>
        </div>
      </section>

      {/* 🔥 PRODUCTS + APPLICATIONS */}
      <section style={{
        padding: "80px 20px",
        background: "#f2f2f2"
      }}>
        <div style={{
          maxWidth: "1100px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px"
        }}>

          <div style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "6px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
          }}>
            <h2>OUR PRODUCTS</h2>

            <p style={{ color: "#555", marginTop: "10px", lineHeight: 1.7 }}>
              We are strongly committed to supplying a superlative and cost-effective 
              product range that is innovatively designed by our proficient team.
            </p>

            <ul style={{ marginTop: "20px", lineHeight: 1.8 }}>
              <li>State-of-the art CNC Machines with tight tolerances</li>
              <li>Highly skilled machinists with decades of experience</li>
              <li>Highest grade raw materials used</li>
              <li>In-house quality department ensures precision</li>
            </ul>
          </div>

          <div style={{
            background: "linear-gradient(135deg,#a51d1d,#c53030)",
            padding: "40px",
            borderRadius: "6px",
            color: "#fff"
          }}>
            <h2>PRODUCT APPLICATIONS</h2>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "30px",
              marginTop: "20px"
            }}>

              <div>
                <h3>PET</h3>
                <ul style={{ lineHeight: 1.8 }}>
                  <li>Packaged Drinking Water</li>
                  <li>Carbonated Drinks</li>
                  <li>Fruit Juices</li>
                  <li>Liquor Mould</li>
                  <li>Health Drinks</li>
                  <li>Jars</li>
                  <li>Edible Oils</li>
                  <li>Personal Care</li>
                  <li>Fridge Bottle</li>
                </ul>
              </div>

              <div>
                <h3>HDPE</h3>
                <ul style={{ lineHeight: 1.8 }}>
                  <li>Detergent Bottle</li>
                  <li>Jerry Can</li>
                  <li>Shampoo Bottles</li>
                  <li>Oil Can</li>
                  <li>Pharma Bottles</li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 🔥 WHY SHIVX */}
      <section style={{
        padding: "100px 20px",
        background: "#f5f5f5",
        textAlign: "center"
      }}>
        <h2 style={{ marginBottom: "40px" }}>Why ShivX?</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "30px",
          maxWidth: "1100px",
          margin: "auto"
        }}>
          {features.map((item, i) => (
            <div key={i} style={card}>
              <div style={{ fontSize: "30px" }}>{item.icon}</div>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

    
    </div>
  );
}

const btnPrimary = {
  padding: "12px 26px",
  background: "#b02a2a",
  color: "#fff",
  borderRadius: "6px",
  marginRight: "10px",
  textDecoration: "none"
};

const btnDark = {
  padding: "12px 26px",
  background: "#222",
  color: "#fff",
  borderRadius: "6px",
  textDecoration: "none"
};

const card = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
};

const features = [
  { icon: "⚙️", text: "Decades of Experience" },
  { icon: "👨‍🏭", text: "Highly Skilled Workforce" },
  { icon: "🧱", text: "High Grade Raw Material" },
  { icon: "🧴", text: "Premium Designs Available" },
  { icon: "🏭", text: "In-house Quality Department" },
  { icon: "📈", text: "High Performance Products" },
  { icon: "💰", text: "Affordable Pricing" },
  { icon: "⏱️", text: "Timely Delivery" }
];