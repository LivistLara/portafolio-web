---
titulo: "Dos flujos rotos, una sola experiencia: cómo rediseñé el registro y el check-in"
bajada: "El primer contacto de un odontólogo con Bilog terminaba, demasiadas veces, en una consulta a soporte. Esta es la historia de cómo rediseñé ese primer paso en web y mobile, y de lo que pasó cuando los usuarios empezaron a entrar solos."
ficha: [{"etiqueta": "Rol", "valor": "UX/UI Designer semi-senior, diseñadora única del proyecto"}, {"etiqueta": "Alcance", "valor": "Research, UI y handoff"}, {"etiqueta": "Producto", "valor": "Bilog, software odontológico B2B"}, {"etiqueta": "Tipo", "valor": "Rediseño multiplataforma (web app responsiva y app mobile)"}, {"etiqueta": "Herramientas", "valor": "Figma, FigJam, Granola y ChatGPT"}, {"etiqueta": "Período", "valor": "Octubre a diciembre de 2025 (aprox. 2 meses)"}, {"etiqueta": "Equipo", "valor": "3 programadores y 2 stakeholders"}]
pendientes: ["Portada", "Capturas de las decisiones clave, una pantalla por decisión con anotaciones", "Versión EN (lectura técnica y simple)"]
---

## El resultado, primero
<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">+</span>60<span class="metrica-signo">%</span></p><p class="metrica-texto">de conversión en el registro</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">+</span>30<span class="metrica-signo">%</span></p><p class="metrica-texto">de conversión en el check-in</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra"><span class="metrica-signo">−</span>80<span class="metrica-signo">%</span></p><p class="metrica-texto">tickets de soporte</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4:02</p><p class="metrica-texto">minutos para registrarse en testeo, antes 8:31 (52,7% más rápido)</p></div>
</div>

## Contexto: un primer paso que terminaba en soporte
Un odontólogo decide probar Bilog. Crea su cuenta y aterriza en una pantalla que no se adapta a su celular, que no le explica qué contraseña necesita y que, al terminar, le asigna un usuario sin decirle cuál es. Tiene que ingresar un código OTP, pero las instrucciones no son claras. Llega al final del proceso sin saber cómo entrar al producto que acaba de contratar.

Ni el registro ni el check-in (el flujo en el que el usuario elige su plan y lo activa) existían de forma nativa, ni en web ni en mobile. En su lugar, se derivaba al usuario a una aplicación con estilos desactualizados, sin diseño responsive y con información de producto obsoleta. En el check-in pasaba algo parecido: los datos estaban desactualizados y los usuarios no entendían qué beneficios obtenían ni qué pasaba con su información. Además, por una limitación técnica, el sistema genera el usuario de acceso de forma automática, y muchas personas no sabían con qué credenciales ingresar.

El desenlace era siempre el mismo: una consulta a soporte que el propio producto debería haber resuelto.

## Escuchar antes de rediseñar
Fui la única diseñadora del proyecto y me ocupé de ambos flujos de principio a fin, junto a tres programadores y dos stakeholders.

En el registro, quise entender el problema antes de proponer soluciones. Hice un sondeo del flujo vigente y un análisis técnico junto al equipo de desarrollo, armé el guion de entrevistas y sinteticé los resultados en diagramas de afinidad. En paralelo hice un benchmarking de referentes y anoté qué era aplicable según las limitaciones técnicas del producto. En el check-in el proceso fue más acotado: sondeo, benchmarking y análisis de referentes.

Para no decidir a ciegas, diseñé testeos moderados en dos instancias: la primera con el flujo actual como variable de control, la segunda con un prototipo interactivo de mi propuesta como variable de prueba. Así podía comparar con números, y no solo con impresiones.

Con esos insumos avancé a wireframes de baja, media y alta fidelidad, con versiones para web y mobile, y preparé el handoff en Figma. Granola me ayudó a transcribir las entrevistas y ChatGPT, a iterar el copy.

## Lo que revelaron los testeos
Los testeos moderados, con dos participantes antes y después del rediseño, confirmaron que el camino era el correcto.

### El dato que lo cambió todo
- **El registro pasó de 8:31 a 4:02 minutos**, una mejora del 52,7% en velocidad. El rediseño mejoró la navegación y la comprensión de los pasos, y redujo la fricción cognitiva.
- **De la duda a la naturalidad.** En el primer testeo, las participantes se mostraban inseguras sobre cómo seguir. Con la nueva propuesta, la interacción fluyó.

### Lo que aprendimos de los usuarios
- **La arquitectura funcionaba.** La mejora en eficiencia y comprensión validó la segmentación del flujo.
- **El feedback genera confianza.** El usuario confía más cuando entiende cada respuesta del sistema, ya sea una confirmación, un error o una verificación.
- **Sentirse acompañado importa.** Ambas participantes dijeron sentirse guiadas, sin perder el contexto ni frustrarse: el flujo era cognitivamente accesible.

### Lo que todavía se podía mejorar
- **El campo de contraseña** necesitaba una formulación más estándar, basada en patrones conocidos y sin mensajes que contradigan convenciones habituales.
- **La verificación.** Los 4:02 minutos están dentro de los estándares para formularios segmentados en pasos, pero optimizar esa instancia permitiría bajar aún más el tiempo.

## Las decisiones que hicieron la diferencia

### Registro
- **Tabs de igual jerarquía.** Registro e inicio de sesión pasaron a convivir en dos tabs con el mismo peso visual, para que ninguno de los dos caminos quede escondido.
- **Saber siempre dónde estás.** Sumé una progress bar en web y, en mobile, el componente de steps ya definido en la style guide, además de empty states y estados de input que validan la información antes de avanzar.
- **Un código que no se pierde.** El usuario puede pedir un nuevo código OTP y la interfaz le indica a qué correo se envió y dónde buscarlo.
- **El momento clave, resuelto.** Al completar el registro, una vista de éxito destaca el usuario generado y lleva al login con los datos ya cargados. Era exactamente el punto donde antes la gente se perdía.
- **Carrusel de paquetes adicionales.** Por decisión de negocio, sumé en el login un carrusel con paquetes y funcionalidades relevantes.
- **Multiplataforma.** La web app pasó a ser responsiva y diseñé la experiencia para la app mobile.

### Check-in
- **Múltiples entry points.** El flujo aparece en distintos puntos del producto, como vista o modal según el formato.
- **El beneficio, de un vistazo.** Una imagen de contexto muestra qué cambia entre un plan y otro.
- **Sin sorpresas al pagar.** Antes de confirmar, el usuario ve cuántos usuarios suma y cuánto va a pagar. Después vienen la facturación y una vista de éxito.

### Lo que quedó fuera, y por qué
Por limitaciones técnicas y por depender de un servicio tercerizado, quedaron fuera el ingreso automático con Google, la opción de que el usuario eligiera su propio nombre de usuario y la actualización de estilos de los correos de acceso.

Lo que más me hubiera gustado sumar es segmentar el registro por tipo de usuario, cantidad de profesionales y sucursales, para personalizar el onboarding desde el primer minuto. Pero implicaba modificar la lógica del producto, y uno de los requisitos era no alterar significativamente la API vigente. En el check-in, además, trabajé dentro del design system existente.

## Lo que me llevo
No siempre hace falta reconstruir un producto para transformar la experiencia. Mejoras puntuales, fundamentadas en research y validadas con testeos, pueden cambiar por completo la relación del usuario con el producto. Un 80% menos de tickets de soporte lo dice mejor que yo.
