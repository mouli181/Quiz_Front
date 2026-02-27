import { GoogleGenAI } from "@google/genai";

// ✅ Define ai properly
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function generateQuiz(topic, difficulty, count) {
  const prompt = `
Generate ${count} multiple choice quiz questions about ${topic}.
Difficulty level: ${difficulty}.

Return ONLY valid JSON like this:

[
  {
    "question": "Question text",
    "options": ["A", "B", "C", "D"],
    "answer": "Correct option"
  }
]

Return only JSON.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let text = response.text;

  // Remove markdown if AI adds it
  text = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(text);
}
