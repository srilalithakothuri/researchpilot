# 🔬 ResearchHub AI

An AI-powered research assistant platform that guides researchers, academics, and students through every stage of their research journey — from literature discovery to paper writing.

---

## ✨ Features

### 🧭 Research Mentor
An AI-powered mentor that generates a **structured, personalized research path** for any topic you provide. It produces:
- Learning Path
- Key Papers
- Methods Used
- Relevant Datasets
- Research Opportunities (unexplored areas, research ideas, improvement gaps)
- Suggested Research Direction

Powered by the **Groq LLM API** via a FastAPI backend endpoint (`POST /mentor`).

---

### 💬 AI Chat Assistant
A real-time conversational assistant for researchers to ask questions, brainstorm ideas, and get explanations on academic topics.

- Messages are sent to the backend (`POST /chat`) and answered by the Groq AI model.
- Full chat history is persisted in **MongoDB** and retrievable via `GET /chat/history`.
- The frontend chat page provides a clean, interactive messaging UI with conversation history displayed inline.

---

### 📝 DocSpace — AI Document Editor
A rich document editing workspace designed for research writing. Features include:
- Create and manage research documents (notes, outlines, drafts, summaries)
- AI writing tools: **AI Enhance** (make text academic, concise, or elaborate) and **Humanize Mode** (add natural voice while maintaining academic rigor)
- Multiple document types supported: Note, Outline, Draft, Summary
- Documents are saved and listed via the backend Notes API (`POST /notes`, `GET /notes`)

---

### 📚 Research Library
A personal knowledge base for organizing your research resources:
- Add and manage papers, links, and references
- Categorize resources by type (Paper, Book, Article, Dataset, Video)
- Filter by tags (Machine Learning, NLP, Computer Vision, Deep Learning, etc.)
- Bookmark and track reading status with a clean card-based UI

---

### 📄 Paper Guide
An AI-assisted paper writing guide to help researchers structure and write better academic papers:
- Step-by-step guidance through paper sections (Abstract, Introduction, Literature Review, Methodology, Results, Discussion, Conclusion)
- Writing quality checklists for each section
- Progress tracking through the writing process
- Templates and writing tips for each paper section

---

### 📤 Upload & Analyze
A document upload interface that allows researchers to:
- Upload PDFs, DOCX, and TXT research documents
- Analyze uploaded documents with AI
- Extract key insights, summaries, and relevant points from uploaded content

---

### 📊 Dashboard
A central overview hub providing:
- Quick access to all platform features
- Activity summary and recent documents
- Research progress tracking at a glance

---

### 🔐 Authentication
- Secure **login page** with email/password authentication
- Route protection for all dashboard pages

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| Next.js 16 | React framework with App Router |
| TypeScript | Type-safe development |
| Tailwind CSS v4 | Utility-first styling |
| Radix UI | Accessible component primitives |
| Lucide React | Icon library |
| Recharts | Data visualization |
| next-themes | Dark/light mode theming |
| Sonner | Toast notifications |

### Backend
| Technology | Purpose |
|---|---|
| FastAPI | Python web framework |
| Groq API | LLM inference (AI responses) |
| MongoDB | Chat history persistence |
| PyMongo | MongoDB driver |
| Uvicorn | ASGI server |
| python-dotenv | Environment variable management |

---

## 📁 Project Structure

```
ResearchHub-AI/
├── backend/
│   ├── main.py              # FastAPI app entry point
│   ├── db.py                # MongoDB connection
│   ├── requirements.txt     # Python dependencies
│   ├── routes/
│   │   ├── chat.py          # AI Chat endpoints
│   │   ├── mentor.py        # Research Mentor endpoint
│   │   └── notes.py         # Notes CRUD endpoints
│   └── services/
│       └── groq_client.py   # Groq LLM client
│
└── frontend/
    ├── app/
    │   ├── page.tsx             # Landing page
    │   ├── login/               # Authentication
    │   └── (dashboard)/
    │       ├── dashboard/       # Overview dashboard
    │       ├── chat/            # AI Chat interface
    │       ├── research-mentor/ # Research path generator
    │       ├── docspace/        # AI document editor
    │       ├── library/         # Research library
    │       ├── paper-guide/     # Paper writing guide
    │       └── upload/          # Document upload & analysis
    ├── components/
    │   ├── app-sidebar.tsx      # Navigation sidebar
    │   ├── top-navbar.tsx       # Top navigation bar
    │   └── ui/                  # Shared UI components
    └── styles/                  # Global styles
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB (local or Atlas)
- Groq API Key

---

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file in the `backend/` directory:

```env
GROQ_API_KEY=your_groq_api_key_here
```

Start the backend server:

```bash
uvicorn main:app --reload
```

The backend will run at `http://localhost:8000`.

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:3000`.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/mentor` | Generate research path for a topic |
| `POST` | `/chat` | Send a message to the AI assistant |
| `GET` | `/chat/history` | Retrieve full chat history |
| `POST` | `/notes` | Create a new note/document |
| `GET` | `/notes` | Retrieve all notes/documents |

---

## 🌐 Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Your Groq API key for LLM inference |

---

## 📜 License

This project is for academic and research purposes.

---

> Built with ❤️ to accelerate the research journey for students and academics worldwide.
