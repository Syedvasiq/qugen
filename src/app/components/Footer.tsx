"use client";

import { useState, useRef, useEffect } from "react";

const sitemapLinks = ["Perspectives", "Shared Journey", "Our Products", "Community", "Careers"];
const eventLinks = ["QUGEN Annual Forum", "QUGEN Innovation Day", "Healthcare Summit", "QUGEN Healthcare Forum", "Pharma Webinar Series", "Disease Awareness Events"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: "user" | "bot"; text: string }[]>([
    { from: "bot", text: "Hi! Welcome to QUGEN Research Science. How can we help you today?" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { from: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, {
        from: "bot",
        text: "Thank you for reaching out! Our team will get back to you shortly. For urgent inquiries please email us at info@qugen.com",
      }]);
    }, 800);
  };

  return (
    <>
      {/* ── Newsletter bar ── */}
      <div style={{ background: "#0f1f5c", padding: "36px 0" }}>
        <div style={{ width: "min(1275px, calc(100% - 48px))", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "40px", flexWrap: "wrap" }}>
          <div>
            <strong style={{ display: "block", fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>Subscribe to QUGEN Updates</strong>
            <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.75)" }}>Receive our newsletter and information on upcoming pharma events.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setEmail(""); }} style={{ display: "flex", width: "420px", maxWidth: "100%", flexShrink: 0 }}>
            <input
              type="email" placeholder="Your Email" value={email} required
              onChange={e => setEmail(e.target.value)}
              style={{ flex: 1, padding: "0 18px", height: "48px", border: "none", borderRadius: "4px 0 0 4px", fontSize: "14px", color: "#333", outline: "none" }}
            />
            <button type="submit" style={{ height: "48px", padding: "0 24px", background: "#1a56db", color: "#fff", fontSize: "13px", fontWeight: 700, letterSpacing: "1px", border: "none", borderRadius: "0 4px 4px 0", cursor: "pointer", whiteSpace: "nowrap" }}>
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      {/* ── Main footer ── */}
      <footer style={{ background: "#0a0f1e", padding: "56px 0 0" }}>
        <div style={{ width: "min(1275px, calc(100% - 48px))", margin: "0 auto", paddingBottom: "48px" }}>

          {/* 4-col grid using flex */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1.5fr 1.5fr", gap: "48px" }}
            className="ft-grid-responsive">
            <style>{`
              @media (max-width: 900px) { .ft-grid-responsive { grid-template-columns: 1fr 1fr !important; gap: 32px !important; } }
              @media (max-width: 560px) { .ft-grid-responsive { grid-template-columns: 1fr !important; } }
            `}</style>

            {/* Col 1: Brand */}
            <div>
              <div style={{ fontSize: "30px", fontWeight: 900, color: "#fff", letterSpacing: "-1px", marginBottom: "20px" }}>QUGEN</div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff", marginBottom: "14px" }}>About QUGEN</div>
              <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
                QUGEN Research Science is a leading Indian pharmaceutical manufacturer dedicated to delivering high-quality, affordable medicines to patients across India and the world.
              </p>
            </div>

            {/* Col 2: Sitemap */}
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>Sitemap</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {sitemapLinks.map(l => (
                  <a key={l} href="#" style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.7)", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#ed1117")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>{l}</a>
                ))}
              </div>
            </div>

            {/* Col 3: Events */}
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>Events</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {eventLinks.map(l => (
                  <a key={l} href="#" style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.7)", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#ed1117")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>{l}</a>
                ))}
              </div>
            </div>

            {/* Col 4: Contact */}
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>Contact</div>
              <p style={{ margin: "0 0 12px", fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
                Please reach out with any business inquiries.
              </p>
              <a href="mailto:info@qugen.com" style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", textDecoration: "none" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#ed1117")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>info@qugen.com</a>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "20px", display: "flex", alignItems: "center", flexWrap: "wrap", gap: "16px", fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>
            <span>© 2026 QUGEN Research Science. All Rights Reserved.</span>
            <a href="#" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}>Privacy Policy</a>
            <div style={{ marginLeft: "auto", display: "flex", gap: "18px", alignItems: "center" }}>
              {/* X */}
              <a href="#" aria-label="X" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", display: "flex" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.859L2.25 2.25h6.929l4.258 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
              </a>
              {/* YouTube */}
              <a href="#" aria-label="YouTube" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", display: "flex" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              {/* LinkedIn */}
              <a href="#" aria-label="LinkedIn" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", display: "flex" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Floating chat button ── */}
      <button onClick={() => setChatOpen(o => !o)} aria-label="Chat"
        style={{ position: "fixed", bottom: "28px", right: "28px", zIndex: 1000, width: "56px", height: "56px", borderRadius: "50%", background: "#ed1117", color: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(237,17,23,0.4)" }}>
        {chatOpen
          ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="22" height="22"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          : <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>
        }
      </button>

      {/* ── Chat window ── */}
      {chatOpen && (
        <div style={{ position: "fixed", bottom: "96px", right: "28px", zIndex: 999, width: "340px", maxHeight: "480px", background: "#fff", borderRadius: "16px", boxShadow: "0 8px 40px rgba(0,0,0,0.18)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Header */}
          <div style={{ background: "#ed1117", padding: "16px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", color: "#fff", fontSize: "16px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>Q</div>
              <div>
                <strong style={{ display: "block", fontSize: "14px", color: "#fff" }}>QUGEN Support</strong>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.8)" }}>Typically replies instantly</span>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.8)", fontSize: "18px", cursor: "pointer", lineHeight: 1, padding: "4px" }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", background: "#f8f9fa" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ maxWidth: "85%", alignSelf: m.from === "bot" ? "flex-start" : "flex-end" }}>
                <p style={{ margin: 0, padding: "10px 14px", borderRadius: m.from === "bot" ? "12px 12px 12px 4px" : "12px 12px 4px 12px", fontSize: "13px", lineHeight: 1.5, background: m.from === "bot" ? "#fff" : "#ed1117", color: m.from === "bot" ? "#222" : "#fff", border: m.from === "bot" ? "1px solid #e5e7eb" : "none" }}>
                  {m.text}
                </p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} style={{ display: "flex", alignItems: "center", padding: "12px 14px", borderTop: "1px solid #e5e7eb", background: "#fff", gap: "8px" }}>
            <input
              type="text" placeholder="Type a message..." value={input}
              onChange={e => setInput(e.target.value)}
              style={{ flex: 1, border: "1px solid #e5e7eb", borderRadius: "20px", padding: "8px 16px", fontSize: "13px", outline: "none" }}
            />
            <button type="submit" style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ed1117", color: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
