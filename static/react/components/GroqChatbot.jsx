import React, { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Cancel01Icon,
  Copy01Icon,
  Delete02Icon,
  RefreshIcon,
  SentIcon,
  SparklesIcon,
  StopIcon,
  Tick02Icon,
  Time02Icon,
} from "@hugeicons/core-free-icons";
import "./GroqChatbot.css";

const MAX_CHARS = 4000;

const ASSISTANT_MODES = {
  autosphere: {
    label: "AutoSphere",
    title: "AutoSphere AI",
    welcomeTitle: "How can I help with your ride?",
    welcomeSub:
      "Ask about motorcycles, PPI inspections, My Garage, spare parts fitment, or navigating AutoSphere Moto.",
    placeholder: "Ask AutoSphere AI... (Enter to send)",
    starterPrompts: [
      "What can I do on AutoSphere Moto?",
      "How does the 12-section PPI inspection work?",
      "How do I compare motorcycles side-by-side?",
      "Explain Confirmed fit vs Possible match in Parts Finder",
    ],
  },
  farmprofit: {
    label: "FarmProfit",
    title: "FarmProfit · Ask AI",
    welcomeTitle: "FarmProfit Crop & Profit Advisor",
    welcomeSub:
      "Ask about short-term crop price forecasts, market net profit after transport, seasonal trends, or sell-now vs. store decisions.",
    placeholder: "Ask FarmProfit AI about crops, markets, or profit... (Enter to send)",
    starterPrompts: [
      "Compare net profit across two markets after transport & grading costs",
      "Should I sell my crop now or wait and store it?",
      "Explain seasonal price trends & fluctuations for orange and cotton",
      "How does FarmProfit turn price forecasts into selling decisions?",
    ],
  },
};

function formatTime(isoOrDate) {
  try {
    const d = isoOrDate ? new Date(isoOrDate) : new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function renderInlineMarkdown(text) {
  const parts = [];
  const tokenRe = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\))/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code key={key++} className="groq-inline-code">
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(<em key={key++}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const href = m[2];
        const isExternal = href.startsWith("http");
        parts.push(
          <a
            key={key++}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
            {m[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function MarkdownContent({ content }) {
  const [copiedCodeIdx, setCopiedCodeIdx] = useState(null);
  const segments = [];
  const fenceRe = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let last = 0;
  let match;

  while ((match = fenceRe.exec(content || "")) !== null) {
    if (match.index > last) {
      segments.push({ type: "text", value: content.slice(last, match.index) });
    }
    segments.push({ type: "code", lang: match[1] || "text", value: match[2].replace(/\n$/, "") });
    last = match.index + match[0].length;
  }
  if (last < (content || "").length) {
    segments.push({ type: "text", value: (content || "").slice(last) });
  }

  const copyCode = async (idx, code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeIdx(idx);
      setTimeout(() => setCopiedCodeIdx(null), 1400);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="groq-md">
      {segments.map((seg, idx) => {
        if (seg.type === "code") {
          return (
            <div key={idx} className="groq-code-block">
              <div className="groq-code-block__head">
                <span>{seg.lang}</span>
                <button
                  type="button"
                  className="groq-msg__action"
                  onClick={() => copyCode(idx, seg.value)}
                >
                  {copiedCodeIdx === idx ? "Copied" : "Copy"}
                </button>
              </div>
              <pre>
                <code>{seg.value}</code>
              </pre>
            </div>
          );
        }

        const lines = seg.value.split("\n");
        const nodes = [];
        let listItems = [];
        let listType = null;

        const flushList = (k) => {
          if (!listItems.length) return;
          const Tag = listType === "ol" ? "ol" : "ul";
          nodes.push(
            <Tag key={`list-${k}`}>
              {listItems.map((item, li) => (
                <li key={li}>{renderInlineMarkdown(item)}</li>
              ))}
            </Tag>
          );
          listItems = [];
          listType = null;
        };

        lines.forEach((line, liIdx) => {
          const trimmed = line.trim();
          const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
          const numMatch = trimmed.match(/^\d+\.\s+(.+)$/);
          const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);

          if (bulletMatch) {
            if (listType === "ol") flushList(`${idx}-${liIdx}`);
            listType = "ul";
            listItems.push(bulletMatch[1]);
          } else if (numMatch) {
            if (listType === "ul") flushList(`${idx}-${liIdx}`);
            listType = "ol";
            listItems.push(numMatch[1]);
          } else {
            flushList(`${idx}-${liIdx}`);
            if (headingMatch) {
              nodes.push(<h3 key={`h-${idx}-${liIdx}`}>{renderInlineMarkdown(headingMatch[2])}</h3>);
            } else if (trimmed) {
              nodes.push(<p key={`p-${idx}-${liIdx}`}>{renderInlineMarkdown(line)}</p>);
            }
          }
        });
        flushList(`${idx}-end`);
        return <React.Fragment key={idx}>{nodes}</React.Fragment>;
      })}
    </div>
  );
}

export default function GroqChatbot({ user = null }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("autosphere");
  const [status, setStatus] = useState({ checked: false, available: null, model: "" });
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [sessions, setSessions] = useState([]);

  const activeMode = ASSISTANT_MODES[mode] || ASSISTANT_MODES.autosphere;

  const listRef = useRef(null);
  const textareaRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetch("/api/chat/status", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data) {
          setStatus({ checked: true, available: Boolean(data.available), model: data.model || "" });
        }
      })
      .catch(() => {
        if (active) setStatus({ checked: true, available: false, model: "" });
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, streaming, open]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [input]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const loadSessions = async () => {
    if (!user) return;
    try {
      const res = await fetch("/api/chat/sessions", { credentials: "same-origin" });
      if (res.ok) {
        const data = await res.json();
        setSessions(data.sessions || []);
      }
    } catch {
      // Ignore history fetch errors
    }
  };

  useEffect(() => {
    if (open && user && showHistory) {
      loadSessions();
    }
  }, [open, user, showHistory]);

  const stopGeneration = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  };

  const startNewChat = () => {
    stopGeneration();
    setMessages([]);
    setConversationId(null);
    setShowHistory(false);
    textareaRef.current?.focus();
  };

  const openSession = async (sessionId) => {
    stopGeneration();
    try {
      const res = await fetch(`/api/chat/sessions/${encodeURIComponent(sessionId)}`, {
        credentials: "same-origin",
      });
      if (!res.ok) return;
      const data = await res.json();
      setConversationId(data.session.id);
      setMessages(
        (data.messages || []).map((m, idx) => ({
          id: `${data.session.id}-${idx}`,
          role: m.role,
          content: m.content,
          createdAt: m.created_at,
        }))
      );
      setShowHistory(false);
    } catch {
      // Ignore
    }
  };

  const deleteSession = async (e, sessionId) => {
    e.stopPropagation();
    try {
      const res = await fetch(`/api/chat/sessions/${encodeURIComponent(sessionId)}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      if (res.ok) {
        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
        if (conversationId === sessionId) startNewChat();
      }
    } catch {
      // Ignore
    }
  };

  const sendHistoryToGroq = async (historyMessages, assistantMsgId) => {
    const controller = new AbortController();
    abortRef.current = controller;
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          conversationId,
          stream: true,
          mode,
          messages: historyMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        let errMsg = "Failed to get response.";
        try {
          const errData = await res.json();
          if (errData?.detail) errMsg = typeof errData.detail === "string" ? errData.detail : JSON.stringify(errData.detail);
        } catch {
          // fallback
        }
        throw new Error(errMsg);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("Streaming is unavailable in this browser.");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr) continue;
          let evt;
          try {
            evt = JSON.parse(payloadStr);
          } catch {
            continue;
          }
          if (evt.error) {
            throw new Error(evt.error);
          }
          if (evt.delta) {
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantMsgId ? { ...m, content: m.content + evt.delta } : m))
            );
          }
          if (evt.done && evt.conversationId) {
            setConversationId(evt.conversationId);
          }
        }
      }
    } catch (err) {
      if (err?.name === "AbortError") {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId && !m.content.trim()
              ? { ...m, content: "_Generation stopped._" }
              : m
          )
        );
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? { ...m, content: err?.message || "Something went wrong.", isError: true }
              : m
          )
        );
      }
    } finally {
      abortRef.current = null;
      setStreaming(false);
    }
  };

  const handleSend = async (overrideText = null) => {
    if (streaming) return;
    const trimmed = (overrideText !== null ? overrideText : input).trim();
    if (!trimmed || trimmed.length > MAX_CHARS) return;

    const nowIso = new Date().toISOString();
    const userMsg = { id: `u-${Date.now()}`, role: "user", content: trimmed, createdAt: nowIso };
    const assistantMsgId = `a-${Date.now() + 1}`;
    const placeholderMsg = { id: assistantMsgId, role: "assistant", content: "", createdAt: nowIso };

    const historyForApi = [...messages.filter((m) => !m.isError), userMsg];
    setMessages((prev) => [...prev.filter((m) => !m.isError), userMsg, placeholderMsg]);
    if (overrideText === null) setInput("");

    await sendHistoryToGroq(historyForApi, assistantMsgId);
  };

  const handleRegenerate = async () => {
    if (streaming || !messages.length) return;
    const clean = messages.filter((m) => !m.isError);
    const lastUserIdx = [...clean].reverse().findIndex((m) => m.role === "user");
    if (lastUserIdx === -1) return;
    const cutIdx = clean.length - 1 - lastUserIdx;
    const historyForApi = clean.slice(0, cutIdx + 1);
    const assistantMsgId = `a-${Date.now()}`;
    const placeholderMsg = { id: assistantMsgId, role: "assistant", content: "", createdAt: new Date().toISOString() };
    setMessages([...historyForApi, placeholderMsg]);
    await sendHistoryToGroq(historyForApi, assistantMsgId);
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1400);
    } catch {
      // Ignore clipboard failure
    }
  };

  const switchMode = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    startNewChat();
  };

  return (
    <>
      <button
        type="button"
        className="groq-fab"
        aria-label={open ? `Close ${activeMode.title}` : `Open ${activeMode.title}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <HugeiconsIcon icon={SparklesIcon} size={18} strokeWidth={2} />
        <span>AutoSphere AI</span>
        {status.checked && status.available && <span className="groq-fab__dot" aria-hidden="true" />}
      </button>

      {open && (
        <section className="groq-window" role="dialog" aria-label={activeMode.title}>
          <header className="groq-header">
            <div className="groq-header__brand">
              <span className="groq-header__icon" aria-hidden="true">
                <HugeiconsIcon icon={SparklesIcon} size={17} strokeWidth={2} />
              </span>
              <div>
                <h2 className="groq-header__title">{activeMode.title}</h2>
                <div className="groq-header__status">
                  {status.checked && (
                    <span
                      className={`groq-status-dot ${status.available ? "is-online" : "is-offline"}`}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {!status.checked
                      ? "Connecting..."
                      : status.available
                        ? `Online · ${status.model || "Groq"}`
                        : "Unavailable"}
                  </span>
                </div>
              </div>
            </div>

            <div className="groq-header__actions">
              <div className="groq-mode-switch" role="tablist" aria-label="AI Assistant Mode">
                {Object.entries(ASSISTANT_MODES).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={mode === key}
                    className={`groq-mode-btn ${mode === key ? "is-active" : ""}`}
                    onClick={() => switchMode(key)}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>
              {user && (
                <button
                  type="button"
                  className="groq-icon-btn"
                  title="Chat history"
                  aria-label="Toggle chat history"
                  onClick={() => setShowHistory((v) => !v)}
                >
                  <HugeiconsIcon icon={Time02Icon} size={16} strokeWidth={1.9} />
                </button>
              )}
              <button
                type="button"
                className="groq-icon-btn"
                title="New conversation"
                aria-label="Start new conversation"
                onClick={startNewChat}
              >
                <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={2} />
              </button>
              <button
                type="button"
                className="groq-icon-btn"
                title="Close"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
              >
                <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
              </button>
            </div>
          </header>

          {showHistory && user && (
            <div className="groq-history-drawer" aria-label="Saved chat sessions">
              {!sessions.length ? (
                <div className="small-text muted" style={{ padding: "8px 10px" }}>
                  No saved AI chats yet.
                </div>
              ) : (
                sessions.map((s) => (
                  <div
                    key={s.id}
                    className={`groq-history-item ${s.id === conversationId ? "is-active" : ""}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => openSession(s.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") openSession(s.id);
                    }}
                  >
                    <span className="groq-history-title">{s.title}</span>
                    <button
                      type="button"
                      className="groq-icon-btn"
                      aria-label="Delete chat session"
                      onClick={(e) => deleteSession(e, s.id)}
                    >
                      <HugeiconsIcon icon={Delete02Icon} size={13} strokeWidth={1.9} />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          <div ref={listRef} className="groq-messages">
            {!messages.length ? (
              <div className="groq-welcome">
                <div className="groq-welcome__badge" aria-hidden="true">
                  <HugeiconsIcon icon={SparklesIcon} size={20} strokeWidth={1.9} />
                </div>
                <h3 className="groq-welcome__title">{activeMode.welcomeTitle}</h3>
                <p className="groq-welcome__sub">{activeMode.welcomeSub}</p>
                <div className="groq-suggestions">
                  {activeMode.starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="groq-suggestion-btn"
                      onClick={() => handleSend(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, idx) => {
                const isLastAssistant =
                  m.role === "assistant" && idx === messages.length - 1;
                return (
                  <div
                    key={m.id}
                    className={`groq-msg is-${m.role} ${m.isError ? "is-error" : ""}`}
                  >
                    <div className="groq-msg__bubble">
                      {m.role === "user" ? (
                        m.content
                      ) : !m.content && streaming ? (
                        <div className="groq-typing" aria-label="AI is typing">
                          <span />
                          <span />
                          <span />
                        </div>
                      ) : (
                        <MarkdownContent content={m.content} />
                      )}
                    </div>
                    <div className="groq-msg__meta">
                      <span>{formatTime(m.createdAt)}</span>
                      {m.role === "assistant" && m.content && !m.isError && (
                        <button
                          type="button"
                          className="groq-msg__action"
                          onClick={() => handleCopy(m.id, m.content)}
                        >
                          <HugeiconsIcon
                            icon={copiedId === m.id ? Tick02Icon : Copy01Icon}
                            size={12}
                            strokeWidth={2}
                          />
                          <span>{copiedId === m.id ? "Copied" : "Copy"}</span>
                        </button>
                      )}
                      {isLastAssistant && !streaming && (
                        <button
                          type="button"
                          className="groq-msg__action"
                          onClick={handleRegenerate}
                        >
                          <HugeiconsIcon icon={RefreshIcon} size={12} strokeWidth={2} />
                          <span>{m.isError ? "Retry" : "Regenerate"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="groq-input-wrap">
            <div className="groq-input-box">
              <textarea
                ref={textareaRef}
                className="groq-textarea"
                rows={1}
                maxLength={MAX_CHARS}
                value={input}
                placeholder={activeMode.placeholder}
                aria-label={`Message ${activeMode.title}`}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <div className="groq-input-footer">
                <span className="groq-char-count">
                  {input.length}/{MAX_CHARS}
                </span>
                {streaming ? (
                  <button
                    type="button"
                    className="groq-send-btn is-stop"
                    onClick={stopGeneration}
                  >
                    <HugeiconsIcon icon={StopIcon} size={13} strokeWidth={2} />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="groq-send-btn"
                    disabled={!input.trim() || input.length > MAX_CHARS}
                    onClick={() => handleSend()}
                  >
                    <span>Send</span>
                    <HugeiconsIcon icon={SentIcon} size={13} strokeWidth={2} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
