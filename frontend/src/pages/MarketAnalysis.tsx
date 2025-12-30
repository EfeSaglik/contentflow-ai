import React, { useState } from 'react';
import axios from 'axios';
import {
    Upload, Scan, TrendingUp, BarChart3, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Advanced Detailed Chart
const DetailedChart = ({ data }: { data: any[] }) => {
    if (!data || data.length === 0) return (
        <div className="bg-[#111] border border-white/10 p-12 rounded-3xl w-full text-center text-gray-600">
            <p className="text-sm">Fiyat geçmişi verisi mevcut değil.</p>
        </div>
    );

    const prices = data.map(d => parseInt(d.price?.toString().replace(/\D/g, '') || '0'));
    const max = Math.max(...prices, 100) * 1.1;
    const min = Math.min(...prices, 0) * 0.9;

    const points = prices.map((p, i) => {
        const x = (i / (prices.length - 1)) * 100;
        const y = 100 - ((p - min) / (max - min)) * 100;
        return `${x},${y}`;
    }).join(" ");

    return (
        <div className="bg-[#111] border border-white/10 p-6 rounded-3xl w-full">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-gray-200 font-bold flex items-center gap-2"><TrendingUp className="w-5 h-5 text-green-400" /> 24 Aylık Detaylı Fiyat Değişimi</h3>
                    <p className="text-xs text-gray-500">Aylık periyotlarla piyasa takibi</p>
                </div>
                <div className="flex gap-2">
                    <span className="text-xs font-mono text-green-400 bg-green-900/20 px-2 py-1 rounded">En Yüksek: {Math.max(...prices)} TL</span>
                    <span className="text-xs font-mono text-red-400 bg-red-900/20 px-2 py-1 rounded">En Düşük: {Math.min(...prices)} TL</span>
                </div>
            </div>

            <div className="h-[250px] w-full relative group">
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div className="border-t border-white/5 w-full h-0"></div>
                    <div className="border-t border-white/5 w-full h-0"></div>
                    <div className="border-t border-white/5 w-full h-0"></div>
                    <div className="border-t border-white/5 w-full h-0"></div>
                </div>

                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                    <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <polyline fill="none" stroke="#22c55e" strokeWidth="1.5" points={points} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                    <polygon fill="url(#chartGradient)" points={`0,100 ${points} 100,100`} />

                    {prices.map((p, i) => {
                        const x = (i / (prices.length - 1)) * 100;
                        const y = 100 - ((p - min) / (max - min)) * 100;
                        return (
                            <circle key={i} cx={x} cy={y} r="0.8" className="fill-white transition-all duration-300 hover:r-2" />
                        )
                    })}
                </svg>

                <div className="flex justify-between mt-2 text-[10px] text-gray-600 font-mono">
                    <span>{data[0]?.date || '-'}</span>
                    <span>{data[Math.floor(data.length / 2)]?.date || '-'}</span>
                    <span>{data[data.length - 1]?.date || '-'}</span>
                </div>
            </div>
        </div>
    );
};

const MarketAnalysis = () => {
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any | null>(null);
    const [scanLine, setScanLine] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const startAnalysis = async () => {
        if (!image) return;
        setLoading(true);
        setScanLine(true);

        const formData = new FormData();
        formData.append('image', image);
        formData.append('city', "İstanbul");

        try {
            const res = await axios.post('http://127.0.0.1:8000/analyze-market-price', formData);
            setResult(res.data);
        } catch (err) { console.error(err); }
        finally {
            setLoading(false);
            setScanLine(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white p-6 pb-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-900/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="flex items-center gap-3 mb-10 relative z-10">
                <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-xl">
                    <Scan className="w-8 h-8 text-green-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Akıllı Pazar Araştırması</h1>
                    <p className="text-gray-400 text-sm">Gelişmiş yapay zeka ile pazar taraması ve anlık fiyat analizi.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">

                {/* LEFT: SCANNER */}
                <div className="lg:col-span-4">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
                        {!preview ? (
                            <label className="flex flex-col items-center justify-center h-[400px] border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-green-500/50 hover:bg-green-500/5 transition-all">
                                <Upload className="w-10 h-10 text-green-400 mb-4" />
                                <h3 className="font-bold text-gray-300">Görsel Yükle</h3>
                                <p className="text-gray-500 text-sm mt-1">Sürükle bırak veya tıkla</p>
                                <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                            </label>
                        ) : (
                            <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/10">
                                <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                                <AnimatePresence>
                                    {(loading || scanLine) && (
                                        <motion.div initial={{ top: "0%" }} animate={{ top: "100%" }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 w-full h-1 bg-green-500 shadow-[0_0_20px_#22c55e] z-20" />
                                    )}
                                </AnimatePresence>
                                {loading && (
                                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-30 font-mono text-green-400 text-sm">
                                        <p>{"> ÜRÜN ANALİZ EDİLİYOR..."}</p>
                                        <p className="mt-2 text-white">{"> %" + Math.floor(Math.random() * 90)}</p>
                                    </div>
                                )}
                                {!loading && <button onClick={() => { setPreview(null); setResult(null) }} className="absolute top-2 right-2 bg-black/60 p-2 rounded-full hover:bg-red-500 transition"><Scan className="w-4 h-4 text-white" /></button>}
                            </div>
                        )}
                        {preview && !loading && !result && (
                            <button onClick={startAnalysis} className="w-full mt-4 py-3 bg-green-600 rounded-xl font-bold hover:bg-green-500 transition shadow-lg shadow-green-900/40">Taramayı Başlat</button>
                        )}
                    </div>
                </div>

                {/* RIGHT: RESULTS (SAFE RENDER FIXED) */}
                <div className="lg:col-span-8">
                    {result ? (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

                            {/* PRODUCT CARD */}
                            <div className="bg-[#0f172a] border border-white/10 p-8 rounded-[2rem] flex justify-between items-center relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 p-16 bg-blue-500/5 blur-[60px] rounded-full pointer-events-none" />
                                <div className="relative z-10">
                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Tespit Edilen Ürün</p>
                                    <h2 className="text-3xl font-black text-white leading-tight">{result?.detected_product || "Bilinmeyen Ürün"}</h2>
                                    <span className="inline-block mt-3 px-3 py-1 bg-white/10 rounded-lg text-[10px] font-black text-gray-300 uppercase tracking-widest border border-white/5">{result?.product_status || "ANALİZ EDİLDİ"}</span>
                                </div>
                                <div className="text-right relative z-10">
                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Piyasa Değeri</p>
                                    <p className="text-5xl font-black text-green-400 tracking-tighter tabular-nums">
                                        {result?.current_market_price?.min || '0'} - {result?.current_market_price?.max || '0'} {result?.current_market_price?.currency || 'TRY'}
                                    </p>
                                    <p className="text-xs font-bold text-gray-500 mt-1 uppercase tracking-wider">{result?.price_range || "Tahmini Aralık"}</p>
                                </div>
                            </div>

                            {/* DETAILED CHART */}
                            {result?.price_history && <DetailedChart data={result.price_history} />}

                            {/* AI VERDICT */}
                            <div className="bg-blue-900/10 border border-blue-500/20 p-6 rounded-[2rem] flex gap-5 items-start shadow-xl shadow-blue-900/10">
                                <div className="p-4 bg-blue-500/20 rounded-2xl text-blue-400 shadow-lg shadow-blue-500/10 shrink-0">
                                    <Info className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-black text-xs uppercase tracking-widest text-blue-300 mb-2">YBS Uzman Görüşü</h4>
                                    <p className="text-sm text-gray-300 leading-relaxed italic font-medium">
                                        "{result?.ai_verdict || result?.target_audience || "Analiz tamamlandı."}"
                                    </p>
                                </div>
                            </div>

                        </motion.div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-700 bg-white/5 rounded-[2rem] border-2 border-dashed border-white/5 p-12 text-center">
                            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                                <BarChart3 className="w-10 h-10 opacity-20" />
                            </div>
                            <p className="font-bold text-xl mb-2">Analiz Bekleniyor</p>
                            <p className="text-sm text-gray-600 max-w-xs">Ürün görselini yüklediğinizde pazar trendi ve fiyat analizi burada görünecektir.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MarketAnalysis;
