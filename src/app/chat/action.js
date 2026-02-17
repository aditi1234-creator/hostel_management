
"use server";

export async function askGemini(question) {
  const lowerQuestion = question.toLowerCase();

  // Allow only hostel-related keywords
  const allowedKeywords = [
    "hostel",
    "marks",
    "percentage",
    "score",
    "allot",
    "admission"
  ];

  const isRelated = allowedKeywords.some(keyword =>
    lowerQuestion.includes(keyword)
  );

  if (!isRelated) {
    return "❌ I can only answer questions related to the Hostel Admission System (Ravenclaw 🦅 / Gryffindor 🦁 based on marks).";
  }

  // Extract marks from question
  const match = question.match(/\d+/);

  if (!match) {
    return "Please provide your percentage marks to know your hostel allotment. Example: I scored 85%.";
  }

  const marks = parseInt(match[0]);

  if (marks > 80) {
    return `🦅 Congratulations! You scored ${marks}%.\nYou are allotted to Hostel Ravenclaw because your marks are above 80%.`;
  } else {
    return `🦁 You scored ${marks}%.\nYou are allotted to Hostel Gryffindor because your marks are 80% or below.`;
  }
}
