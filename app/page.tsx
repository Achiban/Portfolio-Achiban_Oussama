"use client"

import React from "react"
import { useState, useEffect } from "react"
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code,
  Database,
  Globe,
  Calendar,
  Menu,
  X,
  Download,
  FileText,
  Send,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("about")
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [showAllCertificates, setShowAllCertificates] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "education", "skills", "certificates", "projects", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, email, message } = formData
    const mailtoLink = `mailto:o.achiban5855@uca.ac.ma?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`
    window.location.href = mailtoLink
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 3000)
    setFormData({ name: "", email: "", message: "" })
  }

  const skills = {
    programming: ["Java", "Spring Boot", "Python", "C++", "JavaScript", "PHP", "C", "SQL", "JUnit"],
    web: ["HTML/CSS", "JavaScript", "PHP", "Responsive Design"],
    concepts: ["POO", "Structures de données", "Algorithmes", "UML", "Merise", "Méthode Agile Scrum", "Testing"],
    ml: ["Machine Learning", "Analyse de données", "Statistique", "Data Science"],
  }

  // Liste des certificats — fichiers présents dans public/Certificates_pdf
  const certificates = [
  {
    title: "Introduction to Python",
    issuer: "DataCamp",
    date: "2024",
    icon: "python",
    pdfUrl: "/Certificates_pdf/Introduction to Python.pdf",
  },
  {
    title: "Intermediate Python",
    issuer: "DataCamp",
    date: "2024",
    icon: "python",
    pdfUrl: "/Certificates_pdf/Intermediate Python.pdf",
  },
  {
    title: "Intermediate Python for Developers",
    issuer: "DataCamp",
    date: "2024",
    icon: "python",
    pdfUrl: "/Certificates_pdf/Intermediate Python for Developers.pdf",
  },
  {
    title: "Python Toolbox",
    issuer: "DataCamp",
    date: "2024",
    icon: "tool",
    pdfUrl: "/Certificates_pdf/Python Toolbox.pdf",
  },
  {
    title: "Cleaning Data in Python",
    issuer: "DataCamp",
    date: "2024",
    icon: "database",
    pdfUrl: "/Certificates_pdf/Cleaning Data in Python.pdf",
  },
  {
    title: "Introduction to Data Science in Python",
    issuer: "DataCamp",
    date: "2024",
    icon: "chart",
    pdfUrl: "/Certificates_pdf/Introduction to Data Science in Python.pdf",
  },
  {
    title: "Linear Classifiers in Python",
    issuer: "DataCamp",
    date: "2024",
    icon: "cpu",
    pdfUrl: "/Certificates_pdf/Linear Classifiers in Python.pdf",
  },
  {
    title: "Unsupervised Learning in Python",
    issuer: "DataCamp",
    date: "2024",
    icon: "brain",
    pdfUrl: "/Certificates_pdf/Unsupervised Learning in Python.pdf",
  },
  {
    title: "Introduction to Deep Learning with PyTorch",
    issuer: "DataCamp",
    date: "2024",
    icon: "layers",
    pdfUrl: "/Certificates_pdf/Introduction to Deep Learning with PyTorch.pdf",
  },
  {
    title: "Intermediate Deep Learning with PyTorch",
    issuer: "DataCamp",
    date: "2024",
    icon: "layers",
    pdfUrl: "/Certificates_pdf/Intermediate Deep Learning with PyTorch.pdf",
  },
  {
    title: "Ensemble Methods in Python",
    issuer: "DataCamp",
    date: "2024",
    icon: "network",
    pdfUrl: "/Certificates_pdf/Ensemble Methods in Python.pdf",
  },
  {
    title: "Intermediate Java",
    issuer: "DataCamp",
    date: "2024",
    icon: "java",
    pdfUrl: "/Certificates_pdf/Intermediate Java.pdf",
  },
  {
    title: "Research Methodologies",
    issuer: "Coursera",
    date: "",
    icon: "chart",
    pdfUrl: "/Certificates_pdf/Coursera Research Methodologies.pdf",
  },
];


  // Helper: format PDF filename into a readable title (e.g. "certificate (1).pdf" -> "Certificate 1")
  const formatTitleFromFilename = (filename: string) => {
    if (!filename) return "Certificat"
    let s = decodeURIComponent(filename).replace(/\.pdf$/i, "")
    // transform "certificate (1)" -> "certificate 1"
    s = s.replace(/\s*\(\s*(\d+)\s*\)/, " $1")
    s = s.replace(/[-_]/g, " ")
    s = s.replace(/\s+/g, " ").trim()
    // capitalize words
    return s
      .split(" ")
      .map((w) => (w.length ? w.charAt(0).toUpperCase() + w.slice(1) : w))
      .join(" ")
  }

  const projects = [
    {
      title: "MonProjetFinEtud",
      period: "2025-07-04",
      description: "Mon projet fin études - Application web de gestion du diagnostic médical avec frontend/backend complet",
      technologies: ["PHP", "SQL"],
      github: "https://github.com/oussama-achiban/MonProjetFinEtud",
      type: "Web Application",
      status: "Terminé",
    },
    {
      title: "Mozeria",
      period: "2025-07-04",
      description: "Application desktop Python pour la gestion complète d'un restaurant avec interface graphique",
      technologies: ["Python"],
      github: "https://github.com/oussama-achiban/mozeria",
      type: "Desktop Application",
      status: "Terminé",
    },
    {
      title: "Machine Learning Projet",
      period: "2026",
      description: "Projet orienté machine learning avec implémentation et expérimentation autour de modèles d'apprentissage automatique.",
      technologies: ["Python", "Machine Learning"],
      github: "https://github.com/oussama-achiban/machine-lerning-projet",
      type: "Machine Learning",
      status: "Actif",
    },
    {
      title: "Projet Gestion Étudiants",
      period: "2025-07-04",
      description: "Application console en C pour la gestion complète des données étudiants avec structures optimisées",
      technologies: ["C"],
      github: "https://github.com/oussama-achiban/ProjetGestionEtutients-c-",
      type: "Console Application",
      status: "Terminé",
    },
    {
      title: "SpaceHTML",
      period: "2025-07-04",
      description: "Projet web avec focus sur le design et les animations CSS pour une expérience utilisateur immersive",
      technologies: ["CSS", "HTML"],
      github: "https://github.com/oussama-achiban/spaceHTML",
      type: "Web Design",
      status: "Terminé",
    },
  ]

  const surfaceCardClass = "border-emerald-500/30 bg-slate-900/72 backdrop-blur-sm shadow-lg shadow-black/20"
  const hoverCardClass =
    "transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-950/35"
  const primaryButtonClass =
    "bg-emerald-500 text-black shadow-md shadow-emerald-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/30"
  const outlineButtonClass =
    "border-emerald-400 text-emerald-300 bg-slate-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-950/70 hover:text-emerald-200 hover:shadow-lg hover:shadow-emerald-500/15"
  const visibleCertificates = showAllCertificates ? certificates : certificates.slice(0, 4)
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 3)

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(rgba(2, 6, 23, 0.72), rgba(6, 78, 59, 0.58)), url('/1.webp')",
      }}
    >
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/85 backdrop-blur-[2px] border-b border-emerald-700 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <button
              onClick={() => scrollToSection("about")}
              className="rounded-lg border border-emerald-500/60 bg-slate-950/50 px-4 py-2 text-sm font-semibold tracking-wide text-emerald-300 shadow-md shadow-emerald-900/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20"
            >
              ProtFolio_OA
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2 rounded-full border border-emerald-500/20 bg-slate-950/30 px-3 py-2 backdrop-blur-sm">
              {["about", "education", "skills", "certificates", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`rounded-full px-3 py-1.5 text-sm capitalize transition-all duration-300 ${
                    activeSection === section
                      ? "bg-emerald-500/15 text-emerald-300 shadow-sm shadow-emerald-950/30"
                      : "text-gray-400 hover:bg-slate-800/70 hover:text-emerald-300"
                  }`}
                >
                  {section === "about"
                    ? "À propos"
                    : section === "education"
                      ? "Formation"
                      : section === "skills"
                        ? "Compétences"
                        : section === "projects"
                          ? "Projets"
                          : "Contact"}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-emerald-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-emerald-700 rounded-b-2xl bg-slate-950/55 backdrop-blur-sm">
              {["about", "education", "skills", "certificates", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full rounded-lg px-3 py-2 text-left text-gray-400 capitalize transition-all duration-300 hover:bg-slate-800/70 hover:text-emerald-300"
                >
                  {section === "about"
                    ? "À propos"
                    : section === "education"
                      ? "Formation"
                      : section === "skills"
                        ? "Compétences"
                        : section === "projects"
                          ? "Projets"
                          : "Contact"}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Left - Photo */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 rounded-2xl overflow-hidden border-4 border-emerald-400 shadow-2xl shadow-emerald-900/50">
                  <img
                    src="/profil.png"
                    alt="Oussama Achiban"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl opacity-20 blur-md -z-10"></div>
              </div>
            </div>

            {/* Right - Info */}
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-2">Oussama Achiban</h1>
              <p className="text-2xl text-emerald-300 mb-2 font-semibold">M1 Master Ingénieur Systèmes d'Information</p>
              <p className="text-xl text-gray-400 mb-6">Mathématiques et Informatique</p>
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin size={16} className="text-emerald-400" />
                  <span>Marrakech, Maroc</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar size={16} className="text-emerald-400" />
                  <span>17 Mars 2003</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild className={primaryButtonClass}>
                  <a href="/profile.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Download size={16} />
                    Télécharger CV
                  </a>
                </Button>
                <Button asChild className={primaryButtonClass}>
                  <a href="mailto:o.achiban5855@uca.ac.ma" className="flex items-center gap-2">
                    <Mail size={16} />
                    Email
                  </a>
                </Button>
                <Button asChild className={primaryButtonClass}>
                  <a href="tel:+212601369950" className="flex items-center gap-2">
                    <Phone size={16} />
                    Téléphone
                  </a>
                </Button>
                <Button asChild variant="outline" className={outlineButtonClass}>
                  <a
                    href="https://github.com/oussama-achiban"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" className={outlineButtonClass}>
                  <a
                    href="https://www.linkedin.com/in/oussama-achiban-a100772a3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <Card className={`${surfaceCardClass} mt-12`}>
            <CardContent className="p-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                Étudiant en Master 1 – Ingénierie des Systèmes d'Information (ISI), passionné par les technologies de l'information et l'innovation numérique. Je cherche à développer continuellement mes compétences afin d'élargir mes perspectives professionnelles. Doté d'une solide base en programmation et d'une grande capacité d'apprentissage, je suis toujours prêt à relever de nouveaux défis technologiques.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-400 mb-12">Formation</h2>
          <div className="space-y-6">
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300 flex items-center justify-between">
                  <span>Master 1 - Ingénieur Systèmes d'Information</span>
                  <Badge className="bg-emerald-600">En cours</Badge>
                </CardTitle>
                <CardDescription className="text-gray-300">Faculté des Sciences Semlalia • 2025-2026</CardDescription>
              </CardHeader>
            </Card>
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300 flex items-center justify-between">
                  <span>Licence Science Mathématique et Informatique</span>
                  <Badge className="bg-emerald-600">2024-2025</Badge>
                </CardTitle>
                <CardDescription className="text-gray-300">Faculté des Sciences Semlalia</CardDescription>
              </CardHeader>
            </Card>
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300 flex items-center justify-between">
                  <span>DEUG Science Mathématique et Informatique</span>
                  <Badge className="bg-emerald-600">2023-2024</Badge>
                </CardTitle>
                <CardDescription className="text-gray-300">Faculté des Sciences Semlalia</CardDescription>
              </CardHeader>
            </Card>
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300 flex items-center justify-between">
                  <span>BAC Science Mathématique B</span>
                  <Badge className="bg-emerald-600">2021</Badge>
                </CardTitle>
                <CardDescription className="text-gray-300">Lycée Hassan 2 Marrakech</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-400 mb-12">Compétences</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300 flex items-center gap-2">
                  <Code size={20} />
                  Programmation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.programming.map((skill) => (
                    <Badge key={skill} className="bg-emerald-600 text-white">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300 flex items-center gap-2">
                  <Globe size={20} />
                  Développement Web
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.web.map((skill) => (
                    <Badge key={skill} className="bg-emerald-600 text-white">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300 flex items-center gap-2">
                  <Database size={20} />
                  Data Science & ML
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.ml.map((skill) => (
                    <Badge key={skill} className="bg-emerald-600 text-white">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300">Langues</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span>Arabe</span>
                  <Badge className="bg-emerald-600">Excellent</Badge>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Français</span>
                  <Badge className="bg-emerald-500">Intermédiaire</Badge>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Anglais</span>
                  <Badge className="bg-emerald-700">Notions</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-400 mb-2">Certificats & Distinctions</h2>
              <p className="text-center text-sm text-gray-300 mb-8">Affiché depuis le dossier public/Certificates_pdf</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCertificates.map((cert, index) => (
              <Card
                key={index}
                className={`flex flex-col ${surfaceCardClass} ${hoverCardClass}`}
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="text-4xl mb-4 text-emerald-400 text-center font-semibold">
                    {cert.icon === "python" && "🐍"}
                    {cert.icon === "tool" && "🔧"}
                    {cert.icon === "database" && "🗄️"}
                    {cert.icon === "chart" && "📊"}
                    {cert.icon === "cpu" && "🧠"}
                    {cert.icon === "brain" && "🤖"}
                    {cert.icon === "layers" && "🔗"}
                    {cert.icon === "network" && "🌐"}
                    {cert.icon === "java" && "☕"}
                  </div>
                  <h3 className="font-semibold text-emerald-300 mb-2 flex-grow">
                    {formatTitleFromFilename(cert.pdfUrl.split("/").pop() || cert.title)}
                  </h3>
                  {cert.date ? <p className="text-sm text-gray-400 mb-1">{cert.date}</p> : null}
                  <p className="text-xs text-gray-500 mb-4">{cert.issuer}</p>
                  <Button
                    asChild
                    size="sm"
                    className={`mt-auto w-full ${primaryButtonClass}`}
                  >
                    <a href={cert.pdfUrl} target="_blank" rel="noopener noreferrer">
                      <FileText size={14} />
                      Accéder au certificat
                      <ExternalLink size={14} />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          {certificates.length > 4 ? (
            <div className="mt-8 flex justify-center">
              <Button
                type="button"
                variant="outline"
                className={outlineButtonClass}
                onClick={() => setShowAllCertificates((prev) => !prev)}
              >
                {showAllCertificates ? "Voir moins" : "Voir plus"}
              </Button>
            </div>
          ) : null}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-400 mb-12">Projets</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {visibleProjects.map((project, index) => (
              <Card
                key={index}
                className={`h-full ${surfaceCardClass} ${hoverCardClass}`}
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg text-emerald-300">{project.title}</CardTitle>
                    <Badge className="text-xs bg-emerald-600">
                      {project.period}
                    </Badge>
                  </div>
                  <Badge className="w-fit bg-emerald-700 text-emerald-100">
                    {project.type}
                  </Badge>
                  <CardDescription className="mt-2 text-gray-400">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} className="text-xs bg-emerald-800 text-emerald-100">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <Badge className="mb-3 w-fit bg-emerald-600">{project.status}</Badge>
                    <Button asChild className={`w-full ${primaryButtonClass}`}>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Github size={16} />
                        Accéder au projet
                        <ExternalLink size={14} />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {projects.length > 3 ? (
            <div className="mt-8 flex justify-center">
              <Button
                type="button"
                variant="outline"
                className={outlineButtonClass}
                onClick={() => setShowAllProjects((prev) => !prev)}
              >
                {showAllProjects ? "Voir moins" : "Voir plus"}
              </Button>
            </div>
          ) : null}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-400 mb-4">Me Contacter</h2>
          <p className="text-lg text-gray-300 text-center mb-12">
            N'hésitez pas à me contacter pour discuter d'opportunités, de collaborations ou de questions.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card className={surfaceCardClass}>
              <CardHeader>
                <CardTitle className="text-emerald-300">Formulaire de Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Nom</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Votre nom"
                      required
                      className="bg-slate-600 border-slate-500 text-white placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="votre@email.com"
                      required
                      className="bg-slate-600 border-slate-500 text-white placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Votre message..."
                      required
                      rows={4}
                      className="bg-slate-600 border-slate-500 text-white placeholder-gray-400"
                    />
                  </div>
                  <Button
                    type="submit"
                    className={`w-full ${primaryButtonClass}`}
                  >
                    <Send size={16} className="mr-2" />
                    Envoyer le message
                  </Button>
                  {formSubmitted && (
                    <p className="text-emerald-300 text-center text-sm">Message envoyé avec succès !</p>
                  )}
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-4">
              <Card className={surfaceCardClass}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-emerald-300 mb-1">Email</h3>
                      <a href="mailto:o.achiban5855@uca.ac.ma" className="text-emerald-300 hover:text-emerald-200 break-all">
                        o.achiban5855@uca.ac.ma
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className={surfaceCardClass}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-emerald-300 mb-1">Téléphone</h3>
                      <a href="tel:+212601369950" className="text-emerald-300 hover:text-emerald-200">
                        +212 601 369 950
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={surfaceCardClass}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-emerald-300 mb-4">Réseaux Sociaux</h3>
                  <div className="flex gap-3">
                    <Button asChild size="sm" className={primaryButtonClass}>
                      <a href="https://github.com/oussama-achiban" target="_blank" rel="noopener noreferrer">
                        <Github size={16} />
                      </a>
                    </Button>
                    <Button asChild size="sm" className={primaryButtonClass}>
                      <a href="https://www.linkedin.com/in/oussama-achiban-a100772a3" target="_blank" rel="noopener noreferrer">
                        <Linkedin size={16} />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-emerald-700 text-gray-300 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2025 Oussama Achiban. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
