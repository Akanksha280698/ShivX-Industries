import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const geistSans = Geist({
 variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShivX Industries",
  description: "Precision mould & die manufacturing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>

        {/* 🔥 GLOBAL NAVBAR */}
        <Navbar />

        {/* 🔥 MAIN CONTENT */}
        <main
          style={{
            marginTop: "80px",
            background: "#0f0f0f",
            color: "#ffffff",
            minHeight: "100vh",
          }}
        >
          {children}

          {/* 🔥 TRUSTED PARTNERS */}
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              borderTop: "1px solid #1f1f1f",
              marginTop: "80px",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "2px",
                background: "#ff4d00",
                margin: "0 auto 20px",
              }}
            />

            <p style={{ color: "#777", marginBottom: "15px" }}>
              Trusted by industry partners
            </p>

            <p
              style={{
                fontSize: "14px",
                color: "#ddd",
                lineHeight: 1.8,
                maxWidth: "900px",
                margin: "auto",
              }}
            >
              <span style={{ color: "#ff4d00" }}>Bharat PET Limited</span> •{" "}
              <span style={{ color: "#ff4d00" }}>JP Machinery</span> •{" "}
              <span style={{ color: "#ff4d00" }}>Ishwari</span> •{" "}
              <span style={{ color: "#ff4d00" }}>SBR Machinery</span> •{" "}
              <span style={{ color: "#ff4d00" }}>Sidel</span> •{" "}
              <span style={{ color: "#ff4d00" }}>Star PET</span>
            </p>
          </div>

          {/* 🔥 GLOBAL FOOTER */}
          <footer
            style={{
              background: "#0a0a0a",
              color: "#ccc",
              padding: "50px 20px",
              marginTop: "0px"
            }}
          >
            <div
              style={{
                maxWidth: "1100px",
                margin: "auto",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
                gap: "30px"
              }}
            >
              <div>
                <h3 style={{ color: "#fff" }}>About Company</h3>
                <p>Precision mould manufacturing solutions.</p>
              </div>

              <div>
                <h3 style={{ color: "#fff" }}>Company</h3>
                <p>About / Services / Contact</p>
              </div>

              <div>
                <h3 style={{ color: "#fff" }}>Office</h3>
                <p>Bawana Industrial Area, New Delhi</p>
              </div>

              <div>
                <h3 style={{ color: "#fff" }}>Sales</h3>
                <p>+91 8285409157, 9899533538</p>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "30px" }}>
              © 2026 ShivX Industries
            </div>
          </footer>

        </main>

      </body>
    </html>
  );
}