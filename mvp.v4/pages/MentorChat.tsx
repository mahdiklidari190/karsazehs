import React, { useState, useEffect, useRef } from 'react';
import { User, ChatMessage } from '../../chatbot/types';
import { createMentorChat } from '../../chatbot/services/geminiService';
import { Chat, GenerateContentResponse } from "@google/genai";

interface Props {
  user: User;
}

export const MentorChat: React.FC<Props> = ({ user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Keep the chat instance in a ref so it persists across re-renders
  const chatInstanceRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize chat session on mount
    if (!chatInstanceRef.current) {
      chatInstanceRef.current = createMentorChat(user);
      
      // Initial greeting from Mentor
      setMessages([{
        id: 'init',
        sender: 'mentor',
        text: `سلام ${user.name} عزیز! 👋 \nمن منتور همراه شما هستم. چطور می‌تونم امروز در مسیر یادگیری یا شغلیت کمکت کنم؟`,
        timestamp: Date.now()
      }]);
    }
  }, [user]);

  useEffect(() => {
    // Auto-scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatInstanceRef.current || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response: GenerateContentResponse = await chatInstanceRef.current.sendMessage({ message: userMsg.text });
      const text = response.text || "متاسفانه مشکلی پیش آمد. لطفا دوباره تلاش کنید.";

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'mentor',
        text: text,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat Error", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'mentor',
        text: "ارتباط با سرور برقرار نشد. لطفا اتصال اینترنت خود را بررسی کنید.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const downloadHistory = () => {
    const historyText = messages.map(m => 
      `[${new Date(m.timestamp).toLocaleTimeString()}] ${m.sender === 'user' ? 'شما' : 'منتور'}:\n${m.text}\n`
    ).join('\n-------------------\n');

    const blob = new Blob([historyText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mentorship-session-${new Date().toISOString().slice(0,10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-[#121212] pt-6"> {/* 64px for navbar */}
      
      {/* Header Info */}
      <div className="container mx-auto px-4 mb-4">
        <div className="bg-[#1E1E1E] border border-white/5 p-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-4">
             <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F3E5AB] flex items-center justify-center text-black font-bold text-xl shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                  M
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1E1E1E]"></div>
             </div>
             <div>
                <h1 className="text-white font-bold text-lg">منتور هوشمند کارساز</h1>
                <p className="text-gray-400 text-xs">پاسخگویی آنی • راهنمای مسیر شغلی</p>
             </div>
          </div>
          
          <div className="flex gap-4 text-sm">
            <button 
                onClick={downloadHistory}
                className="text-[#D4AF37] hover:text-[#E5C158] transition-colors flex items-center gap-1"
                title="دانلود تاریخچه گفتگو"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                <span className="hidden md:inline">ذخیره گفتگو</span>
            </button>
            <button 
                onClick={() => setMessages([])} 
                className="text-gray-500 hover:text-red-400 transition-colors"
            >
                پاکسازی
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-grow overflow-y-auto px-4 pb-24 scroll-smooth custom-scrollbar">
        <div className="container mx-auto max-w-3xl space-y-6">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] md:max-w-[70%] p-5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                  msg.sender === 'user' 
                    ? 'bg-[#1E1E1E] text-gray-100 rounded-tr-none border border-white/5' 
                    : 'bg-[#1a1a1a] text-gray-200 rounded-tl-none border-l-4 border-l-[#D4AF37] shadow-[0_5px_20px_-5px_rgba(0,0,0,0.5)]'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start w-full">
               <div className="bg-[#1a1a1a] px-5 py-4 rounded-2xl rounded-tl-none border-l-4 border-l-[#D4AF37] flex items-center gap-2">
                 <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                 <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                 <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#121212]/90 backdrop-blur-lg border-t border-white/5">
        <div className="container mx-auto max-w-3xl relative">
          <input
            type="text"
            className="w-full bg-[#1E1E1E] text-white pl-4 pr-16 py-4 rounded-xl border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-all shadow-2xl placeholder-gray-500"
            placeholder="سوال خود را بپرسید..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={isLoading}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#D4AF37] text-black p-2 rounded-lg hover:bg-[#E5C158] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
             <svg className="w-6 h-6 transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
             </svg>
          </button>
        </div>
      </div>
    </div>
  );
};