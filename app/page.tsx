"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import {
  FileText,
  Brain,
  Shield,
  Zap,
  CheckCircle,
  Users,
  Clock,
  Scale,
  ArrowRight,
  Upload,
  Search,
  Download,
} from "lucide-react"
import Link from "next/link"

export default function LegalAILanding() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-legal legal-pattern relative overflow-hidden">
      {/* Header */}
      <motion.header
        className="glass-header relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Scale className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">LegalAI</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/clause-simplification"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Clause Simplification
            </Link>
            <Link href="/clause-extraction" className="text-muted-foreground hover:text-foreground transition-colors">
              Clause Extraction
            </Link>
            <Link
              href="/document-classification"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Document Classification
            </Link>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
          </nav>
          <Button variant="outline" className="hidden md:inline-flex glass-card border-white/20 bg-transparent">
            Sign In
          </Button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="container mx-auto text-center">
          <motion.div {...fadeInUp}>
            <Badge variant="secondary" className="mb-6 glass-card border-white/20">
              <Zap className="h-4 w-4 mr-2" />
              AI-Powered Legal Innovation
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 text-balance relative z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            From Complex Legal <span className="text-gradient">Documents</span> to Clear Understanding
          </motion.h1>

          <motion.p
            className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Transform dense legal clauses into plain English with our AI-powered document analyzer. Democratize legal
            information for small businesses and individuals.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="group">
              <Button size="lg" className="text-lg px-8 py-6 overflow-hidden relative">
                <motion.span
                  className="flex items-center"
                  whileHover={{ x: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  Get Started
                  <motion.div
                    whileHover={{
                      scale: 1.4,
                      x: 8,
                      scaleX: 1.6,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </motion.div>
                </motion.span>
              </Button>
            </motion.div>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 glass-card border-white/20 bg-transparent">
              Watch Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 relative z-10">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4">Powerful AI Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI technology makes legal documents accessible to everyone
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp}>
              <Link href="/clause-simplification">
                <Card className="glass-card border-white/20 h-full hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardHeader>
                    <Brain className="h-12 w-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                    <CardTitle className="group-hover:text-accent transition-colors">Clause Simplification</CardTitle>
                    <CardDescription>
                      Rewrite complex legal clauses into layman-friendly language without losing legal meaning
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Link href="/clause-extraction">
                <Card className="glass-card border-white/20 h-full hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardHeader>
                    <Search className="h-12 w-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                    <CardTitle className="group-hover:text-accent transition-colors">Clause Extraction</CardTitle>
                    <CardDescription>
                      Detect and segment individual clauses for focused analysis and better understanding
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Link href="/document-classification">
                <Card className="glass-card border-white/20 h-full hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardHeader>
                    <FileText className="h-12 w-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                    <CardTitle className="group-hover:text-accent transition-colors">Document Classification</CardTitle>
                    <CardDescription>
                      Classify uploaded documents into categories like NDA, lease, employment contract
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="glass-card border-white/20 h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <Shield className="h-12 w-12 text-accent mb-4" />
                  <CardTitle>Entity Recognition</CardTitle>
                  <CardDescription>
                    Identify and extract key legal entities like parties, dates, and important terms
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="glass-card border-white/20 h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <Upload className="h-12 w-12 text-accent mb-4" />
                  <CardTitle>Multiple Formats</CardTitle>
                  <CardDescription>
                    Upload and process various formats including PDF, DOCX, and other document types
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="glass-card border-white/20 h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <Download className="h-12 w-12 text-accent mb-4" />
                  <CardTitle>Export Results</CardTitle>
                  <CardDescription>
                    Download simplified documents and analysis reports in your preferred format
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 relative z-10">
        <div className="absolute inset-0 glass-card opacity-30"></div>
        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4">Simple Three-Step Process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your legal documents in minutes, not hours
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp} className="text-center">
              <div className="glass-card w-16 h-16 flex items-center justify-center mx-auto mb-6 border-white/20">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">1. Upload Document</h3>
              <p className="text-muted-foreground">
                Simply drag and drop your legal document or browse to select files in PDF, DOCX, or other formats
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="glass-card w-16 h-16 flex items-center justify-center mx-auto mb-6 border-white/20">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">2. AI Analysis</h3>
              <p className="text-muted-foreground">
                Our advanced AI processes your document, extracting clauses and simplifying complex legal language
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="glass-card w-16 h-16 flex items-center justify-center mx-auto mb-6 border-white/20">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">3. Get Results</h3>
              <p className="text-muted-foreground">
                Receive your simplified document with clear explanations and download the results instantly
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-6">Why Choose LegalAI?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Democratize legal information and make complex documents accessible to everyone
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Save Time & Resources</h3>
                    <p className="text-muted-foreground">Reduce manual analysis time from hours to minutes</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Users className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Accessible to All</h3>
                    <p className="text-muted-foreground">
                      Perfect for small businesses and individuals without legal expertise
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Shield className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Maintain Legal Accuracy</h3>
                    <p className="text-muted-foreground">Simplify without losing essential legal meaning</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="glass-card border-white/20 p-8 hover:shadow-lg transition-all duration-300">
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl">Ready to Get Started?</CardTitle>
                  <CardDescription className="text-lg">
                    Join thousands of users who trust LegalAI for document analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">Free Trial</div>
                    <p className="text-muted-foreground">No credit card required</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="group">
                    <Button size="lg" className="w-full text-lg py-6 overflow-hidden relative">
                      <motion.span
                        className="flex items-center"
                        whileHover={{ x: -8 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      >
                        Start Free Trial
                        <motion.div
                          whileHover={{
                            scale: 1.4,
                            x: 8,
                            scaleX: 1.6,
                          }}
                          transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        >
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </motion.div>
                      </motion.span>
                    </Button>
                  </motion.div>
                  <p className="text-sm text-muted-foreground text-center">
                    Process up to 5 documents free. Upgrade anytime.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/20 py-12 px-4 glass-header relative z-10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Scale className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-gradient">LegalAI</span>
              </div>
              <p className="text-muted-foreground">
                Making legal documents accessible through AI-powered simplification
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/clause-simplification" className="hover:text-foreground transition-colors">
                    Clause Simplification
                  </Link>
                </li>
                <li>
                  <Link href="/clause-extraction" className="hover:text-foreground transition-colors">
                    Clause Extraction
                  </Link>
                </li>
                <li>
                  <Link href="/document-classification" className="hover:text-foreground transition-colors">
                    Document Classification
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 LegalAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
