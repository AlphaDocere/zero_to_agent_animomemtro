"use client"

import { Slider } from "@/components/ui/slider"

interface MoodSliderProps {
  value: number
  onChange: (value: number) => void
  label?: string
}

const getMoodEmoji = (value: number) => {
  if (value < 20) return "😔"
  if (value < 40) return "😕"
  if (value < 60) return "😌"
  if (value < 80) return "😊"
  return "🥳"
}

const getMoodLabel = (value: number) => {
  if (value < 20) return "Dificil"
  if (value < 40) return "Bajo"
  if (value < 60) return "Neutral"
  if (value < 80) return "Bien"
  return "Excelente"
}

const getMoodGradient = (value: number) => {
  if (value < 20) return "from-rose-400 to-red-500"
  if (value < 40) return "from-orange-400 to-amber-500"
  if (value < 60) return "from-yellow-400 to-lime-500"
  if (value < 80) return "from-emerald-400 to-teal-500"
  return "from-cyan-400 to-blue-500"
}

const getMoodBg = (value: number) => {
  if (value < 20) return "bg-rose-100"
  if (value < 40) return "bg-orange-100"
  if (value < 60) return "bg-yellow-100"
  if (value < 80) return "bg-emerald-100"
  return "bg-cyan-100"
}

export function MoodSlider({ value, onChange, label = "Como te sientes?" }: MoodSliderProps) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground text-balance">{label}</h2>
        <p className="text-sm text-muted-foreground">Desliza para expresar tu estado emocional</p>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className={`w-32 h-32 rounded-3xl ${getMoodBg(value)} flex items-center justify-center transition-all duration-500 shadow-lg animate-float`}>
          <span className="text-7xl transition-all duration-300 ease-out">
            {getMoodEmoji(value)}
          </span>
        </div>
        
        <div className="flex flex-col items-center gap-1">
          <div className={`text-5xl font-extrabold bg-gradient-to-r ${getMoodGradient(value)} bg-clip-text text-transparent transition-all duration-300`}>
            {value}
          </div>
          <div className={`px-4 py-1.5 rounded-full bg-gradient-to-r ${getMoodGradient(value)} shadow-lg`}>
            <span className="text-sm font-semibold text-white">
              {getMoodLabel(value)}
            </span>
          </div>
        </div>
      </div>

      <div className="px-2 space-y-4">
        <div className="relative">
          <div className={`absolute inset-0 h-3 rounded-full bg-gradient-to-r ${getMoodGradient(value)} opacity-20 blur-xl`} />
          <Slider
            value={[value]}
            onValueChange={(vals) => onChange(vals[0])}
            max={100}
            min={0}
            step={1}
            className="w-full relative"
          />
        </div>
        <div className="flex justify-between text-xs font-medium text-muted-foreground">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>
    </div>
  )
}
