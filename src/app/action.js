"use server";

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function askGemini(question) {
  const lowerQuestion = question.toLowerCase();

  const allowedKeywords = [
    "hostel",
    "marks",
    "percentage",
    "score",
    "admission"
  ];

  const isRelated = allowedKeywords.some(keyword =>
    lowerQuestion.includes(keyword)
  );

  if (!isRelated) {
    return "❌ I can only answer hostel-related questions.";
  }

  const match = question.match(/\d+/);

  if (!match) {
    return "Please provide your marks and name. Example: My name is Aditi and I scored 85%";
  }

  const marks = parseInt(match[0]);

  // Extract name (simple logic)
  const nameMatch = question.match(/name is (\w+)/i);
  const name = nameMatch ? nameMatch[1] : "Student";

  let hostel = "";

  if (marks > 80) {
    hostel = "Ravenclaw 🦅";
  } else {
    hostel = "Gryffindor 🦁";
  }

  // 🔥 Save to Supabase
  await supabase.from("students").insert([
    {
      name,
      marks,
      hostel
    }
  ]);

  return `✅ ${name}, you scored ${marks}%.
You are allotted to ${hostel}.`;
}
