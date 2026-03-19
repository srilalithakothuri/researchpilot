from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import notes

from routes import mentor, chat

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(mentor.router)
app.include_router(chat.router)
app.include_router(notes.router)
@app.get("/")
def root():
    return {"message": "Backend running 🚀"}