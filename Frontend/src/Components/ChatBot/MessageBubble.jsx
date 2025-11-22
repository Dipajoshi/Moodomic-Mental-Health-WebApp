import { UserCircle, Bot } from "lucide-react";

export default function MessageBubble({ role, text, timestamp }) {
  const isUser = role === "user";
  const AvatarIcon = isUser ? UserCircle : Bot;

  return (
    <div className={`flex items-start gap-2 ${isUser ? "flex-row-reverse" : ""}`}>
      <div className="w-8 h-8 flex justify-center items-center rounded-full bg-gray-200">
        <AvatarIcon className="w-6 h-6 text-gray-600" />
      </div>
      <div className={`space-y-1 max-w-[70%] ${isUser ? "text-right" : "text-left"}`}>
        <div
          className={`px-4 py-2 rounded-xl text-sm shadow-md whitespace-pre-wrap
          ${isUser ? "bg-blue-500 text-white" : "bg-white border border-gray-200 text-gray-800"}`}
        >
          {text}
        </div>
        <div className="text-xs text-gray-400">{timestamp}</div>
      </div>
    </div>
  );
}
