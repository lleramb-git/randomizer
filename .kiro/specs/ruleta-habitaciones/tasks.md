# Plan de Implementación: Ruleta de Habitaciones

## Visión General

Implementación incremental de la app Next.js (App Router) + TypeScript + Tailwind CSS. Cada tarea construye sobre la anterior y termina con todos los componentes integrados y los tests pasando.

## Tareas

- [x] 1. Configurar el proyecto base
  - Inicializar proyecto Next.js con TypeScript y Tailwind CSS (`npx create-next-app@latest`)
  - Instalar dependencias de testing: `vitest`, `@vitest/ui`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `fast-check`
  - Configurar `vitest.config.ts` con entorno `jsdom` y alias de paths
  - Crear estructura de carpetas: `components/`, `lib/`
  - _Requisitos: 7.1, 7.2_

- [x] 2. Implementar la capa de datos
  - [x] 2.1 Crear `lib/data.ts` con tipos, constantes `UNIDADES` y `ESPACIOS`
    - Definir tipos `TipoUnidad`, `TipoEspacio`, interfaces `Unidad`, `Espacio` y tipo `Asignacion`
    - Codificar los 7 participantes (5 parejas + Pago + Nico) con `esEasterEgg: true` solo para Gabri-Paula
    - Codificar los 7 espacios (4 habitaciones + 2 salones + coche)
    - _Requisitos: 1.1, 1.2, 1.3, 1.4, 3.1, 3.4_

  - [ ]* 2.2 Escribir tests unitarios para `lib/data.ts`
    - Verificar que `UNIDADES` contiene exactamente 7 participantes con IDs correctos
    - Verificar que `ESPACIOS` contiene exactamente 7 espacios con tipos correctos
    - Verificar que exactamente una unidad tiene `esEasterEgg: true` y su id es `'gabri-paula'`
    - _Requisitos: 1.1, 1.2, 1.4, 3.1_

- [x] 3. Implementar la lógica de asignación
  - [x] 3.1 Crear `lib/asignacion.ts` con `generarAsignacion()`
    - Definir tipo `Result<T, E>` para manejo de errores
    - Fijar el easter egg: `gabri-paula → coche` antes del sorteo
    - Implementar Fisher-Yates shuffle sobre los 6 espacios restantes
    - Validar que `|unidades| === |espacios|`; devolver `{ ok: false, error }` si hay desajuste
    - Combinar easter egg + asignación aleatoria y devolver `{ ok: true, value }`
    - _Requisitos: 2.1, 2.2, 4.1, 4.2, 4.3, 4.4_

  - [ ]* 3.2 Escribir test de propiedad P1 — Easter egg invariante
    - **Propiedad 1: Easter egg invariante**
    - Ejecutar `generarAsignacion()` 100 veces; verificar siempre `asignacion['gabri-paula'] === 'coche'`
    - **Valida: Requisito 2.1**

  - [ ]* 3.3 Escribir test de propiedad P2 — La asignación es una biyección
    - **Propiedad 2: La asignación es una biyección**
    - Ejecutar `generarAsignacion()` 100 veces; verificar que los valores son únicos y el tamaño del mapa es 7
    - **Valida: Requisitos 4.1, 4.2, 4.3**

  - [ ]* 3.4 Escribir test de propiedad P3 — Cada unidad va al tipo de espacio correcto
    - **Propiedad 3: Cada unidad va al tipo de espacio correcto**
    - Ejecutar `generarAsignacion()` 100 veces; verificar que parejas → habitación, individuales → salón, easter egg → coche
    - **Valida: Requisitos 3.2, 3.3, 1.3**

  - [ ]* 3.5 Escribir test unitario para el caso de error de desajuste
    - Verificar que `generarAsignacion()` devuelve `{ ok: false }` cuando los datos tienen desajuste de conteos
    - _Requisitos: 4.4_

- [x] 4. Checkpoint — Verificar que todos los tests de lógica pasan
  - Asegurarse de que todos los tests pasan. Consultar al usuario si surgen dudas.

- [x] 5. Implementar la colección de memes
  - [x] 5.1 Crear `lib/memes.ts` con el array `MEMES` y el meme del coche
    - Definir y exportar `MEMES: string[]` con al menos 5 URLs de imágenes meme
    - Definir y exportar `MEME_COCHE: string` con la URL del meme específico de Gabri-Paula
    - _Requisitos: 2.3, 5.2_

  - [ ]* 5.2 Escribir test de propiedad P4 — El meme mostrado pertenece a la colección
    - **Propiedad 4: El meme mostrado durante el giro pertenece a la colección**
    - Generar índices aleatorios con fast-check; verificar que `MEMES[i]` es siempre una string no vacía
    - Verificar que `MEME_COCHE` es una string no vacía
    - **Valida: Requisito 5.2**

- [x] 6. Implementar el componente `MemeDisplay`
  - Crear `components/MemeDisplay.tsx` con props `{ url: string; alt: string }`
  - Añadir `onError` al `<img>` para mostrar emoji de fallback `🎉` si la URL falla
  - _Requisitos: 5.2, 6.3_

- [x] 7. Implementar el componente `Ruleta`
  - Crear `components/Ruleta.tsx` con props `{ girando: boolean; onAnimacionCompleta: () => void; participantes: string[] }`
  - Implementar animación CSS con `transform: rotate()` y `animation-timing-function: cubic-bezier`, duración mínima 3 s
  - Llamar a `onAnimacionCompleta` al terminar via `onAnimationEnd`
  - Mostrar los segmentos con los nombres de los participantes
  - _Requisitos: 5.1, 5.3_

- [x] 8. Implementar el componente `Resultados`
  - Crear `components/Resultados.tsx` con props `{ asignacion: Asignacion; memes: Record<string, string>; onReiniciar: () => void }`
  - Renderizar una tarjeta por cada unidad en `UNIDADES` mostrando nombre y espacio asignado
  - Mostrar la tarjeta de Gabri-Paula con el meme del coche de forma destacada
  - Incluir botón "Volver a girar" que llame a `onReiniciar`
  - _Requisitos: 6.1, 6.2, 6.3, 6.4_

  - [ ]* 8.1 Escribir test de propiedad P5 — Resultados renderiza una tarjeta por unidad
    - **Propiedad 5: El componente Resultados renderiza una entrada por cada unidad**
    - Generar asignaciones válidas con fast-check; verificar que `<Resultados />` renderiza exactamente 7 tarjetas
    - **Valida: Requisitos 6.1, 6.3**

  - [ ]* 8.2 Escribir tests unitarios para `Resultados`
    - Verificar que el botón de reinicio está presente
    - Verificar que la tarjeta de Gabri-Paula muestra el meme del coche
    - _Requisitos: 6.2, 6.4_

- [x] 9. Implementar `RuletaPage` y cablear todos los componentes
  - Crear (o modificar) `app/page.tsx` con el componente `RuletaPage`
  - Gestionar estado `{ estado: 'inicio' | 'girando' | 'resultado', asignacion, memeActual }` con `useState`
  - Al pulsar "Girar": llamar a `generarAsignacion()`, seleccionar meme aleatorio de `MEMES`, transicionar a `'girando'`
  - Mostrar error visible si `generarAsignacion()` devuelve `{ ok: false }`
  - Al completar animación (`onAnimacionCompleta`): transicionar a `'resultado'`
  - Al reiniciar (`onReiniciar`): transicionar a `'inicio'`
  - Deshabilitar el botón de girar cuando `estado === 'girando'`
  - Añadir `<noscript>` indicando que la app requiere JavaScript
  - _Requisitos: 4.4, 5.1, 5.3, 6.1, 6.4, 7.3_

  - [x]* 9.1 Escribir test unitario para el botón deshabilitado durante el giro
    - Verificar que el botón de girar tiene `disabled` cuando `estado === 'girando'`
    - _Requisitos: 5.3_

- [x] 10. Aplicar estilos con Tailwind CSS
  - Estilizar `RuletaPage` con layout responsivo centrado (mobile-first)
  - Estilizar las tarjetas de `Resultados` con colores diferenciados por tipo de espacio
  - Estilizar la tarjeta del Coche de forma destacada (Gabri-Paula)
  - Verificar que la app se ve correctamente en pantallas móviles (iOS Safari, Android Chrome)
  - _Requisitos: 7.3_

- [x] 11. Checkpoint final — Verificar que todos los tests pasan
  - Asegurarse de que todos los tests pasan. Consultar al usuario si surgen dudas.

## Notas

- Las tareas marcadas con `*` son opcionales y pueden omitirse para un MVP más rápido
- Cada tarea referencia requisitos específicos para trazabilidad
- Los tests de propiedades usan fast-check con mínimo 100 iteraciones
- Los tests unitarios cubren casos concretos y condiciones de error
