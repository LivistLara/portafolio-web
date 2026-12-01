---
titulo: "De la sala de espera al código: research, IA y prototipos funcionales para un módulo nuevo"
bajada: "En una clínica que recibe cientos de pacientes por día, llamar a alguien implicaba saltar entre dos sistemas. Esta es la historia de cómo diseñé desde cero el módulo que los unificó, con la IA como compañera de trabajo, mi formación médica como brújula y los propios clientes como primeros testers."
ficha: [{"etiqueta": "Rol", "valor": "UX/UI Designer senior, diseñadora única de la iniciativa"}, {"etiqueta": "Alcance", "valor": "Research, definición del MVP, arquitectura de información, prototipado funcional, testeos de usabilidad presenciales, iteración y documentación técnica para desarrollo"}, {"etiqueta": "Producto", "valor": "Bilog, software odontológico B2B (app web)"}, {"etiqueta": "Tipo", "valor": "Funcionalidad nueva, construida desde cero dentro del ecosistema del producto"}, {"etiqueta": "Herramientas", "valor": "Claude en terminal con agentes propios, prototipos HTML de alta fidelidad, Obsidian como segundo cerebro local, Granola, Figma (vía MCP), FigJam y Mermaid"}, {"etiqueta": "Período", "valor": "Mayo a agosto de 2026 (aprox. 3,5 meses)"}, {"etiqueta": "Equipo", "valor": "1 stakeholder, 1 desarrollador back y 1 desarrollador front web, más los clientes que participaron en entrevistas y testeos"}, {"etiqueta": "Estado", "valor": "Diseño validado y documentado para desarrollo; pendiente de implementación"}]
pendientes: ["Portada", "Capturas: esquema de MVP, card sorting, tabla de contextos, prototipo (tótem, TV, operador, configuración) con anotaciones", "Foto o registro de la sesión de testeo presencial (si se puede mostrar)", "Versión EN (lectura técnica y simple)"]
---

## Tres ejes que definen este caso

**La IA como parte real del proceso.** Fue mi primer proyecto con prototipos HTML de alta fidelidad construidos junto a Claude desde la terminal, y con agentes propios para research, síntesis y UI. No la usé como atajo puntual: me acompañó desde el benchmarking hasta el handoff técnico.

**El conocimiento médico como criterio de diseño.** Siete años de formación en medicina me permitieron leer la dinámica de un centro de salud desde adentro, elegir palabras que el personal clínico reconoce como propias y anticipar escenarios de alto volumen.

**Validación cara a cara con quienes pidieron el producto.** La funcionalidad nació de la demanda de varios clientes, y fueron ellos, junto a su equipo, quienes probaron los prototipos en su propia clínica.

## El resultado, primero
La funcionalidad todavía no está implementada, así que su valor hoy se mide en validación y en la solidez de lo que recibe desarrollo:

<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4</p><p class="metrica-texto">perfiles validaron el prototipo en persona, sin explicación previa</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4<span class="metrica-signo">+</span></p><p class="metrica-texto">iteraciones sobre el feedback de testeos y stakeholders</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">12</p><p class="metrica-texto">diagramas de secuencia derivados de la lógica del prototipo</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">2</p><p class="metrica-texto">máquinas de estado para desarrollo: ticket y presentismo</p></div>
</div>

La configuración (sector, servicio y puesto) se entendió sin ayuda. La devolución fue directa: "Clarísima. 10 puntos."

**Lo que la funcionalidad viene a resolver:** eliminar la doble carga de datos, terminar con el cambio constante entre interfaces y habilitar métricas reales de tiempos de espera y atención, algo que hoy no ofrece ningún competidor regional.

## Contexto: dos pantallas para un mismo paciente
Son las nueve de la mañana en una clínica que atiende a cientos de pacientes por día. La recepcionista registra a un paciente en Bilog, abre otra aplicación para llamarlo y vuelve a cargar los mismos datos. Con el siguiente paciente, repite el proceso. Y con el siguiente, también.

Así funcionaban muchos de nuestros clientes con mayor volumen: un llamador tercerizado para convocar al paciente y Bilog para todo lo demás. El resultado era doble carga de datos, saltos constantes entre interfaces y ninguna métrica confiable sobre cuánto esperaba cada paciente o cuánto duraba cada atención. Los llamadores disponibles, además, solían ser aplicaciones de escritorio desactualizadas, difíciles de instalar y dependientes del proveedor para cualquier cambio de configuración.

El pedido llegó de varios clientes, y la pregunta de fondo no era cómo hacer otro llamador. Era cómo lograr que el llamado dejara de ser un sistema aparte. La respuesta fue construirlo **dentro del ecosistema de Bilog**, como una función nativa cuya configuración se conecta con la Agenda, los usuarios, los horarios de los profesionales y los reportes.

## Una iniciativa, una diseñadora
Lideré el proyecto de punta a punta y en solitario, desde el research hasta la documentación técnica, junto a un stakeholder, un desarrollador back, un desarrollador front web y los clientes que demandaban la funcionalidad. Fue el proyecto que marcó mi salto de seniority: definí el alcance del MVP, conduje el research, construí los prototipos, moderé los testeos y traduje todo en documentación que el equipo técnico pudiera implementar.

Para hacer todo eso sola, con la profundidad que pedía el problema, tuve un aliado claro.

## IA: trabajar sola con la profundidad de un equipo
La IA estuvo presente en cada etapa, pero su valor no vino de generar resultados aislados. Vino de algo menos visible: sostener un contexto bien construido que me permitió avanzar rápido sin perder coherencia.

| Etapa | Cómo intervino la IA |
|---|---|
| **Contexto** | Obsidian como segundo cerebro local, con archivos markdown por etapa que mantenían vivo el proyecto entre una sesión y la siguiente. |
| **Research** | Un **agente de research** propio ejecutó el desk research y el benchmarking de 7 referentes a partir de un brief que diseñé con el framework de entrada, control y salida. |
| **Síntesis** | Un **agente de síntesis** procesó los datos de entrevistas y observación, y armó los diagramas de afinidad. |
| **Definición** | Brainstorming asistido para resolver la terminología que los testeos pusieron en duda. |
| **Prototipado** | Prototipos **HTML de alta fidelidad con lógica real**, construidos en ida y vuelta con Claude desde la terminal y con un **agente de UI** propio, en varias versiones y de baja a alta fidelidad. |
| **Iteración** | Las devoluciones de testeos y stakeholders, registradas con **Granola**, se convirtieron en ajustes concretos en más de cuatro instancias. |
| **Handoff** | Los diagramas de secuencia en Mermaid se derivaron de la lógica implementada en el prototipo, y los diseños finales pasaron a Figma mediante el **MCP**. |

Los agentes se ocuparon de lo repetitivo. Las decisiones de diseño siguieron siendo mías.

## Salir del escritorio: el research
Antes de dibujar una sola pantalla, necesitaba entender cómo se vive una sala de espera desde adentro.

- **Estrategia de research** planificada en dos semanas, con un framework propio basado en los tres componentes de cualquier sistema de llamado: entrada (cómo ingresa el paciente), control (quién dispara el llamado) y salida (cómo se le avisa).
- **Benchmarking de 7 referentes**, entre competidores directos de gestión de colas, software de gestión médica, soluciones de cartelería digital y un modelo mental que el paciente argentino ya conoce: Turnos.gob.
- **4 entrevistas con clientes**, que dieron forma a perfiles y journeys de recepción y administración, y revelaron un perfil que no esperábamos: el dueño clínico que atiende y administra a la vez.
- **Estudio etnográfico** en un centro clínico odontológico, donde observé el software actual en uso real, con síntesis en diagrama de afinidad.
- **Card sorting híbrido** con personal de salud, odontólogo o no. La configuración reunía muchos conceptos nuevos y tenía que poder ordenarse de forma simple. El mayor acuerdo (60%) agrupó los conceptos en torno a espacios de atención, direccionamiento, áreas y servicios, y separó los dispositivos como categoría propia.
- **Flowcharts** de casos de uso clínicos y académicos, y **matrices de navegación** para aterrizar la lógica del módulo.
- **Esquema de MVP** que ubicó el llamador como una sección nueva del producto, con configuración propia (puestos, categorías y dispositivos con preview de tótem y TV) y conexiones con Agenda, horarios, usuarios y reportes, priorizado en dos versiones.

## Lo que encontramos en la sala de espera
El primer hallazgo cambió el alcance del proyecto: no había un solo tipo de cliente, había dos realidades muy distintas.

| Dimensión | Clínica privada | Institución académica |
|---|---|---|
| Flujo de pacientes | Hasta más de 500 por día | Hasta 200 por día, según los sectores activos |
| Profesionales y consultorios | Cada profesional con su box fijo | Dinámico: estudiantes y profesionales rotan por horario |
| Pagos | En recepción, en consulta o por el profesional | Solo en recepción, como compuerta de entrada |
| Pacientes existentes | Se espera derivación directa al box | Pasan siempre por una única recepción |
| Aviso de llegada | El profesional necesita saber que su paciente llegó | Notificación al profesional o alumno sin intermediación de recepción |
| Tiempos de espera | Medibles por consultorio | No medibles, por atención grupal en boxes |

Y debajo de esas diferencias, patrones que se repetían:
- **La fila empieza antes del llamado.** La carga manual de la ficha es el verdadero cuello de botella.
- **El paciente se identifica con su DNI**, no con un número de turno anónimo. Conectar el DNI con la historia clínica es la expectativa base.
- **El profesional quiere saber que su paciente llegó** sin depender de la recepcionista.
- **A mayor complejidad, más colas en paralelo**, organizadas por categoría.
- **Si se cae el wifi, se paraliza la sala:** la conectividad es crítica.
- **Nadie en Argentina resuelve el ciclo completo** de entrada, control y salida, ni mide tiempos de espera reales. Ahí estaba la oportunidad.

## El día que los clientes probaron el prototipo
La funcionalidad la habían pedido ellos, así que la prueba de fuego también tenía que pasar por ellos. Llevé el prototipo a su propia clínica y lo pusimos en manos del equipo que lo iba a usar todos los días: dirección, administración, recepción y un profesional odontólogo.

No hubo explicación previa. Quería ver qué entendían solos. Y como el prototipo era HTML de alta fidelidad, con interacción y lógica muy cercanas al producto final, las reacciones fueron sobre algo real, no sobre una maqueta. El prototipo cubría la configuración, el tótem, la pantalla de TV, la vista del operador y la vista del profesional dentro de la Agenda.

La primera reacción llegó apenas un paciente ingresó su DNI y el tótem lo saludó por su nombre:

> "Me encanta eso, es un detalle hermoso. La gente es muy fría, cosas duras. Y la gráfica también me gusta."
>
> Dirección de la clínica

**Lo que funcionó:** el saludo personalizado, las descripciones breves bajo cada opción del tótem, la configuración completa del sistema, el ocultamiento de sectores irrelevantes, el QR de alta integrado en el tótem y la configuración de puestos, que se entendió sin ninguna ayuda.

**Lo que había que cambiar:** palabras que el equipo no reconocía como propias, una tabla del operador que abrumaba bajo presión, acciones cuya lógica no quedaba clara, una pantalla de TV que dividía un mismo mensaje en dos bloques y una vista del profesional con más información de la necesaria. Cada uno de esos puntos se convirtió en una iteración.

## Las decisiones que dieron forma al módulo

### Estrategia de producto
- **Módulo nativo, no integración.** El llamador vive dentro de Bilog: sin segundo login, sin segunda base de pacientes y sin doble carga. Reutiliza la base de pacientes, la historia clínica, la Agenda y el check-in existente, y solo construye lo nuevo: el motor de colas, la capa de display, la notificación al profesional y la configuración.
- **Mismos primitivos, distinta configuración.** En lugar de tres productos, un núcleo configurable que se adapta a la clínica chica, la multisede y la institución académica.
- **La pantalla como URL.** El valor está en el software, no en el hardware: cada tótem y cada TV funcionan como un link único que se abre en cualquier navegador.

### Configuración
- **Sectores, servicios y puestos.** Los sectores son los espacios físicos; los servicios, las opciones que el paciente ve en el tótem; y los puestos, los lugares concretos de atención, asignables a usuarios fijos o a horarios rotativos de profesionales.
- **Configuración inicial prearmada**, pensada para una clínica chica: como punto de partida más seguro, todos los pacientes pasan por recepción.
- **Límite de espera configurable por sector**, que tiñe el contador cuando la espera se prolonga y permite medir tiempos promedio.

### Operación diaria
- **Vista del operador por colas.** La tabla unificada abrumaba bajo presión, así que se reorganizó en colas por servicio con contadores visibles.
- **Jerarquía de acciones según frecuencia de uso.** Derivar es la acción principal; rellamar, la secundaria; y finalizar queda solo donde el recorrido del paciente termina de verdad, como caja o guardia. "Siguiente" desapareció, porque el orden lo decide el operador.
- **Paciente nuevo con código temporal**, con la derivación bloqueada hasta vincularlo a su ficha real.
- **Presentismo automático por servicio**, porque dos servicios pueden derivar al mismo sector con criterios distintos.

### Pantalla de sala
- **Una tarjeta, una directiva.** Nombre y destino del paciente en un solo bloque, con el espacio liberado para videos institucionales y banners.

## Lo que me llevo
Me animé a usar la IA como parte real del proceso, y aprendí que su valor depende de construir un buen contexto y aplicarlo con criterio. Confirmé que mi formación médica es una ventaja concreta para diseñar en salud, porque me permite hablar el idioma de quien usa el producto. Y descubrí que un prototipo fiel, puesto en manos de los clientes que lo pidieron, convierte cada testeo en una conversación sobre el producto real.
