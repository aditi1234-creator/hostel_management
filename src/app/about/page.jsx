
"use client";

import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>⚡ Hogwarts Hostel System ⚡</h1>

        <p style={textStyle}>
          Welcome to the magical Girls Hostel Management System 🏰  
          Hostels are automatically allotted based on CET percentage.
        </p>

        <div style={houseBox}>
          <p>
            Students scoring above <strong>80%</strong> are allotted:
          </p>
          <h2 style={{ color: "#14add3" }}>🦅 Ravenclaw</h2>
        </div>

        <div style={houseBox}>
          <p>
            Students scoring between <strong>50% - 80%</strong> are allotted:
          </p>
          <h2 style={{ color: "#14add3" }}>🦁 Gryffindor</h2>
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
  padding: "40px",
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

const houseBox = {
  marginTop: "20px",
  padding: "15px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "12px",
  border: "1px solid rgba(255,215,0,0.3)",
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
