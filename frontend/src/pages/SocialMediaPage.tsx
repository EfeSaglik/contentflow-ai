import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Camera, AlertCircle, Copy, Target, BookOpen,
    MessageSquare, Sparkles, MoreHorizontal,
    Heart, MessageCircle, Send, Bookmark, Info, Search,
    Battery, Wifi
} from 'lucide-react';
import { analyzeContent } from '../api';
import { useProfile } from '../context/ProfileContext';

// Define the expected API response interface
interface AnalysisResult {
    sales_focus: string;
    story_focus: string;
    engagement_focus: string;
    visual_tags: string[];
    best_posting_time?: string;
}

const SocialMediaPage = () => {
    const { profile } = useProfile();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'sales' | 'story' | 'engagement'>('sales');
    const [editableCaption, setEditableCaption] = useState('');

    // New AI Controls
    const [tone, setTone] = useState('Samimi');
    const [length, setLength] = useState('Orta');
    const [region, setRegion] = useState(profile.location || 'Türkiye');

    // Switch content when tab changes (Logic from snippet)
    const handleTabChange = (tab: 'sales' | 'story' | 'engagement') => {
        setActiveTab(tab);
        if (result) {
            setEditableCaption(
                tab === 'sales' ? result.sales_focus :
                    tab === 'story' ? result.story_focus :
                        result.engagement_focus
            );
        }
    };

    // Initial sync
    useEffect(() => {
        if (result && !editableCaption) {
            setEditableCaption(result.sales_focus);
        }
    }, [result]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setResult(null); // Reset previous results
            setError(null);
        }
    };

    const handleGenerate = async () => {
        if (!file) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const contextToSend = profile ? JSON.stringify(profile) : "Lüks bir işletme, kaliteli ürünler";
            const response = await analyzeContent(file, contextToSend, tone, length, region);

            if (response.data) {
                setResult(response.data);
            } else {
                throw new Error("Boş veri döndü.");
            }
        } catch (err) {
            console.error("Analysis Error:", err);
            setError("AI analizi sırasında bir hata oluştu. Lütfen tekrar deneyin.");
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text: string) => {
        if (!text) return;
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-32">
            <div className="space-y-2">
                <h2 className="text-3xl font-black italic uppercase tracking-tighter">
                    Sosyal Medya <span className="text-blue-500">Asistanı</span>
                </h2>
                <p className="text-white/40 text-sm italic">
                    Görselinizi {profile.name} markanız için profesyonel içeriklere dönüştürün.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* LEFT COLUMN: Upload & Controls */}
                <div className="space-y-6">
                    <div className="glass-card p-8 bg-black/40 border-white/5 relative overflow-hidden group">
                        {/* Image Logic */}
                        <div className="mb-8">
                            {!preview ? (
                                <label className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-blue-500/50 transition-all bg-white/5 group-hover:bg-white/[0.08]">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <Camera className="w-12 h-12 mb-4 text-white/20 group-hover:text-blue-500 transition-colors" />
                                        <p className="mb-2 text-sm text-white/40 font-bold uppercase tracking-widest">
                                            <span className="text-white">Fotoğraf Yükle</span>
                                        </p>
                                    </div>
                                    <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                                </label>
                            ) : (
                                <div className="relative group rounded-2xl overflow-hidden border border-white/10">
                                    <img src={preview} alt="Preview" className="w-full h-64 object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button
                                            onClick={() => { setPreview(null); setFile(null); setResult(null); setError(null); }}
                                            className="bg-red-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition shadow-xl"
                                        >
                                            Görseli Değiştir
                                        </button>
                                    </div>

                                    {loading && (
                                        <motion.div
                                            initial={{ top: '-100%' }}
                                            animate={{ top: '100%' }}
                                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                            className="absolute left-0 w-full h-1 bg-blue-500 shadow-[0_0_15px_rgba(0,210,255,1)] z-10"
                                        />
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Controls Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest ml-1">Ses Tonu</label>
                                <select
                                    value={tone}
                                    onChange={(e) => setTone(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white outline-none focus:border-blue-500/50 transition-all"
                                >
                                    <option value="Samimi" className="bg-slate-900">Samimi & Doğal</option>
                                    <option value="Kurumsal" className="bg-slate-900">Profesyonel & Kurumsal</option>
                                    <option value="Lüks" className="bg-slate-900">Lüks & Zarif</option>
                                    <option value="Mizahi" className="bg-slate-900">Esprili & Mizahi</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest ml-1">İçerik Uzunluğu</label>
                                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                                    {['Kısa', 'Orta', 'Uzun'].map((l) => (
                                        <button
                                            key={l}
                                            onClick={() => setLength(l)}
                                            className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-tight transition-all ${length === l ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white'
                                                }`}
                                        >
                                            {l}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest ml-1">Hedef Bölge / Şehir</label>
                                <input
                                    type="text"
                                    value={region}
                                    onChange={(e) => setRegion(e.target.value)}
                                    placeholder="Örn: Nişantaşı, İstanbul veya Tüm Türkiye"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white outline-none focus:border-blue-500/50 transition-all placeholder:text-white/10"
                                />
                            </div>
                        </div>

                        {preview && !loading && !result && (
                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                onClick={handleGenerate}
                                className="w-full py-4 bg-white text-black rounded-xl font-black uppercase tracking-widest text-xs hover:bg-blue-500 hover:text-white transition-all shadow-xl"
                            >
                                Stratejiyi Oluştur
                            </motion.button>
                        )}

                        {loading && (
                            <div className="flex flex-col items-center justify-center py-4 space-y-4">
                                <div className="relative">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                        className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full"
                                    />
                                    <Sparkles className="absolute inset-0 m-auto text-blue-500 animate-pulse" size={16} />
                                </div>
                                <p className="text-[10px] text-blue-500 uppercase font-black tracking-[0.3em] animate-pulse">AI İçerik Hazırlıyor...</p>
                            </div>
                        )}

                        {error && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-400 text-xs font-bold"
                            >
                                <AlertCircle size={16} /> {error}
                            </motion.div>
                        )}

                        {result && result.visual_tags && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-6 flex flex-wrap gap-2"
                            >
                                {result.visual_tags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-blue-500 uppercase tracking-widest">
                                        #{tag}
                                    </span>
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* RIGHT COLUMN: iPhone Mockup Results */}
                <div className="flex flex-col items-center justify-center space-y-8">
                    {!result && !loading ? (
                        <div className="glass-card p-12 w-full h-[650px] flex flex-col items-center justify-center text-center text-white/10 space-y-4">
                            <Target size={64} />
                            <p className="font-black uppercase tracking-widest text-xs tracking-[0.5em]">Görsel Önizleme Hazır</p>
                        </div>
                    ) : result ? (
                        <div className="flex flex-col items-center gap-6">
                            {/* Tab Switcher for Phone Content */}
                            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 w-full max-w-[320px]">
                                {[
                                    { id: 'sales', label: 'Satış', icon: Target },
                                    { id: 'story', label: 'Hikaye', icon: BookOpen },
                                    { id: 'engagement', label: 'Etkileşim', icon: MessageSquare }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => handleTabChange(tab.id as any)}
                                        className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-tight transition-all ${activeTab === tab.id ? 'bg-blue-500 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                                    >
                                        <tab.icon size={12} /> {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* iPhone Frame */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="iphone-frame"
                            >
                                <div className="iphone-notch" />

                                {/* Status Bar (From snippet) */}
                                <div className="flex justify-between px-6 pt-4 text-[10px] font-bold text-white/40">
                                    <span>19:07</span>
                                    <div className="flex gap-1">
                                        <Wifi className="w-3 h-3" />
                                        <Battery className="w-3 h-3" />
                                    </div>
                                </div>

                                {/* Instagram UI inside iPhone */}
                                <div className="flex flex-col h-full bg-black">
                                    {/* Insta Header */}
                                    <div className="insta-header items-center">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px]">
                                                <div className="w-full h-full rounded-full bg-black border border-black flex items-center justify-center text-[10px] font-bold">
                                                    {profile.name?.substring(0, 2).toUpperCase()}
                                                </div>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[11px] font-bold">{profile.name || 'İşletmeniz'}</span>
                                                <span className="text-[9px] text-white/60">{region}</span>
                                            </div>
                                        </div>
                                        <MoreHorizontal size={16} className="text-white/60" />
                                    </div>

                                    {/* Post Image */}
                                    <div className="aspect-square w-full bg-white/5 overflow-hidden">
                                        {preview && <img src={preview} alt="Post" className="w-full h-full object-cover" />}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="insta-actions justify-between">
                                        <div className="flex gap-4">
                                            <Heart size={20} className="hover:text-red-500 cursor-pointer transition-colors" />
                                            <MessageCircle size={20} className="hover:text-blue-500 cursor-pointer transition-colors" />
                                            <Send size={20} className="hover:text-blue-500 cursor-pointer transition-colors" />
                                        </div>
                                        <Bookmark size={20} className="hover:text-blue-500 cursor-pointer transition-colors" />
                                    </div>

                                    {/* Caption Area (Editable) */}
                                    <div className="px-4 py-2 flex-1 flex flex-col overflow-hidden">
                                        <p className="text-[11px] font-bold mb-1">{profile.name || 'İşletmeniz'}</p>
                                        <textarea
                                            value={editableCaption}
                                            onChange={(e) => setEditableCaption(e.target.value)}
                                            className="w-full flex-1 bg-transparent text-[11px] leading-relaxed text-white/90 outline-none resize-none scrollbar-hide focus:bg-white/5 rounded p-1 transition-all"
                                            placeholder="Açıklama yazın..."
                                        />
                                        <div className="mt-2 flex flex-wrap gap-1">
                                            {result.visual_tags?.slice(0, 3).map((tag, i) => (
                                                <span key={i} className="text-[10px] text-blue-400 font-medium">#{tag}</span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Insta Bottom Bar */}
                                    <div className="h-12 border-t border-white/5 flex items-center justify-around px-4 mb-2">
                                        <div className="w-5 h-5 rounded-sm border-2 border-white/40" />
                                        <Search size={20} className="text-white/40" />
                                        <div className="w-5 h-5 border-2 border-white/40 rounded-full flex items-center justify-center">
                                            <div className="w-2 h-2 bg-white/40 rounded-full" />
                                        </div>
                                        <Heart size={20} className="text-white/40" />
                                        <div className="w-6 h-6 rounded-full bg-white/20" />
                                    </div>
                                </div>
                            </motion.div>

                            <div className="w-full max-w-[320px] flex gap-2">
                                <button
                                    onClick={() => copyToClipboard(editableCaption)}
                                    className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                                >
                                    <Copy size={14} /> Kopyala
                                </button>
                                <button
                                    className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
                                >
                                    Paylaş
                                </button>
                            </div>
                        </div>
                    ) : loading && (
                        <div className="iphone-frame animate-pulse flex items-center justify-center">
                            <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">Önizleme Yükleniyor...</p>
                        </div>
                    )}

                    {/* Pro Tip */}
                    {result && (
                        <div className="max-w-[320px] p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex gap-3 text-blue-400">
                            <Info size={16} className="shrink-0 mt-0.5" />
                            <p className="text-[10px] leading-relaxed font-medium italic">
                                <b>İPUCU:</b> Açıklamayı telefon ekranına tıklayarak direkt düzenleyebilirsiniz.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SocialMediaPage;

