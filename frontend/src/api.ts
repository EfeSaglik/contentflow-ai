import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

// Helper to get profile from local storage for API requests
const getProfileForApi = () => {
    const saved = localStorage.getItem('cfai_profile');
    return saved ? saved : null;
};

export const analyzeContent = async (image: File, context?: string, tone: string = "Samimi", length: string = "Orta", region: string = "Türkiye") => {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('tone', tone);
    formData.append('length', length);
    formData.append('region', region);

    // Use provided context, or fetch from storage, or use a default fallback
    const business_context = context || getProfileForApi() || "Genel İşletme, Lüks ve Kaliteli Hizmet";
    formData.append('business_context', business_context);

    return api.post('/analyze-content', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};

export const generateStoryboard = async (image: File, context?: string) => {
    const formData = new FormData();
    formData.append('image', image);

    const business_context = context || getProfileForApi() || "Genel İşletme, Video Prodüksiyon";
    formData.append('business_context', business_context);

    return api.post('/generate-storyboard', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};

export const getAiMarketAnalysis = async (lat: number, lng: number, sector: string) => {
    const formData = new FormData();
    formData.append('lat', lat.toString());
    formData.append('lng', lng.toString());
    formData.append('sector', sector);

    return api.post('/analyze-map', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};

export const getConsultantAdvice = async (situation?: string) => {
    const profile = getProfileForApi();
    const url = `/consultant-advice?${situation ? `situation=${situation}&` : ''}${profile ? `profile=${encodeURIComponent(profile)}` : ''}`;
    return api.get(url);
};

export const fetchCompetitors = async () => {
    const response = await api.get('/api/competitors');
    return response.data;
};

export const analyzeMarketPrice = async (
    productName: string,
    features: string,
    region: string,
    audience: string,
    image: File | null = null,
    tone: string = "Samimi",
    length: string = "Orta"
) => {
    const formData = new FormData();
    if (image) formData.append('image', image);
    formData.append('product_name', productName);
    formData.append('features', features);
    formData.append('city', region);
    formData.append('audience', audience);
    formData.append('tone', tone);
    formData.append('length', length);

    const response = await api.post('/analyze-market-price', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response;
};

export const sendChatAssistantMessage = async (message: string, pageContext: string) => {
    return api.post('/chat-assistant', {
        message,
        page_context: pageContext
    });
};

export default api;
