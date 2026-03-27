"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Message, ContentBlock } from "@/lib/types";
import { loadMessages, saveMessages, clearMessages } from "@/lib/storage";
import { fileToBlocks } from "@/lib/fileToBlocks";
import MessageBubble from "./MessageBubble";
import FileUpload from "./FileUpload";

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [pendingFile, setPendingFile] = useState<{
    blocks: ContentBlock[];
    fileName: string;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const dragCounterRef = useRef(0);

  useEffect(() => {
    setMessages(loadMessages());
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(
    async (userMessage: Message) => {
      const newMessages = [...messages, userMessage];
      setMessages(newMessages);
      saveMessages(newMessages);
      setInput("");
      setPendingFile(null);
      setIsStreaming(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: newMessages }),
        });

        if (!res.ok) throw new Error(`Erreur ${res.status}`);

        const reader = res.body?.getReader();
        if (!reader) throw new Error("Pas de stream");

        const decoder = new TextDecoder();
        let assistantText = "";
        const withAssistant = [
          ...newMessages,
          { role: "assistant" as const, content: "" },
        ];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6);
            if (data === "[DONE]") break;

            try {
              assistantText += JSON.parse(data);
              const updated = [...withAssistant];
              updated[updated.length - 1] = {
                role: "assistant",
                content: assistantText,
              };
              setMessages(updated);
            } catch {
              // skip malformed chunks
            }
          }
        }

        const finalMessages = [
          ...newMessages,
          { role: "assistant" as const, content: assistantText },
        ];
        setMessages(finalMessages);
        saveMessages(finalMessages);
      } catch (err) {
        console.error(err);
        const errorMessages = [
          ...newMessages,
          {
            role: "assistant" as const,
            content:
              "Désolé, une erreur est survenue. Réessayez dans quelques instants.",
          },
        ];
        setMessages(errorMessages);
        saveMessages(errorMessages);
      } finally {
        setIsStreaming(false);
      }
    },
    [messages]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text && !pendingFile) return;

    let content: Message["content"];
    if (pendingFile) {
      const blocks: ContentBlock[] = [
        ...pendingFile.blocks,
        { type: "text", text: text || `Analyse ce document : ${pendingFile.fileName}` },
      ];
      content = blocks;
    } else {
      content = text;
    }

    sendMessage({ role: "user", content });
  };

  const handleReset = () => {
    clearMessages();
    setMessages([]);
    setPendingFile(null);
  };

  const handleFileSelected = useCallback(
    (blocks: ContentBlock[], fileName: string) => {
      setPendingFile({ blocks, fileName });
      setIsDragging(false);
    },
    []
  );

  return (
    <div
      className="flex flex-col h-full relative"
      onDragEnter={(e) => {
        e.preventDefault();
        dragCounterRef.current++;
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        dragCounterRef.current--;
        if (dragCounterRef.current === 0) setIsDragging(false);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={async (e) => {
        e.preventDefault();
        dragCounterRef.current = 0;
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) {
          const result = await fileToBlocks(file);
          if (result) setPendingFile(result);
        }
      }}
    >
      {/* Drop overlay */}
      {isDragging && (
        <div className="absolute inset-0 z-50 bg-blue-50/90 border-2 border-dashed border-blue-400 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <p className="text-4xl mb-2">📄</p>
            <p className="text-lg font-medium text-blue-600">
              Déposez votre document ici
            </p>
            <p className="text-sm text-blue-400">PDF, JPEG, PNG</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <h1 className="text-lg font-semibold text-gray-900">FiscAmi</h1>
        <button
          onClick={handleReset}
          className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer"
        >
          Nouvelle session
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            <p className="text-2xl mb-2">FiscAmi</p>
            <p className="text-sm mb-4">
              Envoyez un message ou un document fiscal pour commencer.
            </p>
            <p className="text-xs text-gray-300">
              Glissez-déposez un fichier ou cliquez sur 📎 en bas à gauche
            </p>
          </div>
        )}
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Pending file indicator */}
      {pendingFile && (
        <div className="mx-4 mb-1 px-3 py-1.5 bg-blue-50 rounded-lg text-sm text-blue-700 flex items-center justify-between">
          <span>📎 {pendingFile.fileName}</span>
          <button
            onClick={() => setPendingFile(null)}
            className="text-blue-400 hover:text-blue-600 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-gray-200 px-4 py-3 flex items-end gap-2"
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Posez votre question ou décrivez votre situation..."
          rows={1}
          className="flex-1 resize-none rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
          disabled={isStreaming}
        />
        <FileUpload
          onFileSelected={handleFileSelected}
          disabled={isStreaming}
        />
        <button
          type="submit"
          disabled={isStreaming || (!input.trim() && !pendingFile)}
          className="bg-blue-600 text-white rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isStreaming ? "..." : "Envoyer"}
        </button>
      </form>
    </div>
  );
}
