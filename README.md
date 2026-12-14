# Pan Comido · Página de mantenimiento

Página que publica el **equipo de DevOps** en `https://pan-comido.up.railway.app` mientras la aplicación de `ucu-salto/pan-comido` no se puede desplegar (el pipeline la bloquea hasta que desarrollo corrija los issues).

- `GET /`: página "Estamos en el horno", con el estado del servidor y de la base.
- `GET /health`: JSON con la versión publicada (commit) y si Postgres responde.
- Cualquier otra ruta: `503` con `Retry-After`, porque la API real todavía no está publicada.
- Todas las respuestas llevan el encabezado `X-Pan-Comido-Mantenimiento: 1`. El smoke de `pan-comido` lo usa para no confundir esta página con la API real.

Node puro, sin dependencias. No toca el código de desarrollo, ni la base de datos (solo prueba si el puerto responde).

## Por qué un repo aparte

- El repo `pan-comido` es de desarrollo: no le agregamos código que no es de ellos.
- Despliega al **mismo servicio** de Railway, así que la URL no cambia. Cuando el pipeline de `pan-comido` despliegue la app real, esta página queda reemplazada sola.

## Configuración (una sola vez)

1. Crear el repo, por ejemplo `ucu-salto/pan-comido-mantenimiento`, y subir estos archivos.
2. **Settings → Environments → New environment → `production`**, con lo mismo que en `pan-comido`:

| Nombre | Tipo | Dónde | Valor |
|---|---|---|---|
| `RAILWAY_TOKEN` | Secret | environment production | el mismo project token de Railway |
| `RAILWAY_PROJECT_ID` | Variable | environment production | el Project ID |
| `RAILWAY_ENVIRONMENT` | Variable | environment production | `production` |
| `RAILWAY_SERVICE` | Variable | environment production | `pan-comido` |
| `PANCOMIDO_API_URL` | Variable | repositorio | `https://pan-comido.up.railway.app` |

## Publicar la página

**Actions → Deploy mantenimiento (manual) → Run workflow**, y escribir el nombre del servicio (`pan-comido`) para confirmar.

El workflow:

1. Verifica la confirmación.
2. Corre el CI: gitleaks, tests, imagen, Trivy y smoke del contenedor.
3. Despliega con `railway up`.
4. Comprueba que `/health` muestre el commit recién desplegado.

Este workflow **nunca corre solo** (ni en push ni en merge). Si corriera solo, podría pisar la aplicación real cuando ya esté publicada.

## Variables de Railway

No hace falta agregar nada: el servicio ya tiene `PORT` y las `PG*` que se cargaron para la API real. La página usa `PGHOST` y `PGPORT` solo para comprobar que la base responde.

## Cuando la aplicación real esté publicada

- El deploy de `pan-comido` reemplaza esta página. Su smoke falla si todavía ve el encabezado `X-Pan-Comido-Mantenimiento`.
- **No volver a correr este workflow**, salvo que el equipo decida volver a "modo mantenimiento" a propósito.
- Se puede archivar el repo (Settings → Archive) para que nadie lo dispare por error.

## Probar en local

```powershell
npm test
npm start          # http://localhost:3000
```
