
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Admission() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchAdmission();
  }, []);

  const fetchAdmission = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data, error } = await supabase
        .from("hostel_student")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) console.error(error.message);

      if (data && data.length > 0) {
        setData(data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p style={loadingStyle}>✨ Summoning your admission scroll...</p>;
  }

  if (!data) {
    return (
      <div style={emptyContainer}>
        <h2 style={{ color: "#facc15" }}>⚡ No Magical Admission Found</h2>
        <button style={btnStyle} onClick={() => router.push("/dashboard")}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>🦉 Wizarding Admission Confirmed</h1>

        <div style={divider}></div>

        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>CET Score:</strong> {data.cet}%</p>
        <p><strong>Year:</strong> {data.year ?? "Unknown Term"}</p>
        <p><strong>Department:</strong> {data.department ?? "Not Assigned"}</p>
        <p><strong>Owl Contact:</strong> {data.phone ?? "Not Available"}</p>
        <p><strong>Scholar Type:</strong> {data.scholar_type}</p>
        <p><strong>Hostel House:</strong> {data.status}</p>
        <p><strong>Tuition Tribute:</strong> ₹{data.fees ?? "Not Declared"}</p>

        <button style={btnStyle} onClick={() => router.push("/dashboard")}>
          🏰 Back 
        </button>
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
  background:
    "radial-gradient(circle at top, #1a1a2e, #0f0f1b 70%)",
  fontFamily: "'Cinzel', serif",
  color: "#f8f1d4",
};

const cardStyle = {
  background: "linear-gradient(145deg, #f3e5ab, #e6d3a3)",
  padding: "40px",
  borderRadius: "12px",
  width: "450px",
  textAlign: "left",
  boxShadow: "0 0 30px rgba(255,215,0,0.4)",
  border: "3px solid #7f1d1d",
  color: "#3b2f2f",
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "10px",
  fontSize: "26px",
  color: "#7f1d1d",
};

const divider = {
  height: "2px",
  background: "#7f1d1d",
  margin: "15px 0",
};

const emptyContainer = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#0f0f1b",
  fontFamily: "'Cinzel', serif",
};

const btnStyle = {
  marginTop: "25px",
  padding: "12px 18px",
  background: "linear-gradient(45deg, #7f1d1d, #b91c1c)",
  color: "#facc15",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 0 15px rgba(255,215,0,0.6)",
};

const loadingStyle = {
  textAlign: "center",
  marginTop: "40vh",
  color: "#facc15",
  fontFamily: "'Cinzel', serif",
};
