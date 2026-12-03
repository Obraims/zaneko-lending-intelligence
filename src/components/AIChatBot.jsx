import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Trash2, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { apiRequest } from '../lib/api';
const PRESETS = [
    { label: '3x Multiplier Rule', prompt: 'Tell me about the 3-fold member savings multiplier borrowing cap.' },
    { label: 'Sec 19 Pay-slip Law', prompt: 'What is the 1/3 statutory Net Salary statutory safeguard under Kenya Employment Act Sec 19?' },
    { label: 'Guarantor Deficits', prompt: 'How do I resolve a guarantor backing security deficit in my loan evaluation?' },
    { label: 'System Setup & Demo', prompt: 'How does Zaneko automate this multi-agent underwriting pipeline?' }
];
export default function AIChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 'welcome',
            role: 'assistant',
            content: 'Jambo! I am the **Zaneko.ai Intelligent Lending Assistant**.\n\nI specialize in automated Sacco credit frameworks, statutory pay-slip remainder laws (such as Kenya Employment Act Sec 19), 3x savings multiplier gates, and supervisor override approvals.\n\nHow can I support your cooperative credit committee or help you evaluate a file today?',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    // Auto scroll to bottom when messages or typing status updates
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading]);
    const handleSendMessage = async (textToSend) => {
        if (!textToSend.trim() || isLoading)
            return;
        const userMsg = {
            id: Math.random().toString(36).substring(7),
            role: 'user',
            content: textToSend.trim(),
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsLoading(true);
        try {
            const chatHistory = [...messages, userMsg].map(m => ({
                role: m.role,
                content: m.content
            }));
            const data = await apiRequest('/chat', {
                method: 'POST',
                body: JSON.stringify({ messages: chatHistory })
            });
            const assistantMsg = {
                id: Math.random().toString(36).substring(7),
                role: 'assistant',
                content: data.reply || 'I processed your query but received an empty response. Please retry.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, assistantMsg]);
        }
        catch (err) {
            console.error('Chat error:', err);
            const errorMsg = {
                id: Math.random().toString(36).substring(7),
                role: 'assistant',
                content: '⚠️ I encountered a server offline timeout. Please reach out directly to our Sacco onboarding team via **WhatsApp Support** (+254 743 717285) for live human guidance, or retry your message!',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMsg]);
        }
        finally {
            setIsLoading(false);
        }
    };
    const clearChat = () => {
        if (window.confirm('Reset this conversation session?')) {
            setMessages([
                {
                    id: 'welcome',
                    role: 'assistant',
                    content: 'Jambo! Chat session restarted. How can I assist you with credit parameters or system demos today?',
                    timestamp: new Date()
                }
            ]);
        }
    };
    // Helper method to parse quick mock markdown (*bold* and \n bullet tags)
    const formatText = (text) => {
        return text.split('\n').map((line, i) => {
            // Inline bold scanning: **text**
            const parts = line.split(/\*\*([^*]+)\*\*/g);
            const renderedLine = parts.map((part, index) => {
                if (index % 2 === 1) {
                    return <strong key={index} className="text-emerald-400 font-semibold">{part}</strong>;
                }
                return part;
            });
            if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
                return (<li key={i} className="ml-4 list-disc text-slate-300 mb-1 pl-1">
            {line.replace(/^[-*]\s*/, '')}
          </li>);
            }
            return (<p key={i} className={line.trim() === '' ? 'h-2' : 'text-slate-300 leading-relaxed mb-1.5'}>
          {renderedLine}
        </p>);
        });
    };
    return (<>
      {/* Absolute Bottom Right Float buttons */}
      <div className="fixed bottom-6 right-24 z-50 flex flex-col items-end pointer-events-none">
        
        {/* Chat Widget Panel */}
        <AnimatePresence>
          {isOpen && (<motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="pointer-events-auto w-[360px] sm:w-[420px] max-w-[calc(100vw-2rem)] h-[520px] bg-slate-950 border border-slate-800/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4" id="ai-chatbot-panel">
              {/* Header */}
              <div className="bg-slate-900 border-b border-slate-800/60 p-4 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20 relative">
                    <Bot className="w-5 h-5 text-emerald-400"/>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse"/>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100 font-sans tracking-tight">
                      Zaneko AI Advisor
                    </h4>
                    <p className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1">
                      <span>Underwriting Engine v2.6</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button onClick={clearChat} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 transition-colors" title="Reset Conversational History" id="chatbot-action-reset">
                    <Trash2 className="w-3.5 h-3.5"/>
                  </button>
                  <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-100 transition-colors" id="chatbot-action-close">
                    <X className="w-3.5 h-3.5"/>
                  </button>
                </div>
              </div>

              {/* Message scroll viewport */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {messages.map((message) => {
                const isUser = message.role === 'user';
                return (<div key={message.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs shadow-md border ${isUser
                        ? 'bg-slate-900 border-slate-800 text-slate-200 rounded-tr-none'
                        : 'bg-slate-900/40 border-emerald-500/10 text-slate-300 rounded-tl-none ring-1 ring-emerald-500/5'}`}>
                        {!isUser && (<span className="text-[9px] font-mono font-extrabold text-emerald-500 block mb-1">
                            ZANEKO.AI ADVISOR
                          </span>)}
                        <div className="font-sans whitespace-pre-wrap">
                          {formatText(message.content)}
                        </div>
                        <span className="text-[8px] text-slate-500 block text-right mt-1 font-mono">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>);
            })}

                {/* Bouncing typing indicators */}
                {isLoading && (<div className="flex justify-start">
                    <div className="bg-slate-900/40 border border-emerald-500/10 rounded-2xl rounded-tl-none px-4 py-3.5 flex items-center space-x-1.5">
                      <span className="text-[9px] font-mono font-bold text-emerald-500 mr-1">ANALYZING...</span>
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}/>
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}/>
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}/>
                    </div>
                  </div>)}
                <div ref={messagesEndRef}/>
              </div>

              {/* Preset buttons */}
              {messages.length === 1 && !isLoading && (<div className="px-4 py-2 bg-slate-900/30 border-t border-slate-800/40">
                  <span className="text-[10px] text-slate-400 font-semibold block mb-1.5 flex items-center space-x-1">
                    <HelpCircle className="w-3 h-3 text-emerald-400"/>
                    <span>Frequently Asked Questions:</span>
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PRESETS.map((preset, index) => (<button key={index} onClick={() => handleSendMessage(preset.prompt)} className="text-left bg-slate-900 hover:bg-slate-800 text-[10px] text-slate-300 font-semibold p-2 rounded-lg border border-slate-800 hover:border-emerald-500/30 transition-all truncate hover:translate-x-0.5">
                        {preset.label}
                      </button>))}
                  </div>
                </div>)}

              {/* Form Input bar */}
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
            }} className="p-3 bg-slate-900/60 border-t border-slate-800/80 flex items-center space-x-2">
                <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Ask about cooperative underwriting limits..." className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/80 font-sans" disabled={isLoading} id="chatbot-text-input"/>
                <button type="submit" disabled={isLoading || !inputValue.trim()} className="bg-emerald-500 text-slate-950 p-2.5 rounded-xl hover:bg-emerald-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed group" id="chatbot-action-send">
                  <Send className="w-3.5 h-3.5 transition-transform group-hover:rotate-12"/>
                </button>
              </form>
            </motion.div>)}
        </AnimatePresence>

        {/* Trigger Float Toggle Button */}
        <motion.button onClick={() => setIsOpen(!isOpen)} className="pointer-events-auto group relative flex items-center bg-slate-950 hover:bg-slate-900 border border-emerald-500/30 text-emerald-400 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95" id="floating-ai-chatbot-trigger">
          {/* Badge indicator on chat trigger */}
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-950"/>
          
          {/* Tooltip hint visible on hover */}
          <span className="absolute right-14 bg-slate-100 text-slate-950 font-mono text-[10px] font-extrabold py-1.5 px-3 rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-slate-200">
            Ask Zaneko AI Expert
          </span>
          {isOpen ? (<X className="w-6 h-6 animate-spin-once"/>) : (<Bot className="w-6 h-6 animate-pulse"/>)}
        </motion.button>
      </div>
    </>);
}
