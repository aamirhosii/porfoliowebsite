import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Amirhossein Davoodi | Full Stack Developer",
    template: "%s | Amirhossein Davoodi",
  },
  description:
    "Amirhossein Davoodi is a Full Stack Developer specializing in GoLang, Java, Python, React, Next.js, and cloud technologies. View projects, skills, and contact information.",
  keywords: [
    "Amirhossein Davoodi",
    "امیرحسین داودی",
    "Full Stack Developer",
    "توسعه دهنده فول استک",
    "React",
    "Next.js",
    "GoLang",
    "Java",
    "Python",
    "PostgreSQL",
    "University of Toronto",
    "دانشگاه تورنتو",
    "Software Developer",
    "برنامه نویس",
    "Web Developer",
    "توسعه دهنده وب",
    "Toronto",
    "تورنتو",
  ],
  authors: [{ name: "Amirhossein Davoodi" }],
  creator: "Amirhossein Davoodi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.yourdomain.com",
    siteName: "Amirhossein Davoodi Portfolio",
    title: "Amirhossein Davoodi | Full Stack Developer",
    description:
      "Portfolio of Amirhossein Davoodi, a Full Stack Developer specializing in GoLang, Java, Python, React, Next.js, and cloud technologies.",
    images: [
      {
        url: "https://www.yourdomain.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Amirhossein Davoodi - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amirhossein Davoodi | Full Stack Developer",
    description:
      "Portfolio of Amirhossein Davoodi, a Full Stack Developer specializing in GoLang, Java, Python, React, Next.js, and cloud technologies.",
    images: ["https://www.yourdomain.com/twitter-image.jpg"],
    creator: "@yourtwitterhandle",
  },
  alternates: {
    canonical: "https://www.yourdomain.com",
    languages: {
      "fa-IR": "https://www.yourdomain.com/fa",
    },
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="alternate" hrefLang="fa-IR" href="https://www.yourdomain.com/fa" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
