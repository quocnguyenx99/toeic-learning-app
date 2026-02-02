import { NextResponse } from "next/server";
import { geminiModel } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { question, options, userAnswer, correctAnswer, context } =
      await req.json();

    const prompt = `
      You are a friendly, helpful TOEIC tutor (Kawaii style!).
      
      Context: ${context || "TOEIC Part 5/6 Question"}
      Question: ${question}
      Options:
      A. ${options.A}
      B. ${options.B}
      C. ${options.C}
      D. ${options.D}
      
      User selected: ${userAnswer}
      Correct Answer: ${correctAnswer}
      
      Task:
      1. Confirm if the user is Correct or Wrong.
      2. Explain the grammar/vocabulary logic simply and clearly.
      3. Explain why the other options are wrong (if applicable).
      4. Keep it short, encouraging, and easy to understand.
      5. Use emojis if appropriate but not too many.
      
      Language: Vietnamese.
    `;

    const result = await geminiModel.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ explanation: text });
  } catch (error) {
    console.error("Gemini Error:", error);
    return NextResponse.json(
      { error: "Failed to generate explanation" },
      { status: 500 },
    );
  }
}
