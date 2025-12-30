import json
import random
import os

# Istanbul Districts Centers (Lat, Lng)
districts = {
    "Kadikoy": (40.9910, 29.0254),
    "Besiktas": (41.0422, 29.0076),
    "Sisli": (41.0529, 28.9877),
    "Fatih": (41.0082, 28.9784),
    "Umraniye": (41.0256, 29.0963),
    "Bakirkoy": (40.9830, 28.8731)
}

sectors = [
    {"type": "fashion", "name_suffix": "Butik", "labor": "Yüksek", "avg": "400-900 TL"},
    {"type": "food", "name_suffix": "Gurme", "labor": "Orta", "avg": "200-500 TL"},
    {"type": "tech", "name_suffix": "Teknoloji", "labor": "Düşük", "avg": "1500-5000 TL"},
    {"type": "industrial", "name_suffix": "Oto & Sanayi", "labor": "Çok Yüksek", "avg": "3000-8000 TL"}
]

data = []

# Generate 300 items
for i in range(1, 301):
    district_name, coords = random.choice(list(districts.items()))
    sector = random.choice(sectors)
    
    # Randomize location slightly around the district center (approx 1-2km radius)
    lat = coords[0] + random.uniform(-0.02, 0.02)
    lng = coords[1] + random.uniform(-0.02, 0.02)
    
    item = {
        "id": i,
        "name": f"{district_name} {sector['name_suffix']} {i}",
        "sector": sector['type'],
        "city": "Istanbul",
        "district": district_name,
        "lat": lat,
        "lng": lng,
        "price_range": sector['avg'],
        "labor_cost": sector['labor'],
        "revenue": f"{random.randint(10, 100)} Bin TL"
    }
    data.append(item)

# Save to backend/data/competitors.json
os.makedirs("backend/data", exist_ok=True)
with open("backend/data/competitors.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("✅ Generated 300 Competitors in backend/data/competitors.json")
