
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase/client";
import { useRouter } from "next/navigation";

export default function ChatPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  // 🔐 Protect Route
  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      setUser(user);
      setLoading(false);
    };

    checkUser();
  }, [router]);

  const handleSend = () => {
    if (!message.trim()) return;

    // Only allow hostel related questions
    const lowerMsg = message.toLowerCase();

    if (
      !lowerMsg.includes("hostel") &&
      !lowerMsg.includes("ravenclaw") &&
      !lowerMsg.includes("gryffindor") &&
      !lowerMsg.includes("marks") &&
      !lowerMsg.includes("percentage")
    ) {
      setChatHistory((prev) => [
        ...prev,
        { sender: "student", text: message },
        {
          sender: "bot",
          text:
            "I can only answer questions related to hostel admission, marks, Ravenclaw 🦅 or Gryffindor 🦁 allocation.",
        },
      ]);
      setMessage("");
      return;
    }

    // Example smart replies
    let reply = "";

    if (lowerMsg.includes("ravenclaw")) {
      reply =
        "Students scoring above 80% are allotted to Ravenclaw 🦅.";
    } else if (lowerMsg.includes("gryffindor")) {
      reply =
        "Students scoring between 55% and 80% are allotted to Gryffindor 🦁.";
    } else if (lowerMsg.includes("marks")) {
      reply =
        "To be eligible for hostel admission, you must score at least 55%.";
    } else {
      reply =
        "Hostel allocation is based on CET percentage. >80% = Ravenclaw 🦅, 55–80% = Gryffindor 🦁.";
    }

    setChatHistory((prev) => [
      ...prev,
      { sender: "student", text: message },
      { sender: "bot", text: reply },
    ]);

    setMessage("");
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={containerStyle}>
      <div style={chatCard}>
        <h2>💬 Hostel Help Chat</h2>

        <div style={chatBox}>
          {chatHistory.map((msg, index) => (
            <div
              key={index}
              style={{
                textAlign:
                  msg.sender === "student" ? "right" : "left",
                margin: "5px 0",
              }}
            >
              <span
                style={{
                  background:
                    msg.sender === "student"
                      ? "#2563eb"
                      : "#e5e7eb",
                  color:
                    msg.sender === "student"
                      ? "white"
                      : "black",
                  padding: "8px 12px",
                  borderRadius: "12px",
                  display: "inline-block",
                }}
              >
                {msg.text}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", marginTop: "10px" }}>
          <input
            type="text"
            placeholder="Ask about hostel admission..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={inputStyle}
          />
          <button onClick={handleSend} style={sendBtn}>
            Send
          </button>
        </div>

        <button
          onClick={() => router.push("/dashboard")}
          style={backBtn}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

/* 🎨 Styles */

const containerStyle = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#141e30,#243b55)",
};

const chatCard = {
  background: "white",
  width: "400px",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
};

const chatBox = {
  height: "300px",
  overflowY: "auto",
  border: "1px solid #ddd",
  padding: "10px",
  borderRadius: "8px",
};

const inputStyle = {
  flex: 1,
  padding: "8px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const sendBtn = {
  marginLeft: "8px",
  padding: "8px 12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const backBtn = {
  marginTop: "10px",
  width: "100%",
  padding: "8px",
  background: "#111827",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};
