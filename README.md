# Portafolio web · Luis Ochoa Balderrama

Portafolio para ofrecer **páginas web sencillas por $900 MXN** a comercios locales de México y Centroamérica.
Incluye una portada y cuatro demos navegables con negocios ficticios.

Es un sitio **estático** (HTML, CSS y JavaScript). No necesita servidor propio, base de datos, instalación ni dependencias.

## Contenido

| Página | Archivo |
|---|---|
| Portada | `index.html` |
| Demo Ferretería | `demos/ferreteria/index.html` |
| Demo Carnicería | `demos/carniceria/index.html` |
| Demo Minisplits | `demos/minisplits/index.html` |
| Demo Refaccionaria | `demos/refaccionaria/index.html` |

```
portafolio-web-luis/
├── index.html                 Portada
├── config/contacto.js         ← TU contacto (WhatsApp y correo)
├── assets/
│   ├── css/base.css           Diseño compartido de todas las demos
│   ├── css/portada.css        Diseño de la portada
│   ├── js/demo.js             Motor compartido de las demos (no hace falta tocarlo)
│   ├── js/portada.js          Muestra tu contacto sólo si está configurado
│   └── img/favicon.svg
├── demos/<negocio>/
│   ├── index.html             Página (igual en todas las demos)
│   ├── contenido.js           ← TEXTOS, COLORES, HORARIO, SERVICIOS, FORMULARIO
│   ├── tema.css               Toques visuales propios del negocio
│   └── img/                   Imágenes de ese negocio
├── pruebas/revision.js        Revisión automática (ver “Probar”)
├── CREDITOS.md                Origen de las imágenes
└── README.md
```

Todos los enlaces son **relativos**, así que el sitio funciona igual en la raíz de un dominio o en una subcarpeta (por ejemplo `tudominio.com/portafolio/`).

## Abrir el proyecto

**Opción rápida:** haz doble clic en `index.html`. Se abre en tu navegador y todo funciona (las demos no usan servidor).

**Opción recomendada (igual que en internet):** abre una terminal en la carpeta del proyecto y ejecuta:

```powershell
python -m http.server 8000
```

Luego visita `http://localhost:8000/`. Para detenerlo, presiona `Ctrl + C`.

## Configurar tu contacto

Edita **sólo** `config/contacto.js`:

```js
whatsapp: '525512345678',          // código de país + número, sólo dígitos
correo: 'luis@tudominio.com',
mensajeWhatsapp: 'Hola, Luis. Vi tu portafolio y me interesa una página web para mi negocio.',
zona: 'Hermosillo, Sonora'          // opcional
```

- México: `52` + 10 dígitos. Guatemala `502`, El Salvador `503`, Honduras `504`, Nicaragua `505`, Costa Rica `506`, Panamá `507`.
- Mientras `whatsapp` y `correo` estén vacíos (o mal escritos), la portada **no muestra botones de contacto**; sólo el aviso “Datos de contacto disponibles muy pronto”.
- Si llenas sólo uno de los dos, sólo aparece ese botón.
- Al cambiar tu contacto en el sitio publicado, sube también el número de versión en `index.html` (`config/contacto.js?v=2` → `?v=3`) para que los navegadores no muestren el dato anterior guardado en caché.

## Adaptar una demo a otro negocio

1. Copia la carpeta de la demo más parecida, por ejemplo `demos/ferreteria` → `demos/ferreteria-don-pepe`.
2. Abre `contenido.js` de la copia y cambia lo que necesites. Cada sección está comentada:
   - `nombre`, `giro`, `logo` (2 letras).
   - `tema`: colores (`primario`, `acento`, `fondo`, `texto`…), fuentes y redondeo de esquinas.
   - `hero`: título, texto, botón principal e imagen. `variante` cambia la composición: `split`, `overlay`, `tarjeta` o `banda`.
   - `secciones`: lista de bloques. Tipos disponibles: `tarjetas` (con foto), `pasos`, `chips` (lista corta) y `aviso`.
   - `formulario`: campos y textos del mensaje de WhatsApp (`saludo`, `cierre`). Tipos de campo: `texto`, `numero`, `select`, `opciones`, `dias` (próximos días abiertos), `area` y `lista` (renglones repetibles).
   - `horario`: cada renglón lleva `d` con los días que cubre (0 = domingo … 6 = sábado) para marcar “hoy”.
   - `ubicacion`: dirección, referencia, imagen de mapa y `mapsUrl`.
3. Pon las fotos del negocio en `img/` y actualiza las rutas en `contenido.js`. Anota su origen en `CREDITOS.md`.
4. Ajusta `tema.css` si quieres detalles visuales propios (es opcional).

### Convertir una demo en página real de un cliente

En `contenido.js` del cliente:

```js
whatsapp: '525512345678',                       // número del negocio
esDemo: false,
ubicacion: { ..., mapsUrl: 'https://maps.app.goo.gl/...' }
```

Con `whatsapp` lleno, la vista previa muestra un botón **Enviar por WhatsApp** que abre la conversación con el mensaje armado. Con `mapsUrl`, “Cómo llegar” abre Google Maps.
Cambia también `esDemo: false` para quitar la etiqueta “Demo · Negocio ficticio” y el enlace al portafolio. Si la página va sola (fuera de este portafolio), copia `assets/` junto a ella y ajusta las rutas `../../assets/` del `index.html`.

> En las demos de este portafolio `whatsapp` y `mapsUrl` están **vacíos a propósito**: el botón comercial sólo enseña la vista previa, no abre conversaciones ni usa teléfonos de terceros.

## Alcance de la página de $900 MXN

Incluye: diseño adaptado al celular, servicios o categorías, horario, ubicación y botón de cotización por WhatsApp.
**No incluye:** carrito, pagos en línea, cuentas de usuario ni panel de administración. El dominio y el hospedaje se cotizan aparte. La configuración de Facebook, Instagram y TikTok Business es un servicio aparte.

## Probar

1. Abre el sitio con `python -m http.server 8000`.
2. En el navegador, abre cada página, presiona `F12` → Consola y pega el contenido de `pruebas/revision.js`.
3. Revisa que `sinDesplazamientoHorizontal` sea `true` y que `rotos`, `anclasRotas`, `externos` y `enlacesWhatsAppOTel` estén vacíos.
4. Para probar en celular, usa el modo de dispositivo del navegador (`Ctrl + Shift + M`) con 360 px de ancho.

## Publicar más adelante

Cualquier hospedaje de archivos estáticos sirve. Sube **toda la carpeta** tal cual.

- **GitHub Pages (gratis):** en el repositorio → *Settings* → *Pages* → *Deploy from a branch* → rama `main`, carpeta `/ (root)`. Quedará en `https://<usuario>.github.io/portafolio-web-luis/`. Requiere que el repositorio sea público o una cuenta de pago.
- **Netlify o Cloudflare Pages:** arrastra la carpeta en su panel o conecta el repositorio. No hay comando de compilación; la carpeta de publicación es la raíz.
- **Hospedaje con cPanel:** sube los archivos con el administrador de archivos o FTP a `public_html/` (o a una subcarpeta).

### Buscadores

- Las demos llevan `<meta name="robots" content="noindex, follow">` para que Google no muestre negocios ficticios. **Quítalo** en la página real de un cliente.
- `sitemap.xml` lista sólo la portada. Si cambias de dirección (otro dominio), actualiza la URL ahí y el `<link rel="canonical">` de `index.html`.
- Para pedir a Google que la revise: regístrala en Google Search Console y envía `sitemap.xml`.

Antes de publicar: configura `config/contacto.js` y revisa que las demos sigan mostrando “Demo · Negocio ficticio”.

## Imágenes

Todas las imágenes son ilustraciones SVG creadas para este proyecto. Detalle en [CREDITOS.md](CREDITOS.md).
