// Research Types
export interface ResearchProject {
  id: string
  title: string
  description: string
  topic: string
  stage: 'ideation' | 'literature-review' | 'methodology' | 'data-collection' | 'analysis' | 'writing' | 'review'
  progress: number
  createdAt: Date
  updatedAt: Date
}

export interface ResearchPath {
  id: string
  projectId: string
  steps: ResearchStep[]
  currentStep: number
}

export interface ResearchStep {
  id: string
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'completed'
  resources: string[]
  tips: string[]
}

// Paper Guide Types
export interface PaperSection {
  id: string
  title: string
  type: 'abstract' | 'introduction' | 'literature-review' | 'methodology' | 'results' | 'discussion' | 'conclusion' | 'references'
  content: string
  status: 'draft' | 'review' | 'complete'
  wordCount: number
}

export interface PaperTemplate {
  id: string
  name: string
  type: 'journal' | 'conference' | 'thesis' | 'dissertation'
  sections: PaperSection[]
}

export interface ChecklistItem {
  id: string
  category: string
  text: string
  checked: boolean
  required: boolean
}

// Chat Types
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  attachments?: Attachment[]
}

export interface Attachment {
  id: string
  name: string
  type: 'pdf' | 'image' | 'document'
  url: string
}

// Library Types
export interface Paper {
  id: string
  title: string
  authors: string[]
  year: number
  journal?: string
  conference?: string
  abstract: string
  keywords: string[]
  pdfUrl?: string
  doi?: string
  citationCount?: number
  addedAt: Date
  tags: string[]
  notes?: string
}

export interface Folder {
  id: string
  name: string
  papers: string[] // Paper IDs
  subfolders: Folder[]
  color?: string
}

// DocSpace Types
export interface Document {
  id: string
  title: string
  content: string
  type: 'note' | 'outline' | 'draft' | 'summary'
  paperId?: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

// User Types
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  institution?: string
  researchInterests: string[]
}

// AI Response Types
export interface AIResponse {
  content: string
  citations?: Citation[]
  suggestions?: string[]
}

export interface Citation {
  text: string
  source: string
  url?: string
}
