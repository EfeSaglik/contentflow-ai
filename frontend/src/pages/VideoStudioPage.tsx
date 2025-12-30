import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Upload, Play, Pause, Clapperboard, Music, Video, RefreshCw, Volume2, VolumeX } from 'lucide-react';

interface Scene { time: string; action: string; text: string; }
interface VideoResult { video_title: string; music_vibe: string; scenes: Scene[]; }

const VideoStudioPage = () => {
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<VideoResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeScene, setActiveScene] = useState(0);

    // Audio Config
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const DEMO_MUSIC_URL = "https://cdn.pixabay.com/download/audio/2022/03/24/audio_191b29dfc0.mp3?filename=summer-party-15-seconds-104938.mp3";

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
            setError(null);
            stopMusic();
        }
    };

    const toggleMusic = () => {
        if (!audioRef.current) {
            audioRef.current = new Audio(DEMO_MUSIC_URL);
            audioRef.current.volume = 0.5;
            audioRef.current.loop = true;
        }
        if (isAudioPlaying) audioRef.current.pause();
        else audioRef.current.play().catch(e => console.log(e));
        setIsAudioPlaying(!isAudioPlaying);
    };

    const stopMusic = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsAudioPlaying(false);
        }
    };

    const generateStoryboard = async () => {
        if (!image) return;
        setLoading(true);
        setError(null);
        stopMusic();
        const formData = new FormData();
        formData.append('image', image);
        try {
            const response = await axios.post('http://127.0.0.1:8000/generate-storyboard', formData);
            if (response.data && response.data.scenes) setResult(response.data);
            else setResult({ video_title: response.data.video_title || "Başlık Yok", music_vibe: "Belirsiz", scenes: [] });
        } catch (err) { setError("Hata oluştu."); }
        finally { setLoading(false); }
    };

    useEffect(() => {
        let interval: any;
        if (isPlaying && result && result.scenes.length > 0) {
            interval = setInterval(() => {
                setActiveScene((prev) => {
                    if (prev >= result.scenes.length - 1) { setIsPlaying(false); return 0; }
                    return prev + 1;
                });
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, result]);

    return (
        <div className="p-6 text-white min-h-screen pb-20">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 font-black italic uppercase tracking-tighter">AI Video <span className="text-purple-500">Yönetmeni</span></h1>
                    <p className="text-gray-400 text-sm italic">Görselinizi yükleyin, Türkçe senaryonuz hazırlansın.</p>
                </div>
                {result && result.scenes?.length > 0 && (
                    <button onClick={() => setIsPlaying(!isPlaying)} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition ${isPlaying ? 'bg-red-600 text-white animate-pulse' : 'bg-white text-black'}`}>
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        {isPlaying ? "KAYITTA" : "Senaryoyu Oynat"}
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 glass-card">
                        {!preview ? (
                            <label className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-purple-500/50 transition">
                                <Upload className="w-10 h-10 mb-2 text-purple-400" />
                                <span className="text-sm text-gray-400 uppercase font-bold tracking-widest">Ürün Görseli Yükle</span>
                                <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                            </label>
                        ) : (
                            <div className="relative">
                                <img src={preview} className="w-full h-64 object-cover rounded-xl border border-white/10 shadow-xl" />
                                <button onClick={() => { setPreview(null); setResult(null); stopMusic(); }} className="absolute top-2 right-2 bg-black/60 p-2 rounded-full border border-white/20 hover:bg-red-500 transition"><RefreshCw className="w-4 h-4 text-white" /></button>
                            </div>
                        )}
                        {preview && !loading && !result && (
                            <button onClick={generateStoryboard} className="w-full mt-4 py-4 bg-purple-600 rounded-xl font-bold hover:bg-purple-500 transition flex items-center justify-center gap-2 uppercase tracking-widest text-xs">
                                <Video className="w-5 h-5" /> Yönetmen Motorunu Başlat
                            </button>
                        )}
                        {loading && <div className="mt-6 text-center"><p className="text-purple-400 animate-pulse text-sm font-black uppercase tracking-widest">Türkçe senaryo yazılıyor...</p></div>}
                        {error && <div className="mt-4 p-4 bg-red-500/10 text-red-200 rounded-xl border border-red-500/20">{error}</div>}
                    </div>
                </div>

                <div className="lg:col-span-8">
                    {result ? (
                        <div className="bg-[#111] border-4 border-gray-800 rounded-3xl p-8 relative shadow-2xl glass-card overflow-hidden">
                            <div className="absolute top-6 right-6 flex gap-3 font-mono text-xs">
                                <div className="text-red-500 bg-red-900/20 px-2 py-1 rounded flex items-center gap-2 border border-red-500/30 font-black uppercase tracking-widest"><div className={`w-2 h-2 bg-red-500 rounded-full ${isPlaying ? 'animate-ping' : ''}`}></div> REC</div>
                            </div>
                            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-2 text-white">{result.video_title}</h2>

                            <div className="flex items-center gap-4 mb-8">
                                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-purple-400 bg-purple-900/10 px-3 py-1 rounded-lg border border-purple-500/20">
                                    <Music className="w-4 h-4" /> <span>Öneri: {result.music_vibe}</span>
                                </div>
                                <button onClick={toggleMusic} className={`flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] uppercase font-black tracking-widest transition ${isAudioPlaying ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'}`}>
                                    {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                                    {isAudioPlaying ? "Müziği Durdur" : "Örnek Müziği Çal"}
                                </button>
                            </div>

                            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                {result.scenes?.map((scene, index) => (
                                    <div key={index} onClick={() => setActiveScene(index)} className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${index === activeScene && isPlaying ? 'bg-purple-600 text-white border-purple-400 scale-[1.02] shadow-xl shadow-purple-900/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}>
                                        <div className="flex justify-between items-start mb-2"><span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded bg-black/30 text-gray-400">{scene.time}</span></div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                            <div><p className="text-[9px] uppercase font-black tracking-widest text-white/20 mb-1">Görsel Eylem</p><p className="text-sm font-medium italic">🎥 {scene.action}</p></div>
                                            <div className={`p-3 rounded-xl border-l-4 ${index === activeScene && isPlaying ? 'bg-black/20 border-white' : 'bg-black/20 border-purple-500'}`}><p className="text-[9px] uppercase font-black tracking-widest text-white/20 mb-1">Metin</p><p className="text-lg font-black italic uppercase tracking-tighter">"{scene.text}"</p></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-600 bg-white/5 rounded-3xl border border-white/5 border-dashed p-12 text-center">
                            <Clapperboard className="w-20 h-20 mb-6 opacity-10" />
                            <p className="text-lg font-black uppercase tracking-tighter mb-2">Yönetmen Masası Beklemede</p>
                            <p className="text-[10px] uppercase font-bold text-white/5 tracking-widest">Görsel Analizi Bekliyor</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default VideoStudioPage;
