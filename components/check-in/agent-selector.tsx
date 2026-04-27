"use client"

import { Sparkles, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import agentsData from "@/data/agents.json"

interface AgentSelectorProps {
  value: string
  onChange: (value: string) => void
}

export function AgentSelector({ value, onChange }: AgentSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent mb-2">
          <Sparkles className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">
          Elige tu guia
        </h2>
        <p className="text-sm text-muted-foreground">
          Selecciona un companero para reflexionar contigo
        </p>
      </div>

      <div className="space-y-4">
        {agentsData.map((agent) => (
          <button
            key={agent.id}
            onClick={() => onChange(agent.id)}
            className={cn(
              "w-full relative overflow-hidden rounded-3xl border-2 text-left transition-all duration-300",
              "hover:scale-[1.02] active:scale-[0.98]",
              value === agent.id
                ? "border-primary shadow-xl shadow-primary/20"
                : "border-border bg-card hover:border-primary/50 hover:shadow-lg"
            )}
          >
            <div className={cn(
              "absolute inset-0 opacity-0 transition-opacity duration-300",
              agent.bgColor,
              value === agent.id && "opacity-100"
            )} />
            
            <div className="relative p-5 flex items-start gap-4">
              <div className={cn(
                "flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg transition-transform duration-300",
                `bg-gradient-to-br ${agent.color}`,
                value === agent.id && "scale-110 animate-float"
              )}>
                {agent.avatar}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className={cn(
                    "font-bold text-lg",
                    value === agent.id ? "text-primary" : "text-foreground"
                  )}>
                    {agent.name}
                  </h3>
                  {value === agent.id && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  {agent.role}
                </p>
                <p className="text-sm text-foreground/70 mt-2 line-clamp-2">
                  {agent.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
