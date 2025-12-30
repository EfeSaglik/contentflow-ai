import json
import random
import os

# Defined land coordinates for districts to avoid sea placement
district_points = {
    "Nisantasi/Sisli": [
        (41.0520, 28.9920), (41.0545, 28.9950), (41.0500, 28.9900), (41.0580, 28.9850)
    ],
    "Kadikoy_Merkez": [
        (40.9910, 29.0254), (40.9890, 29.0280), (40.9930, 29.0220), (40.9850, 29.0300)
    ],
    "Besiktas_Carsi": [
        (41.0422, 29.0076), (41.0440, 29.0050), (41.0410, 29.0090)
    ],
    "Etiler/Levent": [
        (41.0833, 29.0333), (41.0800, 29.0250), (41.0750, 29.0180)
    ],
    "Fatih/Eminonu": [
        (41.0082, 28.9784), (41.0120, 28.9750), (41.0050, 28.9700)
    ],
    "Bagdat_Caddesi": [
        (40.9630, 29.0680), (40.9680, 29.0600), (40.9580, 29.0750)
    ],
     "Umraniye/Finans": [
        (41.0256, 29.0963), (41.0200, 29.1000), (41.0300, 29.0900)
    ]
}

sectors = ["Giyim", "Kafe & Restoran", "Teknoloji", "Güzellik", "Oto Sanayi"]
adjectives = ["Elit", "Yıldız", "Merkez", "Premium", "Golden", "Lüks", "Esnaf", "Modern"]

data = []

for i in range(1, 351):
    # Pick a district and a specific safe point within it
    dist_name, points_list = random.choice(list(district_points.items()))
    base_coords = random.choice(points_list)
    
    # Add very slight jitter (approx 100-200m) to keep it close to the safe point
    lat = base_coords[0] + random.uniform(-0.002, 0.002)
    lng = base_coords[1] + random.uniform(-0.002, 0.002)
    
    sector = random.choice(sectors)
    name = f"{random.choice(adjectives)} {sector} {random.randint(10,99)}"
    rating = round(random.uniform(3.5, 5.0), 1)
    
    item = {
        "id": i,
        "name": name,
        "sector": sector,
        "district_label": dist_name,
        "lat": lat,
        "lng": lng,
        "rating": rating,
        "reviews": random.randint(15, 500),
        "price_level": random.choice(["₺", "₺₺", "₺₺₺", "₺₺₺₺"]),
        "status": random.choice(["Çok Yoğun", "Sakin", "Normal"]),
        "labor_cost": random.choice(["Düşük", "Orta", "Yüksek"])
    }
    data.append(item)

# Absolute path for clarity
output_dir = "/Users/efe/ContentFlowAI3/ContentFlowAI/backend/data"
os.makedirs(output_dir, exist_ok=True)
output_file = os.path.join(output_dir, "competitors.json")

with open(output_file, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"✅ Generated 350 Realistic, Land-Based Competitor Records at {output_file}")
