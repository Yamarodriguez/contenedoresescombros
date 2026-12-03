# Análisis de AdSense: cómo está y cómo mejorarlo

Revisado el 2026-12-01 en el código y **en la web publicada** (navegador automático Playwright, escritorio 1366×800 y móvil Pixel 7; páginas `/`, `/alquiler-de-cubas/`, `/alquiler-de-cubas-valencia/` y `/precio/`).
No tengo acceso a tu panel de AdSense: los ingresos, clics, CTR y RPM reales siguen pendientes.

> **Corrección:** la primera versión de este informe decía que no había mensaje de consentimiento de cookies. **Era un error.** Sí lo hay: lo pone AdSense desde su panel («Privacidad y mensajes») y por eso no aparece en el código de la web. Comprobado en la web publicada (peticiones a `fundingchoicesmessages.google.com` y ventana `fc-consent` en todas las páginas).

## 1. Cómo está ahora (comprobado)

| Qué | Estado |
|---|---|
| Script de AdSense (`ca-pub-7333712322602518`) | En todas las páginas (`src/layouts/Base.astro:66`) |
| `ads.txt` | Publicado y correcto (responde 200) |
| Mensaje de consentimiento (RGPD) | **Activo**, desde el panel de AdSense |
| Anuncios automáticos | **Activos**. El código no tiene bloques propios: Google decide dónde y cuántos |
| Huecos de anuncio en escritorio | 18 en inicio y 18 en `/alquiler-de-cubas/`; 2 en las páginas cortas |
| Huecos de anuncio en móvil | 2 por página: uno arriba del todo y uno anclado abajo |
| Anuncios pegados a botones (a menos de 100 px de Presupuesto, WhatsApp o Llamar) | Ninguno |

El navegador automático no recibe anuncios (Google no los sirve a robots), así que no he podido ver **qué** anuncio sale en cada hueco, solo **dónde** los coloca.

## 2. Problemas medidos, por importancia

### 1. En móvil, lo primero que se ve es un anuncio (importante)
Los anuncios automáticos ponen un bloque de **412 px de alto justo debajo de la cabecera**, antes del título. El título de la página (H1) empieza a 550-584 px, en una pantalla de unos 840 px: **más de media pantalla es anuncio antes de saber de qué va la página**.

- Al visitante le parece una web de anuncios y se va (sube la tasa de rebote).
- Google valora mal las páginas con mucha publicidad arriba, en el posicionamiento.
- Un anuncio que nadie busca arriba del todo suele recibir pocos clics de calidad.

### 2. En escritorio la página se mueve al cargar (importante)
Medida la estabilidad visual (CLS, una de las métricas de Google): **0,153** en `/alquiler-de-cubas-valencia/` y **0,11** en `/precio/`. Por encima de 0,1 Google lo considera «necesita mejorar». La causa es el anuncio automático que entra a unos 400-500 px y empuja las secciones de debajo, y la ventana de consentimiento. En inicio sale 0,017 (bien).

Que la página se mueva al cargar también provoca **clics por error** en los anuncios, que AdSense puede tratar como tráfico no válido.

### 3. Demasiados huecos en las páginas largas de escritorio
18 huecos en inicio y en `/alquiler-de-cubas/`. Muchos se quedan vacíos (Google los descarta), pero indica que la carga de anuncios está alta. Más anuncios no significa más ingresos: cada uno vale menos y el visitante se cansa antes.

### 4. Páginas casi iguales: anuncios que pagan menos
Las 272 páginas de alquiler de cubas por ciudad, las 272 de excavaciones y los lugares nuevos se parecen mucho entre sí. Google paga menos por anuncios en páginas con poco contenido propio. El 2026-12-01 se añadió a cada página de cubas su provincia, sus localidades cercanas y sus otros servicios, pero el texto principal sigue siendo el mismo.

## 3. Mejoras propuestas

**Objetivo:** más ingresos por visita (RPM), no «más clics». AdSense prohíbe pedir clics y penaliza los clics por error.

### En el panel de AdSense (lo haces tú, 10 minutos)
1. **Anuncios → Por sitio → contenedoresescombros.com → editar.** En la vista previa de móvil, **quita el anuncio de arriba del todo** (eliminar ubicación o «área excluida» en la parte superior).
2. En el mismo sitio, **baja la «carga de anuncios»** un punto o dos. Vigila los ingresos 2-3 semanas: suele subir el RPM.
3. Mantén el **anuncio anclado** de móvil solo si no tapa el botón flotante de WhatsApp (compruébalo en tu móvil).
4. **Formatos:** deja «Anuncios en la página» y «Anclados». Prueba a quitar los **viñetas** (pantalla completa entre páginas) si la gente se va tras ver la primera página.

### En la web (lo hago yo cuando me pases los códigos de bloque)
1. **Bloques manuales con su hueco reservado** (alto mínimo fijo). Así la página no se mueve al cargar y el CLS baja de 0,1.
2. Ubicaciones, siempre lejos de los botones:
   - Tras la primera sección de texto (no antes del título).
   - Entre las preguntas frecuentes y el pie.
   - Máximo 2 en inicio.
3. Con los bloques manuales puestos, desactivar los automáticos **en la parte de arriba** (o del todo) para que no se dupliquen.

### Medir
- **Crear GA4** (sigue vacío en `src/data/site.json`). Sin él no se ve el rebote ni qué páginas retienen.
- Cambiar **una cosa cada vez** y esperar 2-3 semanas.

## 4. Datos que me ayudarían (del panel de AdSense, últimos 3 meses)
1. **Informes → Páginas**: ingresos, clics y RPM por página.
2. **Informes → Plataformas**: móvil frente a escritorio.
3. **Informes → Formatos de anuncio**: en página, anclados, viñetas.
4. Si hay avisos de **políticas** o de **tráfico no válido**.

## 5. Plan en orden

| # | Acción | Quién | Por qué |
|---|---|---|---|
| 1 | Quitar el anuncio de arriba del todo en móvil | Yama (panel) | El título queda a media pantalla |
| 2 | Pasar los códigos de bloque | Yama | Para reservar hueco y quitar el movimiento al cargar |
| 3 | Colocar 2-3 bloques manuales con hueco reservado | Claude | CLS por debajo de 0,1 |
| 4 | Bajar la carga de anuncios automáticos | Yama (panel) | 18 huecos en páginas largas |
| 5 | Crear GA4 | Yama | Medir rebote y páginas |
| 6 | Revisar ingresos por página con la exportación | Yama + Claude | Decidir dónde poner más o menos |
