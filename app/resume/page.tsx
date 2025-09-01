import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download } from "lucide-react"

export default function ResumePage() {
  return (
    <div className="container px-4 py-12 animate-in">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Resume</h1>
          <p className="text-muted-foreground">My professional experience and qualifications</p>
        </div>
        <Button asChild>
          <Link href="/resume/Amirhossein_Davoodi_Resume.pdf" download>
            Download Resume <Download className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-8">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Amirhossein Davoodi</CardTitle>
            <CardDescription>Full Stack Developer</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 md:grid-cols-2">
              <div className="flex items-center gap-2">
                <span className="font-medium">Phone:</span>
                <Link href="tel:+16478624252" className="text-primary hover:underline">
                  647-862-4252
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">Email:</span>
                <Link href="mailto:amirhossein.davoodi@mail.utoronto.ca" className="text-primary hover:underline">
                  amirhossein.davoodi@mail.utoronto.ca
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">GitHub:</span>
                <Link href="https://github.com/aamirhosii" target="_blank" className="text-primary hover:underline">
                  aamirhosii
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">LinkedIn:</span>
                <Link
                  href="https://linkedin.com/in/amirhossein-davoodi-50103221a/"
                  target="_blank"
                  className="text-primary hover:underline"
                >
                  amirhossein-davoodi
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Highlights of Qualifications */}
        <Card>
          <CardHeader>
            <CardTitle>Highlights of Qualifications</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                Full Stack Developer with hands-on experience building scalable SaaS applications using GoLang, Java,
                Python, and React/Next.js with demonstrated ability to create efficient and effective solutions
              </li>
              <li>
                Proficient in backend and frontend development with PostgreSQL, API integration, and cloud technologies
                such as AWS SES for scalable and secure applications that drive growth
              </li>
              <li>
                Strong analytical skills, demonstrated through optimization of systems and automation of manual
                processes, saving over 2 hours per day and reduction in manual work in teams and systems
              </li>
              <li>
                Adept in diagnosing, maintaining, and optimizing hardware and software systems, resulting in a 15%
                improvement in system uptime, client satisfaction, and overall operational efficiency
              </li>
              <li>
                Proven ability to lead and contribute to collaborative AI and AR/VR projects, enhancing organizational
                technological capabilities, innovation, and cross-functional development outcomes
              </li>
              <li>
                Experienced in agile methodologies, DevOps pipelines, CI/CD workflows, and Git-based version control for
                efficient, collaborative, and high-quality software delivery
              </li>
              <li>
                Strong command of technical documentation, user interface design, and software testing practices to
                ensure seamless user experiences
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Education */}
        <Card>
          <CardHeader>
            <CardTitle>Education</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center">
                  <h3 className="font-semibold">Bachelor of Science in Statistics and Computer Science</h3>
                  <span className="text-sm text-muted-foreground">Anticipated September 2025</span>
                </div>
                <p className="text-muted-foreground">University of Toronto</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Experience */}
        <Card>
          <CardHeader>
            <CardTitle>Professional Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Experience 1 - Research Assistant */}
              <div className="space-y-2">
                <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center">
                  <h3 className="font-semibold">Undergraduate Research Assistant</h3>
                  <span className="text-sm text-muted-foreground">May 2025 – Present</span>
                </div>
                <p className="text-muted-foreground">
                  University of Toronto Mississauga Department of Economics - Mississauga, ON
                </p>
                <ul className="ml-6 list-disc space-y-2">
                  <li>
                    Assemble a panel dataset on Canadian trade data from 1870 to 1930 using Python, R, and AWS,
                    consolidating historical records into a research-ready format
                  </li>
                  <li>
                    Perform quality assurance and organize data by historical periods on over 500 thousand pages of data
                    to support statistical analysis and upcoming publications
                  </li>
                  <li>
                    Co-develop econometric models to analyze policy shocks and the impact of colonial trade
                    relationships
                  </li>
                </ul>
              </div>

              {/* Experience 2 - i3 Capital */}
              <div className="space-y-2">
                <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center">
                  <h3 className="font-semibold">Full Stack Developer Intern</h3>
                  <span className="text-sm text-muted-foreground">June 2023 – September 2023</span>
                </div>
                <p className="text-muted-foreground">i3 Capital Inc. - Thornhill, ON</p>
                <ul className="ml-6 list-disc space-y-2">
                  <li>
                    Built and maintained PostgreSQL databases serving over 5,000 users, optimizing data retrieval,
                    storage efficiency, query performance, data integrity, and system responsiveness across multiple
                    applications
                  </li>
                  <li>
                    Developed backend systems in GoLang, Python, and C; contributed to AI-based collaboration tools,
                    scalable infrastructure, and real-time data processing for improved application performance
                  </li>
                  <li>
                    Automated client registration via Next.js form interface, reducing manual data entry, improving data
                    accuracy, saving approx. 2 hours daily in teams through streamlined workflow and backend integration
                  </li>
                  <li>Implemented modern UIs using React and Next.js, ensuring seamless UX across platforms</li>
                  <li>
                    Supported the software development lifecycle using Java, contributing to modular and maintainable
                    codebases
                  </li>
                </ul>
                <div className="mt-2">
                  <p className="font-medium">Key Achievements:</p>
                  <ul className="ml-6 list-disc">
                    <li>
                      Spearheaded efficiency gains across backend processes, improving operational workflows across
                      development teams
                    </li>
                    <li>Played a pivotal role in the development of the company's AI infrastructure</li>
                  </ul>
                </div>
              </div>

              {/* Experience 3 - OHMZ Technologies */}
              <div className="space-y-2">
                <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center">
                  <h3 className="font-semibold">Hardware/Software Technician</h3>
                  <span className="text-sm text-muted-foreground">October 2022 – April 2023</span>
                </div>
                <p className="text-muted-foreground">OHMZ Technologies - Markham, ON</p>
                <ul className="ml-6 list-disc space-y-2">
                  <li>
                    Delivered comprehensive technical support, resolving 100+ hardware/software issues with a 95%
                    resolution success rate, enhancing client satisfaction and reducing repeat service requests
                  </li>
                  <li>Led diagnostics and troubleshooting for client systems, cutting downtime by 15%</li>
                  <li>
                    Managed repair part ordering, reducing procurement costs by 10% through optimized vendor selection
                  </li>
                  <li>Collaborated with developers to test, deploy, and refine client-facing applications</li>
                  <li>Performed routine system updates and preventative maintenance, ensuring peak performance</li>
                </ul>
                <div className="mt-2">
                  <p className="font-medium">Key Achievements:</p>
                  <ul className="ml-6 list-disc">
                    <li>
                      Cut costs and improved client satisfaction through technical agility and sourcing optimizations
                    </li>
                  </ul>
                </div>
              </div>

              {/* Experience 4 - Toyota */}
              <div className="space-y-2">
                <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center">
                  <h3 className="font-semibold">Software Developer and Technical Support</h3>
                  <span className="text-sm text-muted-foreground">May 2022 – April 2023</span>
                </div>
                <p className="text-muted-foreground">Toyota - Tehran, Iran</p>
                <ul className="ml-6 list-disc space-y-2">
                  <li>
                    Maintained and enhanced Toyota's internal website infrastructure, ensuring consistent uptime,
                    performance, user accessibility, and seamless integration with internal software systems
                  </li>
                  <li>Designed a customer-facing appointment system that boosted dealership visits by 20%</li>
                  <li>Led a team initiative that reduced system downtime by 15% through software refinements</li>
                  <li>
                    Delivered prompt technical support to internal/external users, maintaining a high-quality UX
                    standard
                  </li>
                  <li>Optimized internal software tools for compatibility and performance</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Skills & Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="font-semibold">Programming Languages</h3>
                <p className="text-muted-foreground">Python, Java, C, TypeScript, GoLang, Kotlin</p>
              </div>
              <div>
                <h3 className="font-semibold">Frontend Development</h3>
                <p className="text-muted-foreground">Next.js, React, Tailwind CSS</p>
              </div>
              <div>
                <h3 className="font-semibold">Backend Development</h3>
                <p className="text-muted-foreground">GoLang, Python, Java, PostgreSQL, AWS SES</p>
              </div>
              <div>
                <h3 className="font-semibold">Databases</h3>
                <p className="text-muted-foreground">PostgreSQL, SQL</p>
              </div>
              <div>
                <h3 className="font-semibold">Data Analysis & ML</h3>
                <p className="text-muted-foreground">R, Statistical Learning, Entropy Estimation</p>
              </div>
              <div>
                <h3 className="font-semibold">DevOps & Version Control</h3>
                <p className="text-muted-foreground">Linux/Unix, Git, CI/CD, Agile</p>
              </div>
              <div>
                <h3 className="font-semibold">Frameworks & Libraries</h3>
                <p className="text-muted-foreground">Unity, Google ARCore, Clerk</p>
              </div>
              <div>
                <h3 className="font-semibold">Application Development</h3>
                <p className="text-muted-foreground">SaaS Applications, API Integration, AR/VR</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
