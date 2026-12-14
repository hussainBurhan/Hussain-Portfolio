"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SUGGESTIONS = [
  "What has he built with RAG?",
  "Tell me about the Fiserv project",
  "Which clouds has he deployed on?",
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const isLoading = status === "submitted" || status === "streaming";
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const send = async (text: string) => {
    if (!text.trim() || isLoading) return;
    setInput("");
    await sendMessage({ text });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      <div
        role="dialog"
        aria-label="Chat about Hussain's experience"
        hidden={!isOpen}
        className="flex h-[520px] max-h-[calc(100vh-110px)] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-tile bg-tile shadow-2xl ring-1 ring-black/5"
      >
        <div className="flex items-center justify-between bg-ink px-5 py-4 text-white">
          <div>
            <p className="font-semibold">Ask about my work</p>
            <p className="text-xs text-[#9a9a94]">AI assistant · answers from my résumé</p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
            className="grid size-9 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-canvas/50 p-4" aria-live="polite">
          {messages.length === 0 && (
            <div className="space-y-2 pt-2">
              <p className="text-sm text-body">Try one of these:</p>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="block w-full rounded-2xl bg-tile px-4 py-2.5 text-left text-sm font-semibold ring-1 ring-line transition-colors hover:bg-lime"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "rounded-br-md bg-blue text-white"
                    : "rounded-bl-md bg-tile text-ink ring-1 ring-line"
                }`}
              >
                {m.parts.map((part, i) =>
                  part.type === "text" ? <span key={i}>{part.text}</span> : null,
                )}
              </div>
            </div>
          ))}

          {status === "submitted" && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-tile px-4 py-2.5 text-sm text-muted ring-1 ring-line">
                <span className="animate-pulse">Thinking…</span>
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-2xl bg-orange/10 px-4 py-2.5 text-sm text-ink">
              The assistant isn&apos;t available right now. Email me instead.
            </p>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2 border-t border-line bg-tile p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question…"
            aria-label="Your question"
            className="flex-1 rounded-full bg-canvas px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue/40"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send"
            className="grid size-10 place-items-center rounded-full bg-ink text-white transition-opacity disabled:opacity-30"
          >
            <ArrowUp className="size-4" />
          </button>
        </form>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        aria-expanded={isOpen}
        className="flex items-center gap-2 rounded-full bg-ink py-3 pl-4 pr-5 font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
      >
        {isOpen ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        {isOpen ? "Close" : "Ask about me"}
      </button>
    </div>
  );
}
