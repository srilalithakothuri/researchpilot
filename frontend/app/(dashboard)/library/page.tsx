'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Plus, 
  FileText, 
  Star, 
  Tag, 
  Calendar,
  ExternalLink,
  MoreVertical,
  Folder,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import type { Paper } from '@/lib/types'

// Demo papers data
const demoPapers: Paper[] = [
  {
    id: '1',
    title: 'Deep Learning for Medical Image Analysis: A Comprehensive Survey',
    authors: ['Smith, J.', 'Johnson, M.', 'Williams, K.'],
    year: 2024,
    journal: 'Nature Medicine',
    abstract: 'This survey provides a comprehensive overview of deep learning methods applied to medical image analysis, covering techniques from convolutional neural networks to transformers...',
    keywords: ['deep learning', 'medical imaging', 'AI', 'healthcare'],
    citationCount: 342,
    addedAt: new Date(Date.now() - 86400000),
    tags: ['Important', 'ML Healthcare'],
    doi: '10.1038/s41591-024-1234',
  },
  {
    id: '2',
    title: 'Explainable AI in Clinical Decision Support Systems',
    authors: ['Brown, A.', 'Davis, R.'],
    year: 2023,
    journal: 'JAMA Network Open',
    abstract: 'We present a framework for implementing explainable artificial intelligence in clinical decision support systems that maintains both accuracy and interpretability...',
    keywords: ['explainable AI', 'clinical decision support', 'interpretability'],
    citationCount: 128,
    addedAt: new Date(Date.now() - 172800000),
    tags: ['To Read'],
    doi: '10.1001/jamanetworkopen.2023.5678',
  },
  {
    id: '3',
    title: 'Privacy-Preserving Machine Learning in Healthcare',
    authors: ['Garcia, E.', 'Lee, S.', 'Chen, W.'],
    year: 2024,
    conference: 'NeurIPS 2024',
    abstract: 'This paper introduces novel techniques for training machine learning models on sensitive healthcare data while preserving patient privacy through federated learning and differential privacy...',
    keywords: ['privacy', 'federated learning', 'healthcare ML'],
    citationCount: 56,
    addedAt: new Date(Date.now() - 259200000),
    tags: ['ML Healthcare', 'Privacy'],
  },
  {
    id: '4',
    title: 'Transformer Models for Electronic Health Records',
    authors: ['Wang, L.', 'Kumar, P.'],
    year: 2023,
    journal: 'Lancet Digital Health',
    abstract: 'We demonstrate how transformer architectures can be adapted to process electronic health records for improved patient outcome prediction...',
    keywords: ['transformers', 'EHR', 'prediction'],
    citationCount: 89,
    addedAt: new Date(Date.now() - 345600000),
    tags: ['Important'],
    doi: '10.1016/S2589-7500(23)00123-4',
  },
  {
    id: '5',
    title: 'Bias Detection and Mitigation in Healthcare AI',
    authors: ['Taylor, R.', 'Anderson, M.', 'White, J.'],
    year: 2024,
    journal: 'Science',
    abstract: 'A systematic analysis of bias in healthcare AI systems with proposed methods for detection and mitigation to ensure equitable outcomes...',
    keywords: ['bias', 'fairness', 'healthcare', 'ethics'],
    citationCount: 234,
    addedAt: new Date(Date.now() - 432000000),
    tags: ['Important', 'Ethics'],
    doi: '10.1126/science.2024.abc1234',
  },
]

const demoFolders = [
  { id: '1', name: 'ML Healthcare', count: 12, color: 'bg-purple-500' },
  { id: '2', name: 'Ethics & Bias', count: 5, color: 'bg-blue-500' },
  { id: '3', name: 'Privacy', count: 3, color: 'bg-green-500' },
  { id: '4', name: 'To Read', count: 8, color: 'bg-orange-500' },
]

export default function LibraryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null)
  const [papers] = useState(demoPapers)

  const filteredPapers = papers.filter(paper => {
    const matchesSearch = searchQuery === '' || 
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.join(' ').toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.keywords.join(' ').toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesFolder = selectedFolder === null || 
      paper.tags.includes(demoFolders.find(f => f.id === selectedFolder)?.name || '')
    
    return matchesSearch && matchesFolder
  })

  return (
    <div className="flex flex-col min-h-screen">
      <TopNavbar title="Research Library" />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            {/* Add Paper */}
            <Button className="w-full glow-primary-hover" asChild>
              <Link href="/upload">
                <Plus className="mr-2 h-4 w-4" />
                Add Paper
              </Link>
            </Button>

            {/* Folders */}
            <Card className="glass-card border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Folders</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <button
                  onClick={() => setSelectedFolder(null)}
                  className={cn(
                    "w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors",
                    selectedFolder === null 
                      ? "bg-primary/10 text-primary" 
                      : "hover:bg-secondary/50 text-muted-foreground"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    All Papers
                  </span>
                  <Badge variant="secondary" className="text-xs">{papers.length}</Badge>
                </button>
                {demoFolders.map((folder) => (
                  <button
                    key={folder.id}
                    onClick={() => setSelectedFolder(folder.id)}
                    className={cn(
                      "w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors",
                      selectedFolder === folder.id 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-secondary/50 text-muted-foreground"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <div className={cn("h-3 w-3 rounded", folder.color)} />
                      {folder.name}
                    </span>
                    <Badge variant="secondary" className="text-xs">{folder.count}</Badge>
                  </button>
                ))}
                <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground mt-2">
                  <Plus className="h-4 w-4 mr-2" />
                  New Folder
                </Button>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card className="glass-card border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Popular Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {['deep learning', 'healthcare', 'AI', 'privacy', 'ethics', 'transformers'].map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="secondary" 
                      className="cursor-pointer hover:bg-primary/20 transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search papers by title, author, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-secondary/50"
                />
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="recent">
                  <SelectTrigger className="w-[140px] bg-secondary/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="citations">Most Cited</SelectItem>
                    <SelectItem value="title">Title A-Z</SelectItem>
                    <SelectItem value="year">Year</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center border rounded-lg bg-secondary/50">
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn("h-9 w-9", viewMode === 'grid' && "bg-primary/10")}
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn("h-9 w-9", viewMode === 'list' && "bg-primary/10")}
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Results Count */}
            <p className="text-sm text-muted-foreground">
              Showing {filteredPapers.length} of {papers.length} papers
            </p>

            {/* Papers Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 gap-4">
                {filteredPapers.map((paper) => (
                  <PaperCard key={paper.id} paper={paper} />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPapers.map((paper) => (
                  <PaperListItem key={paper.id} paper={paper} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

function PaperCard({ paper }: { paper: Paper }) {
  return (
    <Card className="glass-card border-border/50 hover:bg-secondary/30 transition-colors group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base line-clamp-2 group-hover:text-primary transition-colors">
              {paper.title}
            </CardTitle>
            <CardDescription className="mt-1">
              {paper.authors.slice(0, 2).join(', ')}
              {paper.authors.length > 2 && ` +${paper.authors.length - 2}`}
            </CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Details</DropdownMenuItem>
              <DropdownMenuItem>Add to Folder</DropdownMenuItem>
              <DropdownMenuItem>Add Notes</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {paper.abstract}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {paper.year}
          </span>
          {paper.journal && (
            <span className="truncate">{paper.journal}</span>
          )}
          {paper.citationCount && (
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3" />
              {paper.citationCount}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {paper.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function PaperListItem({ paper }: { paper: Paper }) {
  return (
    <div className="glass-card rounded-xl p-4 hover:bg-secondary/30 transition-colors group flex items-start gap-4">
      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        <FileText className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-1">
          {paper.title}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          {paper.authors.slice(0, 3).join(', ')}
          {paper.authors.length > 3 && ` +${paper.authors.length - 3}`}
          {' '} ({paper.year})
        </p>
        <div className="flex flex-wrap gap-1 mt-2">
          {paper.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {paper.citationCount && (
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Star className="h-3 w-3" />
            {paper.citationCount}
          </span>
        )}
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
