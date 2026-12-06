import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const DEFAULT_MESSAGES = {
  "kathmandu-animal-rescue": [
    { from: "shelter", text: "Hi! Thanks for your interest in our pets. Happy to answer any questions.", time: "Yesterday" }
  ]
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON("padopt_user", null));
  const [savedIds, setSavedIds] = useState(() => loadJSON("padopt_saved", []));
  const [messages, setMessages] = useState(() => loadJSON("padopt_messages", DEFAULT_MESSAGES));

  useEffect(() => {
    localStorage.setItem("padopt_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("padopt_saved", JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem("padopt_messages", JSON.stringify(messages));
  }, [messages]);

  function login(userInfo) {
    setUser(userInfo);
  }

  function logout() {
    setUser(null);
  }

  function isSaved(petId) {
    return savedIds.includes(petId);
  }

  function toggleSaved(petId) {
    setSavedIds(prev => (prev.includes(petId) ? prev.filter(id => id !== petId) : [...prev, petId]));
  }

  function getConversation(shelterId) {
    return messages[shelterId] || [];
  }

  function sendMessage(shelterId, text, petName) {
    setMessages(prev => {
      const thread = prev[shelterId] || [];
      const userMsg = { from: "user", text, time: "Just now" };
      const autoReply = {
        from: "shelter",
        text: petName
          ? `Thanks for reaching out about ${petName}! A team member will follow up with you shortly.`
          : "Thanks for your message! A team member will follow up with you shortly.",
        time: "Just now"
      };
      return { ...prev, [shelterId]: [...thread, userMsg, autoReply] };
    });
  }

  const value = {
    user,
    login,
    logout,
    savedIds,
    isSaved,
    toggleSaved,
    messages,
    getConversation,
    sendMessage
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
