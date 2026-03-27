"use client";

import { Message } from "@/lib/types";

function getDisplayText(content: Message["content"]): string {
  if (typeof content === "string") return content;
  const textBlock = content.find((b) => b.type === "text");
  return textBlock && "text" in textBlock ? textBlock.text : "";
}

function hasAttachment(content: Message["content"]): boolean {
  if (typeof content === "string") return false;
  return content.some((b) => b.type === "image" || b.type === "document");
}

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  const text = getDisplayText(message.content);
  const attachment = hasAttachment(message.content);

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-900"
        }`}
      >
        {attachment && (
          <div className="mb-2 text-xs opacity-70">
            📎 Document joint
          </div>
        )}
        {text}
      </div>
    </div>
  );
}
