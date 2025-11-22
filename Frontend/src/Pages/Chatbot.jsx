import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import Header from "../Components/Header";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || loading) return;
    const userMessage = { role: "user", content: input, timestamp: formatTime() };
    const updatedHistory = [...messages, userMessage];
    setMessages(updatedHistory);
    setInput("");
    setLoading(true);
    sendChatRequest(updatedHistory, input);
  };

  const sendChatRequest = async (history, question) => {
    try {
      const res = await axios.post("http://localhost:8000/ask", { question, history });
      const botMessage = {
        role: "assistant",
        content: res.data.response || "No response",
        timestamp: formatTime(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Error: Could not reach chatbot.", timestamp: formatTime() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = () => {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      {/* Chat Container */}
      <div className="flex flex-col max-w-7xl mx-auto flex-1 w-full border rounded-lg shadow-lg bg-white">
        {/* Chat Title */}
        <div className="bg-blue-600 text-white p-4 font-semibold text-lg rounded-t-lg sticky top-0 z-10">
          Moodomic Assistant
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return (
              <div key={idx} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[75%] p-3 rounded-2xl shadow ${
                    isUser
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-gray-200 text-gray-900 rounded-bl-none"
                  }`}
                >
                  <p>{msg.content}</p>
                  <div
                    className={`text-xs mt-1 ${
                      isUser ? "text-blue-100" : "text-gray-500"
                    } text-right`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}
          {loading && (
            <div className="italic text-gray-500 text-sm">Typing...</div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="flex items-center p-4 border-t bg-gray-100 rounded-b-lg sticky bottom-0">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2 disabled:opacity-50 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
