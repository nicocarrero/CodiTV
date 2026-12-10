# CodiTV

Agregador de TV en vivo con guía de canales pensada para control remoto, fusión automática de fuentes, verificación real de streams HLS y app cáscara WebView para Android TV.

## Requisitos

- Node.js 18+ (probado en Node 22)
- Sin servicios externos pagos ni API keys

## Correr localmente

```bash
npm install
node server.js
```

El servidor levanta en `http://localhost:3000`.

Variables de entorno opcionales:
- `PORT`: puerto HTTP (por defecto `3000`)
- `ADMIN_TOKEN`: token requerido en el header `X-Admin-Token` para `POST /api/sources` y `DELETE /api/sources/:id`

### Ejecutar verificación de canales (`npm run check`)

Imprime la tabla `Canal | Sources OK/Total | Mejor latencia` y guarda `catalog.json` para arranque instantáneo:

```bash
npm run check
```

Para verificar absolutamente todos los canales mundiales además de Principales y Argentina:

```bash
npm run check -- --all
```

## Endpoints de la API

- `GET /api/channels` — Devuelve canales con al menos 1 señal `ok` o `stale` (`?all=1` devuelve todos, `?group=...`, `?q=...`)
- `GET /api/health` — Resumen de estado del catálogo y verificación
- `POST /api/recheck/:id` — Re-verifica las señales de un canal bajo demanda
- `GET /api/sources` — Lista las fuentes configuradas en `sources.json`
- `POST /api/sources` — Agrega o actualiza una fuente (requiere header `X-Admin-Token`) y re-ingesta + re-verifica
- `DELETE /api/sources/:id` — Elimina una fuente (requiere header `X-Admin-Token`) y re-ingesta + re-verifica
- `GET /proxy?url=...` — Proxy HLS con User-Agent/Referrer del canal, CORS abierto, streaming directo y reescritura de `.m3u8`

## Agregar más listas M3U

1. Editando `sources.json` directamente:
   ```json
   [
     { "id": "mi-lista", "name": "Mi Lista", "url": "https://ejemplo.com/lista.m3u", "enabled": true }
   ]
   ```
2. O por API con `ADMIN_TOKEN`:
   ```bash
   curl -X POST http://localhost:3000/api/sources \
     -H "Content-Type: application/json" \
     -H "X-Admin-Token: TU_ADMIN_TOKEN" \
     -d '{"name":"Mi Lista","url":"https://ejemplo.com/lista.m3u","enabled":true}'
   ```

## Cómo desplegar CodiTV

### Opción 1: Render.com o Railway (Recomendada y gratuita)
CodiTV cuenta con un servidor Node.js + Express que procesa stream proxies (`/proxy`) y tareas en segundo plano. Plataformas con soporte nativo de procesos Node como **Render** o **Railway** son la mejor opción:

1. **Subí el código a GitHub**:
   ```bash
   git init
   git add .
   git commit -m "CodiTV inicial"
   git remote add origin https://github.com/TU_USUARIO/coditv.git
   git push -u origin main
   ```
2. Entrá a [Render.com](https://render.com) (o [Railway.app](https://railway.app)) y creá una cuenta gratuita con GitHub.
3. Hacé clic en **New +** > **Web Service** y seleccioná tu repositorio `coditv`.
4. Configuraciones:
   - **Environment / Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. ¡Listo! Render desplegará la app y te dará una URL HTTPS pública (ej. `https://coditv.onrender.com`).

### Opción 2: Vercel
Ya dejamos configurado el archivo `vercel.json` en la raíz del proyecto para que Vercel ejecute `server.js` como función serverless:
1. Subí el repositorio a GitHub.
2. Entrá a [vercel.com](https://vercel.com) e importá el repositorio.
3. Vercel detectará la configuración automáticamente con `vercel.json`.
> **Nota técnica sobre Vercel**: Las funciones serverless de Vercel tienen un límite de ejecución (10 segundos en plan gratuito) y un sistema de archivos efímero, por lo que streams que requieran proxy prolongado o re-ingestas pesadas pueden experimentar cortes de timeout. Por eso recomendamos Render o Railway.

### Opción 3: Docker / VPS
El proyecto incluye un `Dockerfile` optimizado:
```bash
docker build -t coditv .
docker run -p 3000:3000 coditv
```

## Compilar la APK para Android TV (`/android`)

1. Editá la constante `CODITV_URL` en `android/app/src/main/java/com/coditv/app/MainActivity.java` con la URL pública donde alojaste el servidor de CodiTV.
2. Abrí la carpeta `/android` en Android Studio (o usá Gradle con Android SDK instalado):
   ```bash
   cd android
   gradle assembleDebug
   ```
   El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Instalar en Android TV / Fire TV con Downloader (`go.aftvnews.com`)

1. Subí `app-debug.apk` a un enlace directo HTTPS (por ejemplo un GitHub Release o tu propio servidor).
2. Entrá a **[go.aftvnews.com](https://go.aftvnews.com)**, pegá la URL directa del `.apk` y generá el **código numérico corto**.
3. En tu Android TV o Google TV, abrí la app **Downloader**, escribí ese código numérico, descargá el `.apk` e instalalo (habilitando "Orígenes desconocidos" para Downloader si el sistema lo pide).
