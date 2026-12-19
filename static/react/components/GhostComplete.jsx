import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowTurnBackwardIcon,
  Attachment01Icon,
  Cancel01Icon,
  SentIcon,
  SparklesIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import "./GhostComplete.css";

const LOCAL_SUGGESTIONS = [
  "Hi, is this motorcycle still available for inspection?",
  "Could you share the latest service history and RC document status?",
  "Can we schedule a Pre-Purchase Inspection (PPI) this week?",
  "Thank you for the update! Let me review the details and get back to you.",
  "What is your best price considering the current odometer and condition?",
  "Please confirm the part OEM number and estimated delivery timeline.",
];

function computeLocalSuggestion(draft) {
  if (!draft || !draft.trim()) return "";
  const lower = draft.toLowerCase();
  const match = LOCAL_SUGGESTIONS.find(
    (s) => s.toLowerCase().startsWith(lower) && s.length > draft.length
  );
  if (match) {
    return match.slice(draft.length);
  }
  return "";
}

export default function GhostComplete({
  recipientName = "Participant",
  contextLabel = "",
  placeholder = "Type a message...",
  disabled = false,
  onSend,
}) {
  const [draft, setDraft] = useState("");
  const [dismissedFor, setDismissedFor] = useState(null);
  const [undoStack, setUndoStack] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  const ghostSuffix = useMemo(() => {
    if (disabled || sending) return "";
    if (dismissedFor === draft) return "";
    return computeLocalSuggestion(draft);
  }, [draft, dismissedFor, disabled, sending]);

  const acceptFullSuggestion = () => {
    if (!ghostSuffix) return;
    setUndoStack((prev) => [...prev, draft]);
    setDraft(draft + ghostSuffix);
    setDismissedFor(null);
    textareaRef.current?.focus();
  };

  const acceptNextWord = () => {
    if (!ghostSuffix) return;
    const match = ghostSuffix.match(/^\s*\S+/);
    const chunk = match ? match[0] : ghostSuffix;
    setUndoStack((prev) => [...prev, draft]);
    setDraft(draft + chunk);
    setDismissedFor(null);
    textareaRef.current?.focus();
  };

  const dismissSuggestion = () => {
    if (!ghostSuffix) return;
    setDismissedFor(draft);
  };

  const handleUndo = () => {
    if (!undoStack.length) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setDraft(prev);
    setDismissedFor(null);
    textareaRef.current?.focus();
  };

  const handleSend = async () => {
    const trimmed = draft.trim();
    if (!trimmed || sending || disabled || !onSend) return;
    setSending(true);
    setError("");
    try {
      await onSend(trimmed, selectedFile);
      setDraft("");
      setUndoStack([]);
      setDismissedFor(null);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setError(err?.message || "Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSend();
      return;
    }
    if (e.key === "Tab" && ghostSuffix) {
      e.preventDefault();
      acceptFullSuggestion();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "ArrowRight" && ghostSuffix) {
      e.preventDefault();
      acceptNextWord();
      return;
    }
    if (e.key === "Escape" && ghostSuffix) {
      e.preventDefault();
      dismissSuggestion();
    }
  };

  return (
    <div className="ghost-complete" role="region" aria-label="Message composer">
      <div className="ghost-complete__bar">
        <div className="ghost-complete__recipient">
          <span>To:</span>
          <strong>{recipientName}</strong>
        </div>
        {contextLabel && <span className="ghost-complete__ctx">{contextLabel}</span>}
      </div>

      <div className="ghost-complete__stage">
        <div className="ghost-complete__mirror" aria-hidden="true">
          <span className="ghost-complete__typed">{draft}</span>
          {ghostSuffix && <span className="ghost-complete__ghost">{ghostSuffix}</span>}
        </div>
        <textarea
          ref={textareaRef}
          className="ghost-complete__textarea"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            if (error) setError("");
            if (dismissedFor !== null && e.target.value !== dismissedFor) {
              setDismissedFor(null);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled || sending}
          rows={3}
          aria-label="Message text"
        />
      </div>

      <AnimatePresence>
        {(ghostSuffix || undoStack.length > 0) && (
          <motion.div
            className="ghost-complete__suggestion-bar"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
          >
            <span className="ghost-complete__hint">
              <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={1.8} />
              {ghostSuffix ? (
                <>
                  <span>Suggestion:</span>
                  <kbd>Tab</kbd>
                  <span>to accept</span>
                </>
              ) : (
                <span>Completion applied</span>
              )}
            </span>
            <div className="ghost-complete__chip-actions">
              {ghostSuffix && (
                <>
                  <button
                    type="button"
                    className="ghost-complete__chip"
                    onClick={acceptFullSuggestion}
                    disabled={sending || disabled}
                  >
                    <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.2} />
                    <span>Accept</span>
                  </button>
                  <button
                    type="button"
                    className="ghost-complete__chip"
                    onClick={acceptNextWord}
                    disabled={sending || disabled}
                  >
                    <span>+1 Word</span>
                  </button>
                  <button
                    type="button"
                    className="ghost-complete__chip"
                    onClick={dismissSuggestion}
                    disabled={sending || disabled}
                    aria-label="Dismiss suggestion"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} />
                    <span>Dismiss</span>
                  </button>
                </>
              )}
              {undoStack.length > 0 && (
                <button
                  type="button"
                  className="ghost-complete__chip"
                  onClick={handleUndo}
                  disabled={sending || disabled}
                >
                  <HugeiconsIcon icon={ArrowTurnBackwardIcon} size={12} strokeWidth={2} />
                  <span>Undo</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="ghost-complete__error" role="alert">
          {error}
        </div>
      )}

      <div className="ghost-complete__footer">
        <div className="ghost-complete__attach">
          <input
            ref={fileInputRef}
            id="ghost-complete-file"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            style={{ display: "none" }}
            disabled={disabled || sending}
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          />
          <button
            type="button"
            className="ghost-complete__file-btn"
            disabled={disabled || sending}
            onClick={() => fileInputRef.current?.click()}
          >
            <HugeiconsIcon icon={Attachment01Icon} size={14} strokeWidth={1.8} />
            <span>{selectedFile ? "Change file" : "Attach"}</span>
          </button>
          {selectedFile && (
            <>
              <span className="ghost-complete__file-name" title={selectedFile.name}>
                {selectedFile.name}
              </span>
              <button
                type="button"
                className="ghost-complete__chip"
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                aria-label="Remove attachment"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} />
              </button>
            </>
          )}
        </div>

        <div className="ghost-complete__send-group">
          <span className="ghost-complete__shortcut">Ctrl/⌘ + Enter</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={disabled || sending || !draft.trim()}
            onClick={handleSend}
          >
            <HugeiconsIcon icon={SentIcon} size={14} strokeWidth={2} />
            <span>{sending ? "Sending..." : "Send"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
