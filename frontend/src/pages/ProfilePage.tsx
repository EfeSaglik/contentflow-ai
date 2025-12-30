import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Building2, Target, MessageSquare, MapPin, Sparkles } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

const ProfilePage = () => {
    const { profile, updateProfile } = useProfile();
    const [formData, setFormData] = useState(profile);
    const [saved, setSaved] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateProfile(formData);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-2">
                <h2 className="text-3xl font-black italic uppercase tracking-tighter">İşletme <span className="text-cyber-blue">Profili</span></h2>
                <p className="text-white/40 text-sm italic">AI kimliğinizi ve pazar duruşunuzu özelleştirin.</p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Building2 size={120} />
                </div>

                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8 relative z-10">
                    <div className="space-y-4">
                        <label className="block">
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">İşletme Adı</span>
                            <div className="mt-2 relative">
                                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-blue" />
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyber-blue transition-all"
                                />
                            </div>
                        </label>

                        <label className="block">
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Sektör</span>
                            <div className="mt-2 relative">
                                <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-purple" />
                                <input
                                    type="text"
                                    value={formData.sector}
                                    onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                                    placeholder="Örn: Gurme Şarküteri, Tekstil..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyber-purple transition-all"
                                />
                            </div>
                        </label>

                        <label className="block">
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">İl / İlçe</span>
                            <div className="mt-2 relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-red-500/50 transition-all"
                                />
                            </div>
                        </label>
                    </div>

                    <div className="space-y-4">
                        <label className="block">
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Hedef Kitle</span>
                            <div className="mt-2 relative">
                                <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-green" />
                                <input
                                    type="text"
                                    value={formData.target}
                                    onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                                    placeholder="Örn: Genç profesyoneller, Ev hanımları..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyber-green transition-all"
                                />
                            </div>
                        </label>

                        <label className="block">
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Marka Dili</span>
                            <div className="mt-2 relative">
                                <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                                <select
                                    value={formData.tone}
                                    onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-amber-500/50 transition-all appearance-none cursor-pointer"
                                >
                                    <option value="Samimi & Sıcak">Samimi & Sıcak</option>
                                    <option value="Lüks & Seçkin">Lüks & Seçkin</option>
                                    <option value="Kurumsal & Profesyonel">Kurumsal & Profesyonel</option>
                                    <option value="Eğlenceli & Genç">Eğlenceli & Genç</option>
                                </select>
                            </div>
                        </label>

                        <div className="pt-6">
                            <button
                                type="submit"
                                className={`
                  w-full py-4 rounded-xl flex items-center justify-center gap-2 font-black uppercase tracking-widest text-xs transition-all
                  ${saved ? 'bg-cyber-green text-black' : 'bg-white text-black hover:bg-cyber-blue hover:text-white shadow-xl'}
                `}
                            >
                                {saved ? <Sparkles size={16} /> : <Save size={16} />}
                                {saved ? 'Profil Güncellendi' : 'Ayarları Kaydet'}
                            </button>
                        </div>
                    </div>
                </form>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-card p-6 bg-gradient-to-br from-cyber-blue/10 to-black">
                    <h4 className="text-xs font-black uppercase tracking-widest text-cyber-blue mb-4">AI Modu: Context-Aware</h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                        Şu anda Gemini AI, tüm içerikleri <strong>{formData.name}</strong> markasının <strong>{formData.sector}</strong> sektöründeki kimliğine göre üretiyor.
                    </p>
                </div>
                <div className="glass-card p-6 border-white/5">
                    <h4 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4">Sistem Durumu</h4>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-cyber-green rounded-full shadow-[0_0_10px_rgba(0,255,135,0.5)]" />
                        <span className="text-[10px] font-bold">Veriler LocalStorage'da Güvende</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
