import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Minus, Send, Bot, User } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  time: string;
}

export default function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello! Welcome to SPLINT MEDIA. How can we assist you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { sender: "user", text: textToSend, time: userTime };
    setMessages((prev) => [...prev, userMsg]);
    setMessage("");
    setIsTyping(true);

    try {
      const payload = {
        message: textToSend,
        history: messages.map((m) => ({
          role: m.sender === "bot" ? "model" : "user",
          parts: [{ text: m.text }],
        })),
      };

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const data = await response.json();
      const botTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.response, time: botTime },
      ]);
    } catch (err) {
      console.error("Failed to connect to backend chat proxy:", err);
      setTimeout(() => {
        const botTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "Hello! Thank you for contacting SPLINT MEDIA. We are currently experiencing high server volume. Please submit your brief via the Contact page, the Products & Hire Quote form, or our WhatsApp enquiry button for immediate assistance.",
            time: botTime,
          },
        ]);
      }, 600);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    "Music, live recording & media",
    "Equipment hire & sales",
    "Computer & IT solutions",
    "Graphic, web & printing services"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans flex flex-col items-end">
      {/* 1. CLOSED FLOATING ACTION BUTTON */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="bg-[#168BFF] hover:bg-[#39A1FF] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer border-2 border-white group animate-bounce"
          title="Chat with SPLINT MEDIA Assistant"
          id="assistant-fab"
        >
          <MessageSquare size={24} className="group-hover:rotate-6 transition-transform" />
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
          </span>
        </button>
      )}

      {/* 2. CHAT WINDOW PANEL */}
      {isOpen && !isMinimized && (
        <div className="w-80 sm:w-96 h-[500px] bg-[#111722] border border-[#168BFF]/40 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-slideUp">
          {/* Header Bar */}
          <div className="bg-[#080B10] text-white px-4 py-3.5 flex justify-between items-center border-b border-[#168BFF]/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#168BFF] text-white flex items-center justify-center font-bold">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs tracking-wider uppercase leading-none">SPLINT MEDIA Assistant</h4>
                <span className="text-[9px] font-medium text-[#39A1FF] uppercase tracking-widest mt-0.5 inline-block">Client Support</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsMinimized(true)}
                className="p-1 hover:bg-white/10 rounded transition-colors text-white cursor-pointer"
                title="Minimize chat"
              >
                <Minus size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded transition-colors text-white cursor-pointer"
                title="Close chat"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 bg-[#111722] flex flex-col gap-3 scrollbar-thin">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 max-w-[85%] ${
                  msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${
                    msg.sender === "user" ? "bg-[#168BFF] text-white font-semibold" : "bg-[#080B10] border border-[#168BFF]/40 text-[#39A1FF]"
                  }`}
                >
                  {msg.sender === "user" ? <User size={12} /> : <Bot size={12} />}
                </div>
                <div className="flex flex-col">
                  <div
                    className={`px-3 py-2.5 rounded-lg text-xs leading-relaxed whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-[#168BFF] text-white font-medium rounded-tr-none"
                        : "bg-[#080B10] text-[#E8EDF4] rounded-tl-none border border-white/10"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-white/40 mt-1 self-end">{msg.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 self-start max-w-[85%]">
                <div className="w-7 h-7 rounded-full flex-shrink-0 bg-[#080B10] border border-[#168BFF]/40 text-[#39A1FF] flex items-center justify-center text-xs">
                  <Bot size={12} />
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-[#080B10] border border-white/10 rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39A1FF] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39A1FF] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39A1FF] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Panel */}
          {messages.length === 1 && !isTyping && (
            <div className="px-4 py-2 bg-[#080B10] border-t border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#39A1FF] mb-1.5">Quick Enquiries</p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(p)}
                    className="text-[11px] bg-[#111722] border border-[#168BFF]/40 hover:border-[#39A1FF] text-[#E8EDF4] hover:text-[#39A1FF] px-2.5 py-1.5 rounded-full transition-all duration-200 text-left cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(message);
            }}
            className="p-3 bg-[#080B10] border-t border-white/10 flex gap-2 items-center"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about audio, IT, events, design..."
              className="flex-1 bg-[#111722] border border-white/15 text-white placeholder-white/40 text-xs px-3 py-2.5 rounded-md focus:outline-none focus:border-[#168BFF]"
            />
            <button
              type="submit"
              disabled={!message.trim() || isTyping}
              className="bg-[#168BFF] text-white hover:bg-[#39A1FF] p-2.5 rounded-md disabled:opacity-40 transition-all flex items-center justify-center cursor-pointer"
              title="Send message"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* 3. MINIMIZED STATE BAR */}
      {isOpen && isMinimized && (
        <div
          onClick={() => setIsMinimized(false)}
          className="bg-[#168BFF] hover:bg-[#39A1FF] text-white px-4 py-2.5 rounded-lg shadow-2xl border border-white flex items-center gap-3 cursor-pointer transition-all"
        >
          <Bot size={16} />
          <span className="text-xs font-bold uppercase tracking-wider">SPLINT MEDIA Assistant</span>
          <X
            size={14}
            className="hover:scale-125 transition-transform p-0.5 hover:bg-black/15 rounded"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
