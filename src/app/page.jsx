
"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="container">
      <div className="card">
        <h1>🧙 Hogwarts Hostel Portal</h1>
        <p className="subtitle">✨ Welcome to our hostel!! We’re happy to have you with us ✨</p>

        {/* 🎓 Student Portal Button */}
        <button
          className="student-btn"
          onClick={() => router.push("/login")}
        >
          🎓 Enter Student Access
        </button>

        {/* 🔐 Admin Login Button */}
        <button
          className="admin-btn"
          onClick={() => router.push("/admin-login")}
        >
          🔐 Admin Access
        </button>
      </div>

      <style jsx>{`
        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at top, #1b2735, #090a0f);
          font-family: "Cinzel", serif;
          position: relative;
          overflow: hidden;
        }

        /* ✨ Magical Glow Animation */
        .container::before {
          content: "";
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(255,215,0,0.2), transparent 70%);
          animation: glow 6s infinite alternate;
        }

        @keyframes glow {
          from {
            transform: scale(1);
            opacity: 0.6;
          }
          to {
            transform: scale(1.3);
            opacity: 1;
          }
        }

        .card {
          background: rgba(0, 0, 0, 0.85);
          padding: 45px;
          border-radius: 15px;
          text-align: center;
          width: 420px;
          border: 2px solid gold;
          box-shadow: 0 0 40px rgba(255, 215, 0, 0.5);
          backdrop-filter: blur(8px);
          z-index: 1;
          animation: fadeIn 0.8s ease-in-out;
        }

        h1 {
          color: gold;
          margin-bottom: 10px;
          text-shadow: 0 0 15px gold;
        }

        .subtitle {
          color: #ccc;
          margin-bottom: 30px;
          font-size: 14px;
          letter-spacing: 1px;
        }

        button {
          width: 100%;
          padding: 14px;
          margin-bottom: 18px;
          border: 1px solid gold;
          border-radius: 10px;
          font-size: 15px;
          cursor: pointer;
          background: black;
          color: gold;
          transition: 0.3s ease;
        }

        button:hover {
          background: gold;
          color: black;
          transform: scale(1.05);
          box-shadow: 0 0 20px gold;
        }

        .student-btn {
          background: linear-gradient(45deg, #0e1a40, #222f5b);
          color: white;
          border: none;
        }

        .student-btn:hover {
          background: linear-gradient(45deg, #1e3c72, #2a5298);
          box-shadow: 0 0 20px #2a5298;
        }

        .admin-btn {
          background: linear-gradient(45deg, #3b0000, #7f1d1d);
          color: white;
          border: none;
        }

        .admin-btn:hover {
          background: linear-gradient(45deg, #7f1d1d, #b91c1c);
          box-shadow: 0 0 20px #b91c1c;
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
