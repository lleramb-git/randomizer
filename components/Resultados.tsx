'use client'

import { UNIDADES, ESPACIOS, Asignacion } from '@/lib/data'
import { MEME_COCHE } from '@/lib/memes'
import MemeDisplay from '@/components/MemeDisplay'

interface ResultadosProps {
  asignacion: Asignacion
  onReiniciar: () => void
}

function getCardStyle(tipoEspacio: string, esEasterEgg: boolean): string {
  if (esEasterEgg) {
    return 'border-4 border-orange-500 bg-orange-50 shadow-xl'
  }
  switch (tipoEspacio) {
    case 'habitacion':
      return 'border border-blue-300 bg-blue-50'
    case 'salon':
      return 'border border-green-300 bg-green-50'
    default:
      return 'border border-gray-200 bg-white'
  }
}

function getEspacioStyle(tipoEspacio: string): string {
  switch (tipoEspacio) {
    case 'habitacion':
      return 'text-blue-700 font-semibold'
    case 'salon':
      return 'text-green-700 font-semibold'
    case 'coche':
      return 'text-orange-600 font-bold'
    default:
      return 'text-gray-700'
  }
}

export default function Resultados({ asignacion, onReiniciar }: ResultadosProps) {
  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-center">🏠 Resultado del sorteo</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {UNIDADES.map((unidad) => {
          const espacioId = asignacion[unidad.id]
          const espacio = ESPACIOS.find((e) => e.id === espacioId)
          const tipoEspacio = espacio?.tipo ?? 'habitacion'

          return (
            <div
              key={unidad.id}
              data-testid="tarjeta-unidad"
              className={`rounded-2xl p-5 transition-shadow hover:shadow-md ${getCardStyle(tipoEspacio, unidad.esEasterEgg)} ${unidad.esEasterEgg ? 'sm:col-span-2' : ''}`}
            >
              <div className="flex justify-between items-center gap-2">
                <span className="text-base sm:text-lg font-semibold truncate">{unidad.display}</span>
                <span className={`text-sm sm:text-base shrink-0 ${getEspacioStyle(tipoEspacio)}`}>
                  {espacio?.nombre ?? '—'}
                </span>
              </div>

              {unidad.esEasterEgg && (
                <>
                  <p className="text-sm text-orange-500 mt-2 font-medium">¡Os ha tocado el coche! 🚗😂</p>
                  <MemeDisplay url={MEME_COCHE} alt="Gabri y Paula en el coche" />
                </>
              )}
            </div>
          )
        })}
      </div>

      <button
        onClick={onReiniciar}
        className="mt-4 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full text-lg shadow-lg transition-colors"
      >
        🎲 Volver a girar
      </button>
    </div>
  )
}
