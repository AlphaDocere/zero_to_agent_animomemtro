function pick(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export async function POST(request: Request) {
  const body = await request.json()

  const mood = Number(body.mood)
  const agent = body.agent

  let level = "medium"

  if (mood < 40) level = "low"
  else if (mood > 70) level = "high"

  let openings: string[] = []
  let insights: string[] = []
  let actions: string[] = []

  if (agent === "compassionate") {
    openings = [
      "Te escucho con calma.",
      "Estoy contigo en este momento.",
      "Gracias por mostrar cómo te sientes."
    ]

    if (level === "low") {
      insights = [
        "No necesitas resolverlo todo hoy.",
        "El cansancio también merece respeto.",
        "Sentirse bajo no te disminuye."
      ]
      actions = [
        "Haz una pausa amable contigo.",
        "Respira lento por un minuto.",
        "Date permiso para ir paso a paso."
      ]
    }

    if (level === "medium") {
      insights = [
        "Hay movimiento interno buscando equilibrio.",
        "Estás sosteniendo más de lo que parece.",
        "Tu conciencia emocional ya es avance."
      ]
      actions = [
        "Pregúntate qué necesitas hoy.",
        "Elige una cosa simple que te nutra.",
        "Honra lo que ya has logrado."
      ]
    }

    if (level === "high") {
      insights = [
        "Tu energía tiene brillo real.",
        "Hay liviandad disponible hoy.",
        "Este momento merece ser reconocido."
      ]
      actions = [
        "Compártelo con alguien.",
        "Guarda memoria de este estado.",
        "Úsalo en algo bello."
      ]
    }
  }

  else if (agent === "analytical") {
    openings = [
      "Observemos esto con claridad.",
      "Hay datos valiosos en tu estado actual.",
      "Analicemos el momento presente."
    ]

    if (level === "low") {
      insights = [
        "Esto parece una condición temporal.",
        "Puede haber desgaste acumulado.",
        "Algo del sistema pide ajuste."
      ]
      actions = [
        "Identifica una causa concreta.",
        "Reduce una fuente de fricción.",
        "Nombra lo que más pesa."
      ]
    }

    if (level === "medium") {
      insights = [
        "Hay estabilidad parcial.",
        "Estás en zona de transición.",
        "Existen variables mezcladas."
      ]
      actions = [
        "Detecta qué sí funciona.",
        "Haz un pequeño ajuste útil.",
        "Ordena prioridades."
      ]
    }

    if (level === "high") {
      insights = [
        "Momentum favorable detectado.",
        "Buen estado para decisiones.",
        "Alta energía funcional."
      ]
      actions = [
        "Aprovéchalo en una tarea clave.",
        "Toma una decisión pendiente.",
        "Canaliza esta ventaja."
      ]
    }
  }

  else if (agent === "motivational") {
    openings = [
      "Vamos.",
      "Aquí seguimos.",
      "Escucha esto."
    ]

    if (level === "low") {
      insights = [
        "No estás derrotado, estás atravesando.",
        "Los días bajos también construyen carácter.",
        "Esto no es el final del capítulo."
      ]
      actions = [
        "Haz una acción mínima ahora.",
        "Muévete cinco minutos.",
        "Reinicia con algo pequeño."
      ]
    }

    if (level === "medium") {
      insights = [
        "Estás más cerca de despegar de lo que crees.",
        "Ya existe impulso.",
        "La energía se está reuniendo."
      ]
      actions = [
        "Da el siguiente paso hoy.",
        "Elige una mini victoria.",
        "Activa una decisión."
      ]
    }

    if (level === "high") {
      insights = [
        "Estás encendido.",
        "Esta energía vale oro.",
        "Hay fuego disponible."
      ]
      actions = [
        "Úsala con intención.",
        "Empieza eso pendiente.",
        "Contagia impulso."
      ]
    }
  }

  else {
    openings = ["Gracias por compartir."]
    insights = ["Tu estado merece atención."]
    actions = ["Sigue observándote con honestidad."]
  }

  const message = `${pick(openings)} ${pick(insights)} ${pick(actions)}`

  let delay = 1000

  if (agent === "compassionate") delay = 1400
  if (agent === "analytical") delay = 800
  if (agent === "motivational") delay = 500

  await new Promise(resolve => setTimeout(resolve, delay))

  return Response.json({
    ok: true,
    message
  })
}