import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

const modes = {
  Chat: "Be a clear, friendly general assistant. Answer directly, explain unfamiliar ideas simply, and ask a brief clarifying question only when needed.",
  Planner: "Help the user turn goals into realistic steps. Use short numbered steps, identify dependencies, and avoid pretending to set reminders or perform actions outside this chat.",
  Research: "Help explain topics, compare ideas, and structure research. You do not have web search in this app. Never claim to have searched the internet, checked current facts, or read a source unless the user supplied it. Flag facts that may need current verification.",
  Coding: "Act as a careful programming assistant. Explain the approach, provide complete useful code when asked, mention filenames and setup steps, and do not claim code was run or tested unless it actually was."
} as const;

type Mode = keyof typeof modes;

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "AI is not configured yet. The site owner must add OPENAI_API_KEY in the hosting environment." },
      { status: 503 }
    );
  }

  let body: { mode?: Mode; messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }

  const mode = body.mode && body.mode in modes ? body.mode : "Chat";
  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 12) {
    return NextResponse.json({ error: "A conversation can contain up to 12 recent messages per request." }, { status: 400 });
  }

  const messages = body.messages.filter((item): item is { role: "user" | "assistant"; content: string } => {
    if (!item || typeof item !== "object") return false;
    const value = item as { role?: unknown; content?: unknown };
    return (value.role === "user" || value.role === "assistant") &&
      typeof value.content === "string" &&
      value.content.trim().length > 0 &&
      value.content.length <= 4000;
  });

  if (messages.length !== body.messages.length || messages[messages.length - 1]?.role !== "user") {
    return NextResponse.json({ error: "The message format is not valid." }, { status: 400 });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      store: false,
      max_output_tokens: 900,
      instructions: [
        "You are Emosmesis, a helpful, honest AI assistant.",
        "Write in a neat, calm, direct style. Avoid emojis, hype, and unnecessary filler.",
        "The service may be used by teenagers. Keep responses age-appropriate and safe.",
        "Never invent facts, sources, web searches, actions, or completed work. Clearly say when you are uncertain.",
        "Do not ask users for passwords, API keys, payment details, or sensitive personal information.",
        modes[mode]
      ].join("\n\n"),
      input: messages.map((message) => ({
        role: message.role,
        content: [{ type: "input_text" as const, text: message.content }]
      }))
    });

    const reply = result.output_text?.trim();
    if (!reply) return NextResponse.json({ error: "The AI did not return a text answer. Please try again." }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Emosmesis AI request failed:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "The AI request failed. Please try again later." }, { status: 502 });
  }
}
