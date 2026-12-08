# Guías de lectura: resumida y completa

Integración del 8 de diciembre de 2026, solicitada a partir de la conversación
«Preparar guías Markdown» (`6b17ffe6-db38-83e8-aa8a-1012dbdf51c5`).

## Contenido y alcance

- Los 42 Markdown originales del paquete `LAZOX-guias-lectura.zip` se conservan literalmente en
  `content/reading-guides/`: 21 libros, dos versiones por libro. La completa conserva las partes
  B y C, incluidas tablas y referencias. La parte A no se importa ni se sirve.
- El usuario autorizó mostrar Humo, Y oyes cómo llora el viento, Manual del terror y Todas las
  cosas perdidas con sus avisos específicos de borrador. No se consideran aprobados ni se
  elimina su advertencia de validación.
- El paquete no contenía Inseparables. El usuario autorizó preparar las dos versiones usando
  el contenido existente de `lib/data/guides.ts` / `lib/data/books.ts`, sin inventar material.
  Su completa indica expresamente que todavía no incluye las secciones académicas nuevas.
- Resultado: **22 títulos, 44 versiones**. El club de los raros no tenía ficha y no se inventó.
- Se conservan los textos editoriales recibidos, incluidos sus créditos y avisos. El encabezado
  YAML permanece en la fuente interna; no se muestra en HTML ni en el Markdown descargable.
- La resumida muestra junto al título la portada real del libro disponible en el catálogo y
  permite volver a su ficha. La asociación usa la referencia existente o el título íntegro único;
  sin portada o con coincidencias ambiguas se omite la imagen. La completa no muestra portada.
- Griny y Bolin decoran únicamente la resumida, tanto en pantalla como en la vista para PDF.
  Son imágenes decorativas con texto alternativo vacío. No se incorporan a la descarga de texto
  Markdown ni alteran el contenido; la completa conserva su presentación sin personajes.

## Catálogo y Shopify

`withReadingGuides()` añade una fuente editorial explícita al repositorio seleccionado por
`LAZOX_CATALOG_SOURCE`. Se incluye tanto en `local-draft` como en `shopify`: estos archivos viajan
con la aplicación y no requieren nuevas definiciones ni escrituras en Shopify.

No se crean productos, precios, portadas, inventario ni recomendaciones. Si un producto existe,
su título íntegro se compara sin acentos, mayúsculas ni puntuación con los títulos del paquete;
una coincidencia única habilita sus dos botones. No se infiere una relación por un slug parecido.
Si una guía ya tiene un slug público distinto, se conserva su identidad y se añaden las versiones
por coincidencia de título, sin duplicarla en el índice. Las consultas y errores del catálogo
original se mantienen; no se sustituyen fallos de Shopify por libros locales.

## Rutas

| Ruta                                | Función                                                            |
| ----------------------------------- | ------------------------------------------------------------------ |
| `/guias`                            | Índice de títulos                                                  |
| `/guias/[slug]`                     | Elegir resumida o completa                                         |
| `/guias/[slug]/resumida`            | Lectura para familias con personajes                               |
| `/guias/[slug]/completa`            | Lectura de las partes B y C                                        |
| `/guias/[slug]/[version]/descargar` | Imprimir o guardar PDF desde el navegador                          |
| `/guias/[slug]/[version]/archivo`   | Descargar Markdown como archivo adjunto                            |
| `/guias/[slug]/descargar`           | Enlace anterior: redirige a la resumida cuando tiene dos versiones |

Solo se aceptan `resumida` y `completa`; las demás versiones devuelven 404. Las guías anteriores
sin ediciones conservan su ruta, contenido y descarga. La ficha del libro utiliza los dos botones
también cuando está agotado o es solo para renta. No se exige registro.

Todas las versiones mantienen `noindex`, el aviso de borrador y la atribución de Semilleros.
Los archivos descargables llevan también `X-Robots-Tag: noindex, nofollow`. La licencia continúa
pendiente: esta integración no equivale a confirmarla ni publica un despliegue.

## Actualizar una guía

1. Editar los Markdown canónicos en `content/reading-guides/[slug]`, conservando ambos archivos
   y sus metadatos. Los 42 originales se recibieron como contenido literal.
2. Ejecutar `pnpm guides:prepare`. Valida slugs, versiones y títulos y genera
   `lib/guides/content.generated.ts`; este archivo se incluye en el bundle de servidor para Vercel.
   No editarlo directamente. No se necesitan lecturas de archivos del equipo en producción.
3. Ejecutar `pnpm test:reading-guides`, formato, lint, tipos y build.

El renderizador soporta el Markdown presente en estas fichas: párrafos, encabezados, énfasis,
listas, citas, enlaces HTTP(S) y tablas. Escapa el HTML y sanea el resultado con `sanitize-html`.
Las tablas se desplazan dentro de su contenedor en móvil y se ajustan al ancho al imprimir.
Si se incorporan nuevas construcciones Markdown, ampliar el renderizador y sus pruebas antes
para evitar pérdida de contenido.

## Tarjetas del índice

«Guía resumida y completa» aparece una sola vez bajo el encabezado «Guías». Las tarjetas muestran
un fragmento literal de la sección «De qué trata» de la resumida, limitado por palabra a 180
caracteres y terminado en puntos suspensivos. Para guías anteriores sin edición resumida se usa
la sinopsis o la pregunta disponible; no se inventa un texto de presentación.

## Ayuda de descarga en el índice

El botón «¿Cómo descargar la guía?» inicia un recorrido público independiente usando la primera
entrada de `catalog.listGuides()`. Recorre elección, lectura resumida y guardado PDF, conservando
el flujo anterior sin versiones cuando corresponda. El clic final abre el diálogo de impresión;
no se descarga ni se imprime automáticamente al cambiar de paso. Funciona también con la flag
del recorrido general apagada y no modifica el carrito. Ver `features/guide-download-tour/`.
