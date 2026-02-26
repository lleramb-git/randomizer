'use client'

import { useEffect, useRef, useState } from 'react'

interface RuletaProps {
  girando: boolean
  onAnimacionCompleta: () => void
  participantes: string[]
}

const COLORES = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#85C1E9',
]

export default function Ruleta({ girando, onAnimacionCompleta, participantes }: RuletaProps) {
  const [rotacion, setRotacion] = useState(0)
  const [animando, setAnimando] = useState(false)
  const ruletaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (girando && !animando) {
      setAnimando(true)
      // Giro aleatorio: entre 5 y 10 vueltas completas + ángulo aleatorio
      const vueltasExtra = Math.floor(Math.random() * 5) + 5
      const anguloFinal = rotacion + vueltasExtra * 360 + Math.floor(Math.random() * 360)
      setRotacion(anguloFinal)
    }
  }, [girando]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleTransitionEnd = () => {
    if (animando) {
      setAnimando(false)
      onAnimacionCompleta()
    }
  }

  const n = participantes.length
  if (n === 0) return null

  const radio = 120
  const cx = 150
  const cy = 150
  const anguloSegmento = (2 * Math.PI) / n

  const segmentos = participantes.map((nombre, i) => {
    const inicio = i * anguloSegmento - Math.PI / 2
    const fin = inicio + anguloSegmento

    const x1 = cx + radio * Math.cos(inicio)
    const y1 = cy + radio * Math.sin(inicio)
    const x2 = cx + radio * Math.cos(fin)
    const y2 = cy + radio * Math.sin(fin)

    const largeArc = anguloSegmento > Math.PI ? 1 : 0
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radio} ${radio} 0 ${largeArc} 1 ${x2} ${y2} Z`

    // Centro del segmento para el texto
    const anguloMedio = inicio + anguloSegmento / 2
    const radioTexto = radio * 0.65
    const tx = cx + radioTexto * Math.cos(anguloMedio)
    const ty = cy + radioTexto * Math.sin(anguloMedio)
    const rotTexto = (anguloMedio * 180) / Math.PI

    return { d, tx, ty, rotTexto, nombre, color: COLORES[i % COLORES.length] }
  })

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Indicador / flecha */}
      <div className="text-4xl">▼</div>

      {/* Ruleta */}
      <div
        ref={ruletaRef}
        style={{
          transform: `rotate(${rotacion}deg)`,
          transition: animando
            ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)'
            : 'none',
          display: 'inline-block',
          borderRadius: '50%',
          boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        <svg width="300" height="300" viewBox="0 0 300 300">
          {segmentos.map((seg, i) => (
            <g key={i}>
              <path d={seg.d} fill={seg.color} stroke="white" strokeWidth="2" />
              <text
                x={seg.tx}
                y={seg.ty}
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${seg.rotTexto}, ${seg.tx}, ${seg.ty})`}
                fontSize="10"
                fontWeight="bold"
                fill="white"
                style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
              >
                {seg.nombre.length > 10 ? seg.nombre.slice(0, 9) + '…' : seg.nombre}
              </text>
            </g>
          ))}
          {/* Centro */}
          <circle cx={cx} cy={cy} r="18" fill="white" stroke="#ccc" strokeWidth="2" />
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="16">
            🎲
          </text>
        </svg>
      </div>
    </div>
  )
}
