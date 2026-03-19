
import Link from 'next/link'
import { 
  Compass, 
  FileText, 
  MessageCircle, 
  Library, 
  Upload, 
  FolderOpen,
  ArrowRight,
  Clock,
  TrendingUp,
  BookOpen,
  Sparkles
} from 'lucide-react'
import { TopNavbar } from '@/components/top-navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <TopNavbar title="Dashboard" />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8">
        {/* Welcome Section */}
        <section className="glass-card rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Welcome back, Researcher
              </h1>
              <p className="text-muted-foreground">
                Pick up where you left off or start something new
              </p>
            </div>
            <Button className="glow-primary-hover" asChild>
              <Link href="/research-mentor">
                <Sparkles className="mr-2 h-4 w-4" />
                Start New Research
              </Link>
            </Button>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <QuickActionCard
              href="/research-mentor"
              icon={Compass}
              label="Research Mentor"
            />
            <QuickActionCard
              href="/paper-guide"
              icon={FileText}
              label="Paper Guide"
            />
            <QuickActionCard
              href="/chat"
              icon={MessageCircle}
              label="Chat"
            />
            <QuickActionCard
              href="/library"
              icon={Library}
              label="Library"
            />
           
            <QuickActionCard
              href="/docspace"
              icon={FolderOpen}
              label="DocSpace"
            />
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Active Projects */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Active Projects</CardTitle>
                  <CardDescription>Your ongoing research projects</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/research-mentor">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <ProjectCard
                  title="Machine Learning in Healthcare"
                  stage="Literature Review"
                  progress={35}
                  lastUpdated="2 hours ago"
                />
                <ProjectCard
                  title="Climate Change Impact Analysis"
                  stage="Data Collection"
                  progress={60}
                  lastUpdated="Yesterday"
                />
                <ProjectCard
                  title="Quantum Computing Applications"
                  stage="Ideation"
                  progress={15}
                  lastUpdated="3 days ago"
                />
              </CardContent>
            </Card>

            {/* Recent Documents */}
            <Card className="glass-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Documents</CardTitle>
                  <CardDescription>Papers and notes you worked on recently</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/docspace">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <DocumentRow
                    title="Literature Review Draft"
                    type="Draft"
                    date="Today"
                  />
                  <DocumentRow
                    title="Research Notes - ML Healthcare"
                    type="Note"
                    date="Yesterday"
                  />
                  <DocumentRow
                    title="Methodology Outline"
                    type="Outline"
                    date="2 days ago"
                  />
                  <DocumentRow
                    title="Abstract Draft v2"
                    type="Draft"
                    date="3 days ago"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Research Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <StatRow icon={BookOpen} label="Papers Read" value="47" />
                <StatRow icon={FileText} label="Documents Created" value="12" />
                <StatRow icon={Clock} label="Hours Researched" value="86" />
                <StatRow icon={TrendingUp} label="Productivity Score" value="92%" />
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <InsightCard
                  text="Your ML Healthcare project has 3 highly cited papers that might be relevant to your literature review."
                  action="View Papers"
                  href="/library"
                />
                <InsightCard
                  text="Consider expanding your methodology section based on similar research patterns."
                  action="Open Paper Guide"
                  href="/paper-guide"
                />
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ActivityItem
                    text="Added 2 papers to Library"
                    time="1 hour ago"
                  />
                  <ActivityItem
                    text="Updated Literature Review Draft"
                    time="3 hours ago"
                  />
                  <ActivityItem
                    text="Chat session with AI Assistant"
                    time="Yesterday"
                  />
                  <ActivityItem
                    text="Created new research project"
                    time="2 days ago"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

function QuickActionCard({ href, icon: Icon, label }: { href: string; icon: React.ElementType; label: string }) {
  return (
    <Link
      href={href}
      className="glass-card rounded-xl p-4 flex flex-col items-center justify-center gap-3 transition-all duration-200 hover:scale-105 hover:bg-primary/5"
    >
      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <span className="text-sm font-medium text-center">{label}</span>
    </Link>
  )
}

function ProjectCard({ title, stage, progress, lastUpdated }: { title: string; stage: string; progress: number; lastUpdated: string }) {
  return (
    <div className="p-4 rounded-xl bg-secondary/30 border border-border/30 hover:bg-secondary/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-muted-foreground">{stage}</p>
        </div>
        <span className="text-xs text-muted-foreground">{lastUpdated}</span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Progress</span>
          <span className="text-primary font-medium">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </div>
  )
}

function DocumentRow({ title, type, date }: { title: string; type: string; date: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <FileText className="h-4 w-4 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs text-muted-foreground">{type}</p>
        </div>
      </div>
      <span className="text-xs text-muted-foreground">{date}</span>
    </div>
  )
}

function StatRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className="text-sm font-semibold text-primary">{value}</span>
    </div>
  )
}

function InsightCard({ text, action, href }: { text: string; action: string; href: string }) {
  return (
    <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
      <p className="text-sm text-muted-foreground mb-2">{text}</p>
      <Link href={href} className="text-xs text-primary font-medium hover:underline">
        {action} →
      </Link>
    </div>
  )
}

function ActivityItem({ text, time }: { text: string; time: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
      <div>
        <p className="text-sm">{text}</p>
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
    </div>
  )
}
