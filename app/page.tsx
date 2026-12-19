"use client";

import { FormEvent, useState } from "react";

type Message = { role: "assistant" | "user"; text: string };
type Mode = "Chat" | "Planner" | "Research" | "Coding";

const starters: Record<Mode, string> = {
  Chat: "Hey! I'm Emosmesis, your AI buddy. I can help you think, learn, plan and create. What would you like to work on?",
  Planner: "Tell me what you need to get done and when. I'll help break it into clear, manageable steps.",
  Research: "What topic are you curious about? I can help you frame questions and organize your research.",
  Coding: "Tell me what you're building, which language you're using, and what you'd like help with."
};

function makeDemoReply(input: string, mode: Mode) {
  const clean = input.trim();
  if (mode === "Planner") return "Let's make this manageable:\n1. Define the outcome you want.\n2. Split it into small tasks.\n3. Choose the first task and a realistic time for it.\n\nShare your deadline and I can help shape the plan.";
  if (mode === "Research") return "A good research starting point:\n1. Turn the topic into one clear question.\n2. Look for reliable, recent sources.\n3. Compare what the sources agree and disagree on.\n\nI don't have live web research connected in this starter version, so verify facts with trusted sources.";
  if (mode === "Coding") return "I can help plan the code, explain errors, and draft examples. This starter is currently a demo interface and isn't connected to a live coding model yet.\n\nWhat language or framework are you using?";
  if (/^(hi|hello|hey|namaste|नमस्ते)/i.test(clean)) return "Hey! 👋 Great to see you. What shall we make or figure out today?";
  return "I got your message! I'm currently running in starter-demo mode, so I can't call an AI model yet. The interface is ready for the next step: connecting a model securely through a server-side API key.\n\nFor now, tell me whether you'd like help with chatting, planning, research or coding.";
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("Chat");
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: starters.Chat }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  function chooseMode(next: Mode) {
    setMode(next);
    setMessages([{ role: "assistant", text: starters[next] }]);
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setMessages((old) => [...old, { role: "user", text }]);
    setInput("");
    setBusy(true);
    window.setTimeout(() => {
      setMessages((old) => [...old, { role: "assistant", text: makeDemoReply(text, mode) }]);
      setBusy(false);
    }, 450);
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">E</div><div><strong>Emosmesis</strong><span>AI BUDDY</span></div></div>
        <div className="side-label">WORKSPACE</div>
        <button className="new-chat" onClick={() => chooseMode(mode)}>＋ <span>New conversation</span></button>
        <div className="side-label modes-label">YOUR MODES</div>
        {(["Chat", "Planner", "Research", "Coding"] as Mode[]).map((item) => (
          <button key={item} className={mode === item ? "mode active" : "mode"} onClick={() => chooseMode(item)}>
            <span className="mode-icon">{item === "Chat" ? "✦" : item === "Planner" ? "▦" : item === "Research" ? "⌕" : "</>"}</span>{item}
          </button>
        ))}
        <div className="sidebar-bottom"><div className="avatar">E</div><div><strong>Your AI space</strong><span>Starter edition</span></div></div>
      </aside>

      <section className="main-panel">
        <header className="topbar"><div className="crumb">Workspace <span>/</span> <b>{mode}</b></div><div className="status"><i /> Starter mode</div></header>
        <div className="content">
          <div className="welcome"><div className="eyebrow">YOUR IDEAS, IN MOTION</div><h1>Make room for<br /><em>what's possible.</em></h1><p>Your all-in-one space to think clearly, learn faster and turn ideas into action.</p></div>
          <div className="chat-card">
            <div className="chat-head"><div className="bot-avatar">✦</div><div><strong>Emosmesis AI</strong><span>Friendly assistant · {mode} mode</span></div><div className="online"><i /> READY</div></div>
            <div className="messages" aria-live="polite">
              {messages.map((message, index) => <div key={index} className={message.role === "user" ? "message user-message" : "message assistant-message"}><div className="message-avatar">{message.role === "user" ? "Y" : "✦"}</div><div className="bubble">{message.text}</div></div>)}
              {busy && <div className="typing">Emosmesis is thinking<span>•••</span></div>}
            </div>
            <form className="composer" onSubmit={sendMessage}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Message Emosmesis..." aria-label="Message Emosmesis" /><button type="submit" disabled={!input.trim() || busy}>Send <span>↗</span></button></form>
            <div className="disclaimer">Starter demo · Replies are sample responses, not generated by a live AI model yet.</div>
          </div>
          <div className="quick-prompts"><span>TRY ASKING</span>{["Help me plan my week", "Explain a difficult topic", "Help me start a coding project"].map((prompt) => <button key={prompt} onClick={() => setInput(prompt)}>{prompt} ↗</button>)}</div>
        </div>
        <footer>Built with curiosity. <span>EMOSMESIS AI · 2026</span></footer>
      </section>
    </main>
  );
}
