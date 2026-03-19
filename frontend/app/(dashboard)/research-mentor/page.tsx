'use client'

import { useRouter } from "next/navigation"
import { useState } from 'react'
import { 
  Sparkles, 
  ChevronRight, 
  CheckCircle2, 
  Circle, 
  PlayCircle,
  BookOpen,
  Lightbulb,
  Target,
  ArrowRight,
  Plus,
  RotateCcw
} from 'lucide-react'
import { TopNavbar } from '@/components/top-navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import type { ResearchStep } from '@/lib/types'

// Demo data for existing projects
const demoProjects = [
  {
    id: '1',
    title: 'Machine Learning in Healthcare',
    topic: 'AI-driven diagnostic systems',
    stage: 'Literature Review',
    currentStep: 1,
  },
  {
    id: '2',
    title: 'Climate Change Impact',
    topic: 'Environmental data analysis',
    stage: 'Data Collection',
    currentStep: 3,
  },
]

const demoResearchPath: ResearchStep[] = [
  {
    id: '1',
    title: 'Define Research Question',
    description: 'Formulate a clear, focused research question about your topic',
    status: 'completed',
    resources: ['Research question framework', 'Topic narrowing guide'],
    tips: ['Start broad, then narrow down', 'Ensure the question is answerable'],
  },
  {
    id: '2',
    title: 'Literature Review',
    description: 'Survey existing research and identify gaps in the field',
    status: 'in-progress',
    resources: ['Academic databases guide', 'Citation manager setup'],
    tips: ['Use systematic search strategies', 'Keep detailed notes on each paper'],
  },
  {
    id: '3',
    title: 'Methodology Design',
    description: 'Design your research approach and select appropriate methods',
    status: 'pending',
    resources: ['Methodology selection guide', 'Research design templates'],
    tips: ['Match methods to your question', 'Consider feasibility and ethics'],
  },
  {
    id: '4',
    title: 'Data Collection',
    description: 'Gather data according to your designed methodology',
    status: 'pending',
    resources: ['Data collection tools', 'Ethics guidelines'],
    tips: ['Document everything', 'Maintain data quality standards'],
  },
  {
    id: '5',
    title: 'Analysis & Writing',
    description: 'Analyze your findings and write your research paper',
    status: 'pending',
    resources: ['Analysis software tutorials', 'Academic writing guides'],
    tips: ['Start writing early', 'Iterate and revise regularly'],
  },
]

export default function ResearchMentorPage() {
  const [view, setView] = useState<'projects' | 'new' | 'path'>('projects')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [researchPath, setResearchPath] = useState<ResearchStep[]>([])
  const [activeStep, setActiveStep] = useState<string | null>('2')

 const [topic, setTopic] = useState("")

const handleGeneratePath = async () => {
  setIsGenerating(true)

  try {
    const topic = (document.getElementById("topic") as HTMLTextAreaElement)?.value

    const res = await fetch("http://127.0.0.1:8000/mentor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic }),
    })

    const data = await res.json()

    console.log("AI RESPONSE:", data.result)

    // 🔥 Convert AI text → steps
    const lines = data.result.split("\n").filter((line: string) => line.trim() !== "")

const formattedSteps: ResearchStep[] = lines.map((line: string, index: number) => {
  const clean = line
    .replace(/^\d+\.\s*/, "")
    .replace(/\*\*/g, "")
    .replace(/^- /, "")

  return {
    id: String(index + 1),
    title: clean,
    description: index === 0 ? "Overview of your research direction" : "AI generated guidance",
    status: index === 0 ? "in-progress" : "pending",
    resources: ["Suggested reading", "Relevant papers"],
    tips: [
      "Focus on understanding core concepts",
      "Take notes while studying",
    ],
  }
})

    setResearchPath(formattedSteps)

    setView("path")
  } catch (err) {
    console.error(err)
  }

  setIsGenerating(false)
}

  const handleStepClick = (stepId: string) => {
    setActiveStep(stepId)
  }

  const handleMarkComplete = (stepId: string) => {
    setResearchPath(prev => 
      prev.map(step => {
        if (step.id === stepId) {
          return { ...step, status: 'completed' as const }
        }
        // Find next pending step and make it in-progress
        const currentIndex = prev.findIndex(s => s.id === stepId)
        const nextStep = prev[currentIndex + 1]
        if (nextStep && step.id === nextStep.id && step.status === 'pending') {
          return { ...step, status: 'in-progress' as const }
        }
        return step
      })
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <TopNavbar title="Research Mentor" />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        {view === 'projects' && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm text-primary font-medium">AI-Powered Guidance</span>
              </div>
              <h1 className="text-3xl font-bold mb-2">Research Mentor</h1>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Get a personalized research path tailored to your topic and experience level
              </p>
            </div>

            {/* New Project CTA */}
            <Card className="glass-card border-border/50">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Plus className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Start New Research</h3>
                      <p className="text-sm text-muted-foreground">
                        Let AI guide you through your research journey
                      </p>
                    </div>
                  </div>
                  <Button className="glow-primary-hover" onClick={() => setView('new')}>
                    Create Research Path
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Existing Projects */}
            <div>
              <h2 className="text-lg font-semibold mb-4">Your Research Projects</h2>
              <div className="grid gap-4">
                {demoProjects.map((project) => (
                  <Card 
                    key={project.id} 
                    className="glass-card border-border/50 cursor-pointer hover:bg-secondary/30 transition-colors"
                    onClick={() => {
                      setSelectedProject(project.id)
                      setView('path')
                    }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold mb-1">{project.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{project.topic}</p>
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                            {project.stage}
                          </Badge>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'new' && (
          <div className="max-w-2xl mx-auto">
            <Button 
              variant="ghost" 
              className="mb-6" 
              onClick={() => setView('projects')}
            >
              <ChevronRight className="h-4 w-4 rotate-180 mr-2" />
              Back to Projects
            </Button>

            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle>Create Research Path</CardTitle>
                <CardDescription>
                  Tell us about your research and we will generate a personalized path
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g., Machine Learning in Healthcare"
                    className="bg-secondary/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="topic">Research Topic</Label>
                  <Textarea 
                    id="topic" 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Describe your research topic in detail..."
                    className="bg-secondary/50 min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="level">Experience Level</Label>
                  <Select>
                    <SelectTrigger className="bg-secondary/50">
                      <SelectValue placeholder="Select your experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner - New to research</SelectItem>
                      <SelectItem value="intermediate">Intermediate - Some experience</SelectItem>
                      <SelectItem value="advanced">Advanced - Experienced researcher</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goal">Research Goal</Label>
                  <Select>
                    <SelectTrigger className="bg-secondary/50">
                      <SelectValue placeholder="What is your goal?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="thesis">Thesis/Dissertation</SelectItem>
                      <SelectItem value="journal">Journal Publication</SelectItem>
                      <SelectItem value="conference">Conference Paper</SelectItem>
                      <SelectItem value="exploration">Topic Exploration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  className="w-full glow-primary" 
                  size="lg"
                  onClick={handleGeneratePath}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <RotateCcw className="mr-2 h-4 w-4 animate-spin" />
                      Generating Path...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Research Path
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {view === 'path' && (
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <Button 
                variant="ghost" 
                onClick={() => setView('projects')}
              >
                <ChevronRight className="h-4 w-4 rotate-180 mr-2" />
                Back to Projects
              </Button>
              <Button variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                Regenerate Path
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Path Steps */}
              <div className="lg:col-span-1">
                <Card className="glass-card border-border/50 sticky top-24">
                  <CardHeader>
                    <CardTitle className="text-base">Research Path</CardTitle>
                    <CardDescription>Your personalized journey</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {researchPath.map((step, index) => (
                        <button
                          key={step.id}
                          onClick={() => handleStepClick(step.id)}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all",
                            activeStep === step.id 
                              ? "bg-primary/10 border border-primary/30" 
                              : "hover:bg-secondary/50"
                          )}
                        >
                          {step.status === 'completed' ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                          ) : step.status === 'in-progress' ? (
                            <PlayCircle className="h-5 w-5 text-primary flex-shrink-0" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className={cn(
                              "text-sm font-medium truncate",
                              step.status === 'completed' && "text-muted-foreground"
                            )}>
                              {step.title}
                            </p>
                            <p className="text-xs text-muted-foreground capitalize">
                              {step.status.replace('-', ' ')}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Step Details */}
              <div className="lg:col-span-2">
                {activeStep && (
                  <StepDetailCard 
                    step={researchPath.find(s => s.id === activeStep)!}
                    onMarkComplete={handleMarkComplete}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

function StepDetailCard({ step, onMarkComplete }: { step: ResearchStep; onMarkComplete: (id: string) => void }) {
  const router = useRouter()
  return (
    
    <Card className="glass-card border-border/50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge 
                variant="secondary" 
                className={cn(
                  "border-0",
                  step.status === 'completed' && "bg-green-500/10 text-green-500",
                  step.status === 'in-progress' && "bg-primary/10 text-primary",
                  step.status === 'pending' && "bg-secondary text-muted-foreground"
                )}
              >
                {step.status.replace('-', ' ')}
              </Badge>
            </div>
            <CardTitle className="text-xl">{step.title}</CardTitle>
            <CardDescription className="mt-2">{step.description}</CardDescription>
          </div>
          {step.status !== 'completed' && (
            <Button 
              size="sm" 
              onClick={() => onMarkComplete(step.id)}
              className="glow-primary-hover"
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Mark Complete
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Resources */}
        <div>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            Resources
          </h4>
          <div className="grid sm:grid-cols-2 gap-2">
            {step.resources.map((resource, index) => (
              <div 
                key={index}
                className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <p className="text-sm">{resource}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-primary" />
            Tips
          </h4>
          <ul className="space-y-2">
            {step.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Target className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* AI Assistance */}
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-1">Need Help?</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Ask the AI assistant for guidance on this step
              </p>
              <Button 
  variant="outline" 
  size="sm"
  onClick={() => router.push("/chat")}
>
  Chat with AI
  <ArrowRight className="ml-2 h-4 w-4" />
</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
