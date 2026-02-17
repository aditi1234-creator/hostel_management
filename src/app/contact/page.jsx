
"use client";

import { useRouter } from "next/navigation";

export default function Contact() {
  const router = useRouter();

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>🦉 Owl Post Contact</h1>

        <p style={textStyle}>
          Need assistance from the Hogwarts Hostel Office?  
          Send us an owl or use the magical contact details below.
        </p>

        <div style={infoBox}>
          <p>🏰 Girls Hostel Office</p>
          <p>📜 Email: hostel_system_college@gmail.com</p>
          <p>📞 Phone: 98******90</p>
          <p>📍 Address: Hogwarts, Pune</p>
        </div>

        <button
          onClick={() => router.push("/dashboard")}
          style={btnStyle}
        >
          ⬅ Back
        </button>
      </div>
    </div>
  );
}

const containerStyle = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "radial-gradient(circle at top, #1b2735, #090a0f)",
  fontFamily: "'Cinzel', serif",
};

const cardStyle = {
  background: "rgba(20, 20, 30, 0.95)",
  padding: "45px",
  borderRadius: "20px",
  width: "500px",
  textAlign: "center",
  color: "#f5deb3",
  border: "2px solid gold",
  boxShadow: "0 0 25px rgba(255,215,0,0.6)",
};

const titleStyle = {
  fontSize: "28px",
  color: "gold",
  marginBottom: "20px",
  letterSpacing: "1px",
};

const textStyle = {
  marginBottom: "20px",
  lineHeight: "1.6",
};

const infoBox = {
  marginTop: "20px",
  padding: "18px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "12px",
  border: "1px solid rgba(255,215,0,0.3)",
  lineHeight: "1.8",
};

const btnStyle = {
  marginTop: "30px",
  padding: "12px 20px",
  background: "linear-gradient(45deg, #b8860b, #ffd700)",
  color: "#1a1a1a",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.3s",
};
