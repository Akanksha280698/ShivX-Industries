"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/918285409157?text=${text}`, "_blank");
  };

  return (
    <div style={{ background: "#f5f5f5" }}>

      {/* 🔥 HERO */}
      <section style={header}>
        <h1 style={{ fontSize: "42px", margin: 0 }}>Contact Us</h1>
        <div style={line} />
        <p style={{ color: "#aaa", marginTop: "10px" }}>
          Get in touch for mould solutions & quotations
        </p>
      </section>

      {/* 🔥 MAIN */}
      <section style={section}>
        <div style={container}>

          {/* 🔥 LEFT - CONTACT INFO */}
          <div style={infoBox}>
            <h2 style={{ marginBottom: "20px" }}>Get in Touch</h2>

            <p style={infoText}>
              📍 Bawana Industrial Area, New Delhi
            </p>

            <p style={infoText}>
              📞 +91 8285409157
            </p>

            <p style={infoText}>
              💬 WhatsApp Available
            </p>

            <a
              href="https://wa.me/918285409157"
              target="_blank"
              style={whatsappBtn}
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* 🔥 RIGHT - FORM */}
          <div style={formBox}>
            <h2>Request a Quote</h2>

            <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                onChange={handleChange}
                style={input}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                onChange={handleChange}
                style={input}
              />

              <textarea
                name="message"
                placeholder="Your Requirement"
                rows={4}
                onChange={handleChange}
                style={input}
              />

              <button type="submit" style={btn}>
                Send via WhatsApp
              </button>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
}

/* 🔥 STYLES */

const header = {
  background: "#0a0a0a",
  color: "#fff",
  padding: "100px 20px 80px",
  textAlign: "center"
};

const line = {
  width: "60px",
  height: "2px",
  background: "#ff4d00",
  margin: "15px auto"
};

const section = {
  padding: "80px 20px"
};

const container = {
  maxWidth: "1100px",
  margin: "auto",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "40px"
};

const infoBox = {
  background: "#111",
  color: "#fff",
  padding: "30px",
  borderRadius: "12px"
};

const infoText = {
  marginBottom: "15px",
  color: "#ccc"
};

const whatsappBtn = {
  display: "inline-block",
  marginTop: "20px",
  padding: "12px 20px",
  background: "#25D366",
  color: "#fff",
  borderRadius: "6px",
  textDecoration: "none"
};

const formBox = {
  background: "#fff",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.1)"
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  color: "#000"
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "#25D366",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer"
};