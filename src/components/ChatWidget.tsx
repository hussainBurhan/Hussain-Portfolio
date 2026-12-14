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
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  const send = async (text: string) => {
    if (!text.trim() || isLoading) return;
    setInput("");
    await sendMessage({ text });
  };

  return (
    <div className="fixed bottom-3 right-3 z-50 flex flex-col items-end gap-3">
      <div
        role="dialog"
        aria-label="Chat about Hussain's experience"
        hidden={!isOpen}
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
        className="flex h-[540px] max-h-[calc(100dvh-96px)] w-[min(400px,calc(100vw-24px))] flex-col overflow-hidden bg-paper shadow-2xl ring-1 ring-ink/10"
      >
        <div className="flex items-center justify-between bg-blue px-5 py-5 text-white">
          <div>
            <p className="display tracking-normal text-[32px]">Ask about my work</p>
            <p className="mt-3 text-xs">AI assistant · answers from my résumé</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close chat"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-sun text-ink transition-colors hover:bg-white"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto scroll-smooth p-4" aria-live="polite">
          {messages.length === 0 && (
            <div className="space-y-2 pt-2">
              <p className="text-sm text-body">Try one of these:</p>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="block w-full bg-card px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-sun"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] whitespace-pre-wrap px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-blue text-white"
                    : "bg-card text-ink"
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
              <div className="bg-card px-4 py-2.5 text-sm text-body">
                <span className="animate-pulse">Thinking…</span>
              </div>
            </div>
          )}

          {error && (
            <p className="border-l-4 border-ink bg-card px-4 py-2.5 text-sm text-ink">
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
          className="flex gap-2 border-t border-card p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question…"
            aria-label="Your question"
            className="min-w-0 flex-1 bg-card px-4 py-2.5 text-base placeholder:text-body sm:text-sm"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-sun text-ink transition-colors disabled:bg-card disabled:text-body"
          >
            <ArrowUp className="size-4" />
          </button>
        </form>
      </div>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close chat" : "Ask the AI assistant about me"}
        title={isOpen ? undefined : "Ask about me"}
        className="grid size-12 place-items-center rounded-full bg-ink md:size-14 text-sun shadow-lg transition-colors hover:bg-sun hover:text-ink"
      >
        {isOpen ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  );
}
