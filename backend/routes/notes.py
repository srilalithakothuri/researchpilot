from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from uuid import uuid4

router = APIRouter()

# Temporary DB (later we replace with MongoDB)
notes_db = []

class Note(BaseModel):
    title: str
    content: str
    type: str  # note / outline / draft / summary

@router.post("/notes")
def create_note(note: Note):
    new_note = {
        "id": str(uuid4()),
        "title": note.title,
        "content": note.content,
        "type": note.type
    }
    notes_db.append(new_note)
    return new_note


@router.get("/notes")
def get_notes():
    return notes_db