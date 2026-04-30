import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Trash2, 
  Info,
  ChevronRight,
  Sparkles,
  Command,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { TOPICS } from './constants';
import { sendMessage, Message } from './services/gemini';
import { cn } from './lib/utils';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (content: string = input) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendMessage(newMessages);
      setMessages([...newMessages, { role: 'model', content: response }]);
    } catch (error) {
      setMessages([...newMessages, { 
        role: 'model', 
        content: "I encountered an error while searching for InDesign documentation. Please ensure your API key is correctly configured and try again." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setActiveTopic(null);
  };

  return (
    <div className="flex h-screen w-full bg-[#1e1e1e] text-[#e0e0e0] font-sans overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-[#3c3c3c] bg-[#2b2b2b] flex flex-col h-full overflow-hidden shrink-0"
          >
            <div className="p-6 border-bottom border-[#3c3c3c] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-[#0088ff] p-1.5 rounded-md">
                  <Command className="w-5 h-5 text-white" />
                </div>
                <h1 className="font-bold text-lg tracking-tight">InDesign Assistant</h1>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[#a0a0a0] mb-4 px-2">
                  Knowledge Topics
                </h2>
                <div className="space-y-1">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => setActiveTopic(topic.id === activeTopic ? null : topic.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all text-left",
                        activeTopic === topic.id 
                          ? "bg-[#0088ff] text-white shadow-lg" 
                          : "hover:bg-white/5 text-[#d0d0d0]"
                      )}
                    >
                      <topic.icon className="w-4 h-4 shrink-0" />
                      <span className="flex-1 font-medium">{topic.label}</span>
                      <ChevronRight className={cn("w-3 h-3 transition-transform", activeTopic === topic.id && "rotate-90")} />
                    </button>
                  ))}
                </div>
              </div>

              {activeTopic && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#1a1a1a] p-4 rounded-xl border border-[#3c3c3c]"
                >
                  <p className="text-xs text-[#a0a0a0] mb-3 leading-relaxed">
                    {TOPICS.find(t => t.id === activeTopic)?.description}
                  </p>
                  <div className="space-y-2">
                    {TOPICS.find(t => t.id === activeTopic)?.prompts.map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(prompt)}
                        className="w-full text-xs text-left p-2 rounded bg-[#3c3c3c] hover:bg-[#4a4a4a] transition-colors border border-white/5"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            <div className="p-4 border-t border-[#3c3c3c] space-y-4">
              <div className="bg-[#3c3c3c]/30 rounded-lg p-3 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#0088ff] mt-0.5 shrink-0" />
                <p className="text-[10px] text-[#a0a0a0] leading-relaxed italic">
                  Answers are grounded in Adobe Help documentation but verify critical production settings.
                </p>
              </div>
              <button
                onClick={clearChat}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs text-red-400/80 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                Reset Workspace
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative bg-[#1e1e1e]">
        <header className="h-16 border-b border-[#3c3c3c] flex items-center justify-between px-6 bg-[#1e1e1e]/80 backdrop-blur-md z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-md text-[#a0a0a0]"
            >
              {sidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
            </button>
            <div className="flex flex-col">
              <h2 className="text-sm font-bold text-white uppercase tracking-tight">Active Context</h2>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] text-[#a0a0a0] uppercase font-semibold">Adobe Cloud Ready</span>
              </div>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-[#a0a0a0] uppercase">Model Version</span>
              <span className="text-xs font-mono text-[#0088ff]">Gemini-3.0-Flash</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-8">
          <div className="max-w-3xl mx-auto space-y-8">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 pt-20">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#0088ff] blur-3xl opacity-10 animate-pulse" />
                  <div className="bg-[#2b2b2b] p-6 rounded-3xl border border-[#3c3c3c] shadow-2xl relative">
                    <Bot className="w-16 h-16 text-[#0088ff]" />
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white mb-3">Expert InDesign Assistant</h2>
                  <p className="text-[#a0a0a0] max-w-md mx-auto text-sm leading-relaxed">
                    Ask me anything about layout, typography, masters, or automation. I have direct access to Adobe's technical documentation.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
                  {TOPICS.slice(0, 4).map((topic, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(topic.prompts[0])}
                      className="group p-4 bg-[#2b2b2b] hover:bg-[#363636] border border-[#3c3c3c] rounded-2xl text-left transition-all hover:-translate-y-1"
                    >
                      <topic.icon className="w-6 h-6 text-[#0088ff] mb-3 group-hover:scale-110 transition-transform" />
                      <h3 className="text-sm font-semibold text-white mb-1">{topic.label}</h3>
                      <p className="text-[10px] text-[#a0a0a0] truncate">{topic.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-4 p-6 rounded-3xl transition-all",
                    m.role === 'user' 
                      ? "ml-auto max-w-[85%] bg-[#0088ff] text-white shadow-xl" 
                      : "mr-auto max-w-[95%] bg-[#2b2b2b] border border-[#3c3c3c] text-[#e0e0e0]"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-inner",
                    m.role === 'user' ? "bg-white/20" : "bg-[#1e1e1e] border border-[#3c3c3c]"
                  )}>
                    {m.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-[#0088ff]" />}
                  </div>
                  <div className="flex-1 prose prose-invert prose-sm max-w-none">
                    <div className="markdown-body">
                      <Markdown>{m.content}</Markdown>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
            {isLoading && (
              <div className="flex gap-4 p-6 rounded-3xl bg-[#2b2b2b] border border-[#3c3c3c] mr-auto max-w-[95%]">
                <div className="w-8 h-8 rounded-full bg-[#1e1e1e] border border-[#3c3c3c] flex items-center justify-center shrink-0">
                  <div className="w-1.5 h-1.5 bg-[#0088ff] rounded-full animate-bounce" />
                </div>
                <div className="flex items-center gap-2 text-xs text-[#a0a0a0]">
                  Searching Adobe InDesign Help Hub...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input Dock */}
        <div className="p-6 bg-gradient-to-t from-[#1e1e1e] to-transparent">
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#0088ff]/50 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <div className="flex items-end gap-3 bg-[#2b2b2b] p-3 rounded-2xl border border-[#3c3c3c] shadow-2xl focus-within:ring-2 ring-[#0088ff]/20 transition-all">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask about layouts, typography, or automation..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2 resize-none max-h-32 min-h-[44px] placeholder:text-[#666]"
                rows={1}
              />
              <button
                disabled={!input.trim() || isLoading}
                onClick={() => handleSend()}
                className={cn(
                  "p-3 rounded-xl transition-all shadow-lg",
                  input.trim() && !isLoading 
                    ? "bg-[#0088ff] text-white hover:bg-[#0077ee] scale-100 active:scale-95" 
                    : "bg-[#3c3c3c] text-[#a0a0a0] cursor-not-allowed scale-90"
                )}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
          <p className="text-[10px] text-center mt-3 text-[#505050] font-medium tracking-tight">
            PRESS <kbd className="px-1 border border-[#3c3c3c] rounded bg-[#2b2b2b]">ENTER</kbd> TO SEND • POWERED BY GOOGLE GEMINI
          </p>
        </div>
      </main>
    </div>
  );
}

