import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Send, Sparkles, Bot, PieChart, TrendingUp
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { sendChatAssistantMessage } from '../api';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: 'Merhaba! Ben YBS Veri ve Strateji Uzmanınızım. İşletmenizin verilerini analiz etmek veya pazarlama stratejisi geliştirmek için hazırım. Size nasıl yardımcı olabilirim?',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const handleSend = async () => {
        if (!inputValue.trim() || loading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setLoading(true);

        try {
            const response = await sendChatAssistantMessage(inputValue, location.pathname);
            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response.data.reply,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error("Chat Error:", error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'Üzgünüm, şu an bağlantı kuramıyorum. Lütfen daha sonra tekrar deneyin.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-[9999] flex flex-col items-end">
            <AnimatePresence mode="wait">
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="mb-6 w-[380px] h-[600px] bg-black/95 backdrop-blur-2xl border border-blue-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-b border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500/20 rounded-lg">
                                    <Sparkles size={18} className="text-blue-400" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white tracking-tight">YBS Akıllı Danışman</h3>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                        <p className="text-[10px] font-bold text-green-400 uppercase tracking-widest">Online & Analiz Modu</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
                        >
                            {messages.map((msg, i) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`
                                        max-w-[85%] p-3 rounded-2xl text-[11px] leading-relaxed whitespace-pre-wrap
                                        ${msg.role === 'user'
                                            ? 'bg-blue-600 text-white rounded-br-none shadow-lg shadow-blue-500/10'
                                            : 'bg-white/10 text-gray-200 border border-white/5 rounded-bl-none'}
                                    `}>
                                        {msg.role === 'assistant' && i === 0 && (
                                            <div className="flex gap-2 mb-3 pb-2 border-b border-white/10">
                                                <span className="text-[9px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded flex items-center gap-1 font-bold">
                                                    <PieChart size={10} /> Veri
                                                </span>
                                                <span className="text-[9px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded flex items-center gap-1 font-bold">
                                                    <TrendingUp size={10} /> Strateji
                                                </span>
                                            </div>
                                        )}
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="bg-white/5 border border-white/5 p-3 rounded-2xl rounded-bl-none flex gap-1.5">
                                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-blue-500/50 rounded-full" />
                                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-blue-500/50 rounded-full" />
                                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-blue-500/50 rounded-full" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-white/10 bg-black/50">
                            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 focus-within:border-blue-500/50 transition-all">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Analiz veya strateji sor..."
                                    className="flex-1 bg-transparent text-[11px] text-white outline-none py-2 placeholder:text-white/20"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!inputValue.trim() || loading}
                                    className="p-2 bg-blue-600 rounded-lg hover:bg-blue-500 disabled:opacity-30 transition-all shadow-lg shadow-blue-500/20"
                                >
                                    <Send size={14} className="text-white" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Button (Hover-to-Expand) */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    group flex items-center gap-2 p-4 rounded-full font-black uppercase tracking-widest text-[10px]
                    shadow-[0_0_30px_rgba(37,99,235,0.4)] border border-white/20 transition-all duration-500
                    ${isOpen
                        ? 'bg-red-500 text-white'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'}
                `}
            >
                {isOpen ? (
                    <X size={24} />
                ) : (
                    <>
                        <Bot size={28} className="transition-transform group-hover:rotate-12" />
                        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-black pl-1">
                            AI ACTION
                        </span>
                    </>
                )}
            </motion.button>
        </div>
    );
};

export default AIAssistant;
