import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot } from 'lucide-react';
import { askPlanetGuide } from '../services/gemini';
import { ChatMessage } from '../types';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Greetings! I am Astra. Ask me anything about the Aethelgard expedition.", timestamp: Date.now() }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await askPlanetGuide(input);
    
    const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-neon-cyan to-blue-500 p-4 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.5)] hover:scale-110 transition-transform group"
        >
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
          <Bot className="w-8 h-8 text-space-900" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-space-900 px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity text-sm font-bold whitespace-nowrap pointer-events-none">
            Ask Astra AI
          </span>
        </button>
      )}

      {isOpen && (
        <div className="bg-space-800/95 backdrop-blur border border-white/20 rounded-2xl w-[90vw] md:w-[400px] h-[500px] flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-space-900 to-space-800 p-4 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-neon-cyan" />
              <h3 className="font-bold text-white">Astra AI Guide</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[80%] p-3 rounded-xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-neon-purple/20 text-white border border-neon-purple/30 rounded-tr-none' 
                      : 'bg-space-700 text-gray-200 border border-white/5 rounded-tl-none'
                  }`}
                >
                  {/* Use basic rendering. Markdown parsing can be added if a library was permitted, but simple text is safer for now. */}
                  {msg.text.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                          {line}
                          {i < msg.text.split('\n').length - 1 && <br />}
                      </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                 <div className="bg-space-700 p-3 rounded-xl rounded-tl-none flex items-center gap-2">
                   <div className="w-2 h-2 bg-neon-cyan rounded-full animate-bounce"></div>
                   <div className="w-2 h-2 bg-neon-cyan rounded-full animate-bounce delay-75"></div>
                   <div className="w-2 h-2 bg-neon-cyan rounded-full animate-bounce delay-150"></div>
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/10 bg-space-900/50">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Is the food spicy on Aethelgard?"
                className="flex-grow bg-space-900 border border-white/20 rounded-lg px-4 py-2 text-white focus:border-neon-cyan focus:outline-none text-sm"
                disabled={loading}
              />
              <button 
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="bg-neon-cyan hover:bg-cyan-400 text-space-900 p-2 rounded-lg transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};