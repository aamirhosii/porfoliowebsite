import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Code, Database, Layout, Server, Settings, Terminal, Brain, BookOpen } from "lucide-react"

// Skill categories with their respective skills
const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="h-5 w-5" />,
    description: "Creating responsive and interactive user interfaces",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Backend Development",
    icon: <Server className="h-5 w-5" />,
    description: "Building robust server-side applications",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 85 },
      { name: "GoLang", level: 80 },
      { name: "C", level: 80 },
    ],
  },
  {
    title: "Database Management",
    icon: <Database className="h-5 w-5" />,
    description: "Designing and optimizing database systems",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "SQL", level: 90 },
      { name: "Database Design", level: 80 },
      { name: "Data Modeling", level: 75 },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: <Settings className="h-5 w-5" />,
    description: "Managing development operations and tools",
    skills: [
      { name: "Git", level: 90 },
      { name: "Linux/Unix", level: 85 },
      { name: "AWS Services", level: 75 },
      { name: "CI/CD", level: 80 },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: <Brain className="h-5 w-5" />,
    description: "Applying artificial intelligence and machine learning techniques",
    skills: [
      { name: "Statistical Learning", level: 85 },
      { name: "Entropy Estimation", level: 80 },
      { name: "Feature Selection", level: 75 },
      { name: "Model Validation", level: 80 },
    ],
  },
  {
    title: "Research & Analysis",
    icon: <BookOpen className="h-5 w-5" />,
    description: "Conducting research and data analysis",
    skills: [
      { name: "Literature Review", level: 85 },
      { name: "R (Data Analysis)", level: 80 },
      { name: "Statistical Analysis", level: 85 },
      { name: "Research Methodology", level: 75 },
    ],
  },
  {
    title: "Programming Concepts",
    icon: <Code className="h-5 w-5" />,
    description: "Core programming principles and paradigms",
    skills: [
      { name: "Algorithms", level: 85 },
      { name: "Data Structures", level: 90 },
      { name: "OOP", level: 85 },
      { name: "Functional Programming", level: 75 },
    ],
  },
  {
    title: "Other Technical Skills",
    icon: <Terminal className="h-5 w-5" />,
    description: "Additional technical competencies",
    skills: [
      { name: "Unity", level: 70 },
      { name: "AR Development", level: 75 },
      { name: "UI/UX Design", level: 80 },
      { name: "Technical Documentation", level: 85 },
    ],
  },
]

// Soft skills
const softSkills = [
  "Problem Solving",
  "Team Collaboration",
  "Communication",
  "Time Management",
  "Adaptability",
  "Critical Thinking",
  "Attention to Detail",
  "Project Management",
  "Research",
  "Leadership",
  "Creativity",
  "Continuous Learning",
  "Agile Methodologies",
  "System Optimization",
  "Technical Writing",
]

export default function SkillsPage() {
  return (
    <div className="container px-4 py-12 animate-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Skills</h1>
        <p className="text-muted-foreground">My technical and soft skills</p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <Card key={category.title} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-2">
              <div className="rounded-md bg-primary/10 p-2 text-primary">{category.icon}</div>
              <div>
                <CardTitle>{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold">Soft Skills</h2>
        <p className="text-muted-foreground">
          Professional attributes that enable effective collaboration and performance
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {softSkills.map((skill) => (
            <div
              key={skill}
              className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
