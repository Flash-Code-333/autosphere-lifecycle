import { apiRequest, state, uploadFile } from "../api.js";
import { authReturnHref, closeModal, esc, formatDate, openModal, renderEmptyState, renderStatusBadge, showToast, withSubmitLock } from "../components.js";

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

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Context-Linked Communication</span>
        <h1 class="h1" style="margin-top:10px;">Messages &amp; Simulated Masked Calling</h1>
        <p class="muted">Context-linked messaging for listings, inspections, and spare-part requests without exposing personal phone numbers.</p>
      </div>
    </div>
    <div class="chat-shell">
      <div class="card">
        <h2 class="h3">Conversations</h2>
        <div id="conv-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="conv-thread" class="card">
        <p class="muted">Select a conversation to view messages.</p>
      </div>
    </div>
  `;

  const loadConversations = async () => {
    const listEl = document.getElementById("conv-list");
    try {
      const data = await apiRequest("/api/conversations");
      if (!data.conversations.length) {
        listEl.innerHTML = `<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>`;
        return;
      }
      if (!activeConvId) activeConvId = data.conversations[0].id;
      listEl.innerHTML = data.conversations
        .map((c) => {
          const other = c.participant_a_id === state.user.id ? c.participant_b_name : c.participant_a_name;
          return `
            <button type="button" class="card conv-btn" data-id="${c.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${c.id === activeConvId ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${esc(other)}</strong>
                ${renderStatusBadge(c.status)}
              </div>
              <div class="small-text muted">${esc(c.context_type)} ${c.context_id ? `#${c.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.last_message || "")}</div>
            </button>`;
        })
        .join("");
      listEl.querySelectorAll(".conv-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeConvId = Number(btn.dataset.id);
          loadThread(activeConvId);
        });
      });
      await loadThread(activeConvId);
    } catch (err) {
      listEl.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  const loadThread = async (convId) => {
    const threadEl = document.getElementById("conv-thread");
    threadEl.innerHTML = `<div class="spinner"></div>`;
    try {
      const data = await apiRequest(`/api/conversations/${convId}`);
      const c = data.conversation;
      const other = c.participant_a_id === state.user.id ? c.participant_b : c.participant_a;
      const isBlocked = c.status === "blocked";

      threadEl.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${esc(other ? other.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${esc(c.context_type)} ${c.context_id ? `#${c.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${isBlocked ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${isBlocked ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${data.messages
            .map((m) => {
              const cls = m.is_simulated_call_event ? "call-event" : m.sender_id === state.user.id ? "mine" : "";
              return `
              <div class="msg-bubble ${cls}">
                <div class="small-text muted"><strong>${esc(m.sender_name)}</strong> • ${formatDate(m.created_at)}</div>
                <div>${esc(m.body)}</div>
                ${m.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${esc(m.attachment_url)}" target="_blank">📎 ${esc(m.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`;
            })
            .join("") || `<p class="small-text muted">No messages yet.</p>`}
        </div>

        ${isBlocked ? `<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>` : `
          <form id="msg-send-form" class="stack" style="margin-top:12px;">
            <div class="msg-compose-row">
              <input id="msg-body" name="body" required class="msg-compose-text" aria-label="Message text" placeholder="Type a message..." />
              <input id="msg-file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="msg-compose-file" aria-label="Attach image or PDF" />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </div>
          </form>`}
      `;

      const form = threadEl.querySelector("#msg-send-form");
      if (form) {
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          await withSubmitLock(form, async () => {
            const body = threadEl.querySelector("#msg-body").value;
            const fileInput = threadEl.querySelector("#msg-file");
            try {
              let attId = null;
              if (fileInput.files && fileInput.files[0]) {
                const up = await uploadFile(fileInput.files[0], "chat_attachment", "conversation", convId);
                attId = up.file.id;
              }
              await apiRequest(`/api/conversations/${convId}/messages`, {
                method: "POST",
                body: { body, attachment_file_id: attId },
              });
              loadThread(convId);
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      }

      threadEl.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const res = await apiRequest(`/api/conversations/${convId}/simulate-call`, { method: "POST" });
          const sc = res.simulated_call;
          openModal("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${esc(sc.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${esc(sc.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${esc(sc.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${esc(sc.status)}</p>
          `);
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
        openModal("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (m) => {
          m.querySelector("#rep-conv-form").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            try {
              await apiRequest("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: convId, reason: fd.get("reason"), details: fd.get("details") },
              });
              closeModal();
              showToast("Report submitted for admin review.", "success");
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      });
    } catch (err) {
      threadEl.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  await loadConversations();
}
