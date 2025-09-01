import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"

// Project data (same as in projects/page.tsx)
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
    longDescription: `
      <p>Hangoholics is a social discovery platform designed to help users find and join group activities, fostering real-world connections and combating social isolation. This project showcases my ability to build modern, user-centric web applications with a focus on community engagement.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>User profile creation and customization</li>
        <li>Event discovery and joining functionality</li>
        <li>Interactive social feeds</li>
        <li>Intelligent activity suggestions based on user interests</li>
        <li>Real-time notifications and messaging</li>
      </ul>
      
      <h3>Technical Implementation:</h3>
      <p>Built using Next.js for the frontend and backend, with Clerk for authentication and user management. The UI is crafted with Tailwind CSS for a responsive and modern design. The platform includes real-time features and personalized recommendations based on user preferences and behavior.</p>
      
      <p>This project demonstrates my skills in full-stack development, user experience design, and building social platforms that provide genuine value to users seeking community connections.</p>
    `,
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
    longDescription: `
      <p>Revlux is a comprehensive web application developed for a mobile auto detailing business. This platform streamlines the entire business operation, from customer bookings to technician scheduling and payment processing.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>Intuitive booking system with service selection and add-ons</li>
        <li>Secure payment processing via Stripe integration</li>
        <li>Real-time calendar for job assignment and scheduling</li>
        <li>Internal dashboard for staff management and customer tracking</li>
        <li>Automated notifications and reminders</li>
      </ul>
      
      <h3>Technical Implementation:</h3>
      <p>The application is built with a modern tech stack, featuring a responsive frontend for customers and an administrative dashboard for business operations. The system integrates with Stripe for payment processing and includes real-time scheduling capabilities.</p>
      
      <p>This project demonstrates my ability to create end-to-end business solutions that address both customer-facing needs and internal operational requirements, resulting in improved efficiency and customer satisfaction.</p>
    `,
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
    longDescription: `
      <p>The Taxi App is a comprehensive dispatch system that efficiently connects passengers with the nearest available drivers. Built entirely with Python, this application demonstrates my ability to create full-stack solutions with a single language.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>Real-time driver location tracking</li>
        <li>Efficient passenger-driver matching using Manhattan distance algorithm</li>
        <li>User-friendly interfaces for both passengers and drivers</li>
        <li>Trip history and analytics</li>
      </ul>
      
      <h3>Technical Implementation:</h3>
      <p>The backend uses Python to handle the dispatch logic, calculating distances between drivers and passengers to optimize pickup times. The frontend, also built with Python, provides intuitive interfaces for all users of the platform.</p>
      
      <p>This project showcases my skills in algorithm design, full-stack development, and creating practical solutions for real-world problems.</p>
    `,
  },
  {
    id: "music-metric",
    title: "Music Metric",
    description:
      "A dynamic music app resembling Spotify built with Java. Users can register, follow their favorite artists, and explore monthly trends in music. They can also see the top trending artists based on their play growth rate passed from a certain threshold.",
    image: "/images/music-metric.png",
    tags: ["Java", "Frontend", "Backend", "Music"],
    github: "#",
    demo: "#",
    longDescription: `
      <p>Music Metric is a collaborative project that delivers a Spotify-like experience with unique features focused on music trends and artist discovery. Built with Java, this application demonstrates our team's ability to create complex, feature-rich platforms.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>User registration and profile management</li>
        <li>Artist following and music discovery</li>
        <li>Monthly trend analysis and visualization</li>
        <li>Growth rate tracking for emerging artists</li>
      </ul>
      
      <h3>Technical Implementation:</h3>
      <p>The application uses Java for both frontend and backend components, creating a cohesive and responsive user experience. We implemented custom algorithms to track artist growth rates and identify trending music based on user interactions.</p>
      
      <p>This project showcases my skills in collaborative development, Java programming, and creating engaging user experiences in the music domain.</p>
    `,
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
    longDescription: `
      <p>The PDF Compressor is a utility application that combines file compression with AI-powered content summarization. This project demonstrates my ability to integrate multiple technologies and APIs to create a valuable tool for document management.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>Efficient PDF compression while maintaining readability</li>
        <li>AI-generated summaries of document content</li>
        <li>Automated email delivery using AWS SES</li>
        <li>User-friendly React interface</li>
      </ul>
      
      <h3>Technical Implementation:</h3>
      <p>The backend uses Python for the PDF compression algorithms, while the frontend is built with React for a responsive user interface. The application integrates with AI APIs for content analysis and AWS SES for email automation.</p>
      
      <p>This project showcases my skills in working with multiple languages and services, API integration, and creating practical solutions for document management.</p>
    `,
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
    longDescription: `
      <p>The Cell Phone Provider App is a comprehensive solution for managing customer accounts, tracking calls, and generating bills. Similar to commercial apps like Fido, this application demonstrates my ability to create full-featured telecommunications management systems.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>Customer account management</li>
        <li>Call tracking with geolocation visualization</li>
        <li>Automated billing based on plan types</li>
        <li>Detailed call and message history</li>
      </ul>
      
      <h3>Technical Implementation:</h3>
      <p>Built entirely with Python, the application features a robust backend for data processing and billing calculations. The frontend includes interactive maps showing call locations and detailed billing information.</p>
      
      <p>This project showcases my skills in geolocation integration, database management, and creating comprehensive telecommunications solutions.</p>
    `,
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
    longDescription: `
      <p>The Avante Project is a collaborative augmented reality application that transforms home design by allowing users to visualize furniture in their actual living spaces. This cutting-edge app demonstrates our team's ability to work with emerging technologies.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>Virtual furniture placement in real environments</li>
        <li>Accurate depth and distance measurements</li>
        <li>Intuitive furniture adjustment and manipulation</li>
        <li>Realistic 3D furniture models</li>
        <li>Screenshot capture for design planning</li>
      </ul>
      
      <h3>Technical Implementation:</h3>
      <p>The application is built using Kotlin for the Android platform, Unity for the 3D rendering engine, and Google's ARCore for augmented reality capabilities. This combination allows for realistic furniture placement with accurate scaling and positioning.</p>
      
      <p>This project showcases my skills in AR development, 3D visualization, and creating innovative solutions for practical problems in interior design. The focus was on spatial accuracy, interaction responsiveness, and UI consistency to ensure a seamless user experience.</p>
    `,
  },
]

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    notFound()
  }

  return (
    <div className="container px-4 py-12 animate-in">
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">{project.title}</h1>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4">
            <Button asChild variant="outline">
              <Link href={project.github} target="_blank">
                <Github className="mr-2 h-4 w-4" />
                View on GitHub
              </Link>
            </Button>
            <Button asChild>
              <Link href={project.demo} target="_blank">
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </Link>
            </Button>
          </div>
          <div
            className="prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: project.longDescription }}
          />
        </div>
        <div>
          <div className="sticky top-24 overflow-hidden rounded-lg border">
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              width={600}
              height={400}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
