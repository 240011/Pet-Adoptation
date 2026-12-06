import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import { useApp } from "../context/AppContext.jsx";
import { petImgFallback } from "../petImages.js";
import DashboardLayout from "../components/DashboardLayout.jsx";

export default function Messages() {
  const [searchParams] = useSearchParams();
  const { getConversation, sendMessage } = useApp();
  const [shelters, setShelters] = useState([]);
  const [activeId, setActiveId] = useState(searchParams.get("shelter") || null);
  const [draft, setDraft] = useState("");
  const petName = searchParams.get("pet") || "";
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getShelters().then(data => {
      setShelters(data.shelters);
      if (!activeId && data.shelters.length > 0) setActiveId(data.shelters[0].id);
      setLoading(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const active = shelters.find(s => s.id === activeId);
  const conversation = useMemo(() => (activeId ? getConversation(activeId) : []), [activeId, getConversation]);

  function handleSend(e) {
    e.preventDefault();
    if (!draft.trim() || !activeId) return;
    sendMessage(activeId, draft.trim(), petName);
    setDraft("");
  }

  return (
    <DashboardLayout>
      <header style={{ marginBottom: "var(--space-6)" }}>
        <h2>Messages</h2>
        <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Communicate with shelters about pets you're interested in.</p>
      </header>

      <div className="messages-shell" role="region" aria-label="Messages">
        {/* CONVERSATION LIST - Left sidebar */}
        <aside className="msg-list" aria-label="Conversations">
          {loading ? (
            <div style={{ padding: "var(--space-4)" }}>
              {[1, 2, 3].map(i => (
                <div key={i} className="loading-skeleton" style={{ height: 72, borderRadius: "var(--radius-lg)", marginBottom: "var(--space-2)" }} />
              ))}
            </div>
          ) : shelters.length === 0 ? (
            <div style={{ padding: "var(--space-8)", textAlign: "center", color: "var(--color-stone)" }}>
              <p>No conversations yet.</p>
              <p style={{ fontSize: "var(--text-sm)", marginTop: "var(--space-2)" }}>Start by contacting a shelter from a pet's profile.</p>
            </div>
          ) : (
            shelters.map(s => (
              <button
                key={s.id}
                className={`msg-list-item${s.id === activeId ? " active" : ""}`}
                onClick={() => setActiveId(s.id)}
                aria-pressed={s.id === activeId}
              >
                <img src={s.logo} onError={petImgFallback("Dog")} alt="" aria-hidden="true" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="msg-name" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                  <div className="msg-preview">{s.location}</div>
                </div>
              </button>
            ))
          )}
        </aside>

        {/* MESSAGE WINDOW - Right panel */}
        <div className="msg-window">
          {active ? (
            <>
              <header className="msg-window-head">
                Conversation with {active.name}{petName && <span> about {petName}</span>}
              </header>
              <div className="msg-thread" role="log" aria-label="Conversation" aria-live="polite">
                {conversation.length === 0 && (
                  <div style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", textAlign: "center", marginTop: "var(--space-8)" }}>
                    Say hello — shelters usually reply within a day.
                  </div>
                )}
                {conversation.map((m, i) => (
                  <div key={i} className={`bubble ${m.from}`}>
                    <div>{m.text}</div>
                    <div className="bubble-time">{m.time}</div>
                  </div>
                ))}
              </div>
              <form className="msg-input-row" onSubmit={handleSend}>
                <input
                  type="text"
                  placeholder={`Message ${active.name}…`}
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  aria-label={`Message ${active.name}`}
                />
                <button className="btn btn-primary btn-sm" type="submit" disabled={!draft.trim()}>Send</button>
              </form>
            </>
          ) : (
            <div style={{ padding: "var(--space-10)", color: "var(--color-stone)", textAlign: "center" }}>
              {loading ? (
                <div className="loading-skeleton" style={{ width: 200, height: 200, borderRadius: "50%", margin: "0 auto var(--space-4)" }} />
              ) : (
                <>
                  <p style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>Select a conversation</p>
                  <p style={{ fontSize: "var(--text-sm)" }}>Choose a shelter from the list to start messaging.</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}