"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        backdropFilter: "blur(12px)",
        background: scrolled
          ? "rgba(15,15,15,0.95)"
          : "rgba(15,15,15,0.7)",
        borderBottom: "1px solid #2e2e2e",
        padding: scrolled ? "10px 30px" : "14px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "all 0.3s ease",
        zIndex: 1000,
      }}
    >

      {/* 🔥 LOGO + TEXT */}
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          textDecoration: "none",
        }}
      >
        <img
          src="/logo.jpg"
          alt="ShivX"
          style={{
            height: "50px",
            width: "auto",
            objectFit: "contain",
            transition: "transform 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />

        <span
          style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "#ffffff",
            transition: "0.3s",
          }}
        >
          ShivX Industries
        </span>
      </Link>

      {/* 🔥 NAV LINKS */}
      <nav style={{ display: "flex", alignItems: "center" }}>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={{
              marginLeft: 25,
              textDecoration: "none",
              fontSize: "14px",
              color: pathname === item.href ? "#ff4d00" : "#ccc",
              position: "relative",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              if (pathname !== item.href) {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.textShadow = "0 0 6px rgba(255,77,0,0.6)";
              }
            }}
            onMouseLeave={(e) => {
              if (pathname !== item.href) {
                e.currentTarget.style.color = "#ccc";
                e.currentTarget.style.textShadow = "none";
              }
            }}
          >
            {item.label}

            {/* UNDERLINE */}
            <span
              style={{
                position: "absolute",
                left: 0,
                bottom: -5,
                width: pathname === item.href ? "100%" : "0%",
                height: "2px",
                background: "#ff4d00",
                transition: "0.3s",
              }}
            />
          </Link>
        ))}

        {/* 🔥 WHATSAPP */}
        <a
          href="https://wa.me/919899533538"
          target="_blank"
          style={{
            marginLeft: 25,
            background: "#25D366",
            padding: "8px 16px",
            borderRadius: "6px",
            color: "#fff",
            textDecoration: "none",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 15px rgba(37,211,102,0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          WhatsApp
        </a>
      </nav>
    </header>
  );
}

const navItems = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];