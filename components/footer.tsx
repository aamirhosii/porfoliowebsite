import Link from "next/link"
import { Github, Linkedin, Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          <Link
            href="https://github.com/aamirhosii"
            target="_blank"
            className="text-muted-foreground hover:text-primary"
          >
            <span className="sr-only">GitHub</span>
            <Github className="h-6 w-6" />
          </Link>
          <Link
            href="https://linkedin.com/in/amirhossein-davoodi-50103221a/"
            target="_blank"
            className="text-muted-foreground hover:text-primary"
          >
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-6 w-6" />
          </Link>
          <Link href="mailto:amirhossein.davoodi@mail.utoronto.ca" className="text-muted-foreground hover:text-primary">
            <span className="sr-only">Email</span>
            <Mail className="h-6 w-6" />
          </Link>
          <Link href="tel:+16478624252" className="text-muted-foreground hover:text-primary">
            <span className="sr-only">Phone</span>
            <Phone className="h-6 w-6" />
          </Link>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-xs leading-5 text-muted-foreground">
            &copy; {new Date().getFullYear()} Amirhossein Davoodi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
