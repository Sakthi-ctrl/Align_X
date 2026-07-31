"use client";

import React, { useState, useEffect, useRef, KeyboardEvent } from "react";
import "./ChatWidget.css";

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
  timestamp: string;
}

const INITIAL_WELCOME_MESSAGE: Message = {
  id: "welcome-1",
  role: "assistant",
  text: "Hi, thanks for stopping by AlignX ChannelOS. What can I help you with — deal registration, partner tiers, rewards, or a live demo?",
  timestamp: "Ava · Just now",
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [launcherIcon, setLauncherIcon] = useState<"logo" | "bubble">("logo");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const chatPanelRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      textareaRef.current?.focus();
    }
  }, [isOpen, messages, isLoading]);

  // Handle Escape key to close panel
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSend = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text: messageText,
      timestamp: "You · Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsLoading(true);

    try {
      const apiMessages = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();
      const replyText = data.reply || "I'm here to help with AlignX ChannelOS!";

      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: replyText,
        timestamp: "Ava · Just now",
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Failed to send message:", err);
      const errorMsg: Message = {
        id: `error-${Date.now()}`,
        role: "assistant",
        text: "Sorry, something went wrong — try again or book a demo instead.",
        timestamp: "Ava · Just now",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChipClick = (chipText: string) => {
    handleSend(chipText);
  };

  return (
    <div className="alignx-chat-widget-root">
      {/* 1. COLLAPSED LAUNCHER BUTTON */}
      {!isOpen && (
        <button
          type="button"
          className="alignx-chat-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open AlignX assistant chat"
          title="Chat with Ava · AlignX Assistant"
        >
          {launcherIcon === "logo" ? (
            <div className="alignx-launcher-logo-icon">
              <img src="/X-logo.png" alt="AlignX Logo" className="alignx-launcher-img" />
            </div>
          ) : (
            <div className="alignx-launcher-bubble-icon">
              {/* Chat bubble icon */}
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
          )}
        </button>
      )}

      {/* 2. CHAT PANEL (OPEN STATE) */}
      <div
        ref={chatPanelRef}
        className={`alignx-chat-panel ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-label="AlignX Assistant Chat Window"
        aria-hidden={!isOpen}
      >
        {/* HEADER */}
        <div className="alignx-chat-header">
          <div className="alignx-chat-header-left">
            <div className="alignx-avatar-badge">
              <img src="/X-logo.png" alt="Ava Avatar" className="alignx-avatar-img" />
              <div className="alignx-online-dot" title="Ava is online" />
            </div>
            <div className="alignx-header-title-box">
              <span className="alignx-header-name">Ava · AlignX Assistant</span>
              <span className="alignx-header-sub">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#10b981" stroke="none">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                Online · Instant Replies
              </span>
            </div>
          </div>

          <div className="alignx-chat-header-right">
            {/* Overflow menu for launcher icon choice */}
            <div className="alignx-menu-container">
              <button
                type="button"
                className="alignx-icon-btn"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Widget options"
                title="Options"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button>

              {isMenuOpen && (
                <div className="alignx-dropdown-menu">
                  <div style={{ padding: "4px 10px", fontSize: "11px", color: "#94a3b8", fontWeight: 600 }}>
                    LAUNCHER ICON STYLE
                  </div>
                  <button
                    type="button"
                    className={`alignx-dropdown-item ${launcherIcon === "logo" ? "active" : ""}`}
                    onClick={() => {
                      setLauncherIcon("logo");
                      setIsMenuOpen(false);
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="4" />
                    </svg>
                    AlignX Logo Mark
                  </button>
                  <button
                    type="button"
                    className={`alignx-dropdown-item ${launcherIcon === "bubble" ? "active" : ""}`}
                    onClick={() => {
                      setLauncherIcon("bubble");
                      setIsMenuOpen(false);
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    Chat Bubble Icon
                  </button>
                </div>
              )}
            </div>

            {/* Collapse button */}
            <button
              type="button"
              className="alignx-icon-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize chat"
              title="Minimize chat"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {/* Close button */}
            <button
              type="button"
              className="alignx-icon-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat window"
              title="Close"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* MESSAGE AREA */}
        <div className="alignx-chat-messages">
          {messages.map((msg, index) => (
            <div key={msg.id} className={`alignx-message-group ${msg.role}`}>
              <div className="alignx-message-bubble">{msg.text}</div>
              <div className="alignx-message-meta">{msg.timestamp}</div>

              {/* Show suggestion chips after the first welcome message */}
              {index === 0 && (
                <div className="alignx-quick-chips">
                  <button type="button" className="alignx-chip-btn" onClick={() => handleChipClick("How does Deal Registration work?")}>
                    ⚡ Deal Registration
                  </button>
                  <button type="button" className="alignx-chip-btn" onClick={() => handleChipClick("Explain Partner Tiers & Governance")}>
                    🏆 Partner Tiers
                  </button>
                  <button type="button" className="alignx-chip-btn" onClick={() => handleChipClick("How are Rewards & MDF managed?")}>
                    💰 Rewards & MDF
                  </button>
                  <button type="button" className="alignx-chip-btn" onClick={() => handleChipClick("I'd like to schedule a live demo")}>
                    📅 Book a Demo
                  </button>
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="alignx-message-group assistant">
              <div className="alignx-typing-bubble">
                <div className="alignx-typing-dot" />
                <div className="alignx-typing-dot" />
                <div className="alignx-typing-dot" />
              </div>
              <div className="alignx-message-meta">Ava is typing…</div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT BAR */}
        <div className="alignx-chat-input-area">
          <div className="alignx-input-wrapper">
            <textarea
              ref={textareaRef}
              className="alignx-chat-textarea"
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question…"
              aria-label="Ask a question"
            />
            <div className="alignx-input-actions">
              <button
                type="button"
                className="alignx-attachment-btn"
                title="Attach file (optional)"
                aria-label="Attach file"
                onClick={() => alert("File attachment option clicked.")}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>

              <button
                type="button"
                className={`alignx-send-btn ${input.trim() ? "active" : ""}`}
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                title="Send"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="alignx-chat-footer-bar">
            <span>Powered by AlignX ChannelOS</span>
            <button
              type="button"
              className="alignx-minimize-link"
              onClick={() => setIsOpen(false)}
            >
              Minimize
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
