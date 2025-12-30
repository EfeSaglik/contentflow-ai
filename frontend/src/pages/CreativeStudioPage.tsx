import React, { useState } from 'react';
import axios from 'axios';
import { Upload, Palette, Layers, Wand2, Image as ImageIcon, Download } from 'lucide-react';

const CreativeStudioPage = () => {
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [theme, setTheme] = useState("Lüks & Minimal");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const generateCreative = async () => {
        if (!image) return;
        setLoading(true);
        const formData = new FormData();
        formData.append('image', image);
        formData.append('theme', theme);

        try {
            const res = await axios.post('http://127.0.0.1:8000/generate-ad-creative', formData);
            setResult(res.data);
        } catch (err) {
            console.error(err);
            alert("Hata oluştu.");
        }
        finally { setLoading(false); }
    };

    return (
        <div className="p-6 text-white min-h-screen pb-20 max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl shadow-lg shadow-pink-900/20">
                    <Palette className="w-8 h-8 text-white" />
                </div>
                <div>
                    <h1 className="text-3xl font-black italic uppercase tracking-tighter">AI <span className="text-pink-500">Kreatif</span> Stüdyo</h1>
                    <p className="text-gray-400 text-sm italic">Ürün görselini yükle, yapay zeka arka planı temizleyip reklam afişi tasarlasın.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 glass-card">
                        {!preview ? (
                            <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-pink-500/50 transition bg-black/20">
                                <Upload className="w-8 h-8 mb-2 text-pink-400" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Ürün Görseli Yükle</span>
                                <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                            </label>
                        ) : (
                            <div className="relative h-48 rounded-xl overflow-hidden border border-white/10">
                                <img src={preview} className="w-full h-full object-cover opacity-60" alt="Preview" />
                                <button onClick={() => { setImage(null); setPreview(null); setResult(null) }} className="absolute top-2 right-2 bg-black/60 p-2 rounded-full text-xs hover:bg-red-500 transition border border-white/20">❌</button>
                            </div>
                        )}

                        <div className="mt-6">
                            <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-2 block">Tasarım Teması</label>
                            <select value={theme} onChange={(e) => setTheme(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-pink-500 transition-colors text-sm font-bold">
                                <option>Lüks & Minimal</option>
                                <option>Doğa & Organik</option>
                                <option>Neon & Cyberpunk</option>
                                <option>Ofis & Kurumsal</option>
                                <option>Pastel & Yumuşak</option>
                            </select>
                        </div>

                        <button onClick={generateCreative} disabled={loading || !image} className="w-full mt-6 py-4 bg-gradient-to-r from-pink-600 to-rose-600 rounded-xl font-black uppercase tracking-[0.2em] text-xs hover:scale-[1.02] transition flex items-center justify-center gap-2 shadow-lg shadow-pink-900/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                            {loading ? <Wand2 className="w-5 h-5 animate-spin" /> : <Layers className="w-5 h-5" />}
                            {loading ? "Tasarım Yapılıyor..." : "Sihirli Tasarımı Oluştur"}
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-8">
                    {result ? (
                        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10 group glass-card">
                            {/* Background */}
                            <img
                                src={`https://source.unsplash.com/1600x900/?${result.creative_data.background_keyword}`}
                                className="absolute inset-0 w-full h-full object-cover transition duration-1000 group-hover:scale-105"
                                alt="Background"
                            />
                            <div className="absolute inset-0 bg-black/40"></div>

                            {/* Product (Background Removed) */}
                            <div className="absolute inset-0 flex items-center justify-center p-12">
                                <img
                                    src={result.processed_image}
                                    className="max-h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] filter brightness-110 group-hover:-translate-y-4 transition duration-700 ease-out"
                                    alt="Processed Product"
                                />
                            </div>

                            {/* Text Overlay */}
                            <div className="absolute bottom-0 left-0 w-full p-10 bg-gradient-to-t from-black via-black/60 to-transparent">
                                <h2 className="text-5xl font-black text-white leading-tight mb-2 italic tracking-tighter uppercase" style={{ color: result.creative_data.accent_color }}>
                                    {result.creative_data.headline}
                                </h2>
                                <p className="text-xl text-white/80 font-bold tracking-tight max-w-2xl">{result.creative_data.subheadline}</p>
                            </div>

                            {/* Status Badge */}
                            <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 z-10">
                                <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Creative Stüdyo Çıktısı</span>
                            </div>

                            {/* Download Button */}
                            <button className="absolute top-6 right-6 p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-300">
                                <Download className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-600 bg-white/5 rounded-3xl border border-white/5 border-dashed min-h-[500px] glass-card">
                            <ImageIcon className="w-20 h-20 mb-6 opacity-10" />
                            <p className="text-lg font-black uppercase tracking-widest text-white/10 italic">Reklam Alanı Beklemede</p>
                            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/5 mt-2">Görsel Analizi Bekliyor</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreativeStudioPage;
