export type TipoUnidad = 'pareja' | 'individual'
export type TipoEspacio = 'habitacion' | 'salon' | 'coche'

export interface Unidad {
  id: string
  nombres: string[]
  display: string
  tipo: TipoUnidad
  esEasterEgg: boolean
}

export interface Espacio {
  id: string
  nombre: string
  tipo: TipoEspacio
}

export type Asignacion = Record<string, string> // unidad.id → espacio.id

export const UNIDADES: Unidad[] = [
  { id: 'vladis-luna',  nombres: ['Vladis', 'Luna (Vladis)'],  display: 'Vladis + Luna',   tipo: 'pareja',     esEasterEgg: false },
  { id: 'gabri-paula',  nombres: ['Gabri', 'Paula'],           display: 'Gabri + Paula',   tipo: 'pareja',     esEasterEgg: true  },
  { id: 'mario-luna',   nombres: ['Mario', 'Luna (Mario)'],    display: 'Mario + Luna',    tipo: 'pareja',     esEasterEgg: false },
  { id: 'jose-bea',     nombres: ['Jose', 'Bea'],              display: 'Jose + Bea',      tipo: 'pareja',     esEasterEgg: false },
  { id: 'diego-noelia', nombres: ['Diego', 'Noelia'],          display: 'Diego + Noelia',  tipo: 'pareja',     esEasterEgg: false },
  { id: 'pago',         nombres: ['Pago'],                     display: 'Pago',            tipo: 'individual', esEasterEgg: false },
  { id: 'nico',         nombres: ['Nico'],                     display: 'Nico',            tipo: 'individual', esEasterEgg: false },
]

export const ESPACIOS: Espacio[] = [
  { id: 'hab1',   nombre: 'Habitación 1', tipo: 'habitacion' },
  { id: 'hab2',   nombre: 'Habitación 2', tipo: 'habitacion' },
  { id: 'hab3',   nombre: 'Habitación 3', tipo: 'habitacion' },
  { id: 'hab4',   nombre: 'Habitación 4', tipo: 'habitacion' },
  { id: 'salon1', nombre: 'Salón 1',      tipo: 'salon'      },
  { id: 'salon2', nombre: 'Salón 2',      tipo: 'salon'      },
  { id: 'coche',  nombre: 'Coche 🚗',     tipo: 'coche'      },
]
