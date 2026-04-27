"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Check, Heart, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { MoodSlider } from "./mood-slider"
import { CitySelector } from "./city-selector"
import { NewsCard } from "./news-card"
import { OpinionInput } from "./opinion-input"
import { AgentSelector } from "./agent-selector"
import { ResponseCard } from "./response-card"
import { AgentFollowUp } from "./agent-follow-up"
import { StepIndicator } from "./step-indicator"

const TOTAL_STEPS = 9

export function CheckInForm() {
  const [step, setStep] = useState(0)
  const [initialMood, setInitialMood] = useState(50)
  const [city, setCity] = useState("")
  const [opinion, setOpinion] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("")
  const [followUpResponse, setFollowUpResponse] = useState("")
  const [finalMood, setFinalMood] = useState(50)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const canProceed = () => {
    switch (step) {
      case 0: return true
      case 1: return city !== ""
      case 2: return city !== ""
      case 3: return opinion.length > 0
      case 4: return selectedAgent !== ""
      case 5: return true
      case 6: return followUpResponse.length > 0
      case 7: return true
      case 8: return true
      default: return false
    }
  }

  const handleNext = () => {
    if (step < TOTAL_STEPS - 1 && canProceed()) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    const moodChange = finalMood - initialMood
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md text-center space-y-8 animate-in">
          <div className="relative">
            <div className="w-28 h-28 mx-auto rounded-3xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center shadow-2xl shadow-primary/30 gradient-animated">
              <Heart className="w-14 h-14 text-white" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
              <Sparkles className="w-8 h-8 text-accent animate-pulse-soft" />
            </div>
          </div>
          
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold text-foreground">
              Gracias por Reflexionar
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Tu check-in ha sido registrado. Tomarte el tiempo para entender tus emociones es un acto poderoso de autocuidado.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-card border-2 border-border shadow-xl">
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="text-muted-foreground font-medium">Cambio de animo</span>
              <span className={cn(
                "text-xl font-extrabold",
                moodChange > 0 ? "text-emerald-500" : 
                moodChange < 0 ? "text-rose-500" : "text-foreground"
              )}>
                {moodChange > 0 ? "+" : ""}{moodChange} puntos
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-extrabold text-foreground">{initialMood}</div>
                <div className="text-xs font-medium text-muted-foreground">Inicio</div>
              </div>
              <div className="flex-1 h-3 rounded-full bg-muted overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-1000 gradient-animated"
                  style={{ width: `${finalMood}%` }}
                />
              </div>
              <div className="text-center">
                <div className="text-3xl font-extrabold text-foreground">{finalMood}</div>
                <div className="text-xs font-medium text-muted-foreground">Final</div>
              </div>
            </div>
          </div>

          <Button
            onClick={() => {
              setStep(0)
              setInitialMood(50)
              setCity("")
              setOpinion("")
              setSelectedAgent("")
              setFollowUpResponse("")
              setFinalMood(50)
              setIsSubmitted(false)
            }}
            className="w-full rounded-2xl h-14 text-base font-bold bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-xl shadow-primary/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            Iniciar Otro Check-in
          </Button>
        </div>
      </div>
    )
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return <MoodSlider value={initialMood} onChange={setInitialMood} />
      case 1:
        return <CitySelector value={city} onChange={setCity} />
      case 2:
        return <NewsCard city={city} />
      case 3:
        return <OpinionInput value={opinion} onChange={setOpinion} />
      case 4:
        return <AgentSelector value={selectedAgent} onChange={setSelectedAgent} />
      case 5:
        return <ResponseCard agentId={selectedAgent} initialMood={initialMood} />
      case 6:
        return (
          <AgentFollowUp 
            agentId={selectedAgent} 
            initialMood={initialMood}
            value={followUpResponse}
            onChange={setFollowUpResponse}
          />
        )
      case 7:
        return (
          <MoodSlider 
            value={finalMood} 
            onChange={setFinalMood} 
            label="Como te sientes ahora?"
          />
        )
      case 8:
        return (
          <div className="space-y-6 animate-in">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent mb-2">
                <Check className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                Listo para Enviar?
              </h2>
              <p className="text-sm text-muted-foreground">
                Revisa tu viaje emocional y completa tu check-in
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-card border-2 border-border shadow-lg space-y-0">
              <div className="flex justify-between items-center py-4 border-b border-border">
                <span className="text-sm text-muted-foreground">Animo inicial</span>
                <span className="font-bold text-foreground">{initialMood}/100</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-border">
                <span className="text-sm text-muted-foreground">Ubicacion</span>
                <span className="font-bold text-foreground">{city}</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-border">
                <span className="text-sm text-muted-foreground">Guia</span>
                <span className="font-bold text-foreground capitalize">{selectedAgent === "compassionate" ? "Nova" : selectedAgent === "analytical" ? "Atlas" : "Phoenix"}</span>
              </div>
              <div className="flex justify-between items-center py-4">
                <span className="text-sm text-muted-foreground">Animo final</span>
                <span className={cn(
                  "font-bold",
                  finalMood > initialMood ? "text-emerald-500" : 
                  finalMood < initialMood ? "text-rose-500" : "text-foreground"
                )}>
                  {finalMood}/100 ({finalMood > initialMood ? "+" : ""}{finalMood - initialMood})
                </span>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-10 bg-background/90 backdrop-blur-xl border-b border-border px-6 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
              step === 0 
                ? "opacity-0 pointer-events-none" 
                : "bg-secondary hover:bg-primary/10 hover:text-primary active:scale-95"
            )}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Paso {step + 1} de {TOTAL_STEPS}
            </span>
            <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />
          </div>

          <div className="w-10" />
        </div>
      </header>

      <main className="flex-1 flex flex-col px-6 py-8 overflow-y-auto">
        <div className="flex-1 max-w-md mx-auto w-full">
          <div key={step} className="animate-in">
            {renderStep()}
          </div>
        </div>
      </main>

      <footer className="sticky bottom-0 bg-background/90 backdrop-blur-xl border-t border-border px-6 py-4">
        <div className="max-w-md mx-auto">
          {step === TOTAL_STEPS - 1 ? (
            <Button
              onClick={handleSubmit}
              className="w-full h-14 rounded-2xl text-base font-bold gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-xl shadow-primary/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Check className="w-5 h-5" />
              Completar Check-in
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className={cn(
                "w-full h-14 rounded-2xl text-base font-bold gap-2 shadow-xl transition-all duration-300",
                canProceed() 
                  ? "bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
                  : "bg-muted text-muted-foreground shadow-none"
              )}
            >
              Continuar
              <ChevronRight className="w-5 h-5" />
            </Button>
          )}
        </div>
      </footer>
    </div>
  )
}
