# LAZOX

> **Avance del 5 de noviembre de 2026:** se prepara el catálogo parcial de Shopify sin esperar
> las guías completas. Las claves de metaobjetos ya estaban configuradas. Se reducen consultas
> repetidas dentro de cada petición y la ficha sin existencias mantiene el precio sin anunciar
> una guía inexistente. Inseparables y los diez estantes están publicados en Lazox Headless.
> Storefront verificado con el token privado y 36 rutas probadas localmente. Production y Preview
> de Vercel ya tienen las variables del catálogo y las compras cerradas. El commit `f75b016`
> se desplegó con build correcto y 36 rutas verificadas en https://lazox-v2.vercel.app.
> El entorno local conserva `local-draft`.
> Detalle actualizado en [`lib/shopify/README.md`](./lib/shopify/README.md).

Tienda de libros, estantes, guías y conversaciones para crecer juntos. Incluye el borrador
navegable de **Inseparables**: portada, ficha, guía pública, carrito, compra de demostración,
confirmación y representación de la caja.

> **Documento de contexto para personas y agentes.** Antes de modificar el proyecto, lea también
> [`AGENTS.md`](./AGENTS.md) y [`TODO.md`](./TODO.md). `AGENTS.md` contiene las reglas operativas;
> `TODO.md` es la lista viva de pendientes. La hoja de las 27 tarjetas está en
> [`docs/lo-de-adentro-afuera.md`](./docs/lo-de-adentro-afuera.md).

## Actualización de seguridad de Next.js (8 de diciembre de 2026)

Next.js y `eslint-config-next` pasan de **16.4.2 a 16.5.1**, con `pnpm-lock.yaml` actualizado.
Se ejecutó `pnpm exec next upgrade --agent=security`; su descarga auxiliar no terminó y se
continuó con la evaluación oficial instalada (`prepareUpgrade`), que indicó 16.5.1 como destino.
La comprobación posterior respondió: «No security update is needed for Next.js 16.5.1».
No se cambiaron React, el gestor de paquetes ni los flags de compra o del recorrido.

Formato, lint, tipos, las 37 pruebas existentes y **`pnpm build` pasan**. Los bloqueos de
compilación registrados en secciones anteriores no se reprodujeron con 16.5.1. En la vista de
producción local se verificaron la ayuda de descarga, el recorrido general de 17 pasos y las
guías resumidas con portadas y PDF en móvil y escritorio. El servidor de desarrollo local se
reinició con 16.5.1. El código actualizado debe desplegarse en Vercel para aplicar el cambio
al sitio publicado.

Aviso consultado: [publicación de seguridad de noviembre de Next.js](https://nextjs.org/blog/november-2026-security-release).

## Ajustes para la apertura del 30 de noviembre

Implementación local del documento `docs/LAZOX-ajustes-codigo-30-noviembre.md`, revisada el
26 de noviembre de 2026. El registro por tarjeta, pruebas y dependencias está en
[`docs/implementacion-30-noviembre.md`](./docs/implementacion-30-noviembre.md).
No se ha publicado este cambio. Los campos creados desde Shopify Admin se conectaron al código
el 26 de noviembre; esta conexión solo realizó consultas de lectura a Storefront.

- Menú: Libros, Guías, Renta escolar, Trazaurus, Para escuelas y Nosotros.
- `/renta-escolar` explica la renta y enlaza a guías y WhatsApp; no muestra acceso con clave,
  precios ni referencias a la asociación, incluido su pie.
- Hero con recuadro L1 mientras no haya foto real autorizada; se retiraron las maquetas del hero
  y de las vistas previas al compartir. Las portadas existentes del borrador se conservan.
- Caja oculta hasta `LAZOX_BOX_PRINTED_CONFIRMED=true`. Para revisarla con `pnpm dev`, usar
  `LAZOX_PREVIEW_BOX=true`; esta vista previa no la publica en un build de producción.
- `NEXT_PUBLIC_ENABLE_RENTAL_ONLY=false` al abrir. Si se activa y el producto tiene
  `lazox.solo_renta_escolar=true`, se omiten precio/carrito y se valida la restricción también
  en el servidor al agregar, actualizar y entregar acceso al checkout.
- La vista previa de cada libro solo incluye su portada con `lazox.portada_autorizada=true`.
  Ambos campos ya están creados; Storefront devuelve `false` en Inseparables.
- Las seis claves nuevas de portada están conectadas en `HOMEPAGE_FIELD_KEYS`. La entrada
  `global` es legible por Storefront y sus campos nuevos siguen vacíos hasta recibir contenido aprobado.
- `pnpm test:opening` ejecuta las pruebas de renta, WhatsApp y campos de portada, sin llamadas a Shopify.

Las tarjetas de estantes de portada y `/estantes` incluyen una repisa SVG con libros
decorativos de varios colores de la paleta `brand-*`. No representan inventario. El índice
muestra dos columnas desde 360 px y tres en escritorio; por debajo de 360 px usa una columna
para conservar la legibilidad.

La página no encontrada muestra el código **404** y el personaje SVG `yelly-surprise.svg`
aportado por el usuario, con el logotipo original arriba, el mensaje y las dos salidas existentes. El componente compartido
`NotFoundContent` se usa tanto en la 404 global como en los libros y estantes inexistentes.

Los contadores discretos de las tarjetas de estantes se calculan desde los libros de cada
estante en el catálogo activo. Los estantes con cero libros aparecen más claros, sin flecha ni
enlace y con `aria-disabled`; recuperan su enlace al recibir libros. Se cuentan títulos, incluidos
los agotados, sin confundir cantidad de libros con inventario. Esto aplica a portada e índice.

## Guías resumidas y completas (8 de diciembre de 2026)

Se integraron 42 Markdown recuperados de «Preparar guías Markdown» y dos versiones de
Inseparables preparadas con su contenido existente: 22 títulos y 44 versiones. Cada título tiene
selector, página resumida, página completa y descargas separadas para imprimir/guardar PDF y
Markdown. Las resumidas incluyen Griny y Bolin; las completas conservan las partes B y C del
paquete, sin la parte A. Inseparables todavía no tiene el contenido académico nuevo y lo indica.

Los cuatro títulos con validación específica se muestran con aviso de borrador por decisión del
usuario. Se mantienen la atribución, la licencia pendiente y `noindex`. El paquete editorial se
incluye explícitamente en el catálogo de ambos modos, sin crear productos ni modificar Shopify.
Los botones del libro, incluidos agotados y renta, ofrecen ambas versiones cuando existen.

Fuentes, rutas y actualización: [`lib/guides/README.md`](./lib/guides/README.md).

## 1. Contexto del proyecto

LAZOX trabaja con familias, escuelas y comunidades. La propuesta editorial organiza los libros en
**10 estantes emocionales** identificados con códigos internos `EST-01`…`EST-10`.

El borrador sirve para validar el recorrido alrededor de un solo libro aprobado:

| Dato             | Valor                                                                     |
| ---------------- | ------------------------------------------------------------------------- |
| Libro            | **Inseparables**                                                          |
| Autora           | Mar Pavón                                                                 |
| Ilustradora      | María Girón                                                               |
| Editorial        | Tramuntana Editorial                                                      |
| Año              | 2021                                                                      |
| ISBN             | 978-84-943046-0-6                                                         |
| Páginas          | 48                                                                        |
| Edad sugerida    | Hacia los 7 años en adelante, y por toda la familia                       |
| Estante          | `EST-03` — “teme perder lo que ama”                                       |
| Precio normal    | **$435 MXN**                                                              |
| Dos precios      | Construidos y apagados para el público                                    |
| Estado editorial | Recomendación interna provisional, sin marcas visibles en la tienda       |
| Guía             | Pública en el borrador; licencia pendiente con Semilleros de Sentido A.C. |

Los demás estantes existen y se muestran en orden editorial, pero **no tienen libros ni
recomendaciones inventadas**. Su estado es “selección en preparación”.

## 2. Estado actual

### Implementado y verificado

- Fachada alineada a las 27 tarjetas de `docs/lo-de-adentro-afuera.md`.
- Migración a Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 y pnpm.
- Los personajes aportados por el usuario acompañan los encabezados de estantes, Cinco preguntas
  y escuelas. La tarjeta de Trazaurus usa su dinosaurio original; Inseparables conserva su diseño.
- Portada con el orden aprobado: primera franja, dos puertas de entrada, ocho estantes, Inseparables,
  cinco preguntas, qué trae la caja y bloques de Trazaurus y escuelas.
- Menú de cinco puertas: Libros, Guías, Trazaurus, Para escuelas y Nosotros. Sin buscador, cuenta
  ni newsletter.
- Pie con la línea de SILEE®, cuatro columnas y enlace al sitio de Semilleros de Sentido A.C.
- Índice y detalle de los diez estantes, sin códigos `EST-` a la vista.
- Ficha de Inseparables en el orden aprobado, con páginas, pregunta, guía y compra.
- Dos precios construidos para lotes de precio libre, con la frase aprobada, dos montos del mismo
  tamaño y selección que viaja al carrito. Apagados con `NEXT_PUBLIC_ENABLE_DUAL_PRICING=false`.
- Vista interna `/revision/precios` con un libro de prueba marcado como de precio libre.
- Guía pública sin contraseña, con aviso de licencia pendiente, `noindex`, atribución y versión
  imprimible para guardar como PDF.
- Carrito con `localStorage`, cantidades, eliminación, subtotal y selección de precio.
- Checkout ficticio con tarjeta, billeteras digitales, OXXO y transferencia; sin meses sin
  intereses y sin cobro.
- Confirmación con la guía y la factura primero, resumen, pregunta «¿Cómo nos conoció?» e
  invitación a escuelas.
- WhatsApp por pantalla con mensaje preparado. Sin número oficial, muestra un panel de
  demostración y no abre WhatsApp.
- «Solicitar factura» usa `NEXT_PUBLIC_SHOPIFY_INVOICE_URL` y, si no existe, lleva a `/factura`.
- `noindex, nofollow` global y `robots.txt` bloqueado mientras sea borrador.
- Recorrido guiado de 16 pasos, público con la flag y con práctica de carrito también en Shopify.
- Páginas «En preparación» para las rutas que aún no tienen contenido aprobado.
- Integración con Shopify Storefront **activa como catálogo parcial en Vercel**: selección explícita de fuente
  (`local-draft` o `shopify`), transporte GraphQL de servidor, mapeo de productos, colecciones,
  metacampos y metaobjetos, HTML saneado, carrito cerrado en servidor y diagnóstico interno.
  Detalle en [`lib/shopify/README.md`](./lib/shopify/README.md).
- Documentación de catálogo, despliegue y pendientes.

### Verificaciones realizadas

- `pnpm format:check`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`
- Rutas públicas y privadas, respuestas `404` y guía sin contraseña.
- Flujo manual de carrito: agregar, cambiar cantidad, recargar, eliminar y comprobar subtotal.
- Checkout, confirmación, caja, sesión sin pedido y estados vacíos.
- Revisión responsive a 390 px y 1440 px, sin overflow horizontal ni errores de consola.
- WhatsApp sin número: panel de demostración con el mensaje preparado.
- Modo `shopify` probado con token privado en local y Vercel: diez estantes ordenados,
  Inseparables a $435 MXN sin existencias ni guía, guías vacías y compras deshabilitadas.
  Se verificaron 36 rutas y ausencia del token en HTML y scripts públicos. No se creó ningún
  carrito ni se modificó Shopify desde el agente local.

Hay pruebas automatizadas focalizadas en la resolución de guías (`pnpm test:shopify-guides`),
sin llamadas a Shopify. La suite integral y CI siguen pendientes. El catálogo parcial de Shopify
está publicado; el carrito y checkout reales siguen cerrados. Ver
[`lib/shopify/README.md`](./lib/shopify/README.md).

## 3. Stack

- [Next.js 16](https://nextjs.org) con App Router y Turbopack.
- React 19.
- TypeScript en modo estricto.
- Tailwind CSS v4.
- [lucide-react](https://lucide.dev) para iconografía de interfaz.
- [Simple Icons](https://simpleicons.org/) para WhatsApp, Instagram, Facebook y YouTube, con
  trazados SVG locales en `lib/icons/simple-icons.ts` y componentes en `components/social-icons.tsx`.
  No requiere paquete adicional ni CDN en el navegador. Fuente fijada por revisión y licencia
  CC0-1.0 incluida en `licenses/simple-icons-LICENSE.md`.
- [Driver.js](https://driverjs.com) solo para el recorrido de demostración.
- [sanitize-html](https://github.com/apostrophecms/sanitize-html) para el HTML enriquecido que llega
  de Shopify; `server-only` protege los módulos con credenciales.
- pnpm 11 como gestor de paquetes.

No se usa Lovable, Vite, Bun, TanStack, shadcn/ui ni Radix. No agregue esas dependencias sin una
decisión explícita.

## 4. Requisitos

- Node.js >= 20.9.
- pnpm 11 (`corepack enable` o `npm i -g pnpm`).

## 5. Inicio rápido

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

El sitio queda disponible en http://localhost:3000.

No hay contraseña de guía. `GUIDE_ACCESS_PASSWORD` y `GUIDE_PUBLIC_DEMO` ya no existen. La guía se
abre directamente y conserva su aviso de licencia pendiente.

## 6. Variables de entorno

| Variable                            | Obligatoria  | Uso                                                                                                                         |
| ----------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`       | No           | Número oficial con código de país, sin `+` ni espacios. Si está vacío, se muestra el panel de demostración.                 |
| `NEXT_PUBLIC_SITE_URL`              | No           | URL pública para el sitemap y metadatos canónicos.                                                                          |
| `NEXT_PUBLIC_ENABLE_DEMO_TOUR`      | No           | `"true"` publica el recorrido guiado de uso. Funciona con `local-draft` y con `shopify`. Cualquier otro valor lo desactiva. |
| `NEXT_PUBLIC_ENABLE_DUAL_PRICING`   | No           | `"true"` enciende los dos precios en la ficha. Debe quedar apagado para el público hasta la aprobación legal y contable.    |
| `NEXT_PUBLIC_SHOPIFY_INVOICE_URL`   | No           | URL del sistema de facturación de Shopify. Si está vacía, «Solicitar factura» lleva a `/factura`.                           |
| `LAZOX_CATALOG_SOURCE`              | No           | `local-draft` (defecto) o `shopify`. Sin fallback silencioso.                                                               |
| `SHOPIFY_STORE_DOMAIN`              | Para Shopify | Hostname canónico `*.myshopify.com`.                                                                                        |
| `SHOPIFY_STOREFRONT_PRIVATE_TOKEN`  | Para Shopify | Token privado de Storefront API. **Solo servidor**, nunca `NEXT_PUBLIC_*`.                                                  |
| `SHOPIFY_STOREFRONT_API_VERSION`    | No           | Formato `YYYY-MM`; por defecto `2026-10`.                                                                                   |
| `LAZOX_ENABLE_CART`                 | No           | `"true"` habilita mutaciones del carrito Shopify. Hoy cerrado.                                                              |
| `LAZOX_ENABLE_CHECKOUT`             | No           | `"true"` permite devolver `checkoutUrl`. Hoy cerrado.                                                                       |
| `LAZOX_TRUST_PROXY`                 | No           | `"true"` reenvía la IP del comprador a Shopify desde un proxy de confianza.                                                 |
| `LAZOX_ALLOW_LOCAL_DRAFT_ON_VERCEL` | No           | `"true"` permite desplegar el borrador local. Sin ella, un despliegue con `local-draft` falla.                              |

`NEXT_PUBLIC_*` se incorpora en tiempo de build. Defina esas variables antes de `pnpm dev` o
`pnpm build`.

No agregue contraseñas, números reales ni secretos a `.env.example`. La integración completa se
documenta en [`lib/shopify/README.md`](./lib/shopify/README.md).

## 7. Rutas

| Ruta                        | Tipo     | Descripción                                                       |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `/`                         | Pública  | Portada con el orden aprobado                                     |
| `/estantes`                 | Pública  | Los 10 estantes en orden editorial, sin códigos visibles          |
| `/estantes/[slug]`          | Pública  | Detalle de estante; los vacíos muestran estado neutro             |
| `/libros/[slug]`            | Pública  | Ficha de Inseparables                                             |
| `/guias`                    | Pública  | Colección de guías                                                |
| `/guias/[slug]`             | Pública  | Guía para conversar en familia; `noindex`                         |
| `/guias/[slug]/descargar`   | Pública  | Versión imprimible de la guía; `noindex`                          |
| `/cinco-preguntas`          | Pública  | Regalo «Cinco preguntas»; hoy «En preparación»                    |
| `/trazaurus`                | Pública  | Serie Trazaurus y acceso al material complementario               |
| `/para-escuelas`            | Pública  | Ferias, acervos, renta y equipamiento, con WhatsApp por bloque    |
| `/nosotros`                 | Pública  | Presentación, propósito, misión y valores de Lazox                |
| `/factura`                  | Pública  | Facturación; hoy «En preparación»                                 |
| `/envios`                   | Pública  | Envíos; borrador legal para revisión                              |
| `/devoluciones`             | Pública  | Devoluciones; borrador legal para revisión                        |
| `/preguntas-frecuentes`     | Pública  | Diez preguntas sobre libros, guías y escuelas                     |
| `/que-es-silee`             | Pública  | Presentación de SILEE y enlaces a su sitio                        |
| `/lo-que-esta-casa-promete` | Pública  | Promesas de la casa; hoy «En preparación»                         |
| `/privacidad`               | Pública  | Aviso de privacidad; borrador legal para revisión                 |
| `/terminos`                 | Pública  | Términos y condiciones; borrador legal para revisión              |
| `/carrito`                  | No index | Carrito con cantidades, eliminación y subtotal                    |
| `/compra/demo`              | No index | Checkout ficticio                                                 |
| `/pedido/confirmacion-demo` | No index | Confirmación de la compra ficticia                                |
| `/pedido/caja-demo`         | No index | Representación conceptual de la caja                              |
| `/revision/precios`         | Interna  | Vista de los dos precios con un libro de prueba; no está enlazada |
| `/revision/catalogo`        | Interna  | Diagnóstico de la fuente de catálogo; no está enlazada            |

Los códigos de estante son estables. Los slugs actuales son `est-01`…`est-10`; solo `est-03`
tiene un libro. El código vive en la dirección, los datos y la medición, nunca en la vista.

## 8. Arquitectura

```text
app/
  layout.tsx                  Layout raíz, fuentes y metadata global con noindex
  actions/cart.ts             Server Actions del carrito Shopify (cerrado, sin UI)
  (site)/
    layout.tsx                CartProvider, WhatsAppProvider y DemoTourMount
    (shell)/
      layout.tsx              Header, footer, WhatsApp fijo y skip link
      page.tsx                Portada
      estantes/               Índice y detalle de estantes
      libros/[slug]/          Ficha de libro
      guias/                  Colección de guías
      carrito/                Carrito
      compra/demo/            Checkout ficticio
      pedido/                 Confirmación y caja
      cinco-preguntas/        Regalo pendiente
      trazaurus/              Presentación y recursos de Trazaurus
      para-escuelas/          Opciones para escuelas
      nosotros/               Presentación y valores de Lazox
      factura/                Factura pendiente
      envios/                 Envíos pendiente
      devoluciones/           Devoluciones pendiente
      preguntas-frecuentes/   Diez respuestas sobre Lazox
      que-es-silee/           Presentación del proyecto SILEE
      lo-que-esta-casa-promete/ Promesas pendientes
      privacidad/             Privacidad pendiente
      terminos/               Términos pendientes
      revision/precios/       Vista interna de dos precios
      revision/catalogo/      Diagnóstico interno de la fuente de catálogo
    guias/[slug]/             Guía pública en borrador, sin shell de tienda
    guias/[slug]/descargar/   Versión imprimible
  api/demo-tour/book/         Libro de práctica del recorrido, cargado bajo demanda
  sitemap.ts                  Sitemap público, condicionado a NEXT_PUBLIC_SITE_URL
  error.tsx                   Error boundary de aplicación
  global-error.tsx            Error boundary global
  not-found.tsx               404
components/                   Componentes compartidos de UI
features/
  demo-tour/                  Recorrido guiado aislado, cargado solo con la flag activa
lib/
  cart/                       Store, práctica del recorrido, persistencia y pedido de demostración
  catalog/                    Contrato CatalogRepository, adaptador local y Shopify
  data/                       Datos editoriales provisionales
  shopify/                    Configuración, transporte, consultas, mapeo y carrito
  pricing.ts                  Precio normal, precio libre y 30 % económico
  site-nav.ts                 Navegación del header y columnas del pie
  whatsapp.ts                 URL, mensajes y número
  whatsapp-context.tsx        Mensaje por pantalla y WhatsApp fijo
  types.ts                    Modelos de dominio
public/                       Logo, robots.txt y favicon
scripts/check-shopify.mjs     Comprobación de configuración por terminal
```

### Decisiones técnicas relevantes

- **Server Components por defecto.** Los componentes cliente se limitan a carrito, formularios,
  menú móvil, WhatsApp, selección de precio, impresión y recorrido guiado.
- **Datos desacoplados.** Las páginas consumen `CatalogRepository` (`lib/catalog/index.ts`). La
  fuente se elige con `LAZOX_CATALOG_SOURCE`: `local-draft` (defecto, respaldado por `lib/data/`)
  o `shopify` (Storefront API). No hay fallback silencioso.
- **Shopify solo en servidor.** `lib/shopify/*` importa `server-only`; el token privado nunca llega
  al navegador. El HTML enriquecido se sanea con `sanitize-html` antes de renderizarse.
- **Carrito de demostración separado.** El carrito real de Shopify está preparado en servidor y
  cerrado por flags. En modo `shopify`, `CartProvider` se monta deshabilitado salvo durante el
  recorrido, que enciende el carrito de práctica y lo apaga al salir.
- **Carrito externo.** `lib/cart/cart-store.ts` usa `useSyncExternalStore` para evitar parpadeos de
  hidratación y compartir estado entre páginas.
- **Precio en centavos.** `43500` representa `$435 MXN`; nunca use números flotantes para dinero.
- **Guía pública en borrador.** No hay `proxy.ts`, cookie ni contraseña. La página se abre directo,
  conserva el aviso de licencia pendiente y declara `noindex`. El `noindex` no es control de acceso.
- **Dos precios apagados.** `NEXT_PUBLIC_ENABLE_DUAL_PRICING` controla la vista pública. El carrito
  vuelve a validar la opción para que un valor manipulado no aplique el precio económico.
- **Tailwind v4.** Los tokens de color viven en `app/globals.css`; conserve los nombres `brand-*`.

## 9. Datos y contenido

- `lib/data/books.ts`: libro aprobado, precio, páginas, disponibilidad y textos editoriales.
- `lib/data/shelves.ts`: los 10 estantes en orden y sus libros.
- `lib/data/guides.ts`: guía construida a partir del contenido aprobado del libro.
- `lib/data/recommendations.ts`: recomendación interna provisional de `EST-03`.
- `lib/data/pricing-preview.ts`: libro de prueba para la vista interna de dos precios.
- `lib/catalog/index.ts`: selección explícita entre el borrador local y Shopify.
- `lib/catalog/demo-guide.ts`: excepción temporal de la guía de Inseparables con el recorrido activo.
- `lib/catalog/local-draft.ts`: adaptador del borrador sobre `lib/data/`.
- `lib/catalog/shopify.ts`: adaptador de Storefront API.
- `lib/shopify/`: configuración, transporte, consultas, mapeo, diagnóstico y carrito cerrado.
- `lib/shopify/README.md`: guía de configuración, variables y claves de metaobjetos.
- `lib/catalog/README.md`: contrato de catálogo y mapeo a Shopify.

En modo `shopify`, los datos editoriales viven en Shopify: productos, colecciones y metaobjetos.
En `local-draft`, viven en `lib/data/`. No invente sinopsis, preguntas, reglas, libros, autores,
ISBN, precios ni recomendaciones. Si falta contenido editorial, use un estado vacío o deje el
pendiente en `TODO.md`.

## 10. Carrito y compra de demostración

- Persistencia: `localStorage`, clave `lazox:cart:v2`, con migración desde `lazox:cart:v1`.
- Cantidades permitidas: enteros entre 1 y 99.
- El carrito se comparte mediante `CartProvider` y `useCart()`.
- Cada línea guarda `priceOption` (`normal` o `economic`). El carrito valida la opción contra el
  libro y la variable de dos precios.
- La compra se guarda solo en `sessionStorage` (`lazox:demo-order:v1`) para mostrar la confirmación.
- El checkout no envía datos a ningún servidor.
- Formas de pago: tarjeta, billeteras digitales, OXXO y transferencia. Sin meses sin intereses.
- «Solicitar factura» usa `NEXT_PUBLIC_SHOPIFY_INVOICE_URL` o `/factura`.
- Este flujo existe **solo** en `local-draft`. En modo `shopify`, `CartProvider` se monta con
  `enabled={false}`, la ficha muestra «Compra no disponible» y `/carrito` y `/compra/demo` muestran
  un estado vacío neutral. El carrito real de Shopify está preparado pero cerrado en servidor.
  La única excepción es la práctica guiada del recorrido (sección 10.1), que lo enciende mientras
  corre y lo apaga al salir.
- La etiqueta obligatoria es:

  > Demostración: no se realizará ningún cargo ni se generará un pedido real.

No convierta este flujo en una compra real sin integrar antes el checkout, pedidos, correo y
cumplimiento legal correspondientes.

### 10.1 Recorrido guiado de uso

El recorrido vive en `features/demo-tour/` y es público cuando la flag está encendida. No es una
demostración privada: enseña a una persona a usar la tienda real, con Inseparables como ejemplo.

- **Activación:** se muestra con `NEXT_PUBLIC_ENABLE_DEMO_TOUR=true`, sin importar la fuente de
  catálogo. Con `false`, vacío o ausente no se monta el controlador, no aparece el botón y no se
  carga Driver.js. El valor se fija en el build.
- **Una sola fuente:** funciona igual con `local-draft` y con `shopify`. En Shopify, el libro de
  práctica se pide al iniciar el recorrido a `/api/demo-tour/book`; el layout no consulta Shopify
  durante el build.
- **Práctica guiada:** al iniciar se enciende un modo de práctica que habilita el carrito de
  demostración con el Inseparables real. Al salir, terminar o recargar se apaga y el carrito queda
  vacío. Fuera del recorrido, `/carrito` y `/compra/demo` conservan su estado neutral.
- **Guía:** el recorrido destaca el botón de la resumida, abre `/guias/inseparables/resumida`
  y después `/guias/inseparables/resumida/descargar` para explicar PDF y Markdown, sin iniciar
  impresión ni descarga automáticamente. Usa las versiones del paquete editorial compartido
  por ambos modos del catálogo; la completa permanece accesible fuera del recorrido.
- **Inicio:** el botón “Iniciar recorrido de muestra” está visible cuando la flag está activa.
  Al comenzar desde cualquier ruta, vuelve a la portada y arranca en el paso 1. Nunca se inicia
  automáticamente.
- **Reinicio y salida:** “Salir” cierra el recorrido en cualquier paso; “Finalizar recorrido” lo
  cierra al terminar. Ambos limpian overlays, listeners, el paso guardado, el carrito de práctica y
  el modo activo. No hay reanudación automática después de recargar la página.
- **Navegación:** son 17 pasos por las rutas reales. “Anterior” y “Siguiente” pueden cruzar de
  página; el controlador espera el elemento `data-tour` correspondiente antes de abrir el popover.
- **Interacción bloqueada:** mientras el recorrido está activo, la página y el área resaltada no
  reciben clics ni toques. Solo responden los controles del popover.
- **Guía y WhatsApp:** el paso de la guía entra sin contraseña. El de WhatsApp muestra el mensaje
  preparado dentro del popover, desactiva el botón real y no envía nada.
- **Carrito:** el paso de compra agrega Inseparables con cantidad 1 usando el store existente.
- **Checkout y confirmación:** el paso de pago crea la orden de demostración, la guarda en
  `sessionStorage`, vacía el carrito y abre la confirmación. El paso 15 dice “Así se verá la
  confirmación” y recuerda que es práctica: no hay cobro, correo, envío ni pedido real.
- **Estado del recorrido:** solo se guarda el identificador del paso en
  `sessionStorage` (`lazox:demo-tour:v1`). Nunca se guardan datos personales, de pago o del carrito.
- **Último paso:** popover centrado sin elemento resaltado. Ofrece “Finalizar recorrido” y, como
  opción, “Volver al inicio”.
- **Responsive:** el botón se coloca arriba del indicador de desarrollo de Next.js, a la izquierda,
  en el celular, y abajo a la derecha en escritorio, lejos del botón de WhatsApp. Validar que no
  tape contenido esencial.

Qué es real y qué es simulado:

| Real                                                           | Simulado                                                      |
| -------------------------------------------------------------- | ------------------------------------------------------------- |
| Navegación entre páginas y estados reales.                     | Cobro, pedido, correo y envío.                                |
| Guía pública y versión imprimible.                             | Contenido extenso y licencia definitiva de la guía.           |
| Carrito en `localStorage` y orden en `sessionStorage`.         | WhatsApp: solo se muestra el mensaje preparado.               |
| Actualización de cantidad y subtotal con el store del carrito. | Portada, caja y materiales con composiciones de demostración. |
| Selección de precio normal o económico.                        | Precio libre real y aprobación legal del 30 %.                |

Para retirar la demostración cuando ya no se necesite, siga la sección de limpieza de
[`TODO.md`](./TODO.md).

### Ayuda para descargar guías (8 de diciembre de 2026)

En `/guias`, el botón «¿Cómo descargar la guía?» abre una ayuda de Driver.js independiente
al recorrido de compra. Usa la primera guía del listado real, sin fijar un título o slug.
Acompaña por su tarjeta, el selector de versiones, la resumida y la pantalla para guardar PDF.
El botón final «Imprimir o guardar PDF» abre el diálogo nativo solo por un clic explícito.
Las guías anteriores sin versiones conservan su flujo de tres pasos.

La ayuda es pública, no depende de `NEXT_PUBLIC_ENABLE_DEMO_TOUR`, no activa el carrito ni llama
al libro de práctica. Driver.js y sus estilos se cargan al solicitarla. El proveedor se mantiene
en el layout para permitir cambios de ruta, ofrece Anterior, Salir, Escape y reintento si falta
un elemento. No se reanuda al recargar ni se imprime automáticamente al entrar a una página.
El recorrido general conserva sus 17 pasos y su flag existente.

Implementación: `features/guide-download-tour/`. Pruebas: `pnpm test:guide-download-tour`.

## 11. Guía

- Ruta pública: `/guias/inseparables`.
- Sin contraseña, cookie ni `proxy.ts`. La guía se abre directamente.
- `noindex` en la guía y en la versión imprimible.
- Aviso visible: la licencia con Semilleros de Sentido A.C. debe confirmarse como firmada antes de
  publicarla.
- Atribución literal: “Guía de Semilleros de Sentido A.C., usada por Lazox bajo licencia.”
- Solo muestra el contenido aprobado de la tarjeta: sinopsis, pregunta y regla. El contenido
  extenso y la licencia definitiva están pendientes.
- La descarga abre una versión imprimible con `window.print()` para guardar como PDF. No hay PDF
  firmado ni archivo estático inventado.
- La guía no tiene menú de tienda, carrito, precio, redes ni personaje.
- La última página incluye la línea para escuelas.

La guía es pública mientras sea borrador. No es un sistema de cuentas ni un control de acceso.
Antes de producción hay que confirmar la licencia y decidir si seguirá abierta o requerirá otro
esquema.

## 12. Reglas editoriales y de marca

Estas reglas vienen del brief y de las 27 tarjetas. No deben cambiarse sin aprobación:

- LAZOX habla de **usted**. Los textos de Rossy se conservan literalmente aunque usen “tú”.
- No usar lenguaje clínico.
- No usar «experiencia» ni sus variantes en contenido público. Según el contexto, preferir
  «recorrido», «conversación», «acompañamiento», «aparador», «libros», «lecturas» o «actividades».
- Precio normal: `$435 MXN`. Sin descuentos, promociones, precios tachados, relojes ni meses sin
  intereses. No usar «Precio único».
- Dos precios solo para lotes de precio libre: normal y económico (30 % menos), sin nombres
  visibles. Apagados para el público hasta la aprobación legal y contable.
- La recomendación de `EST-03` permanece **provisional** en los datos internos, sin marcas visibles
  en la tienda.
- Solo `EST-03` tiene un libro aprobado. Los demás estantes muestran un estado vacío neutral.
- Los códigos `EST-01`…`EST-10` no se muestran; viven en direcciones y datos.
- El nombre de Rossy no aparece en la tienda mientras ella no lo decida.
- La guía solo muestra el contenido aprobado de la tarjeta. El contenido extenso y la licencia
  definitiva están pendientes.
- El libro vecino y la tarjeta del buen vecino están pendientes de definición. Si no existen, no se
  muestran.
- Las imágenes actuales son maquetas: la portada, la L1, la C1 y el anfitrión están integrados
  para ver el sitio armado, pero no son los definitivos. La portada oficial y su permiso siguen
  pendientes de Tramuntana.
- El anfitrión se muestra como maqueta; falta el asset aprobado y el personaje actual todavía no
  cumple las reglas de la tarjeta 5.
- SILEE y la asociación solo se nombran en la línea del pie y en páginas sin precio.
- No inventar opiniones, estrellas, testimonios, productos, títulos, autores, precios ni cifras.

## 13. WhatsApp

- `NEXT_PUBLIC_WHATSAPP_NUMBER` debe contener el número oficial con código de país, sin `+` ni
  espacios. Si está vacío, se muestra un panel de demostración con el mensaje preparado.
- Mensajes por pantalla:
  - Ficha: «Hola, quiero preguntar por el libro [título].»
  - Estante: «Hola, busco un libro para un niño o una niña que [nombre del estante].»
  - Escuelas: «Hola, escribo de una escuela. Me interesa [una feria / un acervo / la renta /
    equipamiento].»
  - Confirmación: «Hola, conozco una escuela donde me gustaría que se leyera así.»
  - Cualquier otra: «Hola, tengo una pregunta.»
- El botón fijo aparece en el celular y el del menú en escritorio. El pie también ofrece WhatsApp.
- No incluya números inventados ni números de prueba en `.env.example`, README o código.
- Las respuestas rápidas de la confirmación (Mamá o papá, Maestro o maestra, Directivo, Otro; Sí,
  Más adelante; «Gracias. Gero le escribe [plazo].») quedan pendientes de la línea oficial.

## 14. Shopify

La capa de integración con Storefront API está **activa para el catálogo parcial en Vercel**:
Inseparables, diez estantes y la portada `global`. No hay guías ni recomendaciones publicadas,
ni compras reales. `.env.local` conserva `local-draft` y sus flujos de demostración.

Qué quedó hecho:

1. La UI sigue dependiendo de `CatalogRepository`.
2. Existe el adaptador `lib/catalog/shopify.ts` con productos, colecciones, metacampos y metaobjetos.
3. La fuente se elige de forma explícita con `LAZOX_CATALOG_SOURCE`; no hay fallback silencioso.
4. El carrito real está preparado en servidor (`lib/shopify/cart.ts`, `app/actions/cart.ts`) y
   cerrado por `LAZOX_ENABLE_CART`/`LAZOX_ENABLE_CHECKOUT`.
5. El HTML enriquecido se sanea con `sanitize-html`; el token privado vive solo en servidor.
6. Hay diagnóstico interno en `/revision/catalogo` y por terminal con `pnpm shopify:check`.
7. `NEXT_PUBLIC_SHOPIFY_INVOICE_URL` sigue siendo el enlace de facturación cuando exista.
8. Las guías se resuelven por su campo público `slug`, aunque sea distinto del handle nativo.
   La referencia `lazox.guia` se sigue por ID y los enlaces comparten ese slug. Las entradas
   sin slug válido y único no se enlazan y se reportan en `/revision/catalogo`.

Qué falta para completar la tienda:

1. Completar el contenido editorial aprobado y la licencia antes de publicar guías.
2. Definir el vocabulario de estados de recomendación aprobados. Las claves técnicas de los tres
   metaobjetos ya están configuradas en `lib/shopify/metaobject-fields.ts`.
3. Conectar la UI del carrito Shopify y decidir si se abre la compra real.
4. Resolver impuestos, envío, pedidos, correo y facturación reales.

La guía completa de configuración, variables y edición está en
[`lib/shopify/README.md`](./lib/shopify/README.md). El contrato de catálogo está en
[`lib/catalog/README.md`](./lib/catalog/README.md).

## 15. Validación antes de entregar

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test:shopify-guides
pnpm build
```

Además, compruebe manualmente los flujos de demostración en `local-draft`:

- `/`, `/estantes`, `/libros/inseparables`, `/carrito`, `/compra/demo`, confirmación, caja y guía.
- Un slug de estante inválido y un libro inexistente muestran la página de no encontrado con
  `noindex`. Next puede responder HTTP 200 cuando ya inició streaming.
- `/guias/inseparables` abre sin contraseña y muestra el aviso de licencia.
- El carrito persiste al recargar, actualiza cantidades y elimina artículos.
- El checkout vacío y la confirmación sin pedido muestran sus estados vacíos.
- Las casillas de avisos aparecen sin marcar.
- La confirmación muestra la guía y la factura antes del resumen.
- La vista móvil no tiene overflow horizontal.
- Las páginas privadas y de demostración tienen `noindex`.
- Con WhatsApp vacío, los botones muestran el panel de demostración.
- `/revision/precios` muestra los dos montos y no está enlazada.
- `/revision/catalogo` responde, declara `noindex` y no está enlazada; en `local-draft` no llama a
  Shopify.
- En modo `shopify`, `/carrito`, `/compra/demo` y la ficha muestran la compra deshabilitada.
- En el catálogo parcial de `shopify`, `/guias` está vacío y las rutas de guía y descarga de
  Inseparables devuelven `404`, sin mostrar la guía local.
- `pnpm shopify:check` valida la configuración sin imprimir el token (solo con credenciales).
- No aparecen «EST-», «provisional», «pendiente», «Precio único», opiniones ni estrellas.

## 16. Despliegue en Vercel

1. Importe el repositorio en Vercel.
2. Configure **Root Directory** en `.`: este repositorio contiene `package.json` en la raíz.
3. Conserve `NEXT_PUBLIC_SITE_URL` y las variables de contacto y factura que ya estén aprobadas.
   Defina `NEXT_PUBLIC_ENABLE_DEMO_TOUR=true` para publicar el recorrido de uso; `false` lo oculta.
4. Deje `NEXT_PUBLIC_ENABLE_DUAL_PRICING=false` hasta la aprobación legal y contable.
5. Production y Preview usan `LAZOX_CATALOG_SOURCE=shopify`, `SHOPIFY_STORE_DOMAIN`,
   `SHOPIFY_STOREFRONT_API_VERSION` y `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` (sensible y solo servidor).
   Mantenga `LAZOX_ENABLE_CART=false` y `LAZOX_ENABLE_CHECKOUT=false`. No use
   `LAZOX_ALLOW_LOCAL_DRAFT_ON_VERCEL=true` para ocultar una conexión Shopify que falla.
6. Vercel detecta Next.js y usa `pnpm install` / `pnpm build`. Las variables `NEXT_PUBLIC_*` deben
   existir antes del build.
7. Mientras sea borrador, mantenga `noindex, nofollow` y `robots.txt` bloqueado. Retírelos el día
   que la tienda abra en `lazox.com`.

## 17. Estructura del repositorio

La raíz actual de Git contiene la aplicación:

- `package.json`, `app/`, `components/`, `lib/` y `public/`: aplicación Next.js desplegable.
- `prework/` pertenecía a la estructura histórica y no forma parte de este repositorio ni del build.
- `docs/lo-de-adentro-afuera.md`: hoja de referencia de las 27 tarjetas. No se formatea ni se
  reescribe.

El último commit del repositorio puede corresponder al snapshot anterior a la migración. No asuma
que `HEAD` refleja el estado actual: revise siempre `git status` y el árbol de trabajo.

## 18. Documentación para agentes

- [`AGENTS.md`](./AGENTS.md): instrucciones persistentes de OpenCode.
- [`TODO.md`](./TODO.md): pendientes priorizados y criterios de cierre.
- [`opencode.jsonc`](./opencode.jsonc): configuración mínima que carga este README y el TODO como
  instrucciones.
- [`lib/catalog/README.md`](./lib/catalog/README.md): contrato de catálogo y mapeo a Shopify.
- [`lib/shopify/README.md`](./lib/shopify/README.md): configuración de la integración, variables,
  claves de metaobjetos y diagnóstico.
- [`docs/lo-de-adentro-afuera.md`](./docs/lo-de-adentro-afuera.md): hoja de las 27 tarjetas.

Si cambia una ruta, variable, flujo o decisión editorial, actualice esta documentación y `TODO.md`
en el mismo cambio.
