---
titulo: "De 2 planes a 3: la segmentación por personas que migró al 20% del Premium"
bajada: "Algunos usuarios pagaban por un producto que les quedaba grande, y otros empezaban a irse a la competencia. Esta es la historia del plan que faltaba, y de por qué una baja de categoría terminó siendo una buena noticia."
ficha: [{"etiqueta": "Rol", "valor": "UX/UI Designer semi-senior, responsable del formato mobile dentro de una iniciativa colaborativa de producto y negocio"}, {"etiqueta": "Alcance", "valor": "Perfilado de usuarios, esquema de planes, diseño mobile, check-in y copy"}, {"etiqueta": "Producto", "valor": "Bilog, software odontológico B2B"}, {"etiqueta": "Herramientas", "valor": "Figma, Excel (matriz de funcionalidades), Google Stitch para ideación y ChatGPT con un proyecto de voz y tono de marca"}, {"etiqueta": "Fuentes de datos", "valor": "stakeholders y equipo de soporte"}, {"etiqueta": "Período", "valor": "Febrero a mediados de abril de 2026 (aprox. 2,5 meses)"}, {"etiqueta": "Equipo", "valor": "2 diseñadoras (yo en mobile y una colega semi-senior en desktop), 1 backend, 2 programadores y 2 stakeholders"}]
pendientes: ["Portada", "Captura de la matriz de planes (Free, Lite y Premium)", "Capturas mobile de accesos por plan y check-in", "Versión EN (lectura técnica y simple)"]
---

## El resultado, primero
<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">20<span class="metrica-signo">%</span></p><p class="metrica-texto">de los usuarios Premium migró al nuevo plan Lite</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">−</span>10<span class="metrica-signo">%</span></p><p class="metrica-texto">en la tasa de abandono</p></div>
</div>

¿Por qué celebrar que usuarios bajen de plan? Porque el objetivo nunca fue venderles más, sino segmentar mejor y ofrecerles una interfaz más simple, acorde a su uso real. Cada usuario que pasó a Lite es alguien que, sin esa opción, probablemente se habría ido del producto.

## Contexto: ni chico ni grande
Un consultorio que empezó con un profesional independiente creció. Tiene más pacientes, más agenda y más necesidades. El plan Free ya le queda chico. El Premium, pensado para clínicas grandes, le queda enorme.

Bilog tenía solo esas dos opciones, y la distancia entre ambas chocaba con su propia promesa: acompañar al odontólogo en cada etapa de su crecimiento. Muchos usuarios quedaban en el medio. Los que pasaban a Premium se encontraban con un exceso de funcionalidades que no usaban, que complicaban su experiencia y les dejaban la sensación de pagar por algo que no aprovechaban. Y algunos terminaban yéndose a la competencia, que se ajustaba mejor a su realidad.

No era falta de interés en el producto. Era la falta de un plan pensado para el momento en el que estaban.

## Dos diseñadoras, una estrategia compartida
Fui una de las dos diseñadoras de la iniciativa: yo llevé el formato mobile de principio a fin y mi colega, desktop. Pero mi trabajo no empezó ni terminó en la UI. Participé en la definición estratégica del nuevo esquema de planes, que incluyó el perfilado de usuarios, la matriz de funcionalidades y la lógica de límites por etapa de crecimiento, junto a stakeholders, soporte, ventas y el equipo de desarrollo.

Los datos llegaron de primera mano: de los stakeholders y del equipo de soporte, que conocía mejor que nadie las quejas reales. Mi tarea fue traducirlos en decisiones de producto y bajarlas al flujo mobile: cómo se comportan los accesos y funcionalidades en cada plan, cómo se adapta el check-in a este nuevo escenario y cómo hablamos de los planes en cada punto del producto. Con mi colega de desktop alineamos criterios para que la experiencia fuera la misma en ambas plataformas, y cada decisión la validé contra lo que la API y el producto permitían.

## Las decisiones que dieron forma al plan Lite

### Diseñar a partir de cómo trabaja cada usuario
- **Tres perfiles reales.** Partimos de un perfilado a fondo de una base de usuarios que ya conocíamos, ordenada en tres user personas.
- **Una matriz para ver todo.** Construimos un Excel extendido y descriptivo con cada funcionalidad desglosada y la experiencia que le ofrecía a cada perfil.
- **Ni más ni menos.** Algunas funcionalidades se limitaron según el uso real y otras quedaron completas, para que Free, Lite y Premium mostraran lo mínimo indispensable para cada usuario.
- **Límites que acompañan el crecimiento.** Definimos límites de historias clínicas, profesionales y sucursales, con accesos acordes a la etapa de cada consultorio.
- **Un nombre con ventas.** Definimos el término "Lite" junto al equipo comercial.

### Mi ejecución en mobile
- **Accesos por plan.** Documenté en Figma cómo se comportan los múltiples accesos y funcionalidades según el plan de cada usuario.
- **Check-in extendido.** Amplié y refiné la vista de check-in para este nuevo caso, sin tocar el servicio definido en iniciativas anteriores.
- **Una sola voz.** Unifiqué el copy de los planes en todos los puntos del producto donde aparecen.
- **Imágenes promocionales.** Diseñé las piezas visuales que comunican los planes y sus funcionalidades dentro del producto.
- **Menos clicks hasta la conversión**, siempre dentro de los estilos y componentes de la style guide.
- **Premium como recomendado.** A un usuario Free le mostramos siempre Premium como el plan recomendado, por ser el de mayor alcance.
- **Cards con estados disabled.** Hoy el cambio o la baja de plan no puede hacerse desde la interfaz, porque la migración de datos y los errores de concurrencia en sucursales y profesionales son frecuentes. En esos casos, el usuario se comunica con soporte.
- **IA en el proceso.** Exploré alternativas para la vista de check-in con Google Stitch y trabajé el copy con ChatGPT, con un proyecto especializado en la voz y el tono de la marca.

### Lo que quedó para después, y por qué
- Quería sumar a los planes cantidades limitadas de packs de galerías, recordatorios masivos y recetas, pero dependen de APIs de terceros y quedaron para una etapa posterior.
- También quería ofrecer planes con un número de usuarios ya definido, pero la cotización y la compra siempre se gestionaron por usuario, y cambiarlo en la API era complejo.
- **Un trade-off que elegí:** faltó un acceso directo a soporte para quien quiere bajar de plan. Lo dejamos fuera para no sumar más scroll a una vista que ya era larga.

## Lo que me llevo
Diseñar con ventas, soporte y desarrollo en la misma mesa me enseñó que las mejores definiciones nacen de esa conversación. Y me confirmó algo que hoy aplico en cada proyecto: una aplicación bien segmentada no es una aplicación recortada, sino una más eficiente y resolutiva, para el usuario y para el negocio.
