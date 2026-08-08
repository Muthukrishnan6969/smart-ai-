import re
from typing import Dict, List, Optional
from app.models.schemas import NLPParseResponse, BudgetSchema

CATEGORY_KEYWORDS = {
    "Laptops": ["laptop", "laptops", "macbook", "notebook", "ultrabook", "thinkpad", "xps", "zenbook"],
    "Audio": ["headphone", "headphones", "earbuds", "earbud", "earphones", "audio", "sound", "headset", "speaker", "noise cancelling"],
    "Monitors": ["monitor", "monitors", "display", "screen", "oled monitor", "ultrawide", "curved monitor"],
    "Smartphones": ["phone", "smartphone", "smartphones", "iphone", "galaxy", "pixel", "android phone"],
    "Wearables": ["watch", "smartwatch", "fitness tracker", "band", "garmin", "apple watch", "wearable"],
}

PURPOSE_KEYWORDS = [
    "coding", "programming", "developer", "software development",
    "gaming", "game", "esports", "competitive gaming",
    "video editing", "photo editing", "content creation", "rendering", "3d modeling",
    "music production", "audio mixing", "studio",
    "office", "productivity", "remote work", "business",
    "student", "college", "school", "study",
    "travel", "commute", "flight", "lightweight", "portable",
    "fitness", "running", "workout", "swimming", "health"
]

BRANDS = [
    "Apple", "Dell", "Sony", "Bose", "LG", "Samsung", "Asus", "Lenovo",
    "Razer", "Garmin", "HP", "Acer", "Microsoft", "Sennheiser"
]

class NLPParserService:
    @staticmethod
    def parse_query(query: str) -> NLPParseResponse:
        text = query.strip()
        lower_text = text.lower()

        # 1. Identify Category
        detected_category: Optional[str] = None
        for cat, kw_list in CATEGORY_KEYWORDS.items():
            if any(kw in lower_text for kw in kw_list):
                detected_category = cat
                break

        # 2. Extract Budget (e.g., "under $1500", "below 2000", "< 1200", "around $800")
        budget_obj: Optional[BudgetSchema] = None
        budget_match = re.search(r'(?:under|below|less than|max|budget of|\$|<)\s*\$?(\d{2,5})', lower_text)
        if budget_match:
            try:
                max_val = float(budget_match.group(1))
                budget_obj = BudgetSchema(max=max_val, currency="USD")
            except ValueError:
                pass

        # 3. Extract Purposes
        detected_purposes: List[str] = []
        for purpose in PURPOSE_KEYWORDS:
            if purpose in lower_text:
                # Normalize synonyms
                if purpose in ["developer", "programming", "software development"]:
                    if "coding" not in detected_purposes:
                        detected_purposes.append("coding")
                elif purpose in ["game", "esports", "competitive gaming"]:
                    if "gaming" not in detected_purposes:
                        detected_purposes.append("gaming")
                elif purpose not in detected_purposes:
                    detected_purposes.append(purpose)

        # 4. Extract Brands
        detected_brands: List[str] = []
        for brand in BRANDS:
            if re.search(rf'\b{re.escape(brand.lower())}\b', lower_text):
                detected_brands.append(brand)

        # 5. Extract Hardware Specs (RAM, Storage, GPU, Resolution, Refresh rate)
        detected_specs: Dict[str, str] = {}
        
        ram_match = re.search(r'(\d{1,2})\s*(?:gb|gig)\s*(?:ram|memory)?', lower_text)
        if ram_match:
            detected_specs["RAM"] = f"{ram_match.group(1)}GB RAM"

        storage_match = re.search(r'(\d{1,3})\s*(?:gb|tb)\s*(?:ssd|storage|nvme)?', lower_text)
        if storage_match:
            detected_specs["Storage"] = storage_match.group(0).upper()

        if "4k" in lower_text:
            detected_specs["Resolution"] = "4K UHD"
        elif "1440p" in lower_text or "2k" in lower_text:
            detected_specs["Resolution"] = "1440p QHD"

        if "oled" in lower_text:
            detected_specs["Panel"] = "OLED"

        hz_match = re.search(r'(\d{2,3})\s*hz', lower_text)
        if hz_match:
            detected_specs["RefreshRate"] = f"{hz_match.group(1)}Hz"

        gpu_match = re.search(r'(rtx\s*\d{4}|gtx\s*\d{4}|m\d\s*max|m\d\s*pro)', lower_text)
        if gpu_match:
            detected_specs["GPU"] = gpu_match.group(0).upper()

        return NLPParseResponse(
            rawQuery=text,
            category=detected_category,
            purpose=detected_purposes,
            budget=budget_obj,
            brandPreference=detected_brands,
            specs=detected_specs,
            features=[],
            intentConfidence=0.96 if detected_category or budget_obj or detected_purposes else 0.75
        )
