'use client'

import { useState } from 'react'
import { generarAsignacion } from '@/lib/asignacion'
import { UNIDADES, Asignacion } from '@/lib/data'
import { MEMES } from '@/lib/memes'
import Ruleta from '@/components/Ruleta'
import Resultados from '@/components/Resultados'
import MemeDisplay from '@/components/MemeDisplay'

type Estado = 'inicio' | 'girando' | 'resultado'

export default function RuletaPage() {
  const [estado, setEstado] = useState<Estado>('inicio')
  const [asignacion, setAsignacion] = useState<Asignacion | null>(null)
  const [memeActual, setMemeActual] = useState<string>('')
  const [error, setError] = useState<string | null>(null)

  const participantes = UNIDADES.map((u) => u.display)

  function handleGirar() {
    setError(null)
    const resultado = generarAsignacion()
    if (!resultado.ok) {
      setError(resultado.error)
      return
    }
    const memeAleatorio = MEMES[Math.floor(Math.random() * MEMES.length)]
    setAsignacion(resultado.value)
    setMemeActual(memeAleatorio)
    setEstado('girando')
  }

  function handleAnimacionCompleta() {
    setEstado('resultado')
  }

  function handleReiniciar() {
    setEstado('inicio')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-start px-4 py-10">
      <noscript>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center">
          Esta aplicación requiere JavaScript para funcionar. Por favor, actívalo en tu navegador.
        </div>
      </noscript>

      <h1 className="text-4xl sm:text-5xl font-extrabold text-white text-center drop-shadow-lg mb-2">
        🎲 Ruleta de Habitaciones
      </h1>
      <p className="text-white/80 text-center mb-8 text-lg">
        ¿Quién duerme dónde? ¡Que decida la suerte!
      </p>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6 text-center max-w-sm w-full">
          ⚠️ {error}
        </div>
      )}

      {estado === 'inicio' && (
        <div className="flex flex-col items-center gap-6">
          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 text-center max-w-sm w-full">
            <p className="text-white text-lg mb-6">
              Pulsa el botón para asignar las habitaciones de forma aleatoria.
            </p>
            <button
              onClick={handleGirar}
              disabled={false}
              className="px-10 py-4 bg-white text-indigo-700 font-extrabold text-xl rounded-full shadow-xl hover:bg-indigo-50 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🎰 ¡Girar la ruleta!
            </button>
          </div>
        </div>
      )}

      {estado === 'girando' && (
        <div className="flex flex-col items-center gap-6 w-full max-w-md">
          <Ruleta
            girando={true}
            onAnimacionCompleta={handleAnimacionCompleta}
            participantes={participantes}
          />
          <MemeDisplay url={memeActual} alt="Meme mientras gira la ruleta" />
          <button
            disabled
            className="px-10 py-4 bg-white/50 text-indigo-700 font-extrabold text-xl rounded-full shadow-xl opacity-50 cursor-not-allowed"
          >
            🎰 ¡Girar la ruleta!
          </button>
        </div>
      )}

      {estado === 'resultado' && asignacion && (
        <div className="w-full max-w-lg pb-10">
          <Resultados asignacion={asignacion} onReiniciar={handleReiniciar} />
        </div>
      )}
    </main>
  )
}
