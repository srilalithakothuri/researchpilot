'use client'

import { useState } from 'react'
import { 
  Plus, 
  FileText, 
  FolderOpen, 
  Search, 
  MoreVertical,
  StickyNote,
  ListOrdered,
  FileEdit,
  BookOpen,
  Clock,
  Star,
  Trash2,
  Edit3,
  Copy,
  ChevronRight
} from 'lucide-react'
import { TopNavbar } from '@/components/top-navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import type { Document } from '@/lib/types'

// Demo documents
const demoDocuments: Document[] = [
  {
    id: '1',
    title: 'Literature Review Draft',
    content: 'This literature review examines the current state of machine learning applications in healthcare...',
    type: 'draft',
    tags: ['ML Healthcare', 'Literature Review'],
    createdAt: new Date(Date.now() - 3600000),
    updatedAt: new Date(Date.now() - 3600000),
  },
  {
    id: '2',
    title: 'Research Notes - Deep Learning in Diagnostics',
    content: 'Key findings from recent papers on deep learning for medical diagnosis...',
    type: 'note',
    tags: ['Deep Learning', 'Diagnostics'],
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 43200000),
  },
  {
    id: '3',
    title: 'Methodology Outline',
    content: '1. Research Design\n2. Data Collection\n3. Analysis Methods\n4. Validation...',
    type: 'outline',
    tags: ['Methodology'],
    createdAt: new Date(Date.now() - 172800000),
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: '4',
    title: 'Paper Summary - Explainable AI in Healthcare',
    content: 'Summary of key findings from the XAI healthcare paper...',
    type: 'summary',
    tags: ['XAI', 'Summary'],
    paperId: '2',
    createdAt: new Date(Date.now() - 259200000),
    updatedAt: new Date(Date.now() - 172800000),
  },
  {
    id: '5',
    title: 'Abstract Draft v2',
    content: 'This paper presents a novel approach to...',
    type: 'draft',
    tags: ['Abstract'],
    createdAt: new Date(Date.now() - 345600000),
    updatedAt: new Date(Date.now() - 259200000),
  },
  {
    id: '6',
    title: 'Introduction Notes',
    content: 'Key points to cover in the introduction section...',
    type: 'note',
    tags: ['Introduction'],
    createdAt: new Date(Date.now() - 432000000),
    updatedAt: new Date(Date.now() - 345600000),
  },
]

const documentTypes = [
  { value: 'note', label: 'Note', icon: StickyNote },
  { value: 'outline', label: 'Outline', icon: ListOrdered },
  { value: 'draft', label: 'Draft', icon: FileEdit },
  { value: 'summary', label: 'Summary', icon: BookOpen },
]

export default function DocSpacePage() {
  const [documents, setDocuments] = useState(demoDocuments)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<string | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null)

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = searchQuery === '' ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.join(' ').toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesType = filterType === null || doc.type === filterType
    
    return matchesSearch && matchesType
  })

  const getTypeInfo = (type: string) => {
    return documentTypes.find(t => t.value === type) || documentTypes[0]
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="flex flex-col min-h-screen">
      <TopNavbar title="DocSpace" />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">DocSpace</h1>
              <p className="text-muted-foreground">
                Organize your notes, outlines, and drafts
              </p>
            </div>
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="glow-primary-hover">
                  <Plus className="mr-2 h-4 w-4" />
                  New Document
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Document</DialogTitle>
                  <DialogDescription>
                    Choose a document type and start writing
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-3 py-4">
                  {documentTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => {
                        setIsCreateOpen(false)
                        // In a real app, this would create a new document
                      }}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-primary/10">
                        <type.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{type.label}</span>
                    </button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-secondary/50"
              />
            </div>
            <div className="flex items-center gap-2">
              {documentTypes.map((type) => (
                <Button
                  key={type.value}
                  variant="outline"
                  size="sm"
                  className={cn(
                    "gap-2",
                    filterType === type.value && "bg-primary/10 border-primary/50 text-primary"
                  )}
                  onClick={() => setFilterType(filterType === type.value ? null : type.value)}
                >
                  <type.icon className={cn("h-4 w-4", filterType === type.value ? "text-primary" : "text-muted-foreground")} />
                  <span className="hidden sm:inline">{type.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {documentTypes.map((type) => {
              const count = documents.filter(d => d.type === type.value).length
              return (
                <Card key={type.value} className="glass-card border-border/50">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-primary/10">
                      <type.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{count}</p>
                      <p className="text-sm text-muted-foreground">{type.label}s</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Documents Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocuments.map((doc) => {
              const typeInfo = getTypeInfo(doc.type)
              return (
                <Card 
                  key={doc.id} 
                  className="glass-card border-border/50 hover:bg-secondary/30 transition-colors group cursor-pointer"
                  onClick={() => setSelectedDoc(doc)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-primary/10">
                          <typeInfo.icon className="h-4 w-4 text-primary" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {typeInfo.label}
                        </Badge>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit3 className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="h-4 w-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Star className="h-4 w-4 mr-2" />
                            Add to Favorites
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <CardTitle className="text-base line-clamp-1 mt-2">
                      {doc.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {doc.content}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {doc.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {doc.tags.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{doc.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDate(doc.updatedAt)}
                      </span>
                      {doc.paperId && (
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          Linked
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredDocuments.length === 0 && (
            <div className="text-center py-12">
              <FolderOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">No documents found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery || filterType 
                  ? 'Try adjusting your search or filters'
                  : 'Create your first document to get started'}
              </p>
              <Button onClick={() => setIsCreateOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Document
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Document Preview Dialog */}
      <Dialog open={!!selectedDoc} onOpenChange={() => setSelectedDoc(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
          {selectedDoc && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                      {(() => {
                        const typeInfo = getTypeInfo(selectedDoc.type)
                        return (
                          <>
                            <div className="h-6 w-6 rounded flex items-center justify-center bg-primary/10">
                              <typeInfo.icon className="h-3 w-3 text-primary" />
                            </div>
                        <Badge variant="secondary" className="text-xs">
                          {typeInfo.label}
                        </Badge>
                      </>
                    )
                  })()}
                </div>
                <DialogTitle>{selectedDoc.title}</DialogTitle>
                <DialogDescription>
                  Last updated {formatDate(selectedDoc.updatedAt)}
                </DialogDescription>
              </DialogHeader>
              <div className="flex-1 overflow-auto py-4">
                <div className="prose prose-sm prose-invert max-w-none">
                  {selectedDoc.content.split('\n').map((line, i) => (
                    <p key={i}>{line || '\u00A0'}</p>
                  ))}
                </div>
              </div>
              <DialogFooter className="flex-shrink-0">
                <div className="flex flex-wrap gap-1 flex-1">
                  {selectedDoc.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button variant="outline" onClick={() => setSelectedDoc(null)}>
                  Close
                </Button>
                <Button className="glow-primary-hover">
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
