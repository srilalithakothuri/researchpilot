'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Upload, 
  FileText, 
  X, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Link as LinkIcon,
  Search
} from 'lucide-react'
import { TopNavbar } from '@/components/top-navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

interface UploadedFile {
  id: string
  name: string
  size: number
  status: 'uploading' | 'processing' | 'complete' | 'error'
  progress: number
  error?: string
}

export default function UploadPage() {
  const router = useRouter()
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [doi, setDoi] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const simulateUpload = (file: File) => {
    const uploadFile: UploadedFile = {
      id: Date.now().toString(),
      name: file.name,
      size: file.size,
      status: 'uploading',
      progress: 0,
    }

    setFiles(prev => [...prev, uploadFile])

    // Simulate upload progress
    const interval = setInterval(() => {
      setFiles(prev => prev.map(f => {
        if (f.id === uploadFile.id) {
          const newProgress = Math.min(f.progress + 10, 100)
          if (newProgress === 100) {
            clearInterval(interval)
            // Simulate processing
            setTimeout(() => {
              setFiles(prev => prev.map(file => 
                file.id === uploadFile.id 
                  ? { ...file, status: 'processing' }
                  : file
              ))
              // Simulate completion
              setTimeout(() => {
                setFiles(prev => prev.map(file => 
                  file.id === uploadFile.id 
                    ? { ...file, status: 'complete' }
                    : file
                ))
              }, 1500)
            }, 500)
          }
          return { ...f, progress: newProgress }
        }
        return f
      }))
    }, 200)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      file => file.type === 'application/pdf'
    )
    
    droppedFiles.forEach(simulateUpload)
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      Array.from(e.target.files).forEach(simulateUpload)
    }
  }

  const handleDoiImport = async () => {
    if (!doi) return
    
    const uploadFile: UploadedFile = {
      id: Date.now().toString(),
      name: `Paper from DOI: ${doi}`,
      size: 0,
      status: 'processing',
      progress: 100,
    }
    
    setFiles(prev => [...prev, uploadFile])
    
    // Simulate fetching paper metadata
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setFiles(prev => prev.map(f => 
      f.id === uploadFile.id 
        ? { ...f, status: 'complete', name: 'Deep Learning for Medical Imaging (imported)' }
        : f
    ))
    setDoi('')
  }

  const handleSearch = async () => {
    if (!searchQuery) return
    setIsSearching(true)
    // Simulate search
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSearching(false)
    // In a real app, this would show search results
  }

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return 'N/A'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="flex flex-col min-h-screen">
      <TopNavbar title="Upload PDF" />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Tabs defaultValue="upload" className="space-y-6">
            <TabsList className="bg-secondary/50">
              <TabsTrigger value="upload" className="gap-2">
                <Upload className="h-4 w-4" />
                Upload PDF
              </TabsTrigger>
              <TabsTrigger value="doi" className="gap-2">
                <LinkIcon className="h-4 w-4" />
                Import via DOI
              </TabsTrigger>
              <TabsTrigger value="search" className="gap-2">
                <Search className="h-4 w-4" />
                Search Papers
              </TabsTrigger>
            </TabsList>

            {/* Upload Tab */}
            <TabsContent value="upload">
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Upload PDF Files</CardTitle>
                  <CardDescription>
                    Drag and drop your research papers or click to browse
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Drop Zone */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                      "border-2 border-dashed rounded-2xl p-12 text-center transition-all",
                      isDragging 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50 hover:bg-secondary/30"
                    )}
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className={cn(
                        "h-16 w-16 rounded-2xl flex items-center justify-center transition-colors",
                        isDragging ? "bg-primary/20" : "bg-secondary"
                      )}>
                        <Upload className={cn(
                          "h-8 w-8",
                          isDragging ? "text-primary" : "text-muted-foreground"
                        )} />
                      </div>
                      <div>
                        <p className="text-lg font-medium">
                          {isDragging ? 'Drop files here' : 'Drag & drop PDF files'}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          or click to browse from your computer
                        </p>
                      </div>
                      <input
                        type="file"
                        accept=".pdf"
                        multiple
                        onChange={handleFileInput}
                        className="hidden"
                        id="file-input"
                      />
                      <Button variant="outline" asChild>
                        <label htmlFor="file-input" className="cursor-pointer">
                          Browse Files
                        </label>
                      </Button>
                    </div>
                  </div>

                  {/* File List */}
                  {files.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium">Uploaded Files</h3>
                      {files.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30"
                        >
                          <div className={cn(
                            "h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0",
                            file.status === 'complete' ? "bg-green-500/10" : "bg-primary/10"
                          )}>
                            {file.status === 'complete' ? (
                              <CheckCircle2 className="h-5 w-5 text-green-500" />
                            ) : file.status === 'error' ? (
                              <AlertCircle className="h-5 w-5 text-destructive" />
                            ) : (
                              <FileText className="h-5 w-5 text-primary" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{file.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-muted-foreground">
                                {formatFileSize(file.size)}
                              </span>
                              {file.status === 'uploading' && (
                                <span className="text-xs text-primary">
                                  Uploading {file.progress}%
                                </span>
                              )}
                              {file.status === 'processing' && (
                                <span className="text-xs text-primary flex items-center gap-1">
                                  <Sparkles className="h-3 w-3 animate-pulse" />
                                  Processing with AI
                                </span>
                              )}
                              {file.status === 'complete' && (
                                <span className="text-xs text-green-500">Complete</span>
                              )}
                            </div>
                            {file.status === 'uploading' && (
                              <Progress value={file.progress} className="h-1 mt-2" />
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 flex-shrink-0"
                            onClick={() => removeFile(file.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {files.some(f => f.status === 'complete') && (
                    <div className="flex justify-end">
                      <Button 
                        className="glow-primary-hover"
                        onClick={() => router.push('/library')}
                      >
                        View in Library
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* DOI Import Tab */}
            <TabsContent value="doi">
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Import via DOI</CardTitle>
                  <CardDescription>
                    Enter a DOI to automatically fetch paper metadata
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="doi">Digital Object Identifier (DOI)</Label>
                    <div className="flex gap-3">
                      <Input
                        id="doi"
                        placeholder="e.g., 10.1038/s41591-024-1234"
                        value={doi}
                        onChange={(e) => setDoi(e.target.value)}
                        className="bg-secondary/50"
                      />
                      <Button 
                        onClick={handleDoiImport}
                        disabled={!doi}
                        className="glow-primary-hover"
                      >
                        Import
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-primary" />
                      Auto-Extract Metadata
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      When you import a paper via DOI, we automatically extract title, authors, abstract, keywords, and citation information.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Search Tab */}
            <TabsContent value="search">
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle>Search Academic Papers</CardTitle>
                  <CardDescription>
                    Search across major academic databases
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="search">Search Query</Label>
                    <div className="flex gap-3">
                      <Input
                        id="search"
                        placeholder="e.g., machine learning healthcare diagnosis"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-secondary/50"
                      />
                      <Button 
                        onClick={handleSearch}
                        disabled={!searchQuery || isSearching}
                        className="glow-primary-hover"
                      >
                        {isSearching ? 'Searching...' : 'Search'}
                      </Button>
                    </div>
                  </div>

                  {/* Placeholder for search results */}
                  <div className="text-center py-12 text-muted-foreground">
                    <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Enter a search query to find papers</p>
                    <p className="text-sm mt-1">We search PubMed, arXiv, Semantic Scholar, and more</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
