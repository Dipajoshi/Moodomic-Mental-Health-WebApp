import { useState, useEffect, useRef } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble";
import { BACKEND_BASE_URL } from '../../utils/config';

export default function Chat({ mood, clearSignal }) {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [fade, setFade] = useState(true); // NEW
  const messagesEndRef = useRef(null);
  const token = localStorage.getItem("token");

  // Quick messages for instant queries
  const quickMessages = {
    "I need someone to talk to": "I feel like I need someone to talk to.",
    "🌙 I can't sleep": "I can't sleep at night and it's affecting my mood.",
    "🙏 I need a calming tip": "Can you give me a calming breathing tip?",
    "📞 Helpline": "Can you give me the toll-free helpline number of police, ambulance, hospital, and mental health assistant hospitals in Nepal?"
  };

  // Scrolls the chat to the bottom whenever new messages are added or typing occurs
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat, typing]);

  // 🌟 Listen for clearSignal changes to reset chat
  useEffect(() => {
    if (clearSignal > 0) {
      setFade(false); // First fade-out
      setTimeout(() => {
        setChat([]);  // Clear chat messages
        setFade(true); // Then fade-in
      }, 300); // 300ms animation duration
    }
  }, [clearSignal]);

  // Send message to assistant and get response
  const sendMessage = async (text) => {
    const updatedChat = [
      ...chat,
      { role: "user", text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ];
    setChat(updatedChat);
    setInput("");
    setTyping(true);

    const prompt = updatedChat
      .map((m) =>
        m.role === "user"
          ? `User (feeling ${mood}): ${m.text}`
          : `Assistant: ${m.text}`
      )
      .join("\n");

    // Refined Prompt for Mental Health Assistant
    const refinedPrompt = `
    You are a compassionate mental health assistant. Your responses should always be empathetic, validating, and encouraging.

    - Always acknowledge and validate the user's feelings, offering supportive and understanding replies.
    - Do NOT provide medical, legal, coding, or math advice. If asked, gently explain your limitations and recommend seeking help from a qualified professional.
    - When appropriate, provide toll-free numbers for police, ambulance, hospitals, and mental health support in Nepal.
    - Focus on emotional well-being, encouragement, and validation of the user's experiences.
    - Ensure every response is kind, safe, and promotes emotional support.

    Here’s the conversation so far:
      ${prompt}
    `;

    try {
      const res = await axios.post(`${BACKEND_BASE_URL}/api/ai/geminiChat`, { prompt: refinedPrompt }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Clean up the response to remove markdown or unwanted symbols like '**'
      const cleanedText = res.data.reply.replace(/\*\*(.*?)\*\*/g, "$1");

      setChat([
        ...updatedChat,
        {
          role: "assistant",
          text: cleanedText, // Use cleaned text here
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (error) {
      console.error("Error fetching Gemini response:", error);
      setChat([
        ...updatedChat,
        {
          role: "assistant",
          text: "Sorry, I couldn't respond. Please try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  // Handle sending message on Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && input.trim()) {
      sendMessage(input.trim());
    }
  };

  // Handle clicking quick message buttons
  const handleQuickMessageClick = async (message) => {
    setTyping(true);

    const refinedPrompt = `
      You are a mental health assistant. Respond with empathy, validation, and encouragement.
      - Always acknowledge the user's feelings and provide supportive, validating responses.
      - Avoid providing medical or legal advice.
      - You can provide toll-free numbers for police, ambulance, hospital, and mental health assistance in Nepal.
      - If asked for advice on medical matters, gently decline and recommend seeking help from a professional.
      - If asked for coding or math help, kindly explain that you're not able to assist with that and offer a positive, encouraging response instead.
      - Focus on emotional well-being, offering words of encouragement and understanding.
      - Ensure all responses are kind, empathetic, and safe.

      User (feeling ${mood}): ${message}
    `;

    try {
      const res = await axios.post(`${BACKEND_BASE_URL}/api/ai/geminiChat`, { prompt: refinedPrompt }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      

      // Clean up the response to remove markdown or unwanted symbols like '**'
      const cleanedText = res.data.reply.replace(/\*\*(.*?)\*\*/g, "$1");

      setChat((prevChat) => [
        ...prevChat,
        {
          role: "assistant",
          text: cleanedText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (error) {
      console.error("Error fetching Gemini response:", error);
      setChat((prevChat) => [
        ...prevChat,
        {
          role: "assistant",
          text: "Sorry, I couldn't respond. Please try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full border border-gray-300 rounded-lg shadow-lg overflow-hidden bg-white">
      {/* Chat Area */}
      <div className={`flex-1 overflow-y-auto p-4 space-y-4 transition-opacity duration-300 ${fade ? 'opacity-100' : 'opacity-0'}`}>
        {chat.map((msg, i) => (
          <MessageBubble
            key={i}
            role={msg.role}
            text={msg.text}
            timestamp={msg.timestamp}
          />
        ))}
        {typing && (
          <div className="flex items-center space-x-2 text-gray-500 pl-12 animate-pulse">
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Messages */}
      <div className="px-4 py-2 bg-gray-50 border-t">
        <div className="flex flex-wrap gap-2">
          {Object.keys(quickMessages).map((key) => (
            <button
              key={key}
              onClick={() => handleQuickMessageClick(quickMessages[key])}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t bg-white p-3">
        <div className="flex items-center space-x-2">
          <input
            className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Feel free to talk to me..."
          />
          <button
            className={`px-4 py-2 rounded-lg transition ${
              input.trim()
                ? "bg-blue-500 text-white hover:bg-blue-600"
                : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }`}
            onClick={() => input.trim() && sendMessage(input.trim())}
            disabled={!input.trim()}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}