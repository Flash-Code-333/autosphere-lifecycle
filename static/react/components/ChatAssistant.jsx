import React, { useEffect, useRef, useState } from "react";
import { apiRequest } from "../../js/api.js";
import "./ChatAssistant.css";

const welcomeMessage = {
  role: "assistant",
  content: "Hi! I can help with motorcycle ownership, maintenance, parts, and using AutoSphere. What would you like to know?",
};

const suggestedQuestions = [
  "What should I check before buying a used bike?",
  "How do I verify a part fits my motorcycle?",
  "What details help identify the right spare part?",
];

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight });
    }
  }, [open, messages, busy]);

  async function sendMessage(text) {
    const content = text.trim();
    if (!content || busy) return;

    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const response = await apiRequest("/api/chat/completions", {
        method: "POST",
        body: {
          messages: nextMessages
            .slice(-12)
            .map(({ role, content: messageContent }) => ({ role, content: messageContent })),
        },
      });
      setMessages((current) => [...current, { role: "assistant", content: response.reply }]);
    } catch (requestError) {
      setError(requestError.message || "Unable to reach the assistant. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="support-chat">
      {open && (
        <section className="support-chat-panel" aria-label="Motorcycle support chat">
          <header className="support-chat-header">
            <div>
              <strong>Motorcycle assistant</strong>
              <span>Bike &amp; parts help</span>
            </div>
            <button
              type="button"
              className="support-chat-close"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>
          <div className="support-chat-disclaimer">
            AI can be wrong. Catalog details may change and do not guarantee fitment. Confirm with the seller or a mechanic.
            Avoid sharing personal, payment, or document details.
          </div>
          <div className="support-chat-messages" ref={messagesRef} aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`support-chat-message ${message.role}`}
                key={`${index}-${message.role}`}
              >
                {message.content}
              </div>
            ))}
            {busy && <div className="support-chat-message assistant">Thinking…</div>}
            {error && <div className="support-chat-error" role="alert">{error}</div>}
            {messages.length === 1 && (
              <div className="support-chat-suggestions">
                {suggestedQuestions.map((question) => (
                  <button type="button" key={question} onClick={() => sendMessage(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            className="support-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about bikes or parts…"
              aria-label="Your question"
              maxLength={2000}
              disabled={busy}
            />
            <button type="submit" disabled={busy || !input.trim()}>Send</button>
          </form>
        </section>
      )}
      <button
        type="button"
        className="support-chat-launcher"
        aria-expanded={open}
        aria-label={open ? "Close motorcycle assistant" : "Ask the motorcycle assistant"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? "Close" : "Ask us"}
      </button>
    </div>
  );
}
