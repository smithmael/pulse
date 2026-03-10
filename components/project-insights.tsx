'use client'

import { useState } from 'react'
import { GoogleGenAI } from "@google/genai"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, Loader2, AlertCircle } from 'lucide-react'
import { motion } from 'motion/react'

export function ProjectInsights({ projectData }: { projectData: any }) {
  const [insight, setInsight] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateInsight = async () => {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY
    if (!apiKey || apiKey === 'AIzaSyClOIkOQ8v-rOveNh7a4HslPFVl1fARPeA' && !process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
       // Note: The platform usually injects the real key. 
       // If it's still the placeholder or missing, we might have an issue.
    }

    setIsLoading(true)
    setError(null)
    
    try {
      const ai = new GoogleGenAI({ apiKey: apiKey! })
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze this project data and provide a 2-sentence "Pulse Report" on its health and next steps. 
        Project: ${projectData.name}
        Client: ${projectData.client}
        Progress: ${projectData.progress}%
        Status: ${projectData.status}
        Pulse: ${projectData.pulse}`,
      })

      setInsight(response.text || "No insights available at this time.")
    } catch (err: any) {
      console.error('Gemini Error:', err)
      setError("Failed to generate AI insights. Please ensure your API key is correctly configured in the platform secrets.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-primary/20 bg-primary/5 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-2">
        <Sparkles className="h-4 w-4 text-primary opacity-20" />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-bold flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          AI Pulse Report
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insight ? (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground italic leading-relaxed"
          >
            &quot;{insight}&quot;
          </motion.p>
        ) : error ? (
          <div className="flex items-start gap-2 text-xs text-destructive bg-destructive/10 p-2 rounded-lg">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{error}</p>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Get an AI-powered health check for this project based on recent activity.
          </p>
        )}
        
        <Button 
          variant="secondary" 
          size="sm" 
          className="w-full h-8 text-[10px] font-bold uppercase tracking-wider"
          onClick={generateInsight}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-3 w-3 animate-spin" />
              Analyzing...
            </>
          ) : (
            insight ? 'Refresh Report' : 'Generate Report'
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
