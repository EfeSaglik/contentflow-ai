import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Star, Users, Activity, Clock } from 'lucide-react';

// Define the modern CSS-based icon
const createCyberIcon = () => {
    return L.divIcon({
        className: 'cyber-marker-container', // Leaflet requires a class here
        html: `<div class="cyber-marker"><div class="cyber-marker-dot"></div></div>`,
        iconSize: [30, 30], // Match the pulse ring size
        iconAnchor: [15, 15] // Center it
    });
};

// Map Themes
const tileLayers = {
    dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    light: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    street: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
};

const CompetitorPage = () => {
    const [competitors, setCompetitors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [theme, setTheme] = useState<'dark' | 'light' | 'street'>('dark');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const formData = new FormData();
                formData.append('lat', '41.0');
                formData.append('lng', '29.0');
                formData.append('sector', 'all');
                // Use 127.0.0.1 for local connection consistency
                const res = await axios.post('http://localhost:8000/analyze-map', formData);
                setCompetitors(res.data);
            } catch (err) {
                console.error(err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="h-[calc(100vh-100px)] w-full relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">

            {/* Control Panel (Floating) */}
            <div className="absolute top-6 left-6 z-[1000] bg-black/80 backdrop-blur-xl p-5 rounded-2xl border border-white/10 text-white shadow-[0_0_50px_rgba(0,0,0,0.5)] min-w-[280px]">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Activity className="text-blue-400 animate-pulse" size={20} />
                    </div>
                    <div>
                        <h2 className="font-black text-sm uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 italic">Marka İstihbaratı</h2>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-tighter">{competitors.length} Lokasyon Analiz Ediliyor</p>
                    </div>
                </div>

                <div className="space-y-3 mt-4">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Görünüm Modu</p>
                    <div className="flex gap-2">
                        {(['dark', 'light', 'street'] as const).map((t) => (
                            <button
                                key={t}
                                onClick={() => setTheme(t)}
                                className={`flex-1 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${theme === t
                                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                                    : 'bg-white/5 text-white/40 hover:bg-white/10'
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-black text-white/30 uppercase">Veri Kapsamı</span>
                        <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest px-2 py-0.5 bg-emerald-400/10 rounded">Aktif</span>
                    </div>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                            <div className="bg-white/5 p-2 rounded-lg">
                                <p className="text-[8px] text-white/30 uppercase font-black">Ort. Puan</p>
                                <p className="text-xs font-black text-yellow-400">4.4 / 5.0</p>
                            </div>
                            <div className="bg-white/5 p-2 rounded-lg">
                                <p className="text-[8px] text-white/30 uppercase font-black">Bölge Verisi</p>
                                <p className="text-xs font-black text-blue-400">İstanbul</p>
                            </div>
                        </div>
                        <p className="text-[9px] text-white/60 italic leading-relaxed border-l-2 border-blue-500 pl-3 py-1 bg-blue-500/5">
                            Yapay zeka analizine göre bölgedeki pazar doygunluğu <span className="text-white font-bold inline-flex items-center gap-1">OPTIMAL <Activity size={10} className="text-emerald-400" /></span> seviyededir.
                        </p>
                    </div>
                </div>
            </div>

            {loading && (
                <div className="absolute inset-0 z-[2000] bg-black/60 backdrop-blur-md flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin shadow-[0_0_30px_rgba(59,130,246,0.2)]"></div>
                    <p className="mt-4 text-xs font-black uppercase tracking-[0.3em] text-blue-400 animate-pulse italic">Sektörel Matris Yükleniyor...</p>
                </div>
            )}

            <MapContainer center={[41.03, 29.01]} zoom={11.5} style={{ height: "100%", width: "100%" }} className="z-0">
                <TileLayer url={tileLayers[theme]} />

                {competitors.map((comp) => (
                    <Marker key={comp.id} position={[comp.lat, comp.lng]} icon={createCyberIcon()}>
                        <Popup className="custom-popup">
                            <div className="p-2 min-w-[220px]">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-black text-xs uppercase tracking-tight text-slate-900">{comp.name}</h3>
                                    <span className="bg-slate-900 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-lg">
                                        {comp.price_level}
                                    </span>
                                </div>

                                <div className="space-y-2 text-[10px]">
                                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                        <div className="flex items-center gap-1.5">
                                            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                                            <span className="font-black text-slate-800">{comp.rating}</span>
                                            <span className="text-[9px] text-slate-400">({comp.reviews} inceleme)</span>
                                        </div>
                                        <span className="text-blue-600 font-bold uppercase tracking-tighter">{comp.sector}</span>
                                    </div>

                                    <div className="flex items-center justify-between py-1">
                                        <div className="flex items-center gap-1.5 text-slate-600">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span className="font-bold">Yoğunluk:</span>
                                        </div>
                                        <span className={`font-black uppercase tracking-tighter ${comp.status === 'Çok Yoğun' ? 'text-red-500' :
                                            comp.status === 'Sakin' ? 'text-emerald-500' :
                                                'text-blue-500'
                                            }`}>{comp.status}</span>
                                    </div>

                                    <div className="flex items-center justify-between py-1">
                                        <div className="flex items-center gap-1.5 text-slate-600">
                                            <Users className="w-3.5 h-3.5" />
                                            <span className="font-bold">İşçilik Maliyeti:</span>
                                        </div>
                                        <span className="font-black text-slate-800 uppercase tracking-tighter">{comp.labor_cost}</span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 bg-slate-900 text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl group flex items-center justify-center gap-2">
                                    Pazar Raporunu Aç
                                    <Activity size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            <style>{`
                .custom-popup .leaflet-popup-content-wrapper {
                    background: white !important;
                    color: #0f172a !important;
                    border-radius: 20px !important;
                    padding: 4px !important;
                    box-shadow: 0 20px 50px rgba(0,0,0,0.3) !important;
                }
                .custom-popup .leaflet-popup-tip {
                    background: white !important;
                }
                .custom-popup .leaflet-popup-content {
                    margin: 8px !important;
                }
                
                /* --- Modern Map Markers --- */
                .cyber-marker {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 30px;
                    height: 30px;
                }

                /* The core dot */
                .cyber-marker-dot {
                    width: 12px;
                    height: 12px;
                    background: radial-gradient(circle at center, #60a5fa, #3b82f6); /* Blue gradient */
                    border-radius: 50%;
                    box-shadow: 0 0 10px #3b82f6, 0 0 20px #3b82f680;
                    z-index: 2;
                    border: 1px solid rgba(255,255,255,0.2);
                }

                /* The pulsing effect */
                .cyber-marker::before {
                    content: '';
                    position: absolute;
                    width: 30px;
                    height: 30px;
                    background-color: rgba(59, 130, 246, 0.3);
                    border-radius: 50%;
                    z-index: 1;
                    animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
                }

                @keyframes pulse-ring {
                    0% { transform: scale(0.33); opacity: 0.8; }
                    80%, 100% { opacity: 0; transform: scale(1.5); }
                }
            `}</style>
        </div>
    );
};

export default CompetitorPage;
