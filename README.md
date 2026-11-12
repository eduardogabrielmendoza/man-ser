# MAN-SER

Sitio corporativo de MAN-SER, reconstruido con Nuxt 4 y Vue 3. La experiencia combina una dirección visual industrial editorial, animación con GSAP y una secuencia de 210 cuadros vinculada al scroll.

## Desarrollo local

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:3000`.

## Comandos

```bash
npm run dev                 # servidor local
npm run typecheck           # validación TypeScript y Vue
npm run build               # compilación de producción
npm run preview             # vista previa del build
npm run optimize:timelapse  # regenera los WebP desde assets/clean_timelapse
```

## Arquitectura

- `app/pages`: Inicio, Nosotros, Productos, Servicios y Contacto.
- `app/components`: navegación, heroes, galerías, formulario y experiencias interactivas.
- `app/data`: contenido estructurado de productos, servicios y datos del sitio.
- `app/assets/css`: sistema visual global y responsive.
- `server/api/contact.post.ts`: endpoint de contacto validado con Zod.
- `assets/clean_timelapse`: cuadros originales del timelapse.
- `public/timelapse`: versiones WebP optimizadas para desktop y móvil.
- `legacy-static`: implementación anterior preservada como referencia.

## Formulario de contacto

En desarrollo, `/api/contact` utiliza un adaptador local y no envía correo. Para producción se requieren estas variables:

```dotenv
NUXT_SMTP_HOST=
NUXT_SMTP_PORT=587
NUXT_SMTP_USER=
NUXT_SMTP_PASS=
NUXT_MAIL_TO=man-ser@man-ser.com.ar
```

El endpoint incorpora validación, honeypot y límite básico por IP. Si SMTP no está configurado en producción, responde con un error explícito sin simular un envío.

## Accesibilidad y movimiento

Las animaciones respetan `prefers-reduced-motion`. La secuencia de scroll ofrece una imagen estática cuando el navegador solicita menos movimiento o ahorro de datos. Menús, pestañas, acordeones, lightbox y formulario son operables con teclado y exponen estados ARIA.
