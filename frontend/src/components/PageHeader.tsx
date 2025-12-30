import { useLocation } from 'react-router-dom';

const PageHeader = () => {
    const location = useLocation();

    const pageNames: { [key: string]: string } = {
        '/': 'Genel Özet',
        '/social-media': 'Sosyal Medya Asistanı',
        '/video-studio': 'AI Video Stüdyo',
        '/competitor-analysis': 'Fiyat & Rakip Analizi',
        '/market-research': 'Akıllı Pazar Araştırması',
        '/profile': 'İşletme Profili',
    };

    const currentPage = pageNames[location.pathname] || 'Kontrol Paneli';

    return (
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 backdrop-blur-md sticky top-0 z-[50] bg-black/50">
            <h2 className="text-sm font-black uppercase tracking-widest text-white/60">
                {currentPage}
            </h2>
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl border-green-500/20">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-green-500">SİSTEM AKTİF</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                    <span className="text-xs font-bold text-purple-500">EFE</span>
                </div>
            </div>
        </header>
    );
};

export default PageHeader;
