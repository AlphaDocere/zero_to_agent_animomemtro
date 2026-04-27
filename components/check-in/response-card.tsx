"use client"

import { useEffect, useState } from "react"
import { MessageCircleHeart } from "lucide-react"
import { cn } from "@/lib/utils"
import agentsData from "@/data/agents.json"

interface ResponseCardProps {
  agentId: string
  initialMood: number
}

export function ResponseCard({ agentId, initialMood }: ResponseCardProps) {
  const [response, setResponse] = useState("Pensando...")
  const agent = agentsData.find((a) => a.id === agentId)

  useEffect(() => {
    async function loadResponse() {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          mood: initialMood,
          agent: agentId
        })
      })

      const data = await res.json()
      setResponse(data.message)
    }

    if (agentId) {
      loadResponse()
    }
  }, [agentId, initialMood])

  if (!agent) {
    return (
      <div className="p-8 rounded-3xl bg-card border-2 border-dashed border-border text-center">
        <p className="text-muted-foreground">
          Por favor selecciona un agente primero
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent mb-2">
          <MessageCircleHeart className="w-7 h-7 text-white" />
        </div>

        <h2 className="text-2xl font-bold text-foreground">
          Respuesta de {agent.name}
        </h2>

        <p className="text-sm text-muted-foreground">
          Una reflexión para ti
        </p>
      </div>

      <div
        className={cn(
          "relative p-6 rounded-3xl border-2 border-border shadow-xl overflow-hidden",
          agent.bgColor
        )}
      >
        <div className="relative space-y-5">
          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm">
            <p className="text-foreground leading-relaxed">
              {response}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}