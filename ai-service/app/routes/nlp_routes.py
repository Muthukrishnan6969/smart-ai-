from fastapi import APIRouter
from app.models.schemas import NLPParseRequest, NLPParseResponse
from app.services.nlp_parser import NLPParserService

router = APIRouter(prefix="/nlp", tags=["Natural Language Processing"])

@router.post("/parse-intent", response_model=NLPParseResponse)
def parse_intent(payload: NLPParseRequest):
    return NLPParserService.parse_query(payload.query)
