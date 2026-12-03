"""
Sri Maha Ganapathi Mill — Backend API Server
FastAPI REST API with fallbacks and full test coverage.
"""

from contextlib import closing
from datetime import datetime, timezone
import json
import os
import sqlite3
from typing import Optional, List, Dict, Any

try:
    from pydantic import BaseModel, Field
    PYDANTIC_AVAILABLE = True
except ImportError:
    PYDANTIC_AVAILABLE = False
    class BaseModel:
        def __init__(self, **kwargs):
            for k, v in kwargs.items():
                setattr(self, k, v)
    def Field(*args, **kwargs):
        return None

try:
    from fastapi import FastAPI, HTTPException, Query, status
    from fastapi.middleware.cors import CORSMiddleware
    FASTAPI_AVAILABLE = True
except ImportError:
    FASTAPI_AVAILABLE = False

# -------------------------------------------------------------
# Data Models
# -------------------------------------------------------------
class Product(BaseModel):
    id: str
    name_en: str
    name_ta: str
    category: str
    tag_en: str
    tag_ta: str
    description_en: str
    description_ta: str
    packaging: List[str]
    emoji: str

class EnquiryItem(BaseModel):
    name: str
    size: Optional[str] = ""
    qty: int = 1

class EnquiryRequest(BaseModel):
    name: str = Field(..., min_length=2)
    phone: str = Field(..., min_length=10)
    product: Optional[str] = "General"
    items: Optional[List[Dict[str, Any]]] = None
    message: Optional[str] = ""

class EnquiryResponse(BaseModel):
    success: bool
    enquiry_id: str
    message: str
    whatsapp_url: str

# -------------------------------------------------------------
# In-Memory Database / Catalog
# -------------------------------------------------------------
PRODUCTS: List[Dict[str, Any]] = [
    {
        "id": "wheat-flour",
        "name_en": "Wheat Flour (Atta)",
        "name_ta": "கோதுமை மாவு (ஆட்டா)",
        "category": "flour",
        "tag_en": "Bestseller",
        "tag_ta": "விற்பனையில் முதலிடம்",
        "description_en": "Finely ground whole wheat flour, perfect for soft rotis and chapatis. Stone-ground to retain nutrients.",
        "description_ta": "மெல்லிய ரொட்டி மற்றும் சப்பாத்திக்கு ஏற்ற, நுண்ணிய முழு கோதுமை மாவு. ஊட்டச்சத்துகளை தக்கவைக்க கல் அரைப்பு.",
        "packaging": ["500g", "1kg", "5kg"],
        "emoji": "🌾"
    },
    {
        "id": "rice-flour",
        "name_en": "Rice Flour",
        "name_ta": "அரிசி மாவு",
        "category": "rice",
        "tag_en": "Popular",
        "tag_ta": "பிரபலமானது",
        "description_en": "Silky smooth rice flour ideal for idiyappam, kozhukattai, and traditional sweets.",
        "description_ta": "இடியாப்பம், கொழுக்கட்டை மற்றும் பாரம்பரிய இனிப்புகளுக்கு ஏற்ற மென்மையான அரிசி மாவு.",
        "packaging": ["500g", "1kg"],
        "emoji": "🍚"
    },
    {
        "id": "ragi-flour",
        "name_en": "Ragi Flour",
        "name_ta": "ராகி மாவு (கேழ்வரகு)",
        "category": "flour",
        "tag_en": "Healthy",
        "tag_ta": "ஆரோக்கியமானது",
        "description_en": "Nutritious finger millet flour, great for porridge, dosa, and healthy rotis.",
        "description_ta": "கூழ், தோசை மற்றும் ஆரோக்கியமான ரொட்டிக்கு ஏற்ற சத்தான கேழ்வரகு மாவு.",
        "packaging": ["500g", "1kg"],
        "emoji": "🫘"
    },
    {
        "id": "idli-dosa-flour",
        "name_en": "Idli/Dosa Batter Flour",
        "name_ta": "இட்லி/தோசை மாவு",
        "category": "rice",
        "tag_en": "Daily Use",
        "tag_ta": "தினசரி பயன்பாடு",
        "description_en": "Ready-to-use blend of rice and urad dal flour for perfect idlis and crispy dosas.",
        "description_ta": "சரியான இட்லி மற்றும் மொறுமொறுப்பான தோசைக்கான அரிசி மற்றும் உளுந்து மாவு கலவை.",
        "packaging": ["500g", "1kg"],
        "emoji": "🥞"
    },
    {
        "id": "chilli-powder",
        "name_en": "Chilli Powder",
        "name_ta": "மிளகாய் பொடி",
        "category": "spice",
        "tag_en": "Spicy",
        "tag_ta": "காரமானது",
        "description_en": "Vibrant red chilli powder made from handpicked Guntur chillies. Adds perfect heat and colour.",
        "description_ta": "கைகளால் தேர்ந்தெடுக்கப்பட்ட குண்டூர் மிளகாயிலிருந்து தயாரிக்கப்பட்ட தூய சிவப்பு மிளகாய் பொடி.",
        "packaging": ["100g", "250g", "500g"],
        "emoji": "🌶️"
    },
    {
        "id": "turmeric-powder",
        "name_en": "Turmeric Powder",
        "name_ta": "மஞ்சள் பொடி",
        "category": "spice",
        "tag_en": "Pure",
        "tag_ta": "தூய்மையானது",
        "description_en": "Pure turmeric powder with high curcumin content. Bright colour and earthy aroma.",
        "description_ta": "அதிக குர்குமின் கொண்ட தூய மஞ்சள் பொடி. பிரகாசமான நிறம் மற்றும் நறுமணம்.",
        "packaging": ["100g", "250g", "500g"],
        "emoji": "✨"
    },
    {
        "id": "coriander-powder",
        "name_en": "Coriander Powder",
        "name_ta": "கொத்தமல்லி பொடி",
        "category": "spice",
        "tag_en": "Aromatic",
        "tag_ta": "நறுமணமிக்கது",
        "description_en": "Freshly ground coriander seeds powder for aromatic curries and gravies.",
        "description_ta": "நறுமண கறிகள் மற்றும் குழம்புகளுக்கான புதிதாக அரைக்கப்பட்ட தனியா பொடி.",
        "packaging": ["100g", "250g", "500g"],
        "emoji": "🌿"
    },
    {
        "id": "multigrain-flour",
        "name_en": "Multigrain Flour",
        "name_ta": "பல தானிய மாவு",
        "category": "special",
        "tag_en": "Premium",
        "tag_ta": "பிரீமியம்",
        "description_en": "A healthy blend of wheat, ragi, jowar, and bajra for nutritious rotis.",
        "description_ta": "ஊட்டச்சத்தான ரொட்டிக்கு கோதுமை, ராகி, சோளம் மற்றும் கம்பு ஆகியவற்றின் சத்தான கலவை.",
        "packaging": ["500g", "1kg"],
        "emoji": "🥣"
    },
    {
        "id": "besan-flour",
        "name_en": "Besan (Gram Flour)",
        "name_ta": "கடலை மாவு (பேசன்)",
        "category": "flour",
        "tag_en": "Versatile",
        "tag_ta": "பல்துறை",
        "description_en": "Fine chickpea flour for pakoras, sweets, and batters. Silky texture with nutty flavour.",
        "description_ta": "பக்கோடா, இனிப்புகள் மற்றும் பஜ்ஜிக்கு ஏற்ற பட்டுப் போன்ற மென்மையான கடலை மாவு.",
        "packaging": ["250g", "500g", "1kg"],
        "emoji": "🫓"
    },
    {
        "id": "sambar-powder",
        "name_en": "Sambar Powder",
        "name_ta": "சாம்பார் பொடி",
        "category": "special",
        "tag_en": "Signature",
        "tag_ta": "தனித்துவம்",
        "description_en": "Our signature spice blend for authentic South Indian sambar. Family recipe perfected over decades.",
        "description_ta": "உண்மையான தென்னிந்திய சாம்பாருக்கான எங்கள் பாரம்பரிய மசாலா கலவை. பல தசாப்தங்களாக போற்றப்படும் சுவை.",
        "packaging": ["100g", "250g", "500g"],
        "emoji": "🍲"
    },
    {
        "id": "bajra-flour",
        "name_en": "Bajra Flour",
        "name_ta": "கம்பு மாவு",
        "category": "flour",
        "tag_en": "Traditional",
        "tag_ta": "பாரம்பரியம்",
        "description_en": "Pearl millet flour, ideal for traditional rotis and healthy porridge.",
        "description_ta": "பாரம்பரிய ரொட்டி மற்றும் சத்தான கம்மங்கூழுக்கு ஏற்ற உயர்தர கம்பு மாவு.",
        "packaging": ["500g", "1kg"],
        "emoji": "🌾"
    },
    {
        "id": "cumin-powder",
        "name_en": "Cumin Powder",
        "name_ta": "சீரக பொடி",
        "category": "spice",
        "tag_en": "Essential",
        "tag_ta": "அத்தியாவசியம்",
        "description_en": "Aromatic cumin powder for adding warm, earthy flavour to your dishes.",
        "description_ta": "உங்கள் சமையலில் தனித்துவ நறுமணத்தையும் செரிமான நன்மையையும் சேர்க்கும் சீரக பொடி.",
        "packaging": ["100g", "250g"],
        "emoji": "🫙"
    },
    {
        "id": "coconut-oil",
        "name_en": "Coconut Oil (100% Mara Chekku)",
        "name_ta": "தேங்காய் எண்ணெய் (100% மரச்செக்கு)",
        "category": "oil",
        "tag_en": "100% Mara Chekku",
        "tag_ta": "100% தூய மரச்செக்கு",
        "description_en": "100% pure cold-pressed coconut oil extracted using traditional wooden chekku. Unrefined, unbleached, with fresh natural coconut aroma.",
        "description_ta": "பாரம்பரிய மரச்செக்கில் பிழியப்பட்ட 100% தூய தேங்காய் எண்ணெய். சமையல் மற்றும் தலைமுடி பராமரிப்புக்கு சிறந்தது.",
        "packaging": ["500ml", "1L", "5L"],
        "emoji": "🥥"
    },
    {
        "id": "sesame-oil",
        "name_en": "Sesame Oil / Gingelly (Mara Chekku)",
        "name_ta": "நல்லெண்ணெய் (மரச்செக்கு)",
        "category": "oil",
        "tag_en": "100% Mara Chekku",
        "tag_ta": "100% தூய மரச்செக்கு",
        "description_en": "Authentic wooden chekku cold-pressed sesame oil prepared with traditional palm jaggery. Rich golden colour and natural antioxidants.",
        "description_ta": "பனை வெல்லம் சேர்த்து பாரம்பரிய மரச்செக்கில் பிழியப்பட்ட உயர்தர நல்லெண்ணெய்.",
        "packaging": ["500ml", "1L", "5L"],
        "emoji": "🫒"
    },
    {
        "id": "groundnut-oil",
        "name_en": "Groundnut Oil (Mara Chekku)",
        "name_ta": "கடலை எண்ணெய் (மரச்செக்கு)",
        "category": "oil",
        "tag_en": "100% Mara Chekku",
        "tag_ta": "100% தூய மரச்செக்கு",
        "description_en": "Traditional wooden cold-pressed peanut oil from handpicked premium groundnuts. Zero chemicals, cholesterol-free.",
        "description_ta": "தேர்ந்தெடுக்கப்பட்ட தரமான வேர்க்கடலையிலிருந்து மரச்செக்கில் பிழியப்பட்ட தூய கடலை எண்ணெய்.",
        "packaging": ["1L", "5L"],
        "emoji": "🥜"
    }
]

STORE_INFO = {
    "name": "Sri Maha Ganapathi Mill",
    "tagline_en": "Pure & Fresh Flour Products",
    "tagline_ta": "தரமான மாவு, நம்பகமான சேவை",
    "established_year": 1985,
    "address": "Thurapathi Kovil Mannarkudi Road, Hospital Street, Muthupettai, Tamil Nadu 614704",
    "maps_url": "https://maps.app.goo.gl/18yQecDKu6Kk4S4h8",
    "phone": "+91 97504 93150",
    "whatsapp": "+91 97504 93150",
    "email": "srimahaganapathimill@gmail.com",
    "hours": {
        "monday_to_friday": "7:00 AM – 8:30 PM",
        "saturday": "7:00 AM – 9:00 PM",
        "sunday": "8:00 AM – 1:00 PM"
    },
    "accepted_payments": ["Cash", "UPI", "Google Pay", "PhonePe"]
}

REVIEWS = [
    {
        "id": 1,
        "name": "Priya Shankar",
        "role": "Home Cook, RS Puram",
        "rating": 5,
        "comment_en": "We've been buying wheat flour from Ganapathi Mill for 15 years. The rotis come out soft every single time.",
        "comment_ta": "நாங்கள் 15 ஆண்டுகளாக கணபதி மில்லில் கோதுமை மாவு வாங்குகிறோம். சப்பாத்திகள் எப்போதும் பஞ்சு போல் மென்மையாக இருக்கும்."
    },
    {
        "id": 2,
        "name": "Kumar Rajan",
        "role": "Restaurant Owner, Gandhipuram",
        "rating": 5,
        "comment_en": "As a restaurant owner, I need reliable quality in bulk. Sri Maha Ganapathi Mill delivers fresh flour every morning without fail.",
        "comment_ta": "உணவகத்திற்கு நம்பகமான தரத்தில் மாவு தேவை. ஸ்ரீ மகா கணபதி மில் தினமும் காலையில் தவறாமல் புதிய மாவை வழங்குகிறது."
    },
    {
        "id": 3,
        "name": "Meenakshi Devi",
        "role": "Mother & Health Enthusiast",
        "rating": 5,
        "comment_en": "The ragi flour from here is exceptional — you can taste the difference from packaged brands.",
        "comment_ta": "இங்குள்ள ராகி மாவு மிகச் சிறப்பானது — பாக்கெட் பிராண்டுகளை விட இதன் சுவை முற்றிலும் அலாதியானது."
    }
]

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "enquiries.db")


def init_db(db_path: str = DB_PATH) -> None:
    """Initialize SQLite enquiries table if it does not exist."""
    with closing(sqlite3.connect(db_path)) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS enquiries (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                product TEXT,
                items_json TEXT,
                message TEXT,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def save_enquiry_record(record: Dict[str, Any], db_path: str = DB_PATH) -> None:
    """Persist an enquiry record to SQLite and append to in-memory cache."""
    init_db(db_path)
    items_json = json.dumps(record.get("items") or [], ensure_ascii=False)
    created_at = record.get("created_at") or datetime.now(timezone.utc).isoformat()
    record["created_at"] = created_at
    with closing(sqlite3.connect(db_path)) as conn:
        conn.execute(
            """
            INSERT OR REPLACE INTO enquiries (id, name, phone, product, items_json, message, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                record["id"],
                record["name"],
                record["phone"],
                record.get("product") or "General",
                items_json,
                record.get("message") or "",
                created_at,
            ),
        )
        conn.commit()


def load_enquiry_records(db_path: str = DB_PATH) -> List[Dict[str, Any]]:
    """Load persisted enquiry records from SQLite ordered newest first."""
    init_db(db_path)
    with closing(sqlite3.connect(db_path)) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute(
            "SELECT id, name, phone, product, items_json, message, created_at FROM enquiries ORDER BY rowid DESC"
        ).fetchall()
    results: List[Dict[str, Any]] = []
    for row in rows:
        try:
            items = json.loads(row["items_json"]) if row["items_json"] else []
        except json.JSONDecodeError:
            items = []
        results.append(
            {
                "id": row["id"],
                "name": row["name"],
                "phone": row["phone"],
                "product": row["product"],
                "items": items,
                "message": row["message"],
                "created_at": row["created_at"],
            }
        )
    return results


init_db()
ENQUIRIES: List[Dict[str, Any]] = load_enquiry_records()

# -------------------------------------------------------------
# FastAPI App Definition
# -------------------------------------------------------------
if FASTAPI_AVAILABLE:
    app = FastAPI(
        title="Sri Maha Ganapathi Mill API",
        description="Official backend API for flour products, store details, and customer enquiries.",
        version="1.0.0"
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/api/health")
    def health_check():
        return {
            "status": "healthy",
            "service": "Sri Maha Ganapathi Mill API",
            "version": "1.0.0"
        }

    @app.get("/api/store")
    def get_store_info():
        return STORE_INFO

    @app.get("/api/products")
    def get_products(category: Optional[str] = Query(None, description="Filter by category")):
        if category and category != "all":
            return [p for p in PRODUCTS if p["category"] == category]
        return PRODUCTS

    @app.get("/api/products/{product_id}")
    def get_product(product_id: str):
        for p in PRODUCTS:
            if p["id"] == product_id or p["name_en"].lower() == product_id.lower():
                return p
        raise HTTPException(status_code=404, detail="Product not found")

    @app.get("/api/reviews")
    def get_reviews():
        return REVIEWS

    @app.post("/api/enquiries", status_code=status.HTTP_201_CREATED)
    def create_enquiry(enquiry: EnquiryRequest):
        import urllib.parse
        import uuid

        enquiry_id = f"ENQ-{uuid.uuid4().hex[:8].upper()}"
        items = enquiry.items or []
        product_summary = enquiry.product or "General"
        if items:
            formatted_items = [
                f"{item.get('name', 'Item')} ({item.get('size', '')}) x {item.get('qty', 1)}".replace(" ()", "")
                for item in items
            ]
            product_summary = ", ".join(formatted_items)

        record = {
            "id": enquiry_id,
            "name": enquiry.name,
            "phone": enquiry.phone,
            "product": product_summary,
            "items": items,
            "message": enquiry.message or "",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        save_enquiry_record(record)
        ENQUIRIES.insert(0, record)

        # Build WhatsApp pre-filled link
        items_block = (
            "\n".join(
                f"  {idx}. {item.get('name', 'Item')}"
                + (f" ({item.get('size')})" if item.get("size") else "")
                + f" × {item.get('qty', 1)}"
                for idx, item in enumerate(items, start=1)
            )
            if items
            else f"📦 Product: {product_summary}"
        )
        if items:
            items_block = f"🧺 *Items List:*\n{items_block}"

        wa_text = (
            f"🌾 *New Enquiry — Sri Maha Ganapathi Mill*\n\n"
            f"🆔 Enquiry ID: {enquiry_id}\n"
            f"👤 Name: {enquiry.name}\n"
            f"📞 Phone: {enquiry.phone}\n"
            f"{items_block}\n"
            f"💬 Message: {enquiry.message or '—'}"
        )
        encoded_msg = urllib.parse.quote(wa_text)
        whatsapp_url = f"https://wa.me/919750493150?text={encoded_msg}"

        return {
            "success": True,
            "enquiry_id": enquiry_id,
            "message": "Enquiry received successfully. We will contact you soon.",
            "whatsapp_url": whatsapp_url
        }

    @app.get("/api/enquiries")
    def list_enquiries():
        return load_enquiry_records()

else:
    app = None

if __name__ == "__main__":
    import uvicorn
    if app:
        uvicorn.run("backend.server:app", host="0.0.0.0", port=8000, reload=True)
    else:
        print("FastAPI is not installed. Install with `pip install fastapi uvicorn`.")

