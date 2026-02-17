
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [cet, setCet] = useState("");
  const [year, setYear] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("+91");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace("/login");
        return;
      }
      setUser(user);
      setLoading(false);
    };
    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  const handleHostelSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!name || !cet || !year || !department || !phone) {
      setMessage("⚠️ All magical fields must be filled!");
      setMessageType("error");
      return;
    }

    const phoneRegex = /^\+91\d{10}$/;
    if (!phoneRegex.test(phone)) {
      setMessage("📜 Owl contact must start with +91 and 10 digits.");
      setMessageType("error");
      return;
    }

    const percentage = Number(cet);
    if (percentage < 0 || percentage > 100) {
      setMessage("✨ Enter valid CET score between 0 and 100.");
      setMessageType("error");
      return;
    }

    let scholar_type = "";
    let status = "";
    let fees = 0;

    if (percentage > 80) {
      scholar_type = "A";
      status = "Ravenclaw 🦅";
      fees = 90000;
    } else if (percentage >= 55) {
      scholar_type = "B";
      status = "Gryffindor 🦁";
      fees = 75000;
    } else {
      setMessage("❌ Below 55% — Not eligible for magical hostel.");
      setMessageType("error");
      return;
    }

    const { error } = await supabase.from("hostel_student").insert({
      user_id: user.id,
      name: name.trim(),
      cet: percentage,
      year,
      department,
      phone,
      scholar_type,
      status,
      fees,
    });

    if (error) {
      setMessage("❌ Spell failed. Try again.");
      setMessageType("error");
      return;
    }

    setMessage(
      `🦉 Congratulations Wizard!
You have been sorted into ${status}
Scholar Type: ${scholar_type}
Annual Tribute: ₹${fees}`
    );
    setMessageType("success");

    setTimeout(() => {
      router.push("/admission");
    }, 3000);
  };

  if (loading) {
    return <p style={loadingStyle}>✨ Preparing your magical dashboard...</p>;
  }

  return (
    <div style={containerStyle}>

      {/* NAVBAR */}
      <div style={navStyle}>
        <button style={navBtn} onClick={() => router.push("/about")}>About</button>
        <button style={navBtn} onClick={() => router.push("/contact")}>Contact</button>
        <button style={navBtn} onClick={() => router.push("/chat")}>💬 Chat</button>
        <button style={navBtn} onClick={() => router.push("/admission")}>🏰 My Admission</button>
        <button style={logoutBtn} onClick={handleLogout}>🚪 Logout </button>
      </div>

      {/* FORM CARD */}
      <div style={cardStyle}>
        <h1 style={titleStyle}>⚡ Welcome, {user.email}</h1>
        <h2 style={subtitleStyle}>🏰 Wizarding Hostel Admission Scroll</h2>

        <form onSubmit={handleHostelSubmit}>
          <input type="text" placeholder="Wizard Name" value={name}
            onChange={(e) => setName(e.target.value)} style={inputStyle} />

          <input type="number" placeholder="CET Score (%)" value={cet}
            onChange={(e) => setCet(e.target.value)} style={inputStyle} />

          <select value={year} onChange={(e) => setYear(e.target.value)} style={inputStyle}>
            <option value="">Select Academic Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <select value={department} onChange={(e) => setDepartment(e.target.value)} style={inputStyle}>
            <option value="">Select Department</option>
            <option value="CS">CS</option>
            <option value="IT">IT</option>
            <option value="ENTC">ENTC</option>
            <option value="MECH">MECH</option>
          </select>

          <input type="text" value={phone}
            onChange={(e) => setPhone(e.target.value)} style={inputStyle} />

          <button type="submit" style={btnStyle}>✨ Cast Admission Spell</button>
        </form>

        {message && (
          <div style={{
            marginTop: "15px",
            padding: "12px",
            borderRadius: "8px",
            background: messageType === "success" ? "#fef3c7" : "#7f1d1d",
            color: messageType === "success" ? "#78350f" : "white",
            whiteSpace: "pre-line",
            border: "2px solid #facc15"
          }}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

/* 🧙‍♂️ Wizarding Styles */

const containerStyle = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "radial-gradient(circle at top, #1a1a2e, #0f0f1b 70%)",
  fontFamily: "'Cinzel', serif",
  color: "#f8f1d4",
};

const cardStyle = {
  background: "linear-gradient(145deg, #f3e5ab, #e6d3a3)",
  padding: "40px",
  borderRadius: "12px",
  width: "420px",
  textAlign: "center",
  border: "3px solid #7f1d1d",
  boxShadow: "0 0 30px rgba(255,215,0,0.4)",
  color: "#3b2f2f",
};

const titleStyle = {
  color: "#7f1d1d",
  marginBottom: "5px"
};

const subtitleStyle = {
  marginBottom: "20px",
  color: "#5b2118"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #7f1d1d",
  background: "#fff8dc",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(45deg, #7f1d1d, #b91c1c)",
  color: "#facc15",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 0 15px rgba(255,215,0,0.6)",
  marginTop: "10px"
};

const navStyle = {
  position: "absolute",
  top: "20px",
  right: "40px",
  display: "flex",
  gap: "15px",
};

const navBtn = {
  padding: "8px 15px",
  borderRadius: "8px",
  border: "none",
  background: "#7f1d1d",
  color: "#facc15",
  cursor: "pointer",
  fontWeight: "bold"
};

const logoutBtn = {
  ...navBtn,
  background: "#222f4b",
};

const loadingStyle = {
  textAlign: "center",
  marginTop: "40vh",
  color: "#facc15",
  fontFamily: "'Cinzel', serif",
};
