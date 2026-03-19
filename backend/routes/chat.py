from fastapi import APIRouter
from pydantic import BaseModel
from services.groq_client import client, MODEL
from db import chat_collection

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

@router.post("/chat")
async def chat(data: ChatRequest):

    user_message = data.message

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "user", "content": user_message}
        ],
        temperature=0.5
    )

    ai_reply = response.choices[0].message.content

    # ✅ SAVE TO DB
    chat_collection.insert_one({
        "user": user_message,
        "assistant": ai_reply
    })

    return {"result": ai_reply}

@router.get("/chat/history")
async def get_history():

    chats = list(chat_collection.find({}, {"_id": 0}))

    return {"history": chats}