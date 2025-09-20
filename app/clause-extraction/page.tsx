"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Search, Target, Layers } from "lucide-react"
import Link from "next/link"

export default function ClauseExtractionPage() {
  return (
    <div className="min-h-screen bg-gradient-legal relative overflow-hidden">
      {/* Gradient blobs */}
      <div className="gradient-blob-1 top-20 right-10"></div>
      <div className="gradient-blob-2 top-60 left-20"></div>
      <div className="gradient-blob-3 bottom-40 right-1/3"></div>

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
              <Link
                href="/document-classification"
                className="text-foreground/80 hover:text-foreground transition-colors"
              >
                Document Classification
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
              <Search className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Intelligent Extraction</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6 text-balance">
              Clause Extraction & Breakdown
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-pretty max-w-2xl mx-auto">
              Automatically detect and segment individual clauses from complex legal documents for focused analysis and
              review.
            </p>
          </div>
        </motion.section>

        {/* Features Grid */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card border-0">
              <CardHeader>
                <Target className="w-12 h-12 text-accent mb-4" />
                <CardTitle>Precise Detection</CardTitle>
                <CardDescription>
                  Accurately identify and isolate individual clauses within complex legal documents
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <Layers className="w-12 h-12 text-accent mb-4" />
                <CardTitle>Smart Segmentation</CardTitle>
                <CardDescription>
                  Break down documents into logical sections for easier review and analysis
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <Search className="w-12 h-12 text-accent mb-4" />
                <CardTitle>Focused Analysis</CardTitle>
                <CardDescription>
                  Enable detailed examination of specific clauses without document complexity
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </motion.section>

        {/* Process Steps */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gradient mb-4">Extraction Process</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Advanced AI algorithms identify and extract clauses with precision
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Document Upload</h3>
              <p className="text-sm text-foreground/70">Upload your legal document</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Scanning</h3>
              <p className="text-sm text-foreground/70">AI scans for clause patterns</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Clause Detection</h3>
              <p className="text-sm text-foreground/70">Individual clauses identified</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Structured Output</h3>
              <p className="text-sm text-foreground/70">Organized clause breakdown</p>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="glass-card border-0 max-w-2xl mx-auto">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-gradient mb-4">Start Extracting</h2>
              <p className="text-foreground/70 mb-8">Break down complex documents into manageable clauses</p>
              <motion.div whileHover="hover" className="inline-block">
                <Button size="lg" className="group">
                  <motion.span
                    variants={{
                      hover: { x: -8 },
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    Try Clause Extraction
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
