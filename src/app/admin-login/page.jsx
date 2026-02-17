
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase/client";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase
      .from("admin")
      .select("*")
      .eq("email", email)
      .eq("password", password)
      .single();

    if (error || !data) {
      alert("⚡ Invalid wizard credentials!");
      setLoading(false);
      return;
    }

    router.push("/applications");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🏰 Hogwarts Admin Portal</h1>
        <p className="subtitle">Enter the Restricted Section</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Wizard Email"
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

          <button type="submit" disabled={loading}>
            {loading ? "Casting Spell..." : "⚡ Enter Hogwarts"}
          </button>
        </form>
      </div>

      <style jsx>{`
        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at top, #1b2735, #090a0f);
          font-family: "Cinzel", serif;
        }

        .card {
          background: rgba(0, 0, 0, 0.85);
          padding: 40px;
          border-radius: 15px;
          width: 380px;
          text-align: center;
          border: 2px solid gold;
          box-shadow: 0 0 30px rgba(255, 215, 0, 0.4);
          backdrop-filter: blur(10px);
        }

        h1 {
          color: gold;
          margin-bottom: 5px;
          text-shadow: 0 0 10px gold;
        }

        .subtitle {
          color: #ccc;
          font-size: 14px;
          margin-bottom: 25px;
        }

        input {
          width: 100%;
          padding: 12px;
          margin-top: 15px;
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

        button {
          width: 100%;
          padding: 12px;
          margin-top: 25px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(45deg, #740001, #ae0001);
          color: white;
          font-size: 15px;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 0 15px rgba(255, 0, 0, 0.5);
        }

        button:hover {
          transform: scale(1.05);
          box-shadow: 0 0 25px rgba(255, 0, 0, 0.8);
        }

        button:disabled {
          background: gray;
          box-shadow: none;
        }
      `}</style>
    </div>
  );
}
