# Diseño Técnico — Ruleta de Habitaciones

## Visión General

Aplicación web Next.js de una sola página (SPA) que asigna habitaciones de una casa rural mediante una ruleta animada. Toda la lógica reside en el cliente (sin servidor ni base de datos). El easter egg de Gabri-Paula está codificado en la capa de lógica de negocio y se presenta como resultado aleatorio. La app se despliega en Vercel sin configuración adicional.

---

## Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                   Next.js App Router                │
│                                                     │
│  pages/index.tsx  (única ruta)                      │
│       │                                             │
│       ├── <RuletaPage />   (orquestador de estado)  │
│       │       │                                     │
│       │       ├── <Ruleta />   (animación canvas)   │
│       │       ├── <Resultados />  (tarjetas)        │
│       │       └── <MemeDisplay /> (imágenes)        │
│       │                                             │
│  lib/                                               │
│       ├── data.ts        (participantes y espacios) │
│       ├── asignacion.ts  (lógica de sorteo)         │
│       └── memes.ts       (colección de URLs)        │
└─────────────────────────────────────────────────────┘
```

La app tiene tres estados principales gestionados con `useState` en `RuletaPage`:

```
INICIO → (pulsar botón) → GIRANDO → (animación completa) → RESULTADO
                                                              │
                                              (pulsar "volver a girar") → INICIO
```

No hay llamadas a API externas en tiempo de ejecución. Los memes son URLs estáticas embebidas en `memes.ts`.

---

## Componentes e Interfaces

### `RuletaPage` (orquestador)

Estado central de la aplicación:

```ts
type Estado = 'inicio' | 'girando' | 'resultado'

interface AppState {
  estado: Estado
  asignacion: Asignacion | null
  memeActual: string   // URL del meme mostrado durante el giro
}
```

Responsabilidades:
- Gestionar transiciones de estado
- Llamar a `generarAsignacion()` al iniciar el giro
- Pasar props a componentes hijos

### `Ruleta`

Componente visual de la ruleta. Recibe:

```ts
interface RuletaProps {
  girando: boolean
  onAnimacionCompleta: () => void
  participantes: string[]   // nombres para los segmentos
}
```

Implementación: CSS `animation` con `transform: rotate()` y `animation-timing-function: cubic-bezier`. Duración mínima 3 s. Llama a `onAnimacionCompleta` al terminar via `onAnimationEnd`.

### `Resultados`

Muestra las tarjetas de asignación:

```ts
interface ResultadosProps {
  asignacion: Asignacion
  memes: Record<string, string>  // espacioId → URL meme
  onReiniciar: () => void
}
```

### `MemeDisplay`

Muestra una imagen meme durante el giro:

```ts
interface MemeDisplayProps {
  url: string
  alt: string
}
```

---

## Modelos de Datos

Todos los datos son constantes definidas en `lib/data.ts`. No hay persistencia.

```ts
// lib/data.ts

export type TipoUnidad = 'pareja' | 'individual'
export type TipoEspacio = 'habitacion' | 'salon' | 'coche'

export interface Unidad {
  id: string
  nombres: string[]        // ej. ['Gabri', 'Paula']
  display: string          // ej. 'Gabri + Paula'
  tipo: TipoUnidad
  esEasterEgg: boolean     // true solo para Gabri-Paula
}

export interface Espacio {
  id: string
  nombre: string           // ej. 'Habitación 1'
  tipo: TipoEspacio
}

export type Asignacion = Record<string, string>
// unidad.id → espacio.id

// Datos fijos
export const UNIDADES: Unidad[] = [
  { id: 'vladis-luna',  nombres: ['Vladis', 'Luna'],   display: 'Vladis + Luna',   tipo: 'pareja',      esEasterEgg: false },
  { id: 'gabri-paula',  nombres: ['Gabri', 'Paula'],   display: 'Gabri + Paula',   tipo: 'pareja',      esEasterEgg: true  },
  { id: 'mario-luna',   nombres: ['Mario', 'Luna'],    display: 'Mario + Luna',    tipo: 'pareja',      esEasterEgg: false },
  { id: 'jose-bea',     nombres: ['Jose', 'Bea'],      display: 'Jose + Bea',      tipo: 'pareja',      esEasterEgg: false },
  { id: 'diego-noelia', nombres: ['Diego', 'Noelia'],  display: 'Diego + Noelia',  tipo: 'pareja',      esEasterEgg: false },
  { id: 'pago',         nombres: ['Pago'],             display: 'Pago',            tipo: 'individual',  esEasterEgg: false },
  { id: 'nico',         nombres: ['Nico'],             display: 'Nico',            tipo: 'individual',  esEasterEgg: false },
]

export const ESPACIOS: Espacio[] = [
  { id: 'hab1',   nombre: 'Habitación 1', tipo: 'habitacion' },
  { id: 'hab2',   nombre: 'Habitación 2', tipo: 'habitacion' },
  { id: 'hab3',   nombre: 'Habitación 3', tipo: 'habitacion' },
  { id: 'hab4',   nombre: 'Habitación 4', tipo: 'habitacion' },
  { id: 'salon1', nombre: 'Salón 1',      tipo: 'salon'      },
  { id: 'salon2', nombre: 'Salón 2',      tipo: 'salon'      },
  { id: 'coche',  nombre: 'Coche',        tipo: 'coche'      },
]
```

### Lógica de asignación (`lib/asignacion.ts`)

```ts
export function generarAsignacion(): Result<Asignacion, string> {
  // 1. Fijar easter egg: gabri-paula → coche
  // 2. Separar unidades restantes (6) y espacios disponibles (6, sin coche)
  // 3. Validar que |unidades| === |espacios|; si no, devolver error
  // 4. Fisher-Yates shuffle sobre los espacios
  // 5. Mapear unidad[i] → espacio[i]
  // 6. Combinar con el easter egg
  // 7. Devolver asignación completa
}

type Result<T, E> = { ok: true; value: T } | { ok: false; error: E }
```

El algoritmo Fisher-Yates garantiza distribución uniforme. El easter egg se aplica antes del shuffle, por lo que nunca entra en el pool aleatorio.

---

## Propiedades de Corrección

*Una propiedad es una característica o comportamiento que debe cumplirse en todas las ejecuciones válidas del sistema — esencialmente, una afirmación formal sobre lo que el sistema debe hacer. Las propiedades sirven de puente entre las especificaciones legibles por humanos y las garantías de corrección verificables automáticamente.*

### Propiedad 1: Easter egg invariante

*Para cualquier* llamada a `generarAsignacion()`, el resultado debe mapear la unidad `'gabri-paula'` al espacio `'coche'`, sin excepción.

**Valida: Requisitos 2.1**

---

### Propiedad 2: La asignación es una biyección

*Para cualquier* resultado de `generarAsignacion()`, la asignación debe ser una función biyectiva: cada unidad recibe exactamente un espacio y ningún espacio es asignado a más de una unidad. El número de entradas en el mapa debe ser igual al número total de unidades (7).

**Valida: Requisitos 4.1, 4.2, 4.3**

---

### Propiedad 3: Cada unidad va al tipo de espacio correcto

*Para cualquier* resultado de `generarAsignacion()`, se deben cumplir simultáneamente:
- Las unidades de tipo `'pareja'` con `esEasterEgg: false` deben estar asignadas a espacios de tipo `'habitacion'`.
- Las unidades de tipo `'individual'` deben estar asignadas a espacios de tipo `'salon'`.
- La unidad con `esEasterEgg: true` debe estar asignada al espacio de tipo `'coche'`.

**Valida: Requisitos 3.2, 3.3, 1.3**

---

### Propiedad 4: El meme mostrado durante el giro pertenece a la colección

*Para cualquier* estado `'girando'` de la aplicación, la URL del meme activo debe ser un elemento de la colección `MEMES` definida en `lib/memes.ts`. No puede mostrarse una URL arbitraria o vacía.

**Valida: Requisitos 5.2**

---

### Propiedad 5: El componente Resultados renderiza una entrada por cada unidad

*Para cualquier* asignación válida pasada al componente `<Resultados />`, el árbol renderizado debe contener exactamente una tarjeta por cada unidad definida en `UNIDADES`, incluyendo a Gabri-Paula con su meme del Coche.

**Valida: Requisitos 6.1, 6.3**

---

## Manejo de Errores

| Situación | Comportamiento |
|---|---|
| `\|unidades\| ≠ \|espacios\|` (datos corruptos) | `generarAsignacion()` devuelve `{ ok: false, error: '...' }`. La UI muestra un mensaje de error visible y no inicia la animación. |
| Imagen meme no carga (URL rota) | El elemento `<img>` usa `onError` para mostrar un emoji de fallback (`🎉`). No bloquea la experiencia. |
| JavaScript deshabilitado | Next.js renderiza el HTML estático; se muestra un mensaje `<noscript>` indicando que la app requiere JavaScript. |

---

## Estrategia de Testing

### Enfoque dual

Se combinan tests unitarios/de ejemplo con tests basados en propiedades para cobertura completa.

**Tests unitarios** — casos concretos y condiciones de error:
- Verificar que `UNIDADES` contiene exactamente los 7 participantes esperados con sus IDs correctos (Requisitos 1.1, 1.2, 1.4)
- Verificar que `ESPACIOS` contiene exactamente los 7 espacios esperados (Requisito 3.1)
- Verificar que `generarAsignacion()` devuelve error cuando hay desajuste de conteos (Requisito 4.4)
- Verificar que el botón de girar está `disabled` cuando `estado === 'girando'` (Requisito 5.3)
- Verificar que existe un meme asociado al espacio `'coche'` (Requisito 2.3)
- Verificar que el componente `<Resultados />` renderiza el botón de reinicio (Requisito 6.4)

**Tests de propiedades** — propiedades universales con múltiples ejecuciones:

Librería: **fast-check** (TypeScript/JavaScript, compatible con Jest/Vitest).

Cada test de propiedad debe ejecutarse con un mínimo de **100 iteraciones**.

```
// Etiqueta de referencia para cada test:
// Feature: ruleta-habitaciones, Propiedad N: <texto de la propiedad>
```

| Propiedad | Test |
|---|---|
| P1: Easter egg invariante | Ejecutar `generarAsignacion()` N veces; verificar siempre `asignacion['gabri-paula'] === 'coche'` |
| P2: Biyección | Ejecutar N veces; verificar que los valores son únicos y el tamaño del mapa es 7 |
| P3: Tipos correctos | Ejecutar N veces; verificar que cada unidad está en el tipo de espacio correcto |
| P4: Meme válido | Generar índices aleatorios; verificar que `MEMES[i]` es siempre una URL no vacía |
| P5: Renderizado completo | Generar asignaciones aleatorias válidas; verificar que `<Resultados />` renderiza 7 tarjetas |

> Nota: Las propiedades P1–P3 no necesitan generadores externos porque `generarAsignacion()` ya es aleatoria internamente. Se llama N veces y se verifica el invariante en cada resultado.
