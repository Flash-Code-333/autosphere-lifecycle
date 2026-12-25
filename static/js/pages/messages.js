import React from "react";
import { apiRequest, state, uploadFile } from "../api.js";
import { mountReact } from "../../react/mount.js";
import GhostComplete from "../../react/components/GhostComplete.jsx";
import {
  authReturnHref,
  closeModal,
  esc,
  formatDate,
  openModal,
  renderEmptyState,
  renderStatusBadge,
  showToast,
} from "../components.js";

function initialsFor(name) {
  const parts = String(name || "?")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const STARTER_PROMPTS = [
  {
    label: "Platform overview",
    text: "What can I do on AutoSphere Moto?",
  },
  {
    label: "PPI inspection",
    text: "How does the 12-section Pre-Purchase Inspection work?",
  },
  {
    label: "Compare bikes",
    text: "How do I compare motorcycles side-by-side?",
  },
];

export async function renderMessages(container) {
  if (!state.user) {
    container.innerHTML = renderEmptyState(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      `<a href="${esc(authReturnHref())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }

  const qs = new URLSearchParams(window.location.search);
  let activeConvId = qs.get("conv") ? Number(qs.get("conv")) : null;
  let aiMode = !activeConvId;
  let allConversations = [];
  let threadFilter = "";
  let aiMessages = [];
  let aiSessionId = null;
  let aiStreaming = false;

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Context-Linked Communication</span>
        <h1 class="h1" style="margin-top:10px;">Messages &amp; AI Assistant</h1>
        <p class="muted">Chat with AutoSphere AI or message sellers, inspectors, and parts suppliers without exposing personal phone numbers.</p>
      </div>
    </div>

    <div class="agent-chat-shell">
      <aside class="agent-sidebar" aria-label="Conversation threads">
        <div class="agent-sidebar-head">
          <div class="flex-row" style="gap:8px;">
            <span class="agent-sidebar-title">Threads</span>
            <span id="conv-count-pill" class="agent-count-pill">0</span>
          </div>
        </div>
        <div class="agent-sidebar-search">
          <input
            id="conv-filter-input"
            type="search"
            class="agent-thread-search"
            placeholder="Filter threads…"
            aria-label="Filter conversations"
          />
        </div>
        <div id="conv-list" class="agent-thread-list">
          <div class="state-box"><div class="spinner"></div></div>
        </div>
      </aside>

      <section id="conv-thread" class="agent-main" aria-label="Active conversation"></section>
    </div>
  `;

  const renderAiView = () => {
    const threadEl = document.getElementById("conv-thread");
    if (!threadEl) return;

    const messagesHtml = aiMessages.length
      ? aiMessages
          .map((m) => {
            const isMine = m.role === "user";
            return `
              <article class="agent-turn ${isMine ? "is-user" : "is-agent"}">
                <div class="agent-turn-avatar ${isMine ? "is-user" : "is-agent"}" aria-hidden="true">
                  ${isMine ? "YOU" : "AI"}
                </div>
                <div class="agent-turn-content">
                  <div class="agent-turn-meta">
                    <span class="agent-turn-author">${isMine ? "You" : "AutoSphere AI"}</span>
                    <span class="agent-turn-time">${formatDate(m.createdAt)}</span>
                  </div>
                  <div class="agent-turn-body">
                    <div class="agent-turn-text">${m.content ? esc(m.content) : '<span class="muted">Thinking...</span>'}</div>
                  </div>
                </div>
              </article>`;
          })
          .join("")
      : `
        <div class="agent-empty-state">
          <div class="agent-empty-icon">✦</div>
          <h2 class="h3">AutoSphere AI Assistant</h2>
          <p class="muted small-text">Ask anything about motorcycles, PPI inspections, My Garage, or spare parts — or select a seller thread from the sidebar.</p>
          <div class="agent-starter-chips">
            ${STARTER_PROMPTS.map(
              (p, idx) =>
                `<button type="button" class="agent-starter-chip ai-starter-chip" data-prompt-idx="${idx}">${esc(p.label)} →</button>`
            ).join("")}
          </div>
        </div>`;

    threadEl.innerHTML = `
      <header class="agent-header">
        <div class="agent-header-identity">
          <span class="agent-avatar agent-avatar-lg" aria-hidden="true">✦</span>
          <div class="agent-header-info">
            <div class="flex-row" style="gap:8px;">
              <h2 class="h3" style="margin:0;">AutoSphere AI</h2>
              <span class="badge badge-ok">Groq</span>
            </div>
            <div class="agent-header-sub">
              <span class="agent-context-pill">ai assistant</span>
              <span class="small-text muted">Instant answers &amp; platform guidance</span>
            </div>
          </div>
        </div>
        <div class="agent-header-actions">
          <button type="button" id="btn-ai-clear" class="btn btn-ghost btn-sm" ${aiStreaming ? "disabled" : ""}>New Chat</button>
        </div>
      </header>

      <div class="agent-stream" id="agent-stream">
        <div class="agent-stream-inner" id="ai-stream-inner">
          ${messagesHtml}
        </div>
      </div>

      <div class="agent-composer-dock">
        <div class="agent-composer-inner">
          <div id="ai-composer-mount"></div>
        </div>
      </div>
    `;

    const streamEl = threadEl.querySelector("#agent-stream");
    if (streamEl) streamEl.scrollTop = streamEl.scrollHeight;

    const sendToAi = async (body) => {
      if (aiStreaming) return;
      const nowIso = new Date().toISOString();
      const userMsg = { role: "user", content: body, createdAt: nowIso };
      const assistantMsg = { role: "assistant", content: "", createdAt: nowIso };
      const historyForApi = [...aiMessages, userMsg].map((m) => ({ role: m.role, content: m.content }));
      aiMessages = [...aiMessages, userMsg, assistantMsg];
      aiStreaming = true;
      renderAiView();

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            conversationId: aiSessionId,
            stream: true,
            messages: historyForApi,
          }),
        });
        if (!res.ok) {
          let errMsg = "Failed to reach AutoSphere AI.";
          try {
            const errJson = await res.json();
            if (errJson?.detail) errMsg = errJson.detail;
          } catch {
            // fallback
          }
          throw new Error(errMsg);
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error("Streaming not supported.");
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
            const jsonStr = line.slice(5).trim();
            if (!jsonStr) continue;
            let evt;
            try {
              evt = JSON.parse(jsonStr);
            } catch {
              continue;
            }
            if (evt.error) throw new Error(evt.error);
            if (evt.delta) {
              assistantMsg.content += evt.delta;
              const inner = document.getElementById("ai-stream-inner");
              const lastText = inner?.querySelector(".agent-turn.is-agent:last-child .agent-turn-text");
              if (lastText) {
                lastText.textContent = assistantMsg.content;
                const sEl = document.getElementById("agent-stream");
                if (sEl) sEl.scrollTop = sEl.scrollHeight;
              }
            }
            if (evt.done && evt.conversationId) {
              aiSessionId = evt.conversationId;
            }
          }
        }
      } catch (err) {
        assistantMsg.content = err?.message || "Could not generate a response.";
        showToast(assistantMsg.content, "error");
      } finally {
        aiStreaming = false;
        renderAiView();
      }
    };

    const composerMount = threadEl.querySelector("#ai-composer-mount");
    if (composerMount) {
      mountReact(
        composerMount,
        React.createElement(GhostComplete, {
          key: `ai-composer-${aiMessages.length}`,
          placeholder: "Ask AutoSphere AI anything...",
          disabled: aiStreaming,
          allowAttachment: false,
          onError: (err) => showToast(err?.message || "Could not send message.", "error"),
          onSend: sendToAi,
        })
      );
    }

    threadEl.querySelectorAll(".ai-starter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const prompt = STARTER_PROMPTS[Number(chip.dataset.promptIdx)];
        if (prompt) sendToAi(prompt.text);
      });
    });

    const clearBtn = threadEl.querySelector("#btn-ai-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        aiMessages = [];
        aiSessionId = null;
        renderAiView();
      });
    }
  };

  const renderConversationList = () => {
    const listEl = document.getElementById("conv-list");
    const countEl = document.getElementById("conv-count-pill");
    if (!listEl) return;

    if (countEl) countEl.textContent = String(allConversations.length);

    const q = threadFilter.trim().toLowerCase();
    const filtered = q
      ? allConversations.filter((c) => {
          const other = c.participant_a_id === state.user.id ? c.participant_b_name : c.participant_a_name;
          return (
            String(other || "").toLowerCase().includes(q) ||
            String(c.context_type || "").toLowerCase().includes(q) ||
            String(c.last_message || "").toLowerCase().includes(q)
          );
        })
      : allConversations;

    const aiPinHtml = `
      <button
        type="button"
        id="btn-select-ai-thread"
        class="agent-thread-btn ${aiMode ? "is-active" : ""}"
        aria-current="${aiMode ? "true" : "false"}"
      >
        <span class="agent-avatar" aria-hidden="true">✦</span>
        <span class="agent-thread-meta">
          <span class="agent-thread-top">
            <strong class="agent-thread-name">AutoSphere AI</strong>
            <span class="agent-status-dot is-online" title="online"></span>
          </span>
          <span class="agent-thread-ctx">GROQ ASSISTANT</span>
          <span class="agent-thread-preview">Ask about bikes, PPI, or parts</span>
        </span>
      </button>`;

    const convsHtml = filtered
      .map((c) => {
        const other = c.participant_a_id === state.user.id ? c.participant_b_name : c.participant_a_name;
        const isActive = !aiMode && c.id === activeConvId;
        const isBlocked = c.status === "blocked";
        return `
          <button
            type="button"
            class="agent-thread-btn ${isActive ? "is-active" : ""}"
            data-id="${c.id}"
            aria-current="${isActive ? "true" : "false"}"
          >
            <span class="agent-avatar ${isBlocked ? "is-blocked" : ""}" aria-hidden="true">
              ${esc(initialsFor(other))}
            </span>
            <span class="agent-thread-meta">
              <span class="agent-thread-top">
                <strong class="agent-thread-name">${esc(other)}</strong>
                <span class="agent-status-dot ${isBlocked ? "is-blocked" : "is-online"}" title="${esc(c.status)}"></span>
              </span>
              <span class="agent-thread-ctx">${esc(c.context_type)}${c.context_id ? ` #${c.context_id}` : ""}</span>
              <span class="agent-thread-preview">${esc(c.last_message || "No messages yet")}</span>
            </span>
          </button>`;
      })
      .join("");

    listEl.innerHTML = aiPinHtml + (convsHtml || `<p class="small-text muted" style="padding:12px;">No seller/buyer threads yet.</p>`);

    const aiBtn = listEl.querySelector("#btn-select-ai-thread");
    if (aiBtn) {
      aiBtn.addEventListener("click", () => {
        aiMode = true;
        renderConversationList();
        renderAiView();
      });
    }

    listEl.querySelectorAll(".agent-thread-btn[data-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        aiMode = false;
        activeConvId = Number(btn.dataset.id);
        renderConversationList();
        loadThread(activeConvId);
      });
    });
  };

  const loadConversations = async () => {
    const listEl = document.getElementById("conv-list");
    try {
      const data = await apiRequest("/api/conversations");
      allConversations = data.conversations || [];
      renderConversationList();
      if (!aiMode && activeConvId) {
        await loadThread(activeConvId);
      } else {
        renderAiView();
      }
    } catch (err) {
      listEl.innerHTML = `<div class="alert alert-danger" style="margin:10px;">${esc(err.message)}</div>`;
    }
  };

  const filterInput = document.getElementById("conv-filter-input");
  if (filterInput) {
    filterInput.addEventListener("input", (e) => {
      threadFilter = e.target.value || "";
      renderConversationList();
    });
  }

  const loadThread = async (convId) => {
    const threadEl = document.getElementById("conv-thread");
    threadEl.innerHTML = `<div class="agent-empty-state"><div class="spinner"></div></div>`;
    try {
      const data = await apiRequest(`/api/conversations/${convId}`);
      const c = data.conversation;
      const other = c.participant_a_id === state.user.id ? c.participant_b : c.participant_a;
      const otherName = other ? other.full_name : "Participant";
      const isBlocked = c.status === "blocked";
      const ctxLabel = `${c.context_type}${c.context_id ? ` #${c.context_id}` : ""}`;

      const messagesHtml = data.messages.length
        ? data.messages
            .map((m) => {
              if (m.is_simulated_call_event) {
                return `
                  <div class="agent-turn is-system">
                    <div class="agent-tool-pill">
                      <span class="agent-tool-icon" aria-hidden="true">📞</span>
                      <span class="agent-tool-text">${esc(m.body)}</span>
                      <span class="agent-tool-time">${formatDate(m.created_at)}</span>
                    </div>
                  </div>`;
              }
              const isMine = m.sender_id === state.user.id;
              return `
                <article class="agent-turn ${isMine ? "is-user" : "is-agent"}">
                  <div class="agent-turn-avatar ${isMine ? "is-user" : "is-agent"}" aria-hidden="true">
                    ${isMine ? "YOU" : esc(initialsFor(m.sender_name))}
                  </div>
                  <div class="agent-turn-content">
                    <div class="agent-turn-meta">
                      <span class="agent-turn-author">${esc(isMine ? "You" : m.sender_name)}</span>
                      <span class="agent-turn-time">${formatDate(m.created_at)}</span>
                    </div>
                    <div class="agent-turn-body">
                      <div class="agent-turn-text">${esc(m.body)}</div>
                      ${
                        m.attachment_url
                          ? `<a class="agent-attachment-pill" href="${esc(m.attachment_url)}" target="_blank" rel="noopener">📎 ${esc(m.attachment_name || "Attachment")}</a>`
                          : ""
                      }
                    </div>
                  </div>
                </article>`;
            })
            .join("")
        : `
          <div class="agent-empty-thread">
            <div class="agent-empty-icon">✦</div>
            <h3 class="h3">Start a conversation with ${esc(otherName)}</h3>
            <p class="small-text muted">Context: ${esc(ctxLabel)}. Write your first message below.</p>
          </div>`;

      threadEl.innerHTML = `
        <header class="agent-header">
          <div class="agent-header-identity">
            <span class="agent-avatar agent-avatar-lg ${isBlocked ? "is-blocked" : ""}" aria-hidden="true">
              ${esc(initialsFor(otherName))}
            </span>
            <div class="agent-header-info">
              <div class="flex-row" style="gap:8px;">
                <h2 class="h3" style="margin:0;">${esc(otherName)}</h2>
                ${renderStatusBadge(c.status)}
              </div>
              <div class="agent-header-sub">
                <span class="agent-context-pill">${esc(ctxLabel)}</span>
                <span class="small-text muted">Private masked channel</span>
              </div>
            </div>
          </div>

          <div class="agent-header-actions">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${isBlocked ? "disabled" : ""}>📞 Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${isBlocked ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </header>

        <div class="agent-stream" id="agent-stream">
          <div class="agent-stream-inner">
            ${messagesHtml}
          </div>
        </div>

        <div class="agent-composer-dock">
          <div class="agent-composer-inner">
            ${
              isBlocked
                ? `<div class="alert alert-danger small-text">This conversation is blocked. Unblock to resume messaging.</div>`
                : `<div id="msg-composer-mount"></div>`
            }
          </div>
        </div>
      `;

      const streamEl = threadEl.querySelector("#agent-stream");
      if (streamEl) {
        streamEl.scrollTop = streamEl.scrollHeight;
      }

      const composerMount = threadEl.querySelector("#msg-composer-mount");
      if (composerMount) {
        mountReact(
          composerMount,
          React.createElement(GhostComplete, {
            key: `conv-${convId}`,
            placeholder: `Message ${otherName}...`,
            disabled: isBlocked,
            allowAttachment: true,
            onError: (err) => showToast(err?.message || "Failed to send message.", "error"),
            onSend: async (body, file) => {
              let attId = null;
              if (file) {
                const up = await uploadFile(file, "chat_attachment", "conversation", convId);
                attId = up.file.id;
              }
              await apiRequest(`/api/conversations/${convId}/messages`, {
                method: "POST",
                body: { body, attachment_file_id: attId },
              });
              await loadThread(convId);
            },
          })
        );
      }

      threadEl.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const res = await apiRequest(`/api/conversations/${convId}/simulate-call`, { method: "POST" });
          const sc = res.simulated_call;
          openModal(
            "Simulated Masked Call (Academic Demo)",
            `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${esc(sc.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${esc(sc.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${esc(sc.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${esc(sc.status)}</p>
          `
          );
          loadThread(convId);
        } catch (err) {
          showToast(err.message, "error");
        }
      });

      threadEl.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await apiRequest(`/api/conversations/${convId}/block?block=${!isBlocked}`, { method: "POST" });
          showToast(isBlocked ? "Conversation unblocked." : "Conversation blocked.", "info");
          loadConversations();
        } catch (err) {
          showToast(err.message, "error");
        }
      });

      threadEl.querySelector("#btn-report-conv").addEventListener("click", () => {
        openModal(
          "Report Conversation",
          `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `,
          (m) => {
            m.querySelector("#rep-conv-form").addEventListener("submit", async (e) => {
              e.preventDefault();
              const fd = new FormData(e.target);
              try {
                await apiRequest("/api/complaints", {
                  method: "POST",
                  body: {
                    target_type: "conversation",
                    target_id: convId,
                    reason: fd.get("reason"),
                    details: fd.get("details"),
                  },
                });
                closeModal();
                showToast("Report submitted for admin review.", "success");
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          }
        );
      });
    } catch (err) {
      threadEl.innerHTML = `<div class="alert alert-danger" style="margin:16px;">${esc(err.message)}</div>`;
    }
  };

  await loadConversations();
}
