import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, Outlet } from 'react-router-dom';
import {
    Home,
    Camera,
    Video,
    TrendingUp,
    Settings,
    Menu,
    X,
    Cpu,
    Search
} from 'lucide-react';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();

    const menuItems = [
        { name: 'Özet', path: '/dashboard', icon: Home },
        { name: 'Sosyal Medya Asistanı', path: '/dashboard/social', icon: Camera },
        { name: 'AI Video Stüdyo', path: '/dashboard/video', icon: Video },
        { name: 'Fiyat & Rakip Analizi', path: '/dashboard/competitor', icon: TrendingUp },
        { name: 'Akıllı Pazar Araştırması', path: '/dashboard/research', icon: Search },
        { name: 'İşletme Profili', path: '/dashboard/profile', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white flex overflow-hidden">
            {/* Sidebar */}
            <AnimatePresence mode="wait">
                <motion.aside
                    initial={false}
                    animate={{ width: isSidebarOpen ? 280 : 80 }}
                    className="bg-black/40 backdrop-blur-3xl border-r border-white/5 flex flex-col z-[100] relative h-screen transition-all duration-500 ease-in-out"
                >
                    <div className="p-6 flex items-center justify-between">
                        {isSidebarOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex items-center gap-2"
                            >
                                <div className="w-8 h-8 bg-cyber-blue rounded-lg flex items-center justify-center">
                                    <Cpu className="w-5 h-5 text-black" />
                                </div>
                                <span className="font-black italic tracking-tighter uppercase text-sm">Flow <span className="text-cyber-blue">AI</span></span>
                            </motion.div>
                        )}
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white"
                        >
                            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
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
                    ${isActive ? 'bg-cyber-blue/10 text-cyber-blue' : 'hover:bg-white/5 text-white/40 hover:text-white'}
                  `}
                                >
                                    <item.icon size={20} className={isActive ? 'text-cyber-blue' : ''} />
                                    {isSidebarOpen && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="text-sm font-bold tracking-tight"
                                        >
                                            {item.name}
                                        </motion.span>
                                    )}
                                    {isActive && (
                                        <motion.div
                                            layoutId="active"
                                            className="absolute left-0 w-1 h-6 bg-cyber-blue rounded-r-full"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {isSidebarOpen && (
                        <div className="p-6 border-t border-white/5">
                            <div className="glass-card p-4 bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20">
                                <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Pro Plan</p>
                                <button className="w-full py-2 bg-white text-black text-[10px] font-bold rounded-lg uppercase tracking-widest hover:bg-cyber-blue hover:text-white transition-all">
                                    Yükselt
                                </button>
                            </div>
                        </div>
                    )}
                </motion.aside>
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto ny-bg relative">
                <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 backdrop-blur-md sticky top-0 z-[50]">
                    <h2 className="text-sm font-black uppercase tracking-widest text-white/60">
                        {menuItems.find(i => i.path === location.pathname)?.name || 'Kontrol Paneli'}
                    </h2>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 px-4 py-2 glass-card border-cyber-green/20">
                            <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold text-cyber-green">SİSTEM AKTİF</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                            <span className="text-xs font-bold text-cyber-purple">EFE</span>
                        </div>
                    </div>
                </header>

                <div className="p-8 pb-32">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
