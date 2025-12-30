import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Lock, User } from 'lucide-react';

const LoginPage = () => {
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen ny-bg flex items-center justify-center p-6 selection:bg-cyber-blue selection:text-black">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card max-w-md w-full p-10 space-y-8 relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-green" />

                <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gradient-to-tr from-cyber-blue to-cyber-purple rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,210,255,0.3)]">
                        <Cpu className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-black tracking-tighter uppercase italic">
                        ContentFlow <span className="text-cyber-blue font-light">AI</span>
                    </h1>
                    <p className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase">Geleceğin İşletme Yönetimi</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-4">
                        <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-cyber-blue transition-colors" />
                            <input
                                type="text"
                                placeholder="Kullanıcı Adı"
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyber-blue/50 focus:bg-white/10 transition-all"
                                required
                            />
                        </div>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-cyber-blue transition-colors" />
                            <input
                                type="password"
                                placeholder="Şifre"
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyber-blue/50 focus:bg-white/10 transition-all"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-black uppercase tracking-widest text-xs rounded-xl hover:shadow-[0_0_30px_rgba(0,210,255,0.3)] hover:scale-[1.02] active:scale-95 transition-all"
                    >
                        Giriş Yap
                    </button>
                </form>

                <p className="text-center text-[10px] text-white/20 uppercase tracking-widest">
                    © 2024 ContentFlow AI • Premium SME Solutions
                </p>
            </motion.div>
        </div>
    );
};

export default LoginPage;
