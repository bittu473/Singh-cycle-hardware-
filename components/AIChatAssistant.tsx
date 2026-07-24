"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, X, Send, Sparkles, MessageSquare, Mic, User, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Namaste! I am the Singh Luxury AI Concierge. How can I assist you with Premium Cycles, Pro Hardware specifications, plumbing calculations, or under-10-minute Groceries today?"
    }
  ]);
  const [inputText, setInputText] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    const userMsg: Message = {
      id: "msg-" + Date.now(),
      role: "user",
      content: inputText
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      // API request to Next.js route
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      const assistantMsg: Message = {
        id: "reply-" + Date.now(),
        role: "assistant",
        content: data.text || "I apologize, I could not process that request. Let me know if I can help you search our catalog!"
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error("AI Assistant Error:", err);
      const errorMsg: Message = {
        id: "err-" + Date.now(),
        role: "assistant",
        content: "My intelligence matrix seems slightly offline at the moment. Can I assist you with our catalog filters or checkout systems?"
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-80 sm:w-96 h-[500px] bg-slate-950/95 border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Chatbot Header */}
            <div className="bg-gradient-to-r from-[#0d111c] to-[#07090e] border-b border-amber-500/15 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/10">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1">
                    SINGH AI CONCIERGE <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  </h4>
                  <span className="text-[10px] text-green-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Live Support Online
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message History thread */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.4),transparent)]">
              {messages.map((m) => {
                const isAI = m.role === "assistant";
                return (
                  <div
                    key={m.id}
                    className={`flex gap-2.5 max-w-[85%] ${isAI ? "self-start" : "self-end flex-row-reverse"}`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 border ${
                      isAI 
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-500" 
                        : "bg-slate-900 border-slate-800 text-slate-300"
                    }`}>
                      {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>
                    
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      isAI 
                        ? "bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none" 
                        : "bg-amber-500 text-slate-950 font-medium rounded-tr-none shadow-md shadow-amber-500/5"
                    }`}>
                      {/* Simple parse to make bullet lists look gorgeous */}
                      {m.content.split("\n").map((line, idx) => {
                        if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
                          return (
                            <li key={idx} className="list-disc ml-3 my-0.5">
                              {line.substring(2)}
                            </li>
                          );
                        }
                        return <p key={idx} className={idx > 0 ? "mt-1.5" : ""}>{line}</p>;
                      })}
                    </div>
                  </div>
                );
              })}
              
              {isLoading && (
                <div className="flex gap-2.5 self-start items-center">
                  <div className="w-7 h-7 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center flex-shrink-0 animate-spin">
                    <Loader2 className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium italic animate-pulse">Singh AI is typing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions tags */}
            <div className="p-2.5 bg-slate-950/80 border-t border-slate-900 flex gap-1.5 overflow-x-auto select-none no-scrollbar">
              {[
                "Apex e-bike specs",
                "Power drill discount?",
                "10-min delivery pincodes",
                "Paint estimator guide"
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setInputText(s);
                  }}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 rounded-full font-medium transition-colors whitespace-nowrap"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Chatbot Input Box */}
            <div className="p-3 bg-slate-950 border-t border-slate-900 flex gap-2 items-center">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask anything or search products..."
                className="flex-1 bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="p-2 bg-amber-500 text-slate-950 hover:bg-amber-600 disabled:opacity-50 rounded-xl font-bold transition-all shadow-md shadow-amber-500/10 flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circle Floating Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(prev => !prev)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/20 transition-all border border-amber-400/20 active:scale-95 group relative"
      >
        <div className="absolute inset-0 rounded-full bg-amber-500/10 animate-ping group-hover:scale-110" />
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        
        {/* Floating pulse indicator */}
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-slate-950 rounded-full" />
      </motion.button>
    </div>
  );
}
