import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

// Project data
const projects = [
  {
    id: "hangoholics",
    title: "Hangoholics",
    description:
      "A social discovery web app that helps users discover new social plans, join group activities, and combat isolation through community-driven events. Built using modern frameworks (Next.js, Clerk, Tailwind).",
    image: "/images/hangoholics.png",
    tags: ["Next.js", "Clerk", "Tailwind CSS", "Social Platform"],
    github: "#",
    demo: "https://www.hangoholics.com/",
  },
  {
    id: "revlux",
    title: "Revlux",
    description:
      "A full-featured web app for a mobile auto detailing business with booking system, service menu, Stripe payment integration, and a real-time calendar for assigning jobs to detailers. Includes an internal dashboard for staff management.",
    image: "/images/revlux.png",
    tags: ["Next.js", "Stripe", "Dashboard", "Booking System"],
    github: "#",
    demo: "#",
  },
  {
    id: "taxi-app",
    title: "Taxi App",
    description:
      "A taxi dispatch app similar to Uber using Python for both front-end and back-end. The app dispatches closest drivers to waiting passengers based on the Manhattan distance function, ensuring a prompt and reliable service.",
    image: "/images/taxi-app.png",
    tags: ["Python", "Algorithm", "Dispatch System"],
    github: "#",
    demo: "#",
  },
  {
    id: "music-metric",
    title: "Music Metric",
    description:
      "A dynamic music app resembling Spotify built with Java. Users can register, follow their favorite artists, and explore monthly trends in music. They can also see the top trending artists based on their play growth rate.",
    image: "/images/music-metric.png",
    tags: ["Java", "Frontend", "Backend", "Music"],
    github: "#",
    demo: "#",
  },
  {
    id: "pdf-compressor",
    title: "PDF Compressor",
    description:
      "A PDF compressor using Python and React, aimed at efficiently reducing the size of PDF files. While Python handled the compression process, Integrated AI APIs to generate insightful summaries from the compressed content and send it to the user via email automation API (AWS SES).",
    image: "/images/pdf-compressor.png",
    tags: ["Python", "React", "AI", "AWS SES"],
    github: "#",
    demo: "#",
  },
  {
    id: "cell-phone-provider",
    title: "Cell Phone Provider App",
    description:
      "An app with Python similar to Fido that gives information about customers and their bills and phone calls. The frontend shows the exact location of the caller and the one who is being called. In the backend, customer's bill will be generated based on the customer type of phone plan.",
    image: "/images/cell-phone-provider.png",
    tags: ["Python", "Frontend", "Backend", "Geolocation"],
    github: "#",
    demo: "#",
  },
  {
    id: "avante-project",
    title: "Avante Project",
    description:
      "An AR-powered interior design app using Kotlin, Unity and Google's ARCore. Enables users to virtually place and resize furniture in their homes, view depth and spatial distances, and capture real-time visualization screenshots.",
    image: "/images/avante-project.png",
    tags: ["Kotlin", "Unity", "ARCore", "AR"],
    github: "#",
    demo: "#",
  },
]

export default function ProjectsPage() {
  return (
    <div className="container px-4 py-12 animate-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Projects</h1>
        <p className="text-muted-foreground">A showcase of my recent work and side projects</p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="overflow-hidden">
            <div className="aspect-video w-full overflow-hidden">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                width={600}
                height={400}
                className="h-full w-full object-cover transition-all hover:scale-105"
              />
            </div>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="line-clamp-3 text-sm text-muted-foreground">{project.description}</p>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href={`/projects/${project.id}`}>View Details</Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href={project.github} target="_blank">
                  <Github className="h-4 w-4" />
                  <span className="sr-only">GitHub</span>
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href={project.demo} target="_blank">
                  <ExternalLink className="h-4 w-4" />
                  <span className="sr-only">Live Demo</span>
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
