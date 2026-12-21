"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { api } from "@/lib/api";
import { t } from "@/lib/i18n";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [chat, setChat] = useState([]);
  const [busy, setBusy] = useState(false);

  async function send(e) {
    e.preventDefault();
    const message = text.trim();
    if (!message || busy) return;
    setText(""); setBusy(true);
    setChat((c) => [...c, { me: true, text: message }]);
    let reply;
    try { reply = (await api("/chat", { method: "POST", body: { message } })).reply; }
    catch (err) { reply = err.message; }
    setChat((c) => [...c, { text: reply }]);
    setBusy(false);
  }

  return (
    <div className="no-print fixed bottom-4 left-4 z-50">
      {open && (
        <div className="mb-2 w-80 max-w-[calc(100vw-2rem)] rounded-box border border-base-300 bg-base-100 p-3 shadow-lg">
          <div className="h-64 space-y-2 overflow-y-auto text-sm">
            {chat.map((m, i) => <div key={i} className={`chat ${m.me ? "chat-end" : "chat-start"}`}><div className="chat-bubble whitespace-pre-wrap">{m.text}</div></div>)}
            {busy && <span className="loading loading-dots" />}
          </div>
          <form onSubmit={send} className="mt-2 flex gap-2">
            <input className="input input-sm flex-1" value={text} onChange={(e) => setText(e.target.value)} placeholder={t("Ask about products")} />
            <button className="btn btn-brand btn-sm" disabled={busy}>{t("Send")}</button>
          </form>
        </div>
      )}
      <button className="btn btn-circle btn-primary" aria-label={t("Shop assistant")} onClick={() => setOpen(!open)}><MessageCircle size={20} /></button>
    </div>
  );
}
