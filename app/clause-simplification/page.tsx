"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, FileText, Lightbulb, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ClauseSimplificationPage() {
  return (
    <div className="min-h-screen bg-gradient-legal relative overflow-hidden">
      {/* Gradient blobs */}
      <div className="gradient-blob-1 top-20 left-10"></div>
      <div className="gradient-blob-2 top-40 right-20"></div>
      <div className="gradient-blob-3 bottom-20 left-1/3"></div>

      {/* Header */}
      <header className="glass-header sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-gradient">
              LegalAI
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/clause-extraction" className="text-foreground/80 hover:text-foreground transition-colors">
                Clause Extraction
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
              <Lightbulb className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">AI-Powered Simplification</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6 text-balance">Clause Simplification</h1>
            <p className="text-xl text-foreground/70 mb-8 text-pretty max-w-2xl mx-auto">
              Transform complex legal clauses into clear, understandable language without losing legal meaning or
              accuracy.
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
                <FileText className="w-12 h-12 text-accent mb-4" />
                <CardTitle>Complex to Simple</CardTitle>
                <CardDescription>
                  Convert intricate legal jargon into plain English that anyone can understand
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CheckCircle className="w-12 h-12 text-accent mb-4" />
                <CardTitle>Legal Accuracy</CardTitle>
                <CardDescription>
                  Maintain complete legal meaning and enforceability while improving readability
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <Lightbulb className="w-12 h-12 text-accent mb-4" />
                <CardTitle>Context Aware</CardTitle>
                <CardDescription>
                  AI understands legal context to provide accurate and relevant simplifications
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </motion.section>

        {/* How It Works */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gradient mb-4">How It Works</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Our AI analyzes complex legal language and rewrites it in simple terms
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload Document</h3>
              <p className="text-foreground/70">Upload your legal document or paste the clause text</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
              <p className="text-foreground/70">Our AI analyzes the legal language and context</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Simplified Text</h3>
              <p className="text-foreground/70">Receive clear, understandable language that retains legal meaning</p>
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
              <h2 className="text-3xl font-bold text-gradient mb-4">Ready to Simplify?</h2>
              <p className="text-foreground/70 mb-8">Start making legal documents accessible to everyone</p>
              <motion.div whileHover="hover" className="inline-block">
                <Button size="lg" className="group">
                  <motion.span
                    variants={{
                      hover: { x: -8 },
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    Try Clause Simplification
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
