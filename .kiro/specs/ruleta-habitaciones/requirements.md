# Documento de Requisitos

## Introducción

Aplicación web pública desplegada en Vercel que permite a un grupo de amigos asignar habitaciones de una casa rural de forma aleatoria mediante una ruleta animada. El sistema respeta la restricción de que las parejas duermen juntas, incluye un easter egg fijo (Gabri y Paula siempre son asignados al coche) y muestra imágenes meme durante la animación y el resultado.

## Glosario

- **Ruleta**: Componente visual animado que simula el giro de una ruleta y produce una asignación aleatoria de habitaciones.
- **Participante**: Persona que forma parte de la escapada rural.
- **Pareja**: Dos participantes que deben ser asignados obligatoriamente al mismo espacio.
- **Unidad**: Elemento indivisible de asignación; puede ser una pareja o una persona sin pareja.
- **Persona sin pareja**: Participante que se asigna individualmente a un espacio disponible.
- **Habitación de pareja**: Espacio diseñado para alojar a una pareja (Habitación 1, 2, 3 o 4).
- **Salón**: Espacio que puede alojar a una persona sin pareja (Salón 1 o Salón 2).
- **Coche**: Destino especial (broma) al que siempre se asigna la pareja Gabri-Paula.
- **Easter egg**: Comportamiento fijo e intencionado que se presenta como si fuera aleatorio.
- **Meme**: Imagen humorística que se muestra durante la animación o en el resultado.
- **Asignación**: Resultado final que mapea cada unidad a un espacio (habitación, salón o coche).
- **App**: La aplicación web de la ruleta de habitaciones.
- **Luna (Vladis)**: Pareja de Vladis; persona distinta a Luna (Mario).
- **Luna (Mario)**: Pareja de Mario; persona distinta a Luna (Vladis).

---

## Requisitos

### Requisito 1: Participantes y parejas predefinidos

**User Story:** Como organizador de la escapada, quiero que la app conozca de antemano la lista exacta de participantes y sus parejas, para que las asignaciones respeten quién duerme con quién.

#### Criterios de aceptación

1. THE App SHALL tener predefinidas las siguientes parejas como unidades fijas:
   - Vladis + Luna (Vladis)
   - Gabri + Paula
   - Mario + Luna (Mario)
   - Jose + Bea
   - Diego + Noelia
2. THE App SHALL tener predefinidas las siguientes personas sin pareja como unidades individuales:
   - Pago
   - Nico
3. THE App SHALL tratar cada pareja como una unidad indivisible a la hora de asignar espacios.
4. THE App SHALL distinguir entre Luna (Vladis) y Luna (Mario) mediante identificadores internos únicos, aunque ambas se muestren como "Luna" en la interfaz junto al nombre de su pareja.

---

### Requisito 2: Easter egg — Gabri y Paula siempre al Coche

**User Story:** Como amigo del grupo, quiero que Gabri y Paula siempre salgan asignados al Coche sin importar el resultado de la ruleta, para que la broma funcione en cada tirada.

#### Criterios de aceptación

1. WHEN la ruleta produce una asignación, THE App SHALL asignar siempre la unidad Gabri-Paula al destino "Coche", independientemente del resultado aleatorio.
2. THE App SHALL presentar la asignación de Gabri-Paula al Coche como si fuera parte del resultado aleatorio, sin revelar que es un resultado fijo.
3. WHEN se muestran los resultados, THE App SHALL mostrar el destino "Coche" con una imagen meme específica asociada a Gabri y Paula.

---

### Requisito 3: Espacios disponibles predefinidos

**User Story:** Como organizador, quiero que la app tenga predefinidos los espacios reales de la casa rural, para que la ruleta asigne correctamente según el alojamiento disponible.

#### Criterios de aceptación

1. THE App SHALL tener predefinidos los siguientes espacios disponibles (excluyendo el Coche):
   - Habitación 1 (habitación de pareja)
   - Habitación 2 (habitación de pareja)
   - Habitación 3 (habitación de pareja)
   - Habitación 4 (habitación de pareja)
   - Salón 1
   - Salón 2
2. THE App SHALL reservar los salones (Salón 1 y Salón 2) para las personas sin pareja (Pago y Nico), de modo que cada salón aloje a una persona individual.
3. THE App SHALL reservar las habitaciones de pareja (Habitación 1–4) para las cuatro parejas restantes (Vladis-Luna, Mario-Luna, Jose-Bea, Diego-Noelia).
4. THE App SHALL permitir que la lista de espacios sea modificable en el código fuente sin necesidad de cambios en la lógica de negocio.

---

### Requisito 4: Asignación aleatoria de habitaciones

**User Story:** Como participante, quiero que las habitaciones se asignen de forma aleatoria entre el resto de parejas y personas, para que el reparto sea justo e impredecible.

#### Criterios de aceptación

1. WHEN el usuario pulsa el botón de girar la ruleta, THE App SHALL generar una asignación aleatoria de los 6 espacios disponibles entre las 6 unidades restantes (4 parejas + Pago + Nico), excluyendo a Gabri-Paula.
2. THE App SHALL asignar exactamente un espacio a cada una de las 6 unidades restantes.
3. THE App SHALL garantizar que no se asigna el mismo espacio a dos unidades distintas.
4. IF el número de espacios disponibles es distinto al número de unidades a asignar (excluyendo Gabri-Paula), THEN THE App SHALL mostrar un mensaje de error indicando el desajuste antes de intentar la asignación.

---

### Requisito 5: Animación de la ruleta

**User Story:** Como usuario, quiero ver una animación de ruleta giratoria antes de conocer el resultado, para que la experiencia sea divertida y emocionante.

#### Criterios de aceptación

1. WHEN el usuario pulsa el botón de girar, THE App SHALL mostrar una animación de ruleta giratoria con una duración mínima de 3 segundos.
2. WHILE la ruleta está girando, THE App SHALL mostrar al menos una imagen meme aleatoria de entre una colección predefinida.
3. WHILE la ruleta está girando, THE App SHALL deshabilitar el botón de girar para evitar múltiples tiradas simultáneas.
4. WHEN la animación termina, THE App SHALL mostrar el resultado final de la asignación.

---

### Requisito 6: Visualización del resultado

**User Story:** Como participante, quiero ver claramente qué espacio me ha tocado a mí y a mi pareja, para saber dónde voy a dormir.

#### Criterios de aceptación

1. WHEN la ruleta termina de girar, THE App SHALL mostrar la asignación completa: cada unidad con su espacio asignado.
2. THE App SHALL mostrar la asignación de Gabri-Paula al Coche de forma destacada con una imagen meme.
3. WHEN se muestran los resultados, THE App SHALL mostrar al menos una imagen meme por cada asignación o de forma general en la pantalla de resultados.
4. THE App SHALL mostrar un botón para volver a girar la ruleta y obtener una nueva asignación.

---

### Requisito 7: Acceso público y despliegue en Vercel

**User Story:** Como organizador, quiero que la app sea accesible públicamente desde cualquier dispositivo sin necesidad de autenticación, para que todos los amigos puedan verla desde sus móviles.

#### Criterios de aceptación

1. THE App SHALL ser accesible públicamente a través de una URL sin requerir autenticación ni registro.
2. THE App SHALL estar desplegada en Vercel y ser accesible desde internet.
3. THE App SHALL funcionar correctamente en navegadores móviles modernos (iOS Safari, Android Chrome).
4. THE App SHALL cargar la página principal en menos de 3 segundos en una conexión de banda ancha estándar.
