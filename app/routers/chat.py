"""Public AI support chat endpoint."""

from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings
from app.schemas import ChatCompletionRequest
from app.security import get_settings
from app.services.chatbot import build_catalog_context, generate_reply

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("/completions")
def complete_chat(
    payload: ChatCompletionRequest,
    settings: Settings = Depends(get_settings),
):
    if not settings.groq_api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI chat is not configured. Set GROQ_API_KEY on the server.",
        )

    messages = [message.model_dump() for message in payload.messages]
    catalog_context = build_catalog_context(
        settings,
        messages[-1]["content"],
    )
    try:
        reply = generate_reply(
            settings.groq_api_key,
            settings.groq_model,
            messages,
            catalog_context,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=str(exc)) from exc
    return {"reply": reply}
