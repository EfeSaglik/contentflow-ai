import os
import json
import re
from fastapi import FastAPI, UploadFile, File, Form, Request
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from rembg import remove
from PIL import Image
import io
import base64

# --- AYARLAR ---
# TIER 1 API KEY

genai.configure(api_key=API_KEY)

# --- MODEL SEÇİCİ (SADECE GEMINI 2.5 FLASH) ---
def get_ai_response(inputs):
    # KULLANICI İSTEĞİ: SADECE 2.5 FLASH
    # Başka model denenmeyecek.
    model_name = 'gemini-2.5-flash'
    
    try:
        print(f"🔌 Model başlatılıyor: {model_name}...")
        model = genai.GenerativeModel(model_name)
        response = model.generate_content(inputs)
        print(f"✅ {model_name} BAŞARILI!")
        return response
    except Exception as e:
        print(f"❌ {model_name} HATASI: {e}")
        # Hata fırlat ki frontend boş veri dönsün
        raise ValueError(f"{model_name} yanıt vermedi: {e}")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- GELİŞMİŞ JSON TEMİZLEYİCİ ---
def clean_and_validate_json(text):
    print(f"🤖 AI RAW (İlk 100): {text[:100]}...")
    try:
        # 1. Markdown Temizliği
        text = re.sub(r"```json\s*", "", text, flags=re.IGNORECASE)
        text = re.sub(r"```", "", text)
        
        # 2. CERRAHİ KESİM: İlk '{' ve son '}' arasını al.
        start_idx = text.find('{')
        end_idx = text.rfind('}')
        
        if start_idx != -1 and end_idx != -1:
            text = text[start_idx : end_idx + 1]
        
        return json.loads(text)
    except Exception as e:
        print(f"❌ JSON Parse Hatası: {e}")
        return {} 

@app.get("/")
def read_root():
    return {"status": "Backend Hazır (ONLY v2.5 Flash) 🚀"}

# --- 1. KREATİF REKLAM ---
@app.post("/generate-ad-creative")
async def generate_ad_creative(image: UploadFile = File(...), theme: str = Form(default="Modern")):
    try:
        content = await image.read()
        
        # Remove Background
        img_str = ""
        try:
            input_image = Image.open(io.BytesIO(content))
            output_image = remove(input_image)
            buffered = io.BytesIO()
            output_image.save(buffered, format="PNG")
            img_str = base64.b64encode(buffered.getvalue()).decode("utf-8")
        except:
            img_str = base64.b64encode(content).decode("utf-8")
        
        prompt = f"""
        ROL: Kreatif Direktör. DİL: TÜRKÇE.
        GÖREV: Bu görsel için '{theme}' temalı reklam metinleri yaz.
        SADECE JSON FORMATINDA ÇIKTI VER:
        {{
            "headline": "Kısa başlık",
            "subheadline": "Alt açıklama",
            "background_keyword": "abstract background",
            "accent_color": "#FF5733"
        }}
        """
        res = get_ai_response([{'mime_type': image.content_type, 'data': content}, prompt])
        return {"processed_image": f"data:image/png;base64,{img_str}", "creative_data": clean_and_validate_json(res.text)}
    except Exception as e:
        print(f"Endpoint Hatası: {e}")
        return {"error": str(e)}

# --- 2. VİDEO STÜDYO ---
@app.post("/generate-storyboard")
async def generate_storyboard(image: UploadFile = File(...)):
    try:
        content = await image.read()
        prompt = """
        Bu görselden 15 saniyelik Reels akışı çıkar. 
        SADECE JSON FORMATINDA CEVAP VER:
        {
            "video_title": "Video Başlığı",
            "music_vibe": "Enerjik Pop",
            "scenes": [{"time": "0-3s", "action": "Giriş sahnesi", "text": "Metin"}]
        }
        """
        res = get_ai_response([{'mime_type': image.content_type, 'data': content}, prompt])
        return clean_and_validate_json(res.text)
    except: return {"video_title": "Hata", "scenes": []}

# --- 3. PAZAR ANALİZİ ---
@app.post("/analyze-market-price")
async def analyze_market_price(image: UploadFile = File(...), city: str = Form(default="İstanbul")):
    try:
        content = await image.read()
        prompt = f"""
        Bu ürünün {city} pazarındaki tahmini fiyatını analiz et.
        SADECE JSON FORMATINDA CEVAP VER:
        {{
            "detected_product": "Ürün Adı",
            "current_market_price": {{"min": 100, "max": 200, "currency": "TRY"}},
            "target_audience": "Hedef Kitle",
            "competitors": ["Rakip 1", "Rakip 2"]
        }}
        """
        res = get_ai_response([{'mime_type': image.content_type, 'data': content}, prompt])
        return clean_and_validate_json(res.text)
    except: return {}

# --- 4. SOSYAL MEDYA ---
@app.post("/analyze-content")
async def analyze_content(image: UploadFile = File(...), tone: str = Form(default="Samimi")):
    try:
        content = await image.read()
        prompt = f"Bu görsel için {tone} bir dille Instagram postu hazırla. SADECE JSON: {{sales_focus, story_focus, engagement_focus}}"
        res = get_ai_response([{'mime_type': image.content_type, 'data': content}, prompt])
        return clean_and_validate_json(res.text)
    except: return {}

# --- 5. CHATBOT ---
@app.post("/chat-assistant")
async def chat_assistant(request: Request):
    try:
        body = await request.json()
        user_msg = body.get('message', '')
        res = get_ai_response([f"Sen profesyonel bir iş asistanısın. Türkçe cevap ver. Soru: {user_msg}"])
        return {"reply": res.text}
    except: return {"reply": "Sunucu hatası."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)