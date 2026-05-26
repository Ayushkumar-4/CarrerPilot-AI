import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIChat() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hello! I am your AscendAI Mentor. How can I help you advance your career today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: `Based on current industry trends, focusing on **System Design** alongside React will significantly boost your profile. \n\nHere's a quick tip: \n\n\`\`\`javascript\n// Always practice explaining the why\nconst optimization = "Focus on what matters";\n\`\`\`` }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] -m-8">
      <div className="flex-1 overflow-y-auto px-4 py-8 hide-scrollbar relative">
        <div className="max-w-3xl mx-auto space-y-8 pb-32">
          {messages.map((msg, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx} 
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === 'user' ? 'bg-secondary text-muted-foreground' : 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
              </div>
              <div className={`max-w-[85%] ${msg.role === 'user' ? 'bg-secondary/50 px-4 py-3 rounded-2xl rounded-tr-sm' : 'text-foreground'}`}>
                <div className="prose prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-8 h-8 rounded-md flex items-center justify-center bg-brand-600 text-white shadow-lg shadow-brand-500/20 mt-1">
                <Sparkles size={18} />
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm py-2">
                <div className="flex gap-1">
                   <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"></div>
                   <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                   <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="absolute bottom-0 left-64 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent z-10 pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto">
           <form onSubmit={handleSend} className="relative flex items-center bg-card border border-border shadow-2xl rounded-2xl overflow-hidden focus-within:ring-1 focus-within:ring-brand-500 focus-within:border-brand-500 transition-all">
             <input
               type="text"
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder="Ask AscendAI anything..."
               className="w-full bg-transparent border-none pl-6 pr-14 py-4 focus:outline-none text-foreground placeholder:text-muted-foreground text-sm"
             />
             <button
               type="submit"
               disabled={!input.trim() || isLoading}
               className="absolute right-2 p-2 bg-foreground text-background hover:bg-muted-foreground disabled:bg-secondary disabled:text-muted-foreground rounded-xl transition-colors"
             >
               <Send size={16} />
             </button>
           </form>
           <p className="text-center text-xs text-muted-foreground mt-3">AscendAI can make mistakes. Consider verifying important information.</p>
        </div>
      </div>
    </div>
  );
}
