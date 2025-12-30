import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Video, Map, Globe, CheckCircle, Star, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen text-white bg-black pb-10">

            {/* HERO */}
            <section className="relative pt-20 pb-32 px-6 text-center overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 max-w-4xl mx-auto">
                    <span className="py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider mb-6 inline-block">YENİ: PAZAR AJANI 🚀</span>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">İşletmenizi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Yapay Zeka</span> ile Büyütün.</h1>
                    <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">Sosyal medya, video üretimi ve rakip analizini tek platformda birleştirin.</p>
                    <div className="flex justify-center gap-4">
                        <Link to="/social-media" className="px-8 py-3 bg-white text-black rounded-xl font-bold hover:scale-105 transition">Hemen Başla</Link>
                        <Link to="/video-studio" className="px-8 py-3 bg-white/10 rounded-xl font-bold hover:bg-white/20 transition">Demoyu Gör</Link>
                    </div>
                </motion.div>
            </section>

            {/* FEATURES */}
            <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
                {[
                    { icon: Rocket, title: "Sosyal Medya", desc: "Viral içerik üretimi", link: "/social-media", color: "text-blue-400", bg: "bg-blue-500/10" },
                    { icon: Video, title: "Video Yönetmeni", desc: "Storyboard & Kurgu", link: "/video-studio", color: "text-purple-400", bg: "bg-purple-500/10" },
                    { icon: Map, title: "Rakip Haritası", desc: "Canlı piyasa takibi", link: "/competitor-analysis", color: "text-green-400", bg: "bg-green-500/10" },
                    { icon: Globe, title: "Pazar Ajanı", desc: "Detaylı fiyat analizi", link: "/market-research", color: "text-yellow-400", bg: "bg-yellow-500/10" },
                ].map((f, i) => (
                    <Link key={i} to={f.link} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition hover:-translate-y-1 group">
                        <div className={`w-10 h-10 ${f.bg} rounded-lg flex items-center justify-center mb-4 ${f.color} group-hover:scale-110 transition`}>
                            <f.icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                        <p className="text-sm text-gray-500">{f.desc}</p>
                    </Link>
                ))}
            </section>

            {/* PRICING */}
            <section className="max-w-7xl mx-auto px-6 mb-20">
                <div className="text-center mb-10"><h2 className="text-3xl font-bold">Fiyatlandırma</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-8 rounded-3xl bg-black border border-white/10"><h3 className="text-gray-400 font-bold">Başlangıç</h3><p className="text-3xl font-bold text-white my-4">0₺</p><button className="w-full py-3 rounded-xl border border-white/20 text-white font-bold">Kayıt Ol</button></div>
                    <div className="p-8 rounded-3xl bg-blue-900/10 border border-blue-500/50 relative"><div className="absolute top-4 right-4 text-xs bg-blue-500 text-white px-2 py-1 rounded">POPÜLER</div><h3 className="text-blue-400 font-bold">KOBİ Pro</h3><p className="text-3xl font-bold text-white my-4">499₺</p><button className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500">Seç</button></div>
                    <div className="p-8 rounded-3xl bg-black border border-white/10"><h3 className="text-purple-400 font-bold">Kurumsal</h3><p className="text-3xl font-bold text-white my-4">Özel</p><button className="w-full py-3 rounded-xl border border-white/20 text-white font-bold">İletişim</button></div>
                </div>
            </section>

            <footer className="text-center text-gray-600 text-sm border-t border-white/5 pt-10">
                &copy; 2024 ContentFlow AI. Yönetim Bilişim Sistemleri Projesi.
            </footer>
        </div>
    );
};

export default Home;
