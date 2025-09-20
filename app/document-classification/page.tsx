"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, FileType, Shield, Briefcase, Home } from "lucide-react"
import Link from "next/link"

export default function DocumentClassificationPage() {
  return (
    <div className="min-h-screen bg-gradient-legal relative overflow-hidden">
      {/* Gradient blobs */}
      <div className="gradient-blob-1 top-32 left-20"></div>
      <div className="gradient-blob-2 top-80 right-10"></div>
      <div className="gradient-blob-3 bottom-20 left-1/2"></div>

      {/* Header */}
      <header className="glass-header sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-gradient">
              LegalAI
            </Link>
            <div className="flex items-center gap-6">
              <Link
                href="/clause-simplification"
                className="text-foreground/80 hover:text-foreground transition-colors"
              >
                Clause Simplification
              </Link>
              <Link href="/clause-extraction" className="text-foreground/80 hover:text-foreground transition-colors">
                Clause Extraction
              </Link>
              <Button>Get Started</Button>
            </div>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.section
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <FileType className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Smart Classification</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6 text-balance">Document Classification</h1>
            <p className="text-xl text-foreground/70 mb-8 text-pretty max-w-2xl mx-auto">
              Automatically classify uploaded documents into categories like NDA, lease agreements, employment
              contracts, and more.
            </p>
          </div>
        </motion.section>

        {/* Document Types */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gradient mb-4">Supported Document Types</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Our AI recognizes and classifies various legal document types
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="glass-card border-0 text-center">
              <CardHeader>
                <Shield className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">NDAs</CardTitle>
                <CardDescription>Non-disclosure agreements and confidentiality contracts</CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0 text-center">
              <CardHeader>
                <Home className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">Lease Agreements</CardTitle>
                <CardDescription>Rental and property lease contracts</CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0 text-center">
              <CardHeader>
                <Briefcase className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">Employment</CardTitle>
                <CardDescription>Job contracts and employment agreements</CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0 text-center">
              <CardHeader>
                <FileType className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">Service Agreements</CardTitle>
                <CardDescription>Professional service and consulting contracts</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </motion.section>

        {/* Features */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Instant Recognition</CardTitle>
                <CardDescription>Upload any legal document and get instant classification results</CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>High Accuracy</CardTitle>
                <CardDescription>Advanced AI models trained on thousands of legal documents</CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Multiple Formats</CardTitle>
                <CardDescription>Support for PDF, DOCX, and other common document formats</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </motion.section>

        {/* How It Works */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gradient mb-4">Classification Process</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Simple three-step process to classify your legal documents
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload Document</h3>
              <p className="text-foreground/70">Upload your legal document in PDF or DOCX format</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
              <p className="text-foreground/70">Our AI analyzes content and structure patterns</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Classification</h3>
              <p className="text-foreground/70">Receive accurate document type classification</p>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="glass-card border-0 max-w-2xl mx-auto">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-gradient mb-4">Classify Your Documents</h2>
              <p className="text-foreground/70 mb-8">Organize and understand your legal documents instantly</p>
              <motion.div whileHover="hover" className="inline-block">
                <Button size="lg" className="group">
                  <motion.span
                    variants={{
                      hover: { x: -8 },
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    Try Document Classification
                  </motion.span>
                  <motion.div
                    variants={{
                      hover: { x: 4, scaleX: 1.6, scale: 1.2 },
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </motion.div>
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.section>
      </main>
    </div>
  )
}
