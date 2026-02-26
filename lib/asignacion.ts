import { UNIDADES, ESPACIOS, Asignacion } from './data'

export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E }

function fisherYates<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function generarAsignacion(): Result<Asignacion, string> {
  // 1. Separar easter egg del resto
  const easterEggUnidad = UNIDADES.find(u => u.esEasterEgg)
  const easterEggEspacio = ESPACIOS.find(e => e.tipo === 'coche')

  if (!easterEggUnidad || !easterEggEspacio) {
    return { ok: false, error: 'No se encontró la unidad o espacio del easter egg.' }
  }

  // 2. Unidades y espacios restantes (sin easter egg), separados por tipo
  const parejas = UNIDADES.filter(u => !u.esEasterEgg && u.tipo === 'pareja')
  const individuales = UNIDADES.filter(u => u.tipo === 'individual')
  const habitaciones = ESPACIOS.filter(e => e.tipo === 'habitacion')
  const salones = ESPACIOS.filter(e => e.tipo === 'salon')

  // 3. Validar que los conteos coinciden por tipo
  const totalUnidades = parejas.length + individuales.length
  const totalEspacios = habitaciones.length + salones.length

  if (totalUnidades !== totalEspacios) {
    return {
      ok: false,
      error: `Desajuste: ${totalUnidades} unidades y ${totalEspacios} espacios disponibles.`
    }
  }

  if (parejas.length !== habitaciones.length) {
    return {
      ok: false,
      error: `Desajuste: ${parejas.length} parejas y ${habitaciones.length} habitaciones disponibles.`
    }
  }

  if (individuales.length !== salones.length) {
    return {
      ok: false,
      error: `Desajuste: ${individuales.length} individuales y ${salones.length} salones disponibles.`
    }
  }

  // 4. Fisher-Yates shuffle separado por tipo
  const habitacionesMezcladas = fisherYates(habitaciones)
  const salonesMezclados = fisherYates(salones)

  // 5. Construir asignación
  const asignacion: Asignacion = {
    [easterEggUnidad.id]: easterEggEspacio.id,
  }
  parejas.forEach((unidad, i) => {
    asignacion[unidad.id] = habitacionesMezcladas[i].id
  })
  individuales.forEach((unidad, i) => {
    asignacion[unidad.id] = salonesMezclados[i].id
  })

  return { ok: true, value: asignacion }
}
