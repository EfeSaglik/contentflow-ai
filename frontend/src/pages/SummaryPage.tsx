import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Activity, ChevronRight } from 'lucide-react';

const SummaryPage = () => {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Günlük Ciro', value: '₺24,500', change: '+12%', color: 'text-cyber-green' },
                    { label: 'Yeni Etkileşim', value: '8.2k', change: '+24%', color: 'text-cyber-blue' },
                    { label: 'Aktif Kampanyalar', value: '12', change: 'Sabit', color: 'text-cyber-purple' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 border-white/5 hover:border-white/20 transition-all"
                    >
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">{stat.label}</p>
                        <div className="flex items-end justify-between">
                            <h3 className="text-3xl font-black italic">{stat.value}</h3>
                            <span className={`text-xs font-bold ${stat.color}`}>{stat.change}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-8 min-h-[400px]"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-black uppercase italic tracking-tighter">Haftalık Performans</h3>
                        <Activity className="text-cyber-blue w-5 h-5" />
                    </div>
                    <div className="h-64 flex items-end gap-2 px-2">
                        {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ delay: i * 0.1, type: 'spring' }}
                                className="flex-1 bg-gradient-to-t from-cyber-blue/40 to-cyber-blue/80 rounded-t-lg relative group cursor-pointer"
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    ₺{h * 200}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-[10px] font-bold text-white/20 uppercase">
                        <span>Pzt</span><span>Sal</span><span>Çar</span><span>Per</span><span>Cum</span><span>Cmt</span><span>Paz</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-8"
                >
                    <h3 className="text-xl font-black uppercase italic tracking-tighter mb-8">Son Aktiviteler</h3>
                    <div className="space-y-6">
                        {[
                            { title: 'Viral İçerik Oluşturuldu', time: '12 dk önce', type: 'social' },
                            { title: 'Rakip Fiyat Analizi Tamamlandı', time: '45 dk önce', type: 'market' },
                            { title: 'Bölge Analizi Güncellendi', time: '2 sa önce', type: 'map' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                                <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">
                                    <ChevronRight size={16} className="text-cyber-green group-hover:translate-x-1 transition-transform" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">{item.title}</p>
                                    <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default SummaryPage;
