from fastapi import APIRouter
from app.models.schemas import PurchaseIntentFeatures, PurchaseIntentResponse
from app.services.intent_classifier import intent_classifier_service

router = APIRouter(prefix="/intent", tags=["Purchase Intent ML"])

@router.post("/predict", response_model=PurchaseIntentResponse)
def predict_intent(features: PurchaseIntentFeatures):
    return intent_classifier_service.predict_intent(features)
