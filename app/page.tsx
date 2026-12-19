"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

type Mode = "Chat" | "Planner" | "Research" | "Coding";
type Message = { role: "user" | "assistant"; content: string };

const modes: { name: Mode; description: string }[] = [
  { name: "Chat", description: "Ask anything, think out loud, or learn something new." },
  { name: "Planner", description: "Turn a goal into a clear, practical plan." },
  { name: "Research", description: "Explore a topic and understand the key ideas." },
  { name: "Coding", description: "Understand code, debug errors, and build projects." }
];

const introductions: Record<Mode, string> = {
  Chat: "Hello. I'm Emosmesis. What would you like to work on?",
  Planner: "What are you trying to get done? Tell me the goal and any deadline.",
  Research: "What topic would you like to understand? I can explain ideas and help structure research. I do not fetch live web sources in this version.",
  Coding: "Tell me what you're building, the language or framework, and what is not working."
};

export default function Home() {
  const [mode, setMode] = useState<Mode>("Chat");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  function changeMode(next: Mode) {
    if (sending) return;
    setMode(next);
    setMessages([]);
    setError("");
  }

  function newChat() {
    if (sending) return;
    setMessages([]);
    setError("");
    setInput("");
    inputRef.current?.focus();
  }

  async function send(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const text = input.trim();
    if (!text || sending) return;
    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, messages: nextMessages.slice(-10) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The request could not be completed.");
      if (typeof data.reply !== "string" || !data.reply.trim()) throw new Error("The AI returned an empty response. Please try again.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send();
    }
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="wordmark" href="/" aria-label="Emosmesis home">
          <span className="wordmark-symbol">E</span>
          <span>emosmesis</span>
        </a>

        <button className="new-chat" onClick={newChat} disabled={sending}>
          <span aria-hidden="true">＋</span> New chat
        </button>

        <div className="nav-label">WORKSPACE</div>
        <nav className="mode-list" aria-label="Assistant modes">
          {modes.map((item) => (
            <button
              className={mode === item.name ? "mode-link selected" : "mode-link"}
              key={item.name}
              onClick={() => changeMode(item.name)}
              disabled={sending}
              aria-current={mode === item.name ? "page" : undefined}
            >
              <span className="mode-dot" aria-hidden="true" />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-note">
          <span className="note-line" />
          <p>Clear thinking.<br />Useful answers.</p>
        </div>
        <div className="sidebar-bottom">
          <span className="status-dot" /> AI connection available when configured
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">Emosmesis <span>/</span> <strong>{mode}</strong></div>
          <div className="top-actions"><a className="top-link" href="/privacy">Privacy</a><form action="/api/auth/signout" method="post"><button className="top-link signout-link" type="submit">Sign out</button></form></div>
        </header>

        <div className="workspace">
          <div className="intro">
            <div className="eyebrow">A QUIETER KIND OF AI</div>
            <h1>Think clearly.<br /><span>Make progress.</span></h1>
            <p className="intro-copy">A straightforward AI workspace for questions, plans, research and code.</p>
          </div>

          <section className="conversation" aria-label="Conversation">
            <div className="conversation-header">
              <div>
                <div className="assistant-name">Emosmesis AI</div>
                <div className="assistant-mode">{mode} assistant</div>
              </div>
              <button className="clear-button" onClick={newChat} disabled={sending}>New conversation</button>
            </div>

            <div className="message-list" aria-live="polite">
              {messages.length === 0 && (
                <div className="empty-state">
                  <div className="empty-mark">E</div>
                  <h2>{introductions[mode]}</h2>
                  <p>{modes.find((item) => item.name === mode)?.description}</p>
                </div>
              )}
              {messages.map((message, index) => (
                <article className={message.role === "user" ? "message user-message" : "message assistant-message"} key={index}>
                  <div className="message-role">{message.role === "user" ? "YOU" : "EMOSMESIS"}</div>
                  <p>{message.content}</p>
                </article>
              ))}
              {sending && (
                <div className="thinking" role="status">
                  <span className="thinking-pulse" /> Generating response
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {error && <div className="error-message" role="alert">{error}</div>}
            <form className="composer" onSubmit={send}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Ask a question or describe what you need..."
                aria-label="Message Emosmesis AI"
                rows={2}
                maxLength={3000}
                disabled={sending}
              />
              <div className="composer-bottom">
                <span>Enter to send · Shift + Enter for a new line</span>
                <button className="send-button" type="submit" disabled={!input.trim() || sending}>
                  {sending ? "Working..." : "Send"} <span aria-hidden="true">↗</span>
                </button>
              </div>
            </form>
            <p className="privacy-hint">Avoid sharing passwords, financial details, or sensitive personal information.</p>
          </section>

          <div className="mode-description">
            <span className="mode-description-label">{mode.toUpperCase()}</span>
            <span>{modes.find((item) => item.name === mode)?.description}</span>
          </div>
        </div>

        <footer className="site-footer">
          <span>EMOSMESIS AI</span>
          <div><a href="/privacy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a><a href="https://github.com/lolishero23-hub/emosmesis-ai" target="_blank" rel="noreferrer">Source code</a></div>
        </footer>
      </section>
    </main>
  );
}
