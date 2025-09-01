import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Download, Github, Linkedin, Mail, Phone } from "lucide-react"

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Amirhossein Davoodi",
    alternateName: "امیرحسین داودی",
    jobTitle: "Full Stack Developer",
    url: "https://www.yourdomain.com",
    sameAs: ["https://github.com/aamirhosii", "https://linkedin.com/in/amirhossein-davoodi-50103221a/"],
    knowsLanguage: ["en", "fa"],
    knowsAbout: ["React", "Next.js", "Java", "Python", "GoLang", "Full Stack Development", "Machine Learning", "AR/VR"],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="container px-4 py-12 md:py-24 lg:py-32">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-3">
          <div className="flex flex-col items-start space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Amirhossein Davoodi</h1>
              <p className="text-xl text-muted-foreground">Full Stack Developer</p>
            </div>
            <p className="text-muted-foreground">
              Full Stack Developer with hands-on experience building scalable SaaS applications using GoLang, Java,
              Python, and React/Next.js. Proficient in backend and frontend development with PostgreSQL, API
              integration, and cloud technologies. Strong analytical skills with proven ability to lead and contribute
              to collaborative AI and AR/VR projects.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild>
                <Link href="/resume">
                  View Resume <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/resume/Amirhossein_Davoodi_Resume.pdf" download>
                  Download CV <Download className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="flex space-x-4">
              <Link
                href="https://github.com/aamirhosii"
                target="_blank"
                className="text-muted-foreground hover:text-primary"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://linkedin.com/in/amirhossein-davoodi-50103221a/"
                target="_blank"
                className="text-muted-foreground hover:text-primary"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link
                href="mailto:amirhossein.davoodi@mail.utoronto.ca"
                className="text-muted-foreground hover:text-primary"
              >
                <Mail className="h-6 w-6" />
              </Link>
              <Link href="tel:+16478624252" className="text-muted-foreground hover:text-primary">
                <Phone className="h-6 w-6" />
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center">
            <div className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-primary">
              <Image
                src="/images/profile-picture.jpg"
                alt="Amirhossein Davoodi"
                width={400}
                height={400}
                className="object-cover object-[60%_50%]"
                priority
              />
            </div>
          </div>
          <div className="space-y-4 xl:col-span-3">
            <h2 className="text-2xl font-bold tracking-tighter">Core Competencies</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardContent className="p-4">
                  <p className="font-medium">SaaS Development</p>
                  <p className="text-sm text-muted-foreground">
                    Experienced in building scalable SaaS applications using GoLang, Java, Python, and React/Next.js.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="font-medium">Full Stack Expertise</p>
                  <p className="text-sm text-muted-foreground">
                    Proficient in backend and frontend development with PostgreSQL, API integration, and cloud
                    technologies.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="font-medium">System Optimization</p>
                  <p className="text-sm text-muted-foreground">
                    Strong analytical skills demonstrated through optimization of systems and automation of manual
                    processes.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="font-medium">Technical Maintenance</p>
                  <p className="text-sm text-muted-foreground">
                    Adept in diagnosing, maintaining, and optimizing hardware and software systems, improving system
                    uptime by 15%.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="font-medium">AI & AR/VR Projects</p>
                  <p className="text-sm text-muted-foreground">
                    Proven ability to lead and contribute to collaborative AI and AR/VR projects, enhancing
                    technological capabilities.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="font-medium">DevOps & Agile</p>
                  <p className="text-sm text-muted-foreground">
                    Experienced in agile methodologies, DevOps pipelines, CI/CD workflows, and Git-based version
                    control.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
