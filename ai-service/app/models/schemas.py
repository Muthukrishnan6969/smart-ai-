from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field

class NLPParseRequest(BaseModel):
    query: str = Field(..., description="Natural language search query from user")

class BudgetSchema(BaseModel):
    min: Optional[float] = None
    max: Optional[float] = None
    currency: str = "USD"

class NLPParseResponse(BaseModel):
    rawQuery: str
    category: Optional[str] = None
    purpose: List[str] = []
    budget: Optional[BudgetSchema] = None
    brandPreference: List[str] = []
    specs: Dict[str, str] = {}
    features: List[str] = []
    intentConfidence: float = 0.95

class PurchaseIntentFeatures(BaseModel):
    searchCount: int = 0
    viewCount: int = 0
    avgDurationSecs: int = 0
    wishlistCount: int = 0
    cartCount: int = 0
    purchaseCount: int = 0
    repeatSearchCount: int = 0
    categoryInteractions: int = 0

class PurchaseIntentResponse(BaseModel):
    intentScore: float
    intentLevel: str
    confidence: float
    topFeatures: List[str] = []

class HybridRecoRequest(BaseModel):
    userId: str
    userAffinities: Dict[str, float] = {}
    candidateProducts: List[Dict[str, Any]]
    limit: int = 10

class HybridRecoResponse(BaseModel):
    rankedProducts: List[Dict[str, Any]]
    algorithmVersion: str = "hybrid-v1.0"
