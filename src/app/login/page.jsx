
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const router = useRouter();

  const handleAuth = async (e) => {
    e.preventDefault();

    const { error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (!error) {
      router.push("/dashboard");
    } else {
      alert(error.message);
    }
  };

  return (
    <div className="container">
      <div className="card">

        {/* 🔙 Magical Back Button */}
        <button className="back-btn" onClick={() => router.push("/")}>
          ← Back
        </button>

        <h1 className="title">
          {isSignUp ? "🪄 Join Hogwarts" : "🧙 Student Login"}
        </h1>

        <p className="subtitle">
          Enter the Magical Hostel Realm
        </p>

        <form onSubmit={handleAuth}>
          <input
            type="email"
            placeholder="Owl Mail (Email)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Secret Spell (Password)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            {isSignUp ? "✨ Create Account" : "⚡ Enter Hogwarts"}
          </button>
        </form>

        <button
          className="switch-btn"
          onClick={() => setIsSignUp(!isSignUp)}
        >
          {isSignUp
            ? "Already a wizard? Login"
            : "New wizard? Create account"}
        </button>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          width: 100vw;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at top, #1b2735, #090a0f);
          font-family: "Cinzel", serif;
          position: relative;
          overflow: hidden;
        }

        /* ✨ Magical Glow Background */
        .container::before {
          content: "";
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(255,215,0,0.15), transparent 70%);
          animation: glow 5s infinite alternate;
        }

        @keyframes glow {
          from {
            transform: scale(1);
            opacity: 0.5;
          }
          to {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        .card {
          position: relative;
          background: rgba(0, 0, 0, 0.9);
          width: 100%;
          max-width: 420px;
          padding: 45px;
          border-radius: 15px;
          border: 2px solid gold;
          box-shadow: 0 0 40px rgba(255, 215, 0, 0.5);
          text-align: center;
          backdrop-filter: blur(8px);
          z-index: 1;
          animation: fadeIn 0.8s ease-in-out;
        }

        .back-btn {
          position: absolute;
          top: 15px;
          left: 15px;
          background: transparent;
          border: 1px solid gold;
          color: gold;
          padding: 6px 12px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 12px;
          transition: 0.3s;
        }

        .back-btn:hover {
          background: gold;
          color: black;
          box-shadow: 0 0 15px gold;
        }

        .title {
          font-size: 26px;
          margin-bottom: 8px;
          color: gold;
          text-shadow: 0 0 15px gold;
        }

        .subtitle {
          font-size: 14px;
          color: #ccc;
          margin-bottom: 25px;
          letter-spacing: 1px;
        }

        input {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border-radius: 8px;
          border: 1px solid #444;
          background: #111;
          color: white;
          font-size: 14px;
          outline: none;
          transition: 0.3s;
        }

        input:focus {
          border-color: gold;
          box-shadow: 0 0 10px gold;
        }

        .primary-btn {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(45deg, #0e1a40, #222f5b);
          color: white;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          margin-top: 5px;
          transition: 0.3s;
          box-shadow: 0 0 15px rgba(0, 0, 255, 0.5);
        }

        .primary-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 25px rgba(0, 0, 255, 0.8);
        }

        .switch-btn {
          margin-top: 18px;
          background: none;
          border: none;
          color: gold;
          font-size: 14px;
          cursor: pointer;
          font-weight: 500;
        }

        .switch-btn:hover {
          text-shadow: 0 0 10px gold;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
