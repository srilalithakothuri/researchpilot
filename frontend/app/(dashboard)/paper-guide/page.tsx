'use client'

import { useState } from 'react'
import { 
  Sparkles, 
  Wand2,
  UserCircle,
  Copy,
  Check,
} from 'lucide-react'
import { TopNavbar } from '@/components/top-navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

const demoSections = [
  { id: '1', title: 'Abstract', content: '', wordCount: 0, wordLimit: 300 },
  { id: '2', title: 'Introduction', content: 'Research in machine learning has shown promising results in healthcare applications...', wordCount: 145, wordLimit: 1000 },
  { id: '3', title: 'Literature Review', content: '', wordCount: 0, wordLimit: 2000 },
  { id: '4', title: 'Methodology', content: '', wordCount: 0, wordLimit: 1500 },
  { id: '5', title: 'Results', content: '', wordCount: 0, wordLimit: 1500 },
  { id: '6', title: 'Discussion', content: '', wordCount: 0, wordLimit: 1500 },
  { id: '7', title: 'Conclusion', content: '', wordCount: 0, wordLimit: 500 },
  { id: '8', title: 'References', content: '', wordCount: 0, wordLimit: 0 },
]

const writingTips: Record<string, string[]> = {
  '1': [
    'Summarize the research problem, methods, results, and conclusions',
    'Write in past tense and keep it under 300 words',
    'Avoid citations and abbreviations not defined within',
    'Write the abstract last after completing all other sections',
  ],
  '2': [
    'Start with a clear topic sentence that introduces the main point',
    'Provide background context and establish the significance of the research',
    'End with a clear statement of your research objectives or hypotheses',
    'Transition smoothly into the literature review',
  ],
  '3': [
    'Organize literature thematically or chronologically',
    'Critically evaluate sources rather than just summarizing them',
    'Identify gaps in existing research that your work addresses',
    'Use at least 20 peer-reviewed sources for a strong review',
  ],
  '4': [
    'Describe your approach in enough detail to be reproducible',
    'Justify your chosen methods with references to prior work',
    'Explain data collection, instruments, and analysis procedures',
    'Address potential limitations and how you mitigated them',
  ],
  '5': [
    'Present findings objectively without interpretation',
    'Use tables and figures to support your narrative',
    'Report statistical results with appropriate significance levels',
    'Refer to all figures and tables in the text',
  ],
  '6': [
    'Interpret your results in the context of prior research',
    'Address each research question or hypothesis explicitly',
    'Acknowledge limitations honestly and discuss their implications',
    'Suggest directions for future research',
  ],
  '7': [
    'Synthesize key findings — do not merely repeat results',
    'Emphasize the broader significance and contribution of your work',
    'Keep it concise: typically 500 words or fewer',
    'End with a strong closing statement on the impact of the research',
  ],
  '8': [
    'Follow your target journal or institution citation style consistently',
    'Include all sources cited in the text and only those sources',
    'Double-check DOIs and URLs for accuracy',
    'Use a reference manager to avoid formatting errors',
  ],
}

export default function PaperGuidePage() {
  const [activeSection, setActiveSection] = useState('2')
  const [sections, setSections] = useState(demoSections)
  const [editorContent, setEditorContent] = useState(demoSections[1].content)
  const [isEnhancing, setIsEnhancing] = useState(false)
  const [isHumanizing, setIsHumanizing] = useState(false)
  const [copied, setCopied] = useState(false)

  const currentSection = sections.find(s => s.id === activeSection)
  const currentTips = writingTips[activeSection] || writingTips['2']

  const handleSectionSelect = (id: string) => {
    // Save current content back to the section
    setSections(prev => prev.map(s => s.id === activeSection ? { ...s, content: editorContent } : s))
    const next = sections.find(s => s.id === id)
    setActiveSection(id)
    setEditorContent(next?.content ?? '')
  }

  const handleEnhance = async () => {
    setIsEnhancing(true)
    // AI enhancement placeholder — connect to ai-service.ts
    await new Promise(resolve => setTimeout(resolve, 1500))
    setEditorContent(prev => `[AI Enhanced]\n\n${prev}\n\nThe integration of machine learning methodologies into clinical practice represents a paradigm shift in healthcare delivery...`)
    setIsEnhancing(false)
  }

  const handleHumanize = async () => {
    setIsHumanizing(true)
    // AI humanize placeholder — connect to ai-service.ts
    await new Promise(resolve => setTimeout(resolve, 1500))
    setEditorContent(prev => `[Humanized]\n\n${prev}\n\nWhen we look at how machine learning is changing healthcare, it is clear that we are seeing a fundamental shift in how doctors approach diagnosis...`)
    setIsHumanizing(false)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(editorContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const wordCount = editorContent.split(/\s+/).filter(Boolean).length

  return (
    <div className="flex flex-col min-h-screen">
      <TopNavbar title="Paper Guide" />

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Paper Guide</h1>
              <p className="text-muted-foreground">Write and refine each section of your academic paper</p>
            </div>
            <Select defaultValue="journal">
              <SelectTrigger className="w-[200px] bg-secondary/50">
                <SelectValue placeholder="Paper type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="journal">Journal Article</SelectItem>
                <SelectItem value="conference">Conference Paper</SelectItem>
                <SelectItem value="thesis">Thesis</SelectItem>
                <SelectItem value="dissertation">Dissertation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Section Navigator */}
            <div className="lg:col-span-1">
              <Card className="glass-card border-border/50 sticky top-24">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Sections</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => handleSectionSelect(section.id)}
                      className={cn(
                        "w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors",
                        activeSection === section.id
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-secondary/50 text-muted-foreground"
                      )}
                    >
                      <span>{section.title}</span>
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-xs",
                          section.wordCount > 0 ? "bg-primary/10 text-primary" : ""
                        )}
                      >
                        {section.wordLimit ? `${section.wordCount}/${section.wordLimit}` : '-'}
                      </Badge>
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Editor */}
            <div className="lg:col-span-3 space-y-4">
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{currentSection?.title}</CardTitle>
                      <CardDescription>
                        Write your {currentSection?.title.toLowerCase()} section
                        {currentSection?.wordLimit ? ` · ${currentSection.wordLimit} word limit` : ''}
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <Check className="h-4 w-4 mr-2" />
                      ) : (
                        <Copy className="h-4 w-4 mr-2" />
                      )}
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={editorContent}
                    onChange={(e) => setEditorContent(e.target.value)}
                    placeholder={`Start writing your ${currentSection?.title.toLowerCase()}...`}
                    className="min-h-[320px] bg-secondary/30 font-mono text-sm resize-none"
                  />

                  {/* AI Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button
                      onClick={handleEnhance}
                      disabled={isEnhancing || !editorContent.trim()}
                      className="glow-primary-hover"
                    >
                      {isEnhancing ? (
                        <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Wand2 className="h-4 w-4 mr-2" />
                      )}
                      AI Enhance
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleHumanize}
                      disabled={isHumanizing || !editorContent.trim()}
                    >
                      {isHumanizing ? (
                        <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <UserCircle className="h-4 w-4 mr-2" />
                      )}
                      Humanize
                    </Button>
                    <div className="flex-1" />
                    <span className="text-sm text-muted-foreground">
                      {wordCount} {wordCount === 1 ? 'word' : 'words'}
                      {currentSection?.wordLimit ? ` / ${currentSection.wordLimit}` : ''}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Writing Tips */}
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Writing Tips for {currentSection?.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {currentTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-0.5">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
