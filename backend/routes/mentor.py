from fastapi import APIRouter
from pydantic import BaseModel
from services.groq_client import client, MODEL

router = APIRouter()   # ✅ THIS IS REQUIRED

class TopicRequest(BaseModel):
    topic: str

@router.post("/mentor")
async def generate_research_path(data: TopicRequest):

    prompt = f"""
You are an AI Research Mentor.

Generate a structured research path for the topic: {data.topic}

IMPORTANT:
Make output clean and structured.

Format EXACTLY like this:

1. Learning Path
2. Key Papers
3. Methods Used
4. Datasets
5. Research Opportunities
6. Suggested Direction

Under "Research Opportunities", include:
- unexplored areas
- possible research ideas
- improvement gaps

Keep everything concise and clear.
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3
    )

    return {"result": response.choices[0].message.content}