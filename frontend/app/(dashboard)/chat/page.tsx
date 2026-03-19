'use client'


import { useState, useRef, useEffect } from 'react'
import { 
  Send, 
  Sparkles, 
  Image as ImageIcon, 
  Copy, 
  Check,
  RotateCcw,
  Plus,
  History,
  Volume2,
  Mic,
  X
} from 'lucide-react'
import { TopNavbar } from '@/components/top-navbar'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import type { ChatMessage } from '@/lib/types'

interface ExtendedChatMessage extends ChatMessage {
  attachments?: { type: 'image'; url: string; name: string }[]
}

// Demo conversation with image attachment
const demoMessages: ExtendedChatMessage[] = []

export default function ChatPage() {
  const [messages, setMessages] = useState<ExtendedChatMessage[]>(demoMessages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [showHistory, setShowHistory] = useState(false)
  const [attachments, setAttachments] = useState<{ type: 'image'; url: string; name: string }[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const [history, setHistory] = useState([])
useEffect(() => {
  fetch("http://127.0.0.1:8000/chat/history")
    .then(res => res.json())
    .then(data => setHistory(data.history))
}, [])
useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: "smooth" })
}, [messages])

  const handleSend = async () => {
    if ((!input.trim() && attachments.length === 0) || isLoading) return

    const userMessage: ExtendedChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
      attachments: attachments.length > 0 ? [...attachments] : undefined,
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setAttachments([])
    setIsLoading(true)

    console.log("Sending:", input)

          try {
            const res = await fetch("http://127.0.0.1:8000/chat", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ message: input.trim() }),
            })

            const data = await res.json()
            console.log("Response:", data)
            const assistantMessage: ExtendedChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: data.result,   // 🔥 REAL AI RESPONSE
              timestamp: new Date(),
            }

            setMessages(prev => [...prev, assistantMessage])
          } catch (error) {
            console.error(error)
          }

          setIsLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleNewChat = () => {
    setMessages([])
    setShowHistory(false)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const file = files[0]
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file)
        setAttachments(prev => [...prev, { type: 'image', url, name: file.name }])
      }
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index))
  }

  // Render markdown-like content
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      // Headers
      if (line.startsWith('### ')) {
        return <p key={i} className="font-semibold text-base mt-4 mb-2">{line.slice(4)}</p>
      }
      // Bold text with **
      const boldRegex = /\*\*(.*?)\*\*/g
      if (line.match(boldRegex)) {
        const parts = line.split(boldRegex)
        return (
          <p key={i}>
            {parts.map((part, j) => 
              j % 2 === 1 ? <strong key={j}>{part}</strong> : part
            )}
          </p>
        )
      }
      // List items
      if (line.startsWith('- ')) {
        return <p key={i} className="pl-4">• {line.slice(2)}</p>
      }
      if (line.match(/^\d+\.\s/)) {
        return <p key={i}>{line}</p>
      }
      return <p key={i}>{line || '\u00A0'}</p>
    })
  }

  const hasConversation = messages.length > 0

  return (
    <div className="flex flex-col h-screen">
      <TopNavbar title="Chat Assistant" />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        {!hasConversation && !showHistory ? (
          // Welcome State
          <div className="flex-1 flex flex-col items-center justify-center p-6">
            <div className="flex flex-col items-center text-center max-w-md">
              {/* Sparkle Icon */}
              <div className="h-20 w-20 rounded-2xl bg-secondary/50 flex items-center justify-center mb-6">
                <Sparkles className="h-10 w-10 text-primary" />
              </div>
              
              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold mb-3">Research hub AI</h1>
              
              {/* Subtitle */}
              <p className="text-muted-foreground mb-8">
                Start a new conversation to explore documents, analyze data, and get research insights.
              </p>
              
              {/* Action Buttons */}
              <div className="flex gap-4 w-full max-w-sm">
                <Button
                  variant="outline"
                  className="flex-1 h-14 gap-3 rounded-xl"
                  onClick={() => setShowHistory(true)}
                >
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>View History</span>
                </Button>
                <Button
                  className="flex-1 h-14 gap-3 rounded-xl bg-primary hover:bg-primary/90"
                  onClick={() => inputRef.current?.focus()}
                >
                  <Plus className="h-5 w-5" />
                  <span>New Chat</span>
                </Button>
              </div>
            </div>
          </div>
        ) : showHistory ? (
          // History View
          <div className="flex-1 flex flex-col p-6">
            <div className="max-w-2xl mx-auto w-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Chat History</h2>
                <Button variant="ghost" onClick={() => setShowHistory(false)}>
                  Back
                </Button>
              </div>
              <div className="space-y-2">
                {history.map((chat: any, i) => (
  <button
    key={i}
    onClick={() => {
     setMessages([
  { id: Date.now().toString(), role: "user", content: chat.user, timestamp: new Date() },
  { id: (Date.now() + 1).toString(), role: "assistant", content: chat.assistant, timestamp: new Date() }
])
      setShowHistory(false)
    }}
    className="w-full text-left p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50"
  >
    <p className="font-medium">{chat.user}</p>
    <p className="text-sm text-muted-foreground line-clamp-1">
      {chat.assistant}
    </p>
  </button>
))}
              </div>
            </div>
          </div>
        ) : (
          // Chat Messages View
         <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3",
                    message.role === 'user' && "justify-end"
                  )}
                >
                  <div className={cn(
                    "max-w-[85%] space-y-2",
                    message.role === 'user' && "flex flex-col items-end"
                  )}>
                    {/* Image Attachments */}
                    {message.attachments?.map((attachment, i) => (
                      <div 
                        key={i}
                        className="rounded-2xl overflow-hidden bg-primary/30 p-1"
                      >
                        <img 
                          src={attachment.url} 
                          alt={attachment.name}
                          className="max-w-[300px] max-h-[200px] rounded-xl object-cover"
                        />
                      </div>
                    ))}
                    
                    {/* Message Bubble */}
                    {message.content && (
                      <div className={cn(
                        "relative group",
                        message.role === 'user' && "flex items-start gap-2"
                      )}>
                        <div className={cn(
                          "rounded-2xl px-4 py-3",
                          message.role === 'assistant' 
                            ? "bg-secondary/40 border border-border/50" 
                            : "bg-primary text-primary-foreground"
                        )}>
                          <div className={cn(
                            "text-sm leading-relaxed",
                            message.role === 'assistant' && "space-y-1"
                          )}>
                            {message.role === 'assistant' 
                              ? renderContent(message.content)
                              : message.content
                            }
                          </div>
                        </div>
                        
                        {/* Speaker Icon for AI messages */}
                        {message.role === 'assistant' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute -right-10 top-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
                          >
                            <Volume2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    )}
                    
                    {/* Action buttons for AI messages */}
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-muted-foreground"
                          onClick={() => handleCopy(message.id, message.content)}
                        >
                          {copiedId === message.id ? (
                            <Check className="h-3 w-3 mr-1" />
                          ) : (
                            <Copy className="h-3 w-3 mr-1" />
                          )}
                          {copiedId === message.id ? 'Copied' : 'Copy'}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-muted-foreground"
                        >
                          <RotateCcw className="h-3 w-3 mr-1" />
                          Regenerate
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />

              {/* Loading indicator */}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="max-w-[85%]">
                    <div className="rounded-2xl px-4 py-3 bg-secondary/40 border border-border/50 inline-block">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 md:p-6">
          <div className="max-w-3xl mx-auto">
            {/* Attachment Preview */}
            {attachments.length > 0 && (
              <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
                {attachments.map((attachment, i) => (
                  <div key={i} className="relative flex-shrink-0">
                    <div className="h-16 w-16 rounded-lg overflow-hidden bg-primary/20">
                      <img 
                        src={attachment.url} 
                        alt={attachment.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <button
                      onClick={() => removeAttachment(i)}
                      className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Input Bar */}
            <div className="flex items-center gap-3 p-2 rounded-2xl bg-secondary/30 border border-border/50">
              {/* Image Upload Button */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-xl flex-shrink-0"
                onClick={() => fileInputRef.current?.click()}
              >
                <ImageIcon className="h-5 w-5 text-muted-foreground" />
              </Button>
              
              {/* Text Input */}
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask your research assistant..."
                className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-muted-foreground"
              />
              
              {/* Voice Input Button */}
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-xl flex-shrink-0"
              >
                <Mic className="h-5 w-5 text-muted-foreground" />
              </Button>
              
              {/* Send Button */}
              <Button
                size="icon"
                className="h-10 w-10 rounded-xl flex-shrink-0 bg-primary hover:bg-primary/90"
                onClick={handleSend}
                disabled={(!input.trim() && attachments.length === 0) || isLoading}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
