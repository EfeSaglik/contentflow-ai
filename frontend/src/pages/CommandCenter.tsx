import React, { useState } from 'react';
import {
    Zap, Users, Activity, Bell, Search, Settings,
    ArrowRight, Shield, Loader2, Layout, BarChart2,
    Workflow, Calendar, Store, ShoppingBag, User,
    Building, Wallet, Sliders, TrendingUp, Monitor,
    Instagram, Linkedin, Twitter, Star, Globe, MoreHorizontal,
    CheckCircle2, AlertCircle, Calculator, Minus, FileText,
    PieChart, ArrowUpRight, Lock, X, ChevronDown, Rocket,
    Target, MapPin, Navigation, Crosshair, Map as MapIcon,
    Droplets, Server, Database, Cpu, Github, Phone, Mail,
    MapPin as LocationIcon, Filter, LayoutGrid, List, Sparkles // EKSİK İKONLAR EKLENDİ
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, PieChart as RePieChart, Pie, Cell
} from 'recharts';

// --- TYPES (TYPESCRIPT HATALARINI ÇÖZER) ---
interface Business {
    id: number;
    name: string;
    active: string;
    sector: string;
    pkg: string;
    extras: string[];
    score: number;
    credit: number;
    color: string;
    isUser?: boolean;
}

interface PipelineItem {
    id: number;
    title: string;
    client: string;
    date: string;
    icon: any;
    type: string;
    score?: number;
    glow?: boolean;
    border?: string;
}

interface PipelineColumn {
    id: string;
    title: string;
    color: string;
    titleColor: string;
    items: PipelineItem[];
}

interface Persona {
    id: number;
    name: string;
    count: string;
    sat: number;
    trend: 'up' | 'down' | 'flat';
    conv: string;
    active: number;
    color: string;
    bg: string;
    bar: string;
    icon: any;
}

// --- STYLES ---
const globalStyles = `
  @keyframes ticker { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
  .animate-ticker { animation: ticker 40s linear infinite; }
  .hide-scrollbar::-webkit-scrollbar { display: none; }
  .glass-panel { background: #1e293b; border: 1px solid #334155; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
  .glass-card { background: #1e293b; border: 1px solid #334155; transition: all 0.2s; }
  .glass-card:hover { border-color: #6366f1; transform: translateY(-2px); }
  .tab-btn { padding: 0.6rem 1.2rem; color: #94a3b8; font-weight: 600; font-size: 0.8rem; transition: all 0.2s; border-radius: 0.5rem; display: flex; align-items: center; gap: 0.5rem; white-space: nowrap; text-transform: uppercase; letter-spacing: 0.05em; }
  .tab-btn:hover { color: #fff; background: rgba(255,255,255,0.05); }
  .tab-btn.active { background: #334155; color: #fff; box-shadow: inset 0 -2px 0 #6366f1; }
  input[type=range] { -webkit-appearance: none; background: transparent; }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 16px; width: 16px; border-radius: 50%; background: #8b5cf6; cursor: pointer; margin-top: -6px; box-shadow: 0 0 10px rgba(139, 92, 246, 0.5); }
  input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 4px; cursor: pointer; background: #475569; border-radius: 2px; }
  @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0px); } }
  .animate-float { animation: float 6s ease-in-out infinite; }
  @keyframes radar-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .animate-radar { animation: radar-spin 4s linear infinite; }
`;

// --- DATA ---
const INITIAL_BUSINESS_LIST: Business[] = [
    { id: 1, name: 'Zümrüt Restoran', active: '1 gün önce aktif', sector: 'Gastronomi', pkg: 'SINIRSIZ', extras: ['Yıllık'], score: 98, credit: 45, color: 'emerald' },
    { id: 2, name: 'Mavi Liman Balıkçısı', active: '2 gün önce aktif', sector: 'Gastronomi', pkg: 'PROFESYONEL', extras: [], score: 92, credit: 88, color: 'emerald' },
    { id: 3, name: 'Gurme Burger Evi', active: '1 gün önce aktif', sector: 'Gastronomi', pkg: 'BAŞLANGIÇ', extras: [], score: 85, credit: 95, color: 'blue' },
    { id: 4, name: 'Kahve Diyarı', active: '3 gün önce aktif', sector: 'Gastronomi', pkg: 'PROFESYONEL', extras: ['Yıllık'], score: 94, credit: 60, color: 'emerald' },
    { id: 5, name: 'Asya Baharatları', active: '3 gün önce aktif', sector: 'Gastronomi', pkg: 'BAŞLANGIÇ', extras: [], score: 72, credit: 20, color: 'blue' }
];

const RADAR_DATA = [{ subject: 'Tasarım', A: 120, fullMark: 150 }, { subject: 'Metin', A: 130, fullMark: 150 }, { subject: 'Hız', A: 145, fullMark: 150 }, { subject: 'Hashtag', A: 110, fullMark: 150 }, { subject: 'Trend', A: 135, fullMark: 150 }, { subject: 'Dil', A: 125, fullMark: 150 }];

const PIPELINE_COLS: PipelineColumn[] = [
    { id: 'planning', title: 'PLANLAMA', color: 'border-slate-500', titleColor: 'text-slate-400', items: [{ id: 1, title: 'Yaz Koleksiyonu', client: 'XYZ Butik', date: '12 Tem', icon: Instagram, type: 'INSTAGRAM' }, { id: 101, title: 'SEO Blog', client: 'Coffee Lab', date: '14 Tem', icon: FileText, type: 'BLOG' }, { id: 102, title: 'Başarı Hikayesi', client: 'Finans Pro', date: '15 Tem', icon: Linkedin, type: 'LINKEDIN' }] },
    { id: 'ai', title: 'AI ÜRETİMİ', color: 'border-purple-500', titleColor: 'text-purple-400', items: [{ id: 2, title: 'Viral Reel', client: 'TechFix', date: '10 Tem', icon: Instagram, type: 'INSTAGRAM', score: 9.8, glow: true }, { id: 3, title: 'Müşteri Yorumları', client: 'Elit Diş', date: '11 Tem', icon: Instagram, type: 'INSTAGRAM', score: 9.5, glow: true }, { id: 201, title: 'İnceleme Videosu', client: 'TeknoMarket', date: '11 Tem', icon: Globe, type: 'YOUTUBE', score: 9.2, glow: true }] },
    { id: 'pending', title: 'ONAY BEKLİYOR', color: 'border-orange-500', titleColor: 'text-orange-400', items: [{ id: 4, title: 'Motivasyon Postu', client: 'Yoga 42', date: '09 Tem', icon: Linkedin, type: 'LINKEDIN', border: 'orange' }, { id: 301, title: 'Çekiliş Sonuçları', client: 'Gamer Zone', date: '09 Tem', icon: Twitter, type: 'TWITTER', border: 'orange' }, { id: 302, title: 'Doktor Tavsiyesi', client: 'Medical Park', date: '08 Tem', icon: Instagram, type: 'INSTAGRAM', border: 'orange' }] },
    { id: 'live', title: 'YAYINDA', color: 'border-emerald-500', titleColor: 'text-emerald-400', items: [{ id: 5, title: 'Çekiliş Duyurusu', client: 'Yeşil Burger', date: '08 Tem', icon: Twitter, type: 'TWITTER' }, { id: 401, title: 'Staj İlanı', client: 'SoftHouse', date: '07 Tem', icon: Linkedin, type: 'LINKEDIN' }, { id: 402, title: 'Günaydın Mesajı', client: 'Cafe Nero', date: '07 Tem', icon: Instagram, type: 'INSTAGRAM' }] }
];

const PERSONA_DATA: Persona[] = [
    { id: 1, name: 'Yerel Esnaf', count: '450 İçerik', sat: 92, trend: 'up', conv: '4.8%', active: 12, color: 'text-emerald-400', bg: 'bg-emerald-500/20', bar: 'bg-emerald-500', icon: Store },
    { id: 2, name: 'E-Ticaret', count: '820 İçerik', sat: 88, trend: 'flat', conv: '6.2%', active: 28, color: 'text-purple-400', bg: 'bg-purple-500/20', bar: 'bg-purple-500', icon: ShoppingBag },
    { id: 3, name: 'Influencer', count: '310 İçerik', sat: 95, trend: 'up', conv: '8.5%', active: 8, color: 'text-amber-400', bg: 'bg-amber-500/20', bar: 'bg-amber-500', icon: User },
    { id: 4, name: 'Kurumsal', count: '120 İçerik', sat: 82, trend: 'down', conv: '2.1%', active: 5, color: 'text-pink-400', bg: 'bg-pink-500/20', bar: 'bg-pink-500', icon: Building }
];

const CHART_DATA_PERSONA = [{ name: 'Pzt', esnaf: 20, eticaret: 35, influencer: 15 }, { name: 'Sal', esnaf: 25, eticaret: 45, influencer: 20 }, { name: 'Çar', esnaf: 40, eticaret: 55, influencer: 30 }, { name: 'Per', esnaf: 30, eticaret: 40, influencer: 25 }, { name: 'Cum', esnaf: 50, eticaret: 70, influencer: 45 }, { name: 'Cmt', esnaf: 45, eticaret: 85, influencer: 40 }, { name: 'Paz', esnaf: 25, eticaret: 70, influencer: 35 }];
const REVENUE_PIE = [{ name: 'Pro', value: 72, color: '#f59e0b' }, { name: 'Başlangıç', value: 18, color: '#3b82f6' }, { name: 'Sınırsız', value: 10, color: '#10b981' }];
const REVENUE_DETAILS = [{ name: 'Profesyonel', value: 72, color: '#f59e0b', revenue: '₺850k', growth: '+12%', users: 840 }, { name: 'Başlangıç', value: 18, color: '#3b82f6', revenue: '₺120k', growth: '+5%', users: 320 }, { name: 'Sınırsız', value: 10, color: '#10b981', revenue: '₺600k', growth: '+22%', users: 44 }];
const COMPETITORS = [{ id: 1, name: 'Rakip A (Lider)', price: '₺750', threat: 'Yüksek', x: 20, y: 30, color: 'red' }, { id: 2, name: 'Rakip B (Ucuz)', price: '₺200', threat: 'Düşük', x: 70, y: 60, color: 'blue' }, { id: 3, name: 'Rakip C (Niş)', price: '₺1200', threat: 'Orta', x: 80, y: 20, color: 'amber' }, { id: 4, name: 'Rakip D (Yeni)', price: '₺450', threat: 'Düşük', x: 30, y: 80, color: 'purple' }, { id: 5, name: 'Rakip E (Agresif)', price: '₺600', threat: 'Yüksek', x: 50, y: 40, color: 'red' }];

// --- INFO CONTENT (MODAL DATA) ---
const INFO_CONTENT: Record<string, string> = {
    kvkk: "KVKK AYDINLATMA METNİ\n\nVeri sorumlusu sıfatıyla Inpilot AI olarak kişisel verilerinizi 6698 sayılı Kişisel Verilerin Korunması Kanunu ('KVKK') kapsamında işlemekteyiz. Kişisel verileriniz, hizmet kalitesinin artırılması, yasal yükümlülüklerin yerine getirilmesi ve pazarlama faaliyetleri amacıyla işlenmektedir. Haklarınız için info@inpilot.com adresine başvurabilirsiniz.",
    gizlilik: "GİZLİLİK POLİTİKASI\n\nKullanıcıların gizliliği bizim için esastır. Bu politika, Inpilot AI platformunu kullanırken toplanan verilerin nasıl kullanıldığını, saklandığını ve korunduğunu açıklar. Çerezler, analiz araçları ve üçüncü taraf hizmetler hakkında detaylı bilgi içerir.",
    sartlar: "KULLANIM KOŞULLARI\n\nBu platformu kullanarak aşağıdaki şartları kabul etmiş sayılırsınız: İçerik üretimi AI desteklidir, %100 doğruluk garanti edilmez. Üretilen içeriklerin yasal sorumluluğu kullanıcıya aittir.",
    hakkimizda: "HAKKIMIZDA\n\nInpilot AI, 2024 yılında İstanbul'da kurulan, KOBİ'lerin dijital dönüşümünü hızlandırmayı hedefleyen bir teknoloji girişimidir. Yapay zeka destekli içerik üretimi ve rakip analizi konularında uzmanlaşmış ekibimizle işletmelere değer katıyoruz.",
    kariyer: "KARİYER FIRSATLARI\n\nŞu an açık pozisyonlarımız:\n- Senior Frontend Developer (React)\n- AI Engineer (Python/PyTorch)\n- Growth Marketing Specialist\n\nCV'nizi kariyer@inpilot.com adresine gönderebilirsiniz.",
    basin: "BASIN KİTİ\n\nLogolarımız, marka rehberimiz ve basın bültenlerimize ulaşmak için lütfen press@inpilot.com adresine mail atınız. Size en kısa sürede dönüş yapılacaktır.",
    iletisim: "İLETİŞİM BİLGİLERİ\n\nAdres: Maslak Mah. Büyükdere Cad. No:123 Şişli / İstanbul\nTelefon: 0555 096 5306\nE-posta: destek@inpilot.com\nÇalışma Saatleri: 09:00 - 18:00 (Hafta içi)"
};

const CommandCenter = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userBusinessName, setUserBusinessName] = useState("");
    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const [tempName, setTempName] = useState("");
    const [tempPass, setTempPass] = useState("");

    // Dashboard States
    const [activeTab, setActiveTab] = useState('dashboard');
    const [simValue, setSimValue] = useState(20);
    const [budget, setBudget] = useState<number | ''>('');

    // Info Modal State
    const [infoModalOpen, setInfoModalOpen] = useState(false);
    const [infoContent, setInfoContent] = useState({ title: '', text: '' });

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (tempName.trim()) {
            setUserBusinessName(tempName);
            setIsLoggedIn(true);
            setLoginModalOpen(false);
        }
    };

    const openInfoModal = (title: string, key: string) => {
        setInfoContent({ title, text: INFO_CONTENT[key] || "İçerik hazırlanıyor..." });
        setInfoModalOpen(true);
    };

    // --- VIEW: LANDING PAGE ---
    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-[#020617] text-slate-200 font-sans overflow-y-auto relative">
                <style>{globalStyles}</style>

                {/* LANDING HEADER */}
                <header className="w-full max-w-[1400px] mx-auto p-6 flex justify-between items-center fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#020617]/80 border-b border-slate-800/50">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-indigo-600 rounded-lg"><Zap size={24} className="text-white" /></div>
                        <h1 className="text-xl font-black text-white tracking-widest">POWERED BY INPILOT AI</h1>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-400">
                        <button onClick={() => openInfoModal('Özellikler', 'hakkimizda')} className="hover:text-white transition">Özellikler</button>
                        <button onClick={() => openInfoModal('Çözümler', 'hakkimizda')} className="hover:text-white transition">Çözümler</button>
                        <button onClick={() => openInfoModal('Fiyatlandırma', 'hakkimizda')} className="hover:text-white transition">Fiyatlandırma</button>
                    </div>
                    <button onClick={() => setLoginModalOpen(true)} className="px-6 py-2.5 bg-white text-black font-bold rounded-full hover:bg-slate-200 transition shadow-[0_0_20px_rgba(255,255,255,0.3)]">Giriş Yap</button>
                </header>

                {/* HERO SECTION */}
                <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
                    <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] animate-float"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animation-delay-2000 animate-float"></div>

                    <div className="text-center z-10 max-w-5xl px-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-8 animate-fade-in">
                            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                            <span className="text-xs font-bold text-slate-300">V2.5 Sürümü: Rakip Analizi Modülü Yayında 🚀</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight tracking-tight animate-slide-up">
                            İŞLETMENİZİN <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">DİJİTAL BEYNİ</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
                            Yapay zeka destekli içerik üretimi, gerçek zamanlı rakip istihbaratı ve finansal büyüme simülasyonları. Hepsi tek bir komuta merkezinde.
                        </p>
                        <div className="flex flex-col md:flex-row justify-center gap-4 animate-slide-up animation-delay-400">
                            <button onClick={() => setLoginModalOpen(true)} className="px-8 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl text-lg transition flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/30 hover:scale-105">
                                Hemen Başla <ArrowRight size={20} />
                            </button>
                            <button className="px-8 py-5 bg-slate-800/50 hover:bg-slate-800 text-white font-bold rounded-2xl text-lg transition border border-slate-700 flex items-center justify-center gap-2 hover:scale-105">
                                Canlı Demo İzle <Zap size={20} className="text-amber-400" />
                            </button>
                        </div>
                    </div>
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                        <ChevronDown size={32} className="text-slate-500" />
                    </div>
                </section>

                {/* TRUSTED BY */}
                <div className="w-full bg-[#0f172a] border-y border-slate-800/50 py-12 overflow-hidden">
                    <p className="text-center text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">500+ Öncü İşletme Tarafından Güveniliyor</p>
                    <div className="flex items-center justify-center gap-12 md:gap-24 opacity-40 grayscale">
                        {['TechCrunch', 'Forbes', 'Wired', 'FastCompany', 'Bloomberg'].map((logo, i) => (
                            <h3 key={i} className="text-2xl font-black text-slate-400">{logo}</h3>
                        ))}
                    </div>
                </div>

                {/* FEATURES (Content, Competitor, Finance) */}
                <section className="py-32 bg-[#020617] relative overflow-hidden">
                    <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <div className="w-16 h-16 bg-pink-500/20 rounded-3xl flex items-center justify-center mb-8 border border-pink-500/30"><Rocket size={32} className="text-pink-400" /></div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">Otonom İçerik Motoru. <span className="text-pink-400">Sınırsız Üretim.</span></h2>
                            <p className="text-lg text-slate-400 mb-8 leading-relaxed">Markanızın ses tonunu öğrenen AI modelimiz, platforma özel viral içerikler üretir.</p>
                            <ul className="space-y-4 mb-10">{['GPT-4 Turbo Entegrasyonu', 'Çoklu Platform Desteği', 'SEO Uyumlu Blog Yazımı'].map((item, i) => (<li key={i} className="flex items-center gap-3 text-slate-300 font-bold"><CheckCircle2 size={20} className="text-pink-400 flex-shrink-0" /> {item}</li>))}</ul>
                        </div>
                        <div className="bg-[#1e293b] border border-slate-800 p-8 rounded-3xl shadow-2xl h-[400px] flex items-center justify-center text-slate-600 font-mono relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 to-transparent"></div>
                            <div className="text-center"><Rocket size={64} className="mx-auto text-pink-500 mb-4 opacity-50" />UI Preview: Content Engine</div>
                        </div>
                    </div>
                </section>

                <section className="py-32 bg-[#0f172a] relative overflow-hidden">
                    <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                        <div className="order-2 lg:order-1 bg-[#1e293b] border border-slate-800 p-8 rounded-3xl shadow-2xl h-[400px] flex items-center justify-center text-slate-600 font-mono relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-bl from-emerald-500/10 to-transparent"></div>
                            <div className="text-center"><Target size={64} className="mx-auto text-emerald-500 mb-4 opacity-50" />UI Preview: Competitor Map</div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="w-16 h-16 bg-emerald-500/20 rounded-3xl flex items-center justify-center mb-8 border border-emerald-500/30"><Target size={32} className="text-emerald-400" /></div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">Rakip İstihbaratı. <span className="text-emerald-400">Pazarı Domine Et.</span></h2>
                            <p className="text-lg text-slate-400 mb-8 leading-relaxed">Rakiplerinizin ne yaptığını, nasıl fiyatlandırma sunduğunu anlık izleyin.</p>
                            <ul className="space-y-4 mb-10">{['Canlı Fiyat Takibi', 'Rakip Strateji Analizi', 'Tehdit Haritası'].map((item, i) => (<li key={i} className="flex items-center gap-3 text-slate-300 font-bold"><CheckCircle2 size={20} className="text-emerald-400 flex-shrink-0" /> {item}</li>))}</ul>
                        </div>
                    </div>
                </section>

                <section className="py-32 bg-[#020617] relative overflow-hidden">
                    <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <div className="w-16 h-16 bg-amber-500/20 rounded-3xl flex items-center justify-center mb-8 border border-amber-500/30"><Wallet size={32} className="text-amber-400" /></div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">Finansal Simülasyon. <span className="text-amber-400">Büyümeyi Öngör.</span></h2>
                            <p className="text-lg text-slate-400 mb-8 leading-relaxed">Fiyatlandırma stratejilerinizin kârlılığa etkisini test edin.</p>
                            <ul className="space-y-4 mb-10">{['Gelir Projeksiyonları', 'Kârlılık Analizi', 'ROI Hesaplayıcı'].map((item, i) => (<li key={i} className="flex items-center gap-3 text-slate-300 font-bold"><CheckCircle2 size={20} className="text-amber-400 flex-shrink-0" /> {item}</li>))}</ul>
                        </div>
                        <div className="bg-[#1e293b] border border-slate-800 p-8 rounded-3xl shadow-2xl h-[400px] flex items-center justify-center text-slate-600 font-mono relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-transparent"></div>
                            <div className="text-center"><Wallet size={64} className="mx-auto text-amber-500 mb-4 opacity-50" />UI Preview: Financial Sim</div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-32 text-center px-6">
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Potansiyelinizi Ortaya Çıkarın.</h2>
                    <button onClick={() => setLoginModalOpen(true)} className="px-12 py-6 bg-white text-black font-bold rounded-2xl text-xl hover:bg-slate-200 transition shadow-2xl hover:scale-105">Ücretsiz Deneme Başlat</button>
                </section>

                {/* --- FULL FUNCTIONAL TURKISH FOOTER --- */}
                <footer className="bg-[#0f172a] border-t border-slate-800 pt-24 pb-12 px-6">
                    <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        {/* 1. BRAND & SOCIALS */}
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="p-2 bg-indigo-600 rounded-lg"><Zap size={24} className="text-white" /></div>
                                <h1 className="text-xl font-black text-white tracking-widest">PRODUCT OF INPILOT AI</h1>
                            </div>
                            <p className="text-slate-400 mb-6 text-sm">Yeni nesil işletmeler için bütünleşik yönetim platformu.</p>
                            <div className="flex gap-4">
                                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition"><Twitter size={18} /></a>
                                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition"><Linkedin size={18} /></a>
                                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition"><Instagram size={18} /></a>
                            </div>
                        </div>

                        {/* 2. KURUMSAL (MODALS) */}
                        <div>
                            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Kurumsal</h4>
                            <ul className="space-y-4 text-slate-400 text-sm font-medium">
                                <li><button onClick={() => openInfoModal('Hakkımızda', 'hakkimizda')} className="hover:text-indigo-400 transition text-left">Hakkımızda</button></li>
                                <li><button onClick={() => openInfoModal('Kariyer', 'kariyer')} className="hover:text-indigo-400 transition text-left">Kariyer</button></li>
                                <li><button onClick={() => openInfoModal('Basın Kiti', 'basin')} className="hover:text-indigo-400 transition text-left">Basın Kiti</button></li>
                                <li><button onClick={() => openInfoModal('İletişim', 'iletisim')} className="hover:text-indigo-400 transition text-left">İletişim</button></li>
                            </ul>
                        </div>

                        {/* 3. YASAL (MODALS) */}
                        <div>
                            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Yasal & Gizlilik</h4>
                            <ul className="space-y-4 text-slate-400 text-sm font-medium">
                                <li><button onClick={() => openInfoModal('KVKK Aydınlatma Metni', 'kvkk')} className="hover:text-indigo-400 transition text-left">KVKK Aydınlatma Metni</button></li>
                                <li><button onClick={() => openInfoModal('Gizlilik Politikası', 'gizlilik')} className="hover:text-indigo-400 transition text-left">Gizlilik Politikası</button></li>
                                <li><button onClick={() => openInfoModal('Kullanım Koşulları', 'sartlar')} className="hover:text-indigo-400 transition text-left">Kullanım Koşulları</button></li>
                                <li><button onClick={() => openInfoModal('Çerez Politikası', 'gizlilik')} className="hover:text-indigo-400 transition text-left">Çerez Politikası</button></li>
                            </ul>
                        </div>

                        {/* 4. İLETİŞİM (HARDCODED) */}
                        <div>
                            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Bize Ulaşın</h4>
                            <ul className="space-y-4 text-slate-400 text-sm font-medium">
                                <li className="flex items-center gap-2">
                                    <Phone size={16} className="text-indigo-400" />
                                    <a href="tel:05550965306" className="text-white font-bold hover:text-indigo-400 transition">0555 096 5306</a>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Mail size={16} className="text-indigo-400" />
                                    <a href="mailto:destek@inpilot.com" className="hover:text-indigo-400 transition">destek@inpilot.com</a>
                                </li>
                                <li className="flex items-start gap-2">
                                    <LocationIcon size={16} className="text-indigo-400 mt-1 min-w-[16px]" />
                                    <span>Zağnos Paşa KYK Yurdu.<br />10200 Balıkesir / Türkiye</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="max-w-[1400px] mx-auto pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">© 2025 Inpilot AI Technologies. Tüm hakları saklıdır.</div>
                </footer>

                {/* LOGIN MODAL */}
                {loginModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
                        <div className="bg-[#1e293b] border border-slate-700 w-full max-w-md p-8 rounded-3xl shadow-2xl relative">
                            <button onClick={() => setLoginModalOpen(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white"><X size={24} /></button>
                            <div className="text-center mb-8"><h2 className="text-2xl font-bold text-white">Giriş Yap</h2><p className="text-slate-400 text-sm">İşletme paneline erişim</p></div>
                            <form onSubmit={handleLogin} className="space-y-4">
                                <input type="text" value={tempName} onChange={(e) => setTempName(e.target.value)} className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:outline-none" placeholder="İşletme Adı" />
                                <input type="password" value={tempPass} onChange={(e) => setTempPass(e.target.value)} className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:outline-none" placeholder="Şifre" />
                                <button type="submit" disabled={!tempName} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl">Giriş</button>
                            </form>
                        </div>
                    </div>
                )}

                {/* INFO MODAL (For Footer Links) */}
                {infoModalOpen && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
                        <div className="bg-[#1e293b] border border-slate-700 w-full max-w-2xl p-8 rounded-3xl shadow-2xl relative max-h-[80vh] overflow-y-auto">
                            <button onClick={() => setInfoModalOpen(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white"><X size={24} /></button>
                            <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-700 pb-4">{infoContent.title}</h2>
                            <p className="text-slate-300 whitespace-pre-line leading-relaxed">{infoContent.text}</p>
                            <button onClick={() => setInfoModalOpen(false)} className="mt-8 px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition w-full">Kapat</button>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    // --- VIEW: DASHBOARD ---
    const userBusiness: Business = { id: 999, name: userBusinessName, active: 'Şimdi aktif', sector: 'Teknoloji / Medya', pkg: 'SINIRSIZ', extras: [], score: 98, credit: 100, color: 'emerald', isUser: true };
    const activeBusinessList = [userBusiness, ...INITIAL_BUSINESS_LIST];

    // RENDERERS (DASHBOARD)
    const renderDashboard = () => (<div className="space-y-8 w-full animate-fade-in"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">{[{ l: 'TOPLAM CİRO', v: '₺124.5k', c: '+%12', i: Activity, cl: 'text-emerald-400' }, { l: 'AKTİF İŞLETME', v: '1,204', c: '+45 Yeni', i: Users, cl: 'text-indigo-400' }, { l: 'ÜRETİM HIZI', v: '1.2s', c: 'Flash', i: Zap, cl: 'text-amber-400' }, { l: 'SİSTEM SAĞLIĞI', v: '%99.9', c: 'Stabil', i: Shield, cl: 'text-emerald-400' }, { l: 'ORTAM NEMİ', v: '%42', c: 'Normal', i: Droplets, cl: 'text-cyan-400' }].map((k, i) => (<div key={i} className="glass-panel p-6 rounded-2xl relative overflow-hidden group h-32 flex flex-col justify-between bg-[#111827]"><div className="flex justify-between items-start"><span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{k.l}</span><span className={`text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 ${k.cl}`}>{k.c}</span></div><div className="flex justify-between items-end"><h3 className="text-3xl font-black text-white">{k.v}</h3><k.i size={24} className={`${k.cl} opacity-50 group-hover:opacity-100 transition`} /></div></div>))}</div><div className="glass-panel rounded-2xl overflow-hidden w-full bg-[#0f172a] border border-slate-800"><div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#0f172a]"><div><h3 className="text-lg font-bold text-white">İşletme Yönetimi <span className="text-slate-500 text-sm font-normal">/ {activeBusinessList.length} Kayıt</span></h3><p className="text-xs text-slate-400 mt-1">CRM veritabanı ve operasyonel durum izleme paneli.</p></div><div className="flex items-center gap-3"><button className="flex items-center gap-2 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300 hover:text-white transition"><Filter size={14} /> Tüm Sektörler</button><button className="flex items-center gap-2 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300 hover:text-white transition"><Filter size={14} /> Tüm Paketler</button><div className="h-8 w-[1px] bg-slate-700 mx-1"></div><button className="p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white"><LayoutGrid size={16} /></button><button className="p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white"><List size={16} /></button><button className="ml-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-lg transition flex items-center gap-2 shadow-lg shadow-indigo-500/20">+ Yeni İşletme Ekle</button></div></div><div className="w-full bg-[#0f172a] p-6 space-y-3"><div className="grid grid-cols-12 gap-4 px-6 py-3 bg-[#111827] rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-wider border border-slate-800"><div className="col-span-3">İşletme Adı</div><div className="col-span-2">Sektör</div><div className="col-span-3">Paket Durumu</div><div className="col-span-2">İçerik Sağlığı (AI Score)</div><div className="col-span-1">Kredi</div><div className="col-span-1 text-right">Analiz</div></div>{activeBusinessList.map((biz) => (<div key={biz.id} className={`grid grid-cols-12 gap-4 px-6 py-5 items-center rounded-xl transition cursor-pointer group ${biz.isUser ? 'bg-indigo-900/20 border-l-4 border-indigo-500' : 'bg-[#111827] border border-slate-800/50 hover:border-slate-600'}`}><div className="col-span-3">{biz.isUser ? (<div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-600/30">IN</div><div><h4 className="text-sm font-bold text-white">{biz.name}</h4><span className="text-[10px] bg-indigo-600 text-white px-1.5 rounded-sm">SİZ</span></div></div>) : (<><h4 className={`text-sm font-bold ${biz.name.includes('Zümrüt') ? 'text-[#fcd34d]' : 'text-slate-200'} mb-1`}>{biz.name}</h4><p className="text-[10px] text-slate-500 font-medium">{biz.active}</p></>)}</div><div className="col-span-2 text-slate-400 text-xs flex items-center gap-2 font-medium"><Store size={14} /> {biz.sector}</div><div className="col-span-3 flex items-center gap-2"><span className={`text-[10px] font-black px-3 py-1 rounded text-center min-w-[90px] uppercase ${biz.pkg === 'SINIRSIZ' ? 'bg-yellow-500 text-black' : biz.pkg === 'PROFESYONEL' ? 'bg-[#4c1d95] text-[#d8b4fe]' : 'bg-[#1e3a8a] text-[#93c5fd]'}`}>{biz.pkg}</span>{biz.extras.includes('Yıllık') && (<span className="flex items-center gap-1 text-[10px] font-bold bg-[#064e3b] text-[#34d399] px-2 py-1 rounded border border-[#059669]"><Sparkles size={10} /> Yıllık</span>)}</div><div className="col-span-2"><div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-1"><div className={`h-full rounded-full ${biz.score > 90 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]'}`} style={{ width: `${biz.score}%` }}></div></div><div className="text-right text-[10px] text-slate-400 font-bold">{biz.score}/100</div></div><div className="col-span-1 text-sm font-bold text-white">{biz.credit === 100 ? '∞' : `%${biz.credit}`}</div><div className="col-span-1 text-right"><button className="p-2 hover:bg-slate-700 rounded-lg text-slate-500 hover:text-white transition"><Settings size={16} /></button></div></div>))}</div><div className="bg-[#0f172a] px-6 py-4 border-t border-slate-800 flex items-center justify-center"><p className="text-xs text-slate-400 flex items-center gap-2"><TrendingUp size={14} className="text-emerald-500" /> Şu an <span className="text-white font-bold">30 işletmenin %70'i</span> Profesyonel veya üzeri paketi tercih ediyor. Yıllık abonelik oranı geçen aya göre <span className="text-emerald-400 font-bold">%12 arttı.</span></p></div></div></div>);
    const renderAnalysis = () => { const savings = typeof budget === 'number' && budget > 500 ? budget - 500 : 0; return (<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 animate-slide-up"><div className="lg:col-span-7 glass-panel p-8 rounded-2xl h-[600px] flex flex-col relative"><div className="mb-4"><h3 className="text-xl font-bold text-white">Departman Yetenek Matrisi</h3><p className="text-xs text-slate-400">AI yetenek matrisi ve pazar karşılaştırması.</p></div><div className="flex-1 w-full"><ResponsiveContainer width="100%" height="100%"><RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}><PolarGrid stroke="#334155" /><PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: '600' }} /><PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} /><Radar name="Biz" dataKey="A" stroke="#8b5cf6" strokeWidth={3} fill="#8b5cf6" fillOpacity={0.4} /></RadarChart></ResponsiveContainer></div><div className="grid grid-cols-2 gap-4 mt-2"><div className="bg-[#0f172a] p-3 rounded-xl border border-slate-800 text-center"><div className="text-3xl font-black text-emerald-400">98/100</div><div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">HIZ LİDERİ</div></div><div className="bg-[#0f172a] p-3 rounded-xl border border-slate-800 text-center"><div className="text-3xl font-black text-amber-400">75/100</div><div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">GELİŞİM ALANI</div></div></div></div><div className="lg:col-span-5 flex flex-col gap-6"><div className="glass-panel p-8 rounded-2xl h-[400px] flex flex-col"><div className="flex justify-between items-center mb-6"><h3 className="text-xl font-bold text-white">Rekabet Tablosu</h3><span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400 border border-slate-700">Yıllık Plan (%20 İndirim)</span></div><div className="space-y-4 flex-1"><div className="grid grid-cols-3 text-[10px] font-bold text-slate-500 uppercase border-b border-slate-800 pb-2 tracking-wider"><div>METRİK</div><div className="text-purple-400">CONTENTFLOW AI</div><div className="text-right">GELENEKSEL AJANS</div></div>{[{ m: 'Maliyet', v1: '₺250 - 5.000', v2: '₺20.000+' }, { m: 'Üretim Hızı', v1: 'Saniyeler', v2: '3-7 İş Günü', c: 'text-emerald-400' }, { m: 'Revizyon', v1: 'Anında / Sınırsız', v2: 'Sınırlı (Ek Ücret)' }, { m: 'Erişim', v1: '7/24 Aktif', v2: '09:00 - 18:00' }].map((r, i) => (<div key={i} className="grid grid-cols-3 items-center text-sm py-2 border-b border-slate-800/50 last:border-0"><div className="text-slate-300 font-medium">{r.m}</div><div className={`font-bold ${r.c || 'text-white'}`}>{r.v1}</div><div className="text-right text-slate-500">{r.v2}</div></div>))}</div><div className="mt-auto p-3 bg-purple-900/10 border border-purple-500/20 rounded-xl"><p className="text-[10px] text-purple-300 leading-relaxed"><span className="font-bold text-purple-400">Veri Hikayesi:</span> ContentFlow AI kullanımı, KOBİ'lerin dijital varlık maliyetini yıllık bazda ortalama <span className="font-bold text-emerald-400">%85 oranında</span> düşürüyor.</p></div></div><div className="bg-[#1e1b4b] border border-indigo-900/50 p-6 rounded-2xl flex flex-col relative overflow-hidden min-h-[180px]"><div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none"><Calculator size={100} className="text-white" /></div><div className="relative z-10 flex-1"><div className="flex items-center gap-2 mb-4"><div className="p-2 bg-indigo-500/20 rounded-lg"><Calculator size={18} className="text-indigo-400" /></div><h3 className="text-lg font-bold text-white">Tasarruf Hesaplayıcı</h3></div><div className="space-y-2"><label className="text-xs text-indigo-300 font-medium ml-1">Mevcut Ajans Bütçeniz (Aylık / TL)</label><div className="flex gap-2"><input type="number" value={budget} onChange={(e) => setBudget(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Örn: 15000" className="flex-1 bg-[#0f172a]/50 border border-indigo-500/30 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition" /><button className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl transition shadow-lg shadow-indigo-600/20 shrink-0"><ArrowRight size={20} /></button></div></div></div>{typeof budget === 'number' && budget > 500 && (<div className="text-right animate-fade-in mt-6 relative z-10"><p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider mb-1">TAHMİNİ YILLIK KAZANÇ</p><p className="text-2xl font-black text-emerald-400">₺{(savings * 12).toLocaleString()}</p></div>)}</div></div></div>); };
    const renderCompetitors = () => (<div className="w-full flex flex-col lg:flex-row gap-6 h-[calc(100vh-180px)] animate-fade-in"><div className="flex-1 bg-[#0f172a] rounded-3xl border border-slate-800 relative overflow-hidden group"><div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div><div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-[600px] h-[600px] border border-indigo-500/20 rounded-full animate-pulse absolute"></div><div className="w-[400px] h-[400px] border border-indigo-500/30 rounded-full absolute"></div><div className="w-[800px] h-[800px] bg-gradient-to-tr from-transparent via-indigo-500/5 to-transparent rounded-full animate-radar absolute"></div></div><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20"><div className="relative"><span className="absolute -inset-4 bg-indigo-500/30 rounded-full animate-ping"></span><div className="w-12 h-12 bg-indigo-600 rounded-full border-4 border-[#0f172a] flex items-center justify-center shadow-[0_0_30px_rgba(79,70,229,0.6)]"><Navigation size={20} className="text-white fill-white" /></div></div><div className="mt-2 bg-slate-900/90 text-white text-[10px] font-bold px-3 py-1 rounded-full border border-indigo-500/50 shadow-lg">SİZ</div></div>{COMPETITORS.map((comp) => (<div key={comp.id} className="absolute group/pin cursor-pointer z-10 hover:z-30 transition-all duration-300" style={{ top: `${comp.y}%`, left: `${comp.x}%` }}><div className={`relative flex flex-col items-center hover:scale-110 transition`}><MapPin size={32} className={`${comp.color === 'red' ? 'text-red-500 fill-red-500/20' : comp.color === 'amber' ? 'text-amber-500 fill-amber-500/20' : 'text-blue-400 fill-blue-400/20'} drop-shadow-lg`} /><div className="absolute bottom-10 opacity-0 group-hover/pin:opacity-100 transition-all duration-300 translate-y-2 group-hover/pin:translate-y-0 w-48 bg-slate-900/95 border border-slate-700 p-3 rounded-xl shadow-2xl pointer-events-none"><div className="flex justify-between items-start mb-2"><h4 className="text-xs font-bold text-white">{comp.name}</h4><span className={`text-[8px] px-1.5 py-0.5 rounded font-bold uppercase ${comp.threat === 'Yüksek' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>{comp.threat}</span></div><div className="space-y-1"><div className="flex justify-between text-[10px] text-slate-400"><span>Ort. Fiyat:</span><span className="text-white font-mono">{comp.price}</span></div><div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden"><div className={`h-full ${comp.color === 'red' ? 'bg-red-500' : 'bg-blue-500'} w-[70%]`}></div></div></div></div></div></div>))}<div className="absolute bottom-6 right-6 flex flex-col gap-2"><button className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl border border-slate-700 shadow-lg"><Crosshair size={20} /></button><div className="bg-slate-900/80 backdrop-blur px-4 py-2 rounded-xl border border-slate-700 text-[10px] text-slate-400 font-mono">LIVE: 38.42N, 27.14E</div></div></div><div className="w-full lg:w-[350px] flex flex-col gap-4"><div className="bg-indigo-600 p-6 rounded-3xl shadow-lg relative overflow-hidden"><div className="absolute -right-6 -top-6 bg-white/10 w-32 h-32 rounded-full blur-2xl"></div><h3 className="text-lg font-black text-white mb-1">Rekabet Analizi</h3><p className="text-indigo-200 text-xs mb-4">Bölgenizdeki 5 ana rakip izleniyor.</p><div className="flex items-end gap-2"><span className="text-4xl font-black text-white">#1</span><span className="text-xs text-indigo-200 mb-1">Pazar Konumu</span></div></div><div className="flex-1 bg-[#1e293b] border border-slate-800 rounded-3xl p-4 overflow-y-auto custom-scrollbar"><h4 className="text-xs font-bold text-slate-500 uppercase mb-4 px-2">Rakip Listesi</h4><div className="space-y-3">{COMPETITORS.map((comp) => (<div key={comp.id} className="p-4 bg-[#0f172a] rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition group cursor-pointer"><div className="flex justify-between items-center mb-2"><span className="text-sm font-bold text-white">{comp.name}</span><span className="text-xs font-mono text-slate-400">{comp.price}</span></div><div className="flex items-center gap-2 text-[10px]"><span className={`w-2 h-2 rounded-full ${comp.color === 'red' ? 'bg-red-500' : comp.color === 'amber' ? 'bg-amber-500' : 'bg-blue-500'}`}></span><span className="text-slate-500">Tehdit: <span className="text-slate-300">{comp.threat}</span></span></div></div>))}</div></div></div></div>);
    const renderPipeline = () => (<div className="w-full h-[calc(100vh-180px)] flex flex-col animate-fade-in"><div className="flex justify-between items-end mb-6 shrink-0 w-full"><div><h2 className="text-2xl font-bold text-white mb-1">İçerik Hattı <span className="text-purple-400">Canlı Akış</span></h2><p className="text-slate-400 text-sm">Tüm müşterilerin içerik üretim süreçleri tek ekranda.</p></div><div className="flex gap-3"><span className="bg-[#fbbf24] text-black px-3 py-1.5 rounded-lg text-[11px] font-black flex items-center gap-1"><Star size={10} fill="black" strokeWidth={0} /> Gold Tier: 90+ Skor</span><span className="bg-[#10b981] text-black px-3 py-1.5 rounded-lg text-[11px] font-black flex items-center gap-1"><CheckCircle2 size={10} /> Green Tier: 70-89 Skor</span></div></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-1 min-h-0 w-full">{PIPELINE_COLS.map((col) => (<div key={col.id} className="rounded-2xl p-4 flex flex-col h-full bg-[#0f172a] border-t-4" style={{ borderColor: col.color.replace('border-', 'var(--') }}><h4 className={`text-xs font-black uppercase mb-5 tracking-widest ${col.titleColor}`}>{col.title}</h4><div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">{col.items.map((item) => (<div key={item.id} className={`bg-[#1e293b] p-5 rounded-lg relative border ${item.border === 'orange' ? 'border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.1)]' : item.glow ? 'border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)]' : 'border-slate-800'}`}>{item.score && <div className="absolute -top-3 -right-2 bg-amber-400 text-black text-[11px] font-black px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1 z-10 border border-amber-400"><Star size={10} fill="black" strokeWidth={0} /> {item.score}</div>}<div className="flex justify-between items-start mb-3"><span className="text-[10px] font-bold text-slate-500">{item.client}</span><button className="text-slate-600 hover:text-white"><MoreHorizontal size={16} /></button></div><h5 className="text-sm font-bold text-white mb-6 leading-tight">{item.title}</h5><div className="flex justify-between items-center pt-3 border-t border-slate-700/30"><span className="flex items-center gap-1.5 text-xs text-slate-500 font-bold"><Calendar size={13} /> {item.date}</span><span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">{item.type}</span></div></div>))}</div></div>))}</div></div>);
    const renderPersonas = () => (<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 animate-slide-up"><div className="lg:col-span-5 space-y-4 w-full"><h3 className="text-xl font-bold text-white mb-6">Müşteri Personaları <span className="text-slate-500 text-sm font-normal">/ Segment Analizi</span></h3>{PERSONA_DATA.map((p) => (<div key={p.id} className="bg-[#111827] border border-slate-800 p-6 rounded-2xl flex items-center justify-between group hover:border-slate-600 transition w-full cursor-pointer"><div className="flex items-center gap-4"><div className={`w-14 h-14 rounded-full flex items-center justify-center ${p.color} ${p.bg} border border-white/5`}><p.icon size={24} /></div><div><h4 className="text-base font-bold text-white">{p.name}</h4><div className="flex items-center gap-3 mt-1 text-xs text-slate-400"><span className="flex items-center gap-1"><FileText size={10} /> {p.count}</span><span className="flex items-center gap-1"><Target size={10} /> {p.active} Aktif Kampanya</span></div></div></div><div className="text-right w-40"><div className="flex justify-end items-center gap-3 mb-2"><div><span className="block text-[8px] text-slate-500 font-bold uppercase text-right">DÖNÜŞÜM</span><span className="text-xs font-bold text-white">{p.conv}</span></div><div className="text-right"><span className="block text-[8px] text-slate-500 font-bold uppercase">MEMNUNİYET</span><span className={`text-sm font-black text-white flex items-center justify-end gap-1`}>{p.sat}% {p.trend === 'up' ? <TrendingUp size={12} className="text-emerald-400" /> : <Minus size={12} className="text-slate-500" />}</span></div></div><div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden"><div className={`h-full ${p.bar} shadow-[0_0_10px_rgba(255,255,255,0.1)]`} style={{ width: `${p.sat}%` }}></div></div></div></div>))}</div><div className="lg:col-span-7 bg-[#111827] border border-slate-800 p-8 rounded-2xl h-[550px] w-full relative flex flex-col"><div className="grid grid-cols-3 gap-4 mb-6"><div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800"><p className="text-[10px] text-slate-500 font-bold uppercase">HAFTALIK TOPLAM</p><p className="text-xl font-black text-white">2,450 <span className="text-[10px] text-emerald-400 font-normal">+12%</span></p></div><div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800"><p className="text-[10px] text-slate-500 font-bold uppercase">EN YOĞUN GÜN</p><p className="text-xl font-black text-white">Cuma <span className="text-[10px] text-slate-400 font-normal">(720)</span></p></div><div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800"><p className="text-[10px] text-slate-500 font-bold uppercase">VERİMLİLİK</p><p className="text-xl font-black text-white">%94 <span className="text-[10px] text-emerald-400 font-normal">Stabil</span></p></div></div><div className="flex-1 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={CHART_DATA_PERSONA} barSize={45}><XAxis dataKey="name" stroke="#64748b" tickLine={false} axisLine={false} tick={{ fontSize: 12, fontWeight: 600 }} dy={10} /><YAxis hide={true} /><RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#e2e8f0' }} /><Bar dataKey="esnaf" stackId="a" fill="#c084fc" radius={[0, 0, 0, 0]} name="Yerel Esnaf" /><Bar dataKey="eticaret" stackId="a" fill="#34d399" radius={[0, 0, 0, 0]} name="E-Ticaret" /><Bar dataKey="influencer" stackId="a" fill="#fb923c" radius={[4, 4, 0, 0]} name="Influencer" /></BarChart></ResponsiveContainer></div></div></div>);
    const renderRevenue = () => (<div className="w-full space-y-8 animate-fade-in"><div className="flex justify-between items-center w-full"><div><h2 className="text-2xl font-bold text-white flex gap-2 items-center"><Wallet size={24} className="text-amber-400" /> Gelir Evreni (Revenue Universe)</h2><p className="text-slate-400 text-sm mt-1">Fiyatlandırma simülasyonları ve LTV projeksiyonları.</p></div><button className="px-5 py-3 bg-white text-indigo-950 font-black text-xs rounded-xl shadow-lg hover:scale-105 transition flex gap-2 items-center uppercase tracking-wide"><Zap size={14} /> Conversion Strategist</button></div><div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">{[{ t: 'BAŞLANGIÇ', p: '₺250', c: 'blue', s: '35%', k: '40 Kredi', label: 'Mikro İşletme', gr: '+%5', us: '320' }, { t: 'PROFESYONEL', p: '₺500', c: 'amber', s: '55%', k: '100 Kredi', label: 'Popüler', pop: true, gr: '+%12', us: '840' }, { t: 'SINIRSIZ', p: '₺5000', c: 'emerald', s: '10%', k: 'Limitsiz', label: 'Ajans', gr: '+%22', us: '44' }].map((card, i) => (<div key={i} className={`glass-panel p-6 rounded-2xl border-l-4 border-${card.c}-500 relative group hover:bg-slate-800/50 transition`}><span className={`absolute top-4 right-4 text-[10px] font-bold px-2 py-1 rounded ${card.pop ? 'bg-amber-500 text-black' : `bg-${card.c}-500/20 text-${card.c}-300`}`}>{card.label}</span><h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{card.t}</h4><div className="text-3xl font-black text-white mb-2">{card.p}<span className="text-sm font-normal text-slate-500">/ay</span></div><p className="text-xs text-slate-400 mb-6 font-medium">{card.k}</p><div className="flex justify-between items-center text-xs border-t border-slate-700/50 pt-4 mb-2"><span className="text-slate-400">Aktif Abone: <b className="text-white">{card.us}</b></span><span className={`font-bold ${card.c === 'blue' ? 'text-blue-400' : card.c === 'amber' ? 'text-amber-400' : 'text-emerald-400'}`}>{card.gr}</span></div><div className="w-full bg-slate-800 h-1.5 rounded-full"><div className={`h-full bg-${card.c}-500 w-[${card.s.replace('%', '')}%]`}></div></div><p className="text-[10px] text-right text-slate-500 mt-2">{card.s} Pazar Payı</p></div>))}</div><div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full"><div className="glass-panel p-8 rounded-2xl w-full flex flex-col justify-between"><div><h3 className="text-lg font-bold text-white mb-2 flex gap-2"><Sliders size={18} className="text-purple-400" /> What-If Simülasyonu</h3><span className="inline-block px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 text-[10px] font-bold border border-purple-500/20 mb-4">Senaryo: {simValue > 30 ? 'Agresif Büyüme' : 'Dengeli Büyüme'}</span><p className="text-xs text-slate-400 mb-8">İndirim oranını artırmak, kısa vadeli nakit girişini hızlandırır ancak kâr marjını baskılar.</p><div className="mb-8"><div className="flex justify-between text-xs font-bold text-white mb-3"><span>Yıllık Plan İndirim Oranı</span><span className="text-purple-400 text-lg">%{simValue}</span></div><input type="range" min="0" max="50" value={simValue} onChange={(e) => setSimValue(parseInt(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer" /><div className="flex justify-between text-[10px] text-slate-500 mt-2"><span>%0 (Standart)</span><span>%50 (Agresif)</span></div></div></div><div className="grid grid-cols-2 gap-4"><div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700 text-center"><p className="text-[10px] font-bold text-slate-400 uppercase mb-1">ANLIK NAKİT AKIŞI</p><p className="text-2xl font-black text-emerald-400">₺{(120 + (simValue * 1.5)).toFixed(1)}k</p><p className="text-[10px] text-slate-500 mt-1">Stabil</p></div><div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700 text-center"><p className="text-[10px] font-bold text-slate-400 uppercase mb-1">KÂR MARJI (YILLIK)</p><p className="text-2xl font-black text-blue-400">%{(55 - (simValue * 0.5)).toFixed(1)}</p><p className="text-[10px] text-slate-500 mt-1">Hedef: %40+</p></div></div></div><div className="glass-panel p-8 rounded-2xl w-full grid grid-cols-2 gap-4 relative"><div className="flex flex-col items-center justify-center relative"><div className="absolute top-0 left-0"><h3 className="text-lg font-bold text-white">Paket Dağılımı</h3></div><div className="h-[220px] w-full mt-8 relative"><ResponsiveContainer width="100%" height="100%"><RePieChart><Pie data={REVENUE_PIE} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">{REVENUE_PIE.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}</Pie><RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} itemStyle={{ fontSize: '12px' }} /></RePieChart></ResponsiveContainer><div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pt-4"><span className="text-3xl font-black text-white">%72</span><span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">PAY</span></div></div></div><div className="flex flex-col justify-center space-y-4 border-l border-slate-700/50 pl-6"><h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">GELİR DETAYLARI</h4>{REVENUE_DETAILS.map((item, idx) => (<div key={idx} className="flex flex-col gap-1"><div className="flex justify-between items-center"><span className="text-xs font-bold text-white flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>{item.name}</span><span className="text-xs font-mono text-slate-400">{item.users} Abone</span></div><div className="flex justify-between items-center bg-slate-800/50 p-2 rounded-lg"><span className="text-sm font-black text-white">{item.revenue}</span><span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1"><ArrowUpRight size={10} /> {item.growth}</span></div></div>))}</div><div className="col-span-2 mt-4 pt-4 border-t border-slate-700/50"><div className="flex items-center gap-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl"><div className="p-1.5 bg-blue-500/20 rounded-lg"><PieChart size={14} className="text-blue-400" /></div><p className="text-[10px] text-blue-200"><span className="font-bold text-blue-400">Fırsat:</span> Aylık üyelerin <span className="text-white font-bold">%15'i</span> yıllık plana geçiş yapmaya hazır. Potansiyel ek gelir: <span className="text-emerald-400 font-bold">₺45.000</span></p></div></div></div></div></div>);

    return (
        <div className="flex-1 min-w-0 bg-[#0f172a] h-full overflow-y-auto font-sans flex flex-col">
            <style>{globalStyles}</style>

            {/* HEADER */}
            <header className="h-20 bg-[#0f172a]/90 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-50 w-full shrink-0">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20"><Zap size={24} className="text-white" /></div>
                    <div><h1 className="text-lg font-black text-white uppercase tracking-wider">{userBusinessName || 'INPILOT İLETİŞİM'}</h1><div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sistem Online</p></div></div>
                </div>

                {/* CENTERED NAV TABS */}
                <div className="hidden xl:flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 shadow-sm">
                    {[
                        { id: 'dashboard', label: 'İŞLETME YÖNETİMİ', icon: Layout },
                        { id: 'analysis', label: 'PERFORMANS', icon: BarChart2 },
                        { id: 'competitors', label: 'FİYAT & RAKİP', icon: MapIcon },
                        { id: 'pipeline', label: 'CANLI AKIŞ', icon: Workflow },
                        { id: 'personas', label: 'PERSONALAR', icon: Users },
                        { id: 'revenue', label: 'GELİR EVRENİ', icon: Wallet },
                    ].map((tab) => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}>
                            <tab.icon size={14} className={activeTab === tab.id ? 'text-indigo-400' : 'text-slate-500'} /> {tab.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-full px-4 py-2"><Search size={14} className="text-slate-500" /><input type="text" placeholder="Ara..." className="bg-transparent border-none text-xs text-white ml-2 focus:outline-none w-20" /></div>
                    <button className="p-2.5 hover:bg-slate-800 rounded-full transition relative"><Bell size={18} className="text-slate-400" /><span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0f172a]"></span></button>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-slate-800 shadow-lg"></div>
                </div>
            </header>

            {/* CONTENT WRAPPER */}
            <main className="w-full max-w-[1920px] mx-auto p-6 lg:p-10 pb-20 scroll-smooth flex-1">
                {activeTab === 'dashboard' && renderDashboard()}
                {activeTab === 'analysis' && renderAnalysis()}
                {activeTab === 'competitors' && renderCompetitors()}
                {activeTab === 'pipeline' && renderPipeline()}
                {activeTab === 'personas' && renderPersonas()}
                {activeTab === 'revenue' && renderRevenue()}
            </main>

            {/* FOOTER (DASHBOARD) */}
            <div className="h-10 bg-indigo-950/90 backdrop-blur border-t border-indigo-500/20 flex items-center overflow-hidden relative z-40 w-full shrink-0"><div className="px-6 h-full bg-indigo-600 text-white text-[10px] font-black uppercase z-10 shadow-[4px_0_15px_rgba(0,0,0,0.3)] flex items-center gap-2 whitespace-nowrap"><Globe size={12} className="animate-spin-slow" /> CANLI AKIŞ</div><div className="flex whitespace-nowrap overflow-hidden flex-1 mask-image-gradient-to-r"><div className="animate-ticker inline-block pl-4">{[...Array(3)].map((_, i) => (<span key={i} className="inline-flex items-center text-[10px] font-bold text-indigo-200 mx-12 tracking-wide"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-3 animate-pulse"></span> YENİ SATIŞ: 'Gold Paket' (₺12.000) • <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3 ml-6 animate-pulse"></span> AKTİF KULLANICI: 1,204 • <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-3 ml-6 animate-pulse"></span> SİSTEM YÜKÜ: %34 (Normal)</span>))}</div></div></div>
        </div>
    );
};

export default CommandCenter;