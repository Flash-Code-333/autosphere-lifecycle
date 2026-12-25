import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Attachment01Icon, Cancel01Icon, SentIcon } from "@hugeicons/core-free-icons";
import "./GhostComplete.css";

export default function GhostComplete({
  defaultValue = "",
  placeholder = "Type a message...",
  disabled = false,
  allowAttachment = true,
  onSend,
  onError,
}) {
  const [text, setText] = useState(defaultValue);
  const [selectedFile, setSelectedFile] = useState(null);
  const [sending, setSending] = useState(false);
  const textareaRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    setText(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [text]);

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed || disabled || sending || !onSend) return;
    setSending(true);
    try {
      await onSend(trimmed, selectedFile);
      setText("");
      setSelectedFile(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      onError?.(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="ai-chat-input" role="region" aria-label="Message composer">
      <textarea
        ref={textareaRef}
        className="ai-chat-input__textarea"
        rows={1}
        value={text}
        disabled={disabled || sending}
        placeholder={placeholder}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
      />

      <div className="ai-chat-input__footer">
        <div className="ai-chat-input__left">
          {allowAttachment && (
            <>
              <input
                ref={fileRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                style={{ display: "none" }}
                disabled={disabled || sending}
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              />
              <button
                type="button"
                className="ai-chat-input__icon-btn"
                disabled={disabled || sending}
                onClick={() => fileRef.current?.click()}
              >
                <HugeiconsIcon icon={Attachment01Icon} size={14} strokeWidth={1.9} />
                <span>{selectedFile ? "Change" : "Attach"}</span>
              </button>
              {selectedFile && (
                <>
                  <span className="ai-chat-input__file" title={selectedFile.name}>
                    {selectedFile.name}
                  </span>
                  <button
                    type="button"
                    className="ai-chat-input__icon-btn"
                    onClick={() => {
                      setSelectedFile(null);
                      if (fileRef.current) fileRef.current.value = "";
                    }}
                    aria-label="Remove attachment"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} />
                  </button>
                </>
              )}
            </>
          )}
        </div>

        <div className="ai-chat-input__right">
          <span className="ai-chat-input__hint">Enter to send · Shift+Enter for new line</span>
          <button
            type="button"
            className="ai-chat-input__send"
            disabled={disabled || sending || !text.trim()}
            onClick={handleSend}
          >
            <span>{sending ? "Sending..." : "Send"}</span>
            <HugeiconsIcon icon={SentIcon} size={14} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
