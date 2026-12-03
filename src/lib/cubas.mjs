// Páginas de alquiler de cubas por ciudad: /alquiler-de-cubas-<ciudad>/ (Yama, 2026-12-01).
// Son las mismas 70 ciudades y provincias que las de excavaciones (paginasExcavacion).
// Textos generales: los de /alquiler-de-cubas/ (src/data/paginas-nuevas.json), sin precios ni
// medidas inventadas. Lo local: nombre, ayuntamiento y situación de la ciudad.

import { paginasExcavacion, rutaExcavacion } from './excavaciones.mjs';

const MAX_TITULO = 60, MAX_DESC = 160;

/** Dirección de la página de alquiler de cubas de una ciudad. */
export const idCubas = (slug) => `alquiler-de-cubas-${slug.replace(/^contenedores-escombros-/, '')}`;
export const rutaCubas = (slug) => `/${idCubas(slug)}/`;

const primero = (opciones, max) => opciones.find((t) => t.length <= max) || opciones[opciones.length - 1];

/** Lista de páginas de alquiler de cubas por ciudad, lista para pintar. */
export function paginasCubas(datos, ciudades) {
  const base = paginasExcavacion(datos, ciudades);
  const conCubas = new Set(base.map((e) => e.slug));
  return base.map((e) => {
    const slug = e.slug, n = e.nombre, d = datos[slug] || {};

    // Lo propio de cada página (2026-12-01): su provincia y las localidades cercanas de
    // ciudades.json (OpenStreetMap), solo las que tienen página de cubas.
    const prov = e.provincia && conCubas.has(e.provincia) && e.provincia !== slug ? e.provincia : '';
    const cercanas = (ciudades[slug]?.cercanas || []).filter((c) => conCubas.has(c.slug) && c.slug !== prov);
    const enlacesCerca = [
      ...(prov ? [`<li><a href="${rutaCubas(prov)}">Alquiler de cubas en la provincia de ${ciudades[prov].nombre}</a></li>`] : []),
      ...cercanas.map((c) => `<li><a href="${rutaCubas(c.slug)}">Alquiler de cubas en ${c.nombre}</a></li>`),
    ];
    const seccionCerca = enlacesCerca.length
      ? [{ h2: `Cubas cerca de ${n}`, html: `<p>Si la obra no está en ${n}, mira el alquiler de cubas en ${prov ? 'su provincia y en ' : ''}las localidades más cercanas:</p><ul>${enlacesCerca.join('')}</ul>` }]
      : [];
    const seccionServicios = [{
      h2: `Otros servicios en ${n}`,
      html: `<ul><li><a href="/${slug}/">Contenedores de escombros en ${n}</a></li><li><a href="${rutaExcavacion(slug)}">Excavaciones y movimiento de tierras en ${n}</a></li><li><a href="/contenedores-de-tierra/">Contenedores de tierra</a></li><li><a href="/sacos-para-escombros/">Sacos para escombros</a>, para poca cantidad o calles sin sitio para una cuba</li></ul>`,
    }];
    const id = idCubas(slug);
    const conOtro = d.tambien ? `${n} (${d.tambien})` : n;
    const ayto = d.ambito === 'provincia' ? 'ayuntamiento de tu municipio' : `Ayuntamiento de ${d.ayto || n}`;
    const situacion = d.situacion ? ` ${conOtro} ${d.situacion}.` : '';

    const faq = [
      { pregunta: `¿Qué tamaño de cuba necesito en ${n}?`, respuesta: 'Para una reforma en casa suele bastar una cuba de 3 o 5 m³. Para obras grandes o demoliciones se usan las de 20 o 30 m³. Depende de la cantidad y del peso de los residuos.' },
      { pregunta: `¿Hace falta permiso para poner una cuba en la calle en ${n}?`, respuesta: `Sí, si la cuba va en la vía pública hay que pedir permiso al ${ayto}. Si va dentro de la parcela o de la obra, ese permiso no hace falta.` },
      { pregunta: `¿Cuánto cuesta alquilar una cuba en ${n}?`, respuesta: 'Depende del tamaño, de los días de alquiler, de la zona y del tipo de residuo. Lo mejor es pedir presupuesto indicando la dirección de la obra.' },
      { pregunta: `¿Qué se puede echar en una cuba en ${n}?`, respuesta: 'Tierra, escombros, hormigón, ladrillos, tejas, madera, vidrio, plástico, metales y cartón. No se admiten residuos peligrosos, como el amianto, las pinturas o los disolventes.' },
    ];

    const contenido = {
      subtitulo: `Tamaños de cuba, precio y permiso para alquilar una cuba de escombros en ${n}. Presupuesto sin compromiso.`,
      entradilla: `<p>El <strong>alquiler de cubas de escombros en ${n}</strong> sirve para llevarse los residuos de una obra o una reforma sin salir de la obra.${situacion}</p><p>Aquí tienes los tamaños de cuba, de qué depende el precio, qué se puede echar, qué permiso hace falta para dejarla en la calle y los pasos para alquilarla. Más información en la página general de <a href="/alquiler-de-cubas/">alquiler de cubas de escombros</a>.</p>`,
      secciones: [
        {
          h2: `Tamaños de cubas en ${n}`,
          html: '<p>El tamaño de la cuba se elige según la cantidad de residuos, cuánto pesan y el sitio donde va a quedar:</p>',
          tarjetas: [
            { h3: 'Cubas de 3 y 5 m³', html: '<p>Para reformas en casa y para materiales pesados, como la tierra o el escombro. Mira las cubas de <a href="/contenedores-escombros-3-m3/">3 m³</a> y de <a href="/contenedores-escombros-5-m3/">5 m³</a>.</p>' },
            { h3: 'Cubas de 9 y 12 m³', html: '<p>Para reformas grandes y obras medianas, con material más ligero. Mira las cubas de <a href="/contenedores-escombros-9-m3/">9 m³</a> y de <a href="/contenedores-escombros-12-m3/">12 m³</a>.</p>' },
            { h3: 'Cubas de 20 y 30 m³', html: '<p>Para obras grandes, demoliciones y residuos ligeros en gran cantidad. Mira las cubas de <a href="/contenedores-escombros-20-m3/">20 m³</a> y de <a href="/contenedores-escombros-30-m3/">30 m³</a>.</p>' },
          ],
        },
        {
          h2: `Cuánto cuesta alquilar una cuba en ${n}`,
          html: '<p>El precio se calcula para cada caso. Mira los <a href="/precio/">precios orientativos de los contenedores</a>; estos son los factores que más lo cambian:</p>',
          tarjetas: [
            { h3: 'Tamaño de la cuba', html: '<p>Cuantos más metros cúbicos tiene, más cuesta el alquiler y el transporte.</p>' },
            { h3: 'Días de alquiler', html: '<p>El tiempo que la cuba se queda en la obra. Si la necesitas más días de los previstos, avísalo antes.</p>' },
            { h3: 'Zona y distancia', html: `<p>La distancia entre la obra, el almacén y el gestor autorizado cambia el coste del transporte${d.ambito === 'provincia' ? '' : ` en ${n}`}.</p>` },
            { h3: 'Tipo de residuo', html: '<p>No cuesta lo mismo gestionar escombro limpio que residuos mezclados.</p>' },
          ],
        },
        {
          h2: `Permiso para dejar una cuba en la calle en ${n}`,
          html: `<p>Si la cuba va en la vía pública, hay que pedir permiso al <strong>${ayto}</strong> para ocupar la calle. Si va dentro de la parcela o de la obra, ese permiso no hace falta. Mira cómo funciona la <a href="/habilitacion-contenedores-escombros-via-publica/">habilitación de contenedores en la vía pública</a>.</p>`,
        },
        {
          h2: `Cómo alquilar una cuba en ${n}, paso a paso`,
          html: '<ol><li><strong>Calcula cuántos residuos vas a tener</strong> y de qué tipo.</li><li><strong>Elige el tamaño</strong> y la fecha de entrega.</li><li><strong>Pide el permiso</strong> si la cuba va en la calle.</li><li><strong>Llena la cuba</strong> sin pasar del borde.</li><li><strong>Pide la retirada</strong>: el camión se la lleva y los residuos van a un gestor autorizado.</li></ol>',
        },
        ...seccionServicios,
        ...seccionCerca,
        { h2: `Preguntas frecuentes sobre cubas en ${n}`, faq },
        {
          h2: `Pide presupuesto de alquiler de cuba en ${n}`,
          html: `<p>Cuéntanos dónde está la obra, qué tamaño necesitas y cuántos días, y te enviamos un presupuesto sin compromiso.</p>`,
          boton: { texto: 'Pide presupuesto', href: '/presupuesto/' },
        },
      ],
    };

    return {
      slug, id, nombre: n, provincia: e.provincia, ruta: rutaCubas(slug),
      clave: `Alquiler de cubas en ${n}`,
      h1: `Alquiler de cubas de escombros en ${n}`,
      titulo: primero([
        `Alquiler de cubas en ${conOtro}: tamaños, precio y permiso`,
        `Alquiler de cubas en ${n}: tamaños y precio`,
        `Alquiler de cubas en ${n}`,
      ], MAX_TITULO),
      descripcion: primero([
        `Alquiler de cubas de escombros en ${n}: qué tamaño elegir, de qué depende el precio, qué se puede echar y qué permiso hace falta. Pide presupuesto.`,
        `Alquiler de cubas de escombros en ${n}: tamaños, precio, qué se puede echar y permiso para la calle.`,
      ], MAX_DESC),
      faq,
      contenido,
    };
  });
}
