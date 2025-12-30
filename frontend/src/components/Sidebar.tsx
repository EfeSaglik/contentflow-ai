import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
    Home,
    Camera,
    Video,
    TrendingUp,
    Settings,
    Cpu,
    Search,
    Sparkles,
    LayoutDashboard
} from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { name: 'Komuta Merkezi', path: '/command-center', icon: LayoutDashboard },
        { name: 'Özet', path: '/', icon: Home },
        { name: 'Sosyal Medya Asistanı', path: '/social-media', icon: Camera },
        { name: 'AI Video Stüdyo', path: '/video-studio', icon: Video },
        { name: 'Kreatif Stüdyo', path: '/creative-studio', icon: Sparkles },
        { name: 'Fiyat & Rakip Analizi', path: '/competitor-analysis', icon: TrendingUp },
        { name: 'Akıllı Pazar Araştırması', path: '/market-research', icon: Search },
        { name: 'İşletme Profili', path: '/profile', icon: Settings },
    ];

    return (
        <aside className="w-[280px] bg-black/40 backdrop-blur-3xl border-r border-white/5 flex flex-col fixed h-screen z-[100]">
            <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <Cpu className="w-5 h-5 text-black" />
                    </div>
                    <span className="font-black italic tracking-tighter uppercase text-sm">Flow <span className="text-blue-500">AI</span></span>
                </div>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-2">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`
                    flex items-center gap-4 p-4 rounded-xl transition-all group relative
                    ${isActive ? 'bg-blue-500/10 text-blue-500' : 'hover:bg-white/5 text-white/40 hover:text-white'}
                  `}
                        >
                            <item.icon size={20} className={isActive ? 'text-blue-500' : ''} />
                            <span className="text-sm font-bold tracking-tight">
                                {item.name}
                            </span>
                            {isActive && (
                                <motion.div
                                    layoutId="active"
                                    className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-white/5">
                <div className="p-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Pro Plan</p>
                    <button className="w-full py-2 bg-white text-black text-[10px] font-bold rounded-lg uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all">
                        Yükselt
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
