"use client"

import { MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

interface CitySelectorProps {
  value: string
  onChange: (value: string) => void
}

const cities = [
  { name: "Santiago", icon: "🏔️", country: "Chile" },
  { name: "Buenos Aires", icon: "🎭", country: "Argentina" },
  { name: "Lima", icon: "🌊", country: "Peru" },
  { name: "Bogota", icon: "🌿", country: "Colombia" },
  { name: "Mexico City", icon: "🌮", country: "Mexico" },
  { name: "Madrid", icon: "☀️", country: "Espana" },
  { name: "Barcelona", icon: "🏛️", country: "Espana" },
  { name: "Miami", icon: "🌴", country: "USA" },
]

export function CitySelector({ value, onChange }: CitySelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent mb-2">
          <MapPin className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">
          Donde estas hoy?
        </h2>
        <p className="text-sm text-muted-foreground">Selecciona tu ciudad para ver noticias locales</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {cities.map((city) => (
          <button
            key={city.name}
            onClick={() => onChange(city.name)}
            className={cn(
              "group relative flex flex-col items-start gap-1 p-4 rounded-2xl border-2 transition-all duration-300",
              "hover:scale-[1.03] active:scale-[0.97]",
              value === city.name
                ? "border-primary bg-gradient-to-br from-primary/10 to-accent/10 shadow-xl shadow-primary/20"
                : "border-border bg-card hover:border-primary/50 hover:shadow-lg"
            )}
          >
            <span className={cn(
              "text-3xl transition-transform duration-300",
              value === city.name ? "scale-110" : "group-hover:scale-110"
            )}>
              {city.icon}
            </span>
            <div className="text-left">
              <span className={cn(
                "font-semibold text-sm block",
                value === city.name ? "text-primary" : "text-foreground"
              )}>
                {city.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {city.country}
              </span>
            </div>
            {value === city.name && (
              <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-primary animate-pulse-soft" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
