# Sitio de buceo

Página bilingüe (español e inglés) de las experiencias de buceo y safaris marinos del instructor PADI David Hernández. Una sola portada que baja de la superficie a los 40 m, un aviso de privacidad y contacto por WhatsApp o formulario. Next.js, sin base de datos.

El sitio **todavía no es público**: lleva `noindex` hasta que se confirme todo su contenido.

## Cómo correrlo

Hace falta Node 24 y pnpm (la versión exacta está en `package.json`).

```sh
pnpm install
pnpm dev          # desarrollo, en http://localhost:3000
pnpm build && pnpm start
```

`/` redirige a `/es` o `/en` según el idioma del navegador.

| Comando                                            | Qué hace                                                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `pnpm test`                                        | pruebas unitarias                                                                                            |
| `pnpm test:e2e`                                    | pruebas de navegador (compila y usa el puerto 3200). La primera vez: `pnpm exec playwright install chromium` |
| `pnpm lint`, `pnpm typecheck`, `pnpm format:check` | calidad                                                                                                      |
| `pnpm test:mutacion`                               | pruebas de mutación del dominio                                                                              |

El recorrido también corre en WebKit, en CI. Para correrlo en tu equipo: `pnpm exec playwright install webkit` y `CI=1 pnpm test:e2e`.

## Dónde se edita

| Qué                                                                    | Dónde                                                                   |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Textos en cada idioma                                                  | `src/contenido/textos/es.ts` y `en.ts` (404 y error: `avisos.ts`)       |
| Nombre, teléfono, redes y domicilio                                    | `src/contenido/marca.ts`                                                |
| Experiencias, cursos, destinos, temporadas, preguntas, reseñas, videos | `src/contenido/`                                                        |
| Fotos                                                                  | `public/fotos/` y `src/contenido/fotos.ts`                              |
| Videos propios                                                         | `public/videos/` y `src/contenido/videos.ts`, que explica cómo ponerlos |
| Biografía de David, logo de PADI y club                                | `src/contenido/david.ts` y `club.ts`                                    |
| Colores y profundidad de cada sección                                  | `src/secciones/estratos.ts`                                             |

Cada dato lleva un `estado`: `confirmado`, `ejemplo` (se ve con etiqueta) o `pendiente` (se ve como «Por confirmar» o no se ve). Nada se inventa.

`public/og.jpg`, la imagen que se ve al compartir un enlace, es un recorte de 1200 × 630 de `public/fotos/portada.jpg`. Si cambia la foto de portada, hay que rehacerla.

## Variables de entorno

En local van en `.env.local`, que no se sube al repositorio. En producción, en el proyecto de Vercel.

| Nombre                         | Para qué                                                              |
| ------------------------------ | --------------------------------------------------------------------- |
| `RESEND_API_KEY`               | enviar el correo del formulario                                       |
| `CONTACTO_DESTINO`             | correo que recibe los mensajes                                        |
| `SITIO_PUBLICO`                | quita el `noindex` (ver abajo). Sin definirla, el sitio no es público |
| `SITIO_FECHA_PRUEBA`           | fija la fecha para las pruebas. Nunca en producción                   |
| `ENABLE_EXPERIMENTAL_COREPACK` | en Vercel, para que use la versión de pnpm del proyecto               |

`VERCEL_PROJECT_PRODUCTION_URL` la pone Vercel y de ella salen las direcciones absolutas; `PORT` hace lo mismo en local. Sin `RESEND_API_KEY` o `CONTACTO_DESTINO`, el formulario avisa que no pudo enviar y ofrece WhatsApp.

## Candado de lanzamiento

Con `SITIO_PUBLICO=si` se quita el `noindex`, `robots.txt` anuncia el mapa del sitio y el mapa enumera las páginas. Antes, `pnpm build` comprueba el contenido y las variables del correo, y **falla** si falta alguna o queda algo en `ejemplo` o `pendiente`, diciendo qué.

## Publicación

1. Un PR se mezcla en `main` con las pruebas en verde. Vercel crea una vista previa; el sitio no cambia.
2. Las pruebas corren otra vez sobre `main`. Si pasan, el trabajo `publicar` de la pestaña Actions queda en espera: **Review deployments → production → Approve and deploy**.
3. Al aprobar avanza la rama `produccion`, que es la que publica Vercel. Nadie más debe escribir en ella.

`vercel.json` declara el framework y una visita diaria a `/es` y `/en` para que la campaña de temporada cambie aunque no haya público.

Las cabeceras de seguridad están en `next.config.ts`. Si se añade un tercero (script, imagen, iframe o conexión), hay que declararlo ahí. Un archivo nuevo en `public/` fuera de `fotos/` y `videos/` se añade al `matcher` de `src/proxy.ts`. Hay pruebas para las dos cosas.

El plan gratuito de Resend admite 100 correos al día: quien abuse del formulario puede agotarlos. Al crear el proyecto en Vercel, añadir en su firewall la única regla de límite que incluye el plan gratuito: método `POST`, por IP, 5 peticiones cada 10 minutos.

## Pendiente de David

- Precios y lista de cursos (hoy son de ejemplo), y precios de las experiencias.
- Fotos originales (las actuales salen de sus videos).
- Si hoy ofrece Revillagigedo, Michoacán y el Caribe mexicano.
- Su presentación y su historia (hoy son texto de relleno), una foto suya sin letreros, su certificación de freediver y su licencia de turismo.
- El archivo oficial del logo de PADI.
- Nombre del club de buzos, cómo inscribirse y su calendario.
- Sus videos originales, con uno horizontal para el lugar principal.
- Número de instructor, seguro, primeros auxilios y oxígeno a bordo, tamaño de los grupos.
- Qué llevar y qué pasa con mal clima.
- Nombre del negocio y domicilio.
- Aprobar los textos y revisar el aviso de privacidad.
- Año en que empezó los safaris en Bahía Magdalena.

Antes de publicar, además: verificar un dominio en Resend, cambiar el remitente de pruebas (`src/contacto/correo.ts`) y, cuando llegue un mensaje enviado desde el sitio, confirmar `marca.correoVerificado`. También hay que actualizar en el aviso de privacidad quién recibe los mensajes.
