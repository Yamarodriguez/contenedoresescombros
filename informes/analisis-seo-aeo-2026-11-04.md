# Análisis SEO y AEO de contenedoresescombros.com

**Fecha:** 2026-11-04 · **Estado:** solo local (nada subido a main). Mirado sobre el código del repositorio y sobre el sitio ya compilado (`npm run build`, 579 páginas).

Este informe es nuevo; no toca el de los cambios ya aprobados (`informes/auditoria-seo-aeo.md`).

---

## Resumen en una frase

La base técnica está **muy bien** (una página bien montada, con sus datos para Google y para la IA), pero **casi la mitad de las páginas que salen en Google todavía arrastran los textos viejos de la web antigua** (con emojis ✅, palabras repetidas y faltas como «contendores»). Eso es lo primero que conviene arreglar.

**Nota por áreas (de 0 a 10):**

| Área | Nota | En una línea |
|---|---|---|
| SEO técnico | 9 | Casi perfecto: títulos, enlaces canónicos, mapa del sitio, redirecciones, velocidad. |
| Textos para Google (títulos y descripciones) | 6 | La mitad buenas y nuevas; la otra mitad, las viejas con emojis y faltas. |
| AEO (IA: ChatGPT, Gemini, AI Overviews…) | 9 | Preguntas frecuentes en casi todas las páginas y un fichero `llms.txt` muy completo. |
| Estructura | 8 | Ordenada y lógica. Freno de mano puesto a propósito en las localidades nuevas. |
| Enlaces y botones | 7 | Bien enlazado; fallan detalles (botones en MAYÚSCULAS, enlaces de menú que no llevan a ningún sitio). |

---

## 1. SEO técnico — lo que ve Google por dentro

Esto está prácticamente resuelto. Lo he comprobado en las 579 páginas ya compiladas:

- **Títulos (`<title>`):** todos por debajo de 60 caracteres y sin ninguno repetido. ✅
- **Un solo H1 por página:** exacto, ni una página con cero ni con dos. ✅ (regla D7 bien aplicada).
- **Enlace canónico** en todas las páginas (evita que Google vea contenido duplicado). ✅
- **Mapa del sitio** (`sitemap.xml`) con 190 direcciones, justo las que deben salir en Google. Las legales y las localidades «en espera» quedan fuera, que es lo correcto. ✅
- **`robots.txt`** abierto a Google y apuntando al mapa del sitio. ✅
- **Redirecciones** bien pensadas: `www` → sin `www`, las fotos y mapas viejos de WordPress, y las primeras `/excavaciones/ciudad/` → `/excavaciones-ciudad/`. Así no se pierde lo que ya estaba posicionado. ✅
- **Datos para compartir en redes** (Open Graph) y **foto** en todas las páginas. ✅
- **Velocidad:** letra (Inter) cargada desde la propia web, fotos en formato moderno (webp) con su tamaño marcado y carga diferida, y la foto principal con prioridad de carga. Buena base para el aprobado de Google en velocidad. ✅

**Pendiente (técnico), casi todo esperando datos tuyos:**
- **GA4 (Google Analytics) sin poner** — el hueco está preparado, falta crear la cuenta y pegar el código.
- **Bing / IndexNow sin configurar** — Bing es la fuente de datos de ChatGPT y Copilot; vale la pena darse de alta.
- **Datos de empresa incompletos** en la ficha de Google (`Organization`): no hay dirección postal ni horario, y falta el número y el código postal de la dirección legal. Cuanto más completo, más confianza le das a Google y a la IA.

---

## 2. Textos para Google: títulos y descripciones — **AQUÍ ESTÁ EL PROBLEMA GORDO**

Este es el punto más importante y el de mayor retorno.

Hay **dos generaciones de textos conviviendo**:

- **Las páginas que ya revisamos** (inicio, precio, medidas, alquiler, transporte, excavaciones, los tamaños, y unas 30 ciudades) tienen descripciones nuevas, limpias y claras. Por ejemplo: *«Contenedores de escombros en Barcelona: precio y alquiler»*. ✅
- **El resto de páginas de ciudad** (unas **88 de las 190 que salen en Google**) siguen con la descripción vieja de la web antigua. Ejemplo real, tal cual está hoy:

  > «Contenedores escombros Álava ✅ servicios alquiler **contendores** de escombros, contenedores obra, residuos, contenedores escombros Álava ✅»

  Problemas de ese texto: **emojis ✅** (quedan como de spam en Google), la palabra **«contendores»** mal escrita (le falta una «e»), y la misma palabra repetida cuatro veces (Google penaliza el «amontonar palabras»).

**Datos que lo confirman (sobre las 190 páginas indexables):**
- **88** tienen el emoji ✅ en la descripción.
- **82** tienen la falta «contendores».
- Los títulos aguantan mejor (ninguno con emoji, todos ≤60 caracteres), pero los no revisados siguen con el formato viejo y repetitivo *«Contenedores Escombros Álava - Contenedor de obra Álava»*.

**Qué hacer:** lo mismo que ya hicimos a mano con 30 ciudades, pero **para todas de golpe y automático**. Las páginas de ciudad son todas iguales, así que se puede generar el título y la descripción con una plantilla (igual que ya se hace con las localidades nuevas y con las de excavaciones, que salen perfectas). Esto **lo puedo hacer yo** sin que tengas que escribir nada: una línea limpia por ciudad, sin emojis ni faltas.

---

## 3. AEO — salir en las respuestas de la IA (ChatGPT, Gemini, AI Overviews, Perplexity, Copilot)

Aquí la web está **muy por delante de la media del sector**. Lo que la IA necesita para citarte es texto claro, en forma de pregunta-respuesta y fácil de «trocear», y eso lo tienes:

- **Preguntas frecuentes en 188 de las 190 páginas**, y además marcadas con el código especial (`FAQPage`) que la IA y Google entienden. ✅ (Solo faltan en «Contacto» y «Empresa», que no las necesitan.)
- **Migas de pan marcadas** (`BreadcrumbList`) en 189 de 190 páginas: la IA entiende dónde está cada página dentro de la web. ✅
- **Fichero `llms.txt`** hecho a propósito para los asistentes de IA: un resumen de qué es la web, los tamaños, los materiales que se admiten, el precio orientativo, el permiso de la vía pública y la lista de enlaces. Esto lo tiene poquísima competencia. ✅
- **Respuestas directas y factuales:** «qué medidas», «cuánto cuesta», «qué permiso hace falta». Es justo el tipo de respuesta que la IA copia. ✅
- Las páginas nuevas (localidades y excavaciones) están redactadas con un orden muy «digerible» para la IA (entradilla + secciones con H2/H3 + preguntas). ✅

**Lo que resta valor a la IA (y a Google):**
- **El contenido viejo de las ciudades es flojo y comercial** («Hemos reunido las mejores empresas…», «nuestro propósito es…»), con faltas («situacion», «podrian», «trasnporte») y frases vacías. La IA prefiere el estilo nuevo, claro y neutro. Convendría ir pasando las ciudades principales al estilo nuevo.
- **Voz incoherente:** las páginas viejas hablan en primera persona como si tú alquilaras los contenedores («reunimos las mejores empresas», «gestionamos los residuos»), y las nuevas son neutras a propósito. Hasta que no decidas el **modelo de negocio** (¿directorio que recomienda empresas, o alquilas tú?), la web le cuenta dos historias distintas a Google y a la IA, y eso resta confianza (lo que llaman E-E-A-T).

---

## 4. Estructura de la web

Ordenada y con una lógica clara. Tipos de página:

- **Inicio.**
- **Servicios** (~14): precio, medidas, alquiler, transporte, recogida, habilitación vía pública, venta, excavaciones, sacos, poda, camiones, y los nuevos (reformas, industriales, chatarra, cubas, demoliciones, casetas, desescombro).
- **Tamaños** (3, 5, 9, 12, 20, 30 m³, con llave).
- **Ciudades y provincias de WordPress** (~90).
- **Localidades nuevas** (202), cada una con su página de contenedores y su página de excavaciones.
- **Páginas sueltas nuevas** (contenedores de tierra…).
- **Legales** (en `noindex`, fuera del mapa — correcto).

**Dato que conviene que sepas:** de las 579 páginas, **solo 190 están abiertas a Google**; las otras **388 están en `noindex` a propósito**. Son las 202 localidades nuevas (que van saliendo **de 10 en 10, confirmando tú cada lote**) más las legales y las páginas de «gracias» y «error 404». Es una decisión acertada: evita que Google vea de golpe 400 páginas casi iguales y penalice la web por «contenido pobre». El freno de mano está puesto bien.

Direcciones limpias y consistentes: siempre con barra final, siempre `https`, siempre sin `www`.

---

## 5. Enlaces y botones

**Lo que está bien:**
- **Cabecera** con menú desplegable, logo que lleva a inicio y botón de menú para móvil con sus etiquetas de accesibilidad. ✅
- **Pie** muy completo, en columnas (Contenedores, Servicios, Dónde, Contacto) — reparte bien el «jugo» de enlaces por toda la web. ✅
- **WhatsApp flotante** en todas las páginas (con `nofollow`, correcto). ✅
- **Enlazado interno entre páginas** muy bueno: cada ciudad enlaza con su provincia y pueblos, con los tamaños, con tierra, reformas, etc. A Google le encanta. ✅
- Teléfono y WhatsApp con enlaces correctos (`tel:` y `wa.me`). ✅

**Detalles a pulir:**
- **Botones en MAYÚSCULAS en 90 páginas** (las de ciudad viejas): «LLAMENOS AQUI!», «WHATSAPP», «Haz click Aqui!». Chillan y desentonan con el diseño nuevo (que es en tipo frase). Son los botones principales de esas páginas, así que afean la primera impresión. Conviene normalizarlos a «Llámanos», «WhatsApp», «Pide presupuesto».
- **Enlaces de menú que no llevan a ningún sitio:** los apartados «Medidas y tipos» y «Provincias» y el «TODAS» del menú apuntan a `#` (a nada). Hasta 8 por página. En el ordenador se abre el desplegable al pasar el ratón, pero el enlace en sí no va a ningún lado; en móvil puede despistar. Es menor, pero se puede mejorar (que «Provincias» lleve a una página de provincias, por ejemplo).
- **El héroe (la cabecera grande) ya no tiene botón de acción.** Se quitó a petición tuya. Hoy la llamada a la acción vive solo en la franja de abajo y en el WhatsApp flotante. No es un fallo, pero un botón visible arriba del todo («Pide presupuesto») suele subir las llamadas. Es algo a valorar.
- **39 enlaces salientes a tus otras webs** (contenedoresmaritimos.net, casascontenedores.es) sin la etiqueta `rel`. No es grave; se podría añadir `rel="noopener"` por seguridad.
- **Una errata de ciudad:** la página de **Álava** menciona por error «contenedor de escombros **Ourense**» en el apartado del permiso (copia-pega de otra ciudad). Solo le pasa a esa página.

---

## 6. Qué haría primero (de más a menos importante)

**Lo puedo hacer yo sin que escribas nada:**
1. **Rehacer de forma automática títulos y descripciones de todas las ciudades** con el estilo limpio que ya aprobaste (adiós emojis ✅, adiós faltas, adiós palabras repetidas). *← el de mayor retorno.*
2. **Normalizar los botones en MAYÚSCULAS** de las 90 páginas de ciudad a tipo frase.
3. **Arreglar la errata de Álava** (Ourense → Álava).
4. (Opcional) Dar destino a los enlaces de menú que van a `#` y añadir `rel` a los enlaces externos.

**Necesito una decisión o un dato tuyo:**
5. **Modelo de negocio:** ¿directorio que recomienda empresas, o alquilas tú? Marca la voz de toda la web y lo que puede decir la IA.
6. **GA4** (crear la cuenta de Analytics) y **alta en Bing** (importante para ChatGPT y Copilot).
7. **Dirección legal completa** (número y código postal) + **horario**, para completar la ficha de empresa.
8. (Más adelante) Ir reescribiendo el contenido viejo de las ciudades principales al estilo nuevo, claro y neutro.

---

*Nada de esto se ha subido a main. Dime por cuáles empezamos.*
