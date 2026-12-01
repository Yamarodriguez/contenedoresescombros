# Análisis de AdSense: cómo está ahora y cómo mejorarlo

Fecha: 2026-12-01 · Estado: **local** (no hay commit ni subida a main). Análisis de código; **no tengo acceso a tu panel de AdSense**, así que los números reales (clics, CTR, RPM) están pendientes.

## 1. Lo que hay hoy en el código (comprobado)

| Qué | Dónde | Estado |
|---|---|---|
| Script de AdSense en el `<head>` de todas las páginas | `src/layouts/Base.astro:66` | Sí, con `ca-pub-7333712322602518` (correcto según CLAUDE.md) |
| `ads.txt` | `public/ads.txt` | Sí, con la línea correcta de tu cuenta |
| Bloques de anuncio (`<ins class="adsbygoogle">`) en las páginas | ninguno | **No hay ninguno** |
| Banner de cookies / consentimiento | ninguno | **No existe** (la política de cookies lo describe, pero no está montado) |
| Bloque «Anuncie su empresa aquí» / «No hay empresa anunciada» | páginas de ciudad y servicio | Sí (ver `informes/auditoria-seo-aeo.md:115`) |

**Conclusión de lo anterior:** el código solo carga el script. Los anuncios que se vean ahora mismo vienen de **«Anuncios automáticos»** configurados en tu panel de AdSense, no de nada que controle el código. Eso significa que no puedo ver ni decidir dónde aparecen; hay que mirarlo en el panel.

## 2. Problemas, por orden de importancia

### 1. Falta el consentimiento de cookies (urgente, riesgo de cuenta)
Si hay usuarios de España o de la UE, Google exige un mensaje de consentimiento antes de mostrar anuncios personalizados (RGPD y la normativa de cookies). Sin él:
- Los anuncios pueden salir **sin personalizar** y pagar mucho menos.
- Puede haber **incumplimiento de las políticas de AdSense** y riesgo de suspensión.
- Tu propia política de cookies habla de un banner y de una página «Personalizar cookies» que no están montados.

**Qué hacer:** activar el mensaje de consentimiento de AdSense (Privacidad y mensajes en el panel, con la opción «GDPR/UE») o montar un banner propio. Lo más simple es el de AdSense. Lo montamos en la Fase de legales.

### 2. Anuncios automáticos sin control (y posibles anuncios donde molestan)
Con anuncios automáticos, Google decide cuántos y dónde. En una web con botones grandes («Presupuesto», «WhatsApp», «Llámanos») puede pasar que un anuncio caiga **justo encima de un botón**. Eso provoca clics accidentales, que AdSense prohíbe y puede penalizar.

**Qué hacer:** desactivar los automáticos en las zonas de botones y poner bloques **manuales** en sitios concretos (ver sección 3).

### 3. Pocas páginas con contenido propio para sostener anuncios
Muchas páginas de ciudad son casi iguales (solo cambia el nombre). Google valora mal las páginas finas, y los anuncios que salen en ellas pagan menos. Tu propio informe ya lo dice: «páginas muy parecidas entre sí: vigilar en Search Console» (CLAUDE.md, lugares nuevos).

**Qué hacer:** más contenido útil y único en las páginas con tráfico (no más páginas iguales). Es lo que más sube el RPM a largo plazo.

### 4. No sabemos qué páginas dan dinero
Sin datos de AdSense no podemos saber qué páginas ganan y cuáles no.

## 3. Mejoras propuestas (para clics y para ingresos)

**Importante:** no trates de «más clics» como objetivo. AdSense prohíbe pedir clics («haz clic», flechas hacia el anuncio, anuncios cerca de botones de la web) y penaliza. El objetivo sano es **más ingresos por visita** (RPM) y que el visitante encuentre lo que busca. Eso también es lo que hace que la gente vuelva.

### Colocación (solo bloques manuales, sin tocar el contenido original)
1. **Tras la primera sección de texto** de cada página de servicio o ciudad (lugar con más atención). Un bloque, formato rectangular.
2. **Entre la sección de preguntas frecuentes y el pie**: un bloque. Es donde el visitante ya ha leído y está más dispuesto a seguir.
3. **Nunca** justo debajo de la cabecera, ni a 100 px de «Presupuesto» o «WhatsApp», ni encima de los botones flotantes del móvil.
4. **En móvil**: un solo bloque por pantalla; desactivar los anclados de borde inferior si tapan el botón de WhatsApp flotante.
5. **En la home**: máximo 2 bloques; la home es la página con más tráfico y la que menos debe parecer un catálogo de anuncios.

### Formatos
- En escritorio: bloque rectangular 300×250 o 336×280 (suelen pagar bien).
- En móvil: bloque responsive (`data-ad-format="auto"`) con el ancho de la columna.
- Probar un **bloque en el pie de cada ficha de Otros servicios** solo si no compite con sus enlaces.

### Contenido que sube el valor del anuncio
- Las páginas con tráfico (ver sección 4) reciben más intención comercial: añade a esas páginas **preguntas y respuestas concretas** (precio orientativo, plazos, qué tamaño elegir) que ya están en `src/data/contenido-nuevo.json`.
- Excavaciones y contenedores de tierra: son las búsquedas con más valor (375 apariciones en Search Console para tierra). Empezar por ahí.

### Medir antes de cambiar
- Activar **GA4** (sigue pendiente en `site.json`, `ga4: ""`). Sin esto no se puede ver qué pasa.
- Cambiar **una cosa cada vez** (por ejemplo, quitar los automáticos en la home y medir 2-4 semanas).

## 4. Datos que necesito de ti (del panel de AdSense)

Para afinar de verdad, haz una exportación de **Informes → Páginas** y **Informes → Unidades de anuncio** (últimos 3 meses) y pásamelas o pega los datos:

1. ¿Qué páginas ganan más (ingresos, clics, RPM)?
2. CTR y RPM por **dispositivo** (móvil / escritorio).
3. ¿Qué formatos aparecen? (¿anuncios automáticos, anclados, de página completa?)
4. ¿Estás activo el mensaje de consentimiento en AdSense?
5. ¿Hay alguna advertencia de políticas o de tráfico no válido en el panel?

Con esos datos te digo qué páginas son prioritarias y cuántos bloques merece la pena poner.

## 5. Plan en orden

| # | Acción | Quién | Riesgo |
|---|---|---|---|
| 1 | Activar consentimiento RGPD en AdSense | Yama (panel) | Alto si no se hace |
| 2 | Pasar las exportaciones de AdSense (sección 4) | Yama | — |
| 3 | Revisar en el panel si los automáticos caen sobre botones | Yama, con capturas | Medio |
| 4 | Poner 2-3 bloques manuales en las páginas con más ingresos | Claude | Bajo |
| 5 | Activar GA4 | Yama (crear cuenta) | Bajo |
| 6 | Ampliar contenido de las páginas con tráfico | Claude | Bajo |

Nada de esto está subido a main. Para publicar cambios de anuncios, Netlify los sirve al subir, así que hay que confirmarlo antes (regla D2 de CLAUDE.md).
