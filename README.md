# React-Spotify

Catálogo musical académico con React 19 y Vite. Permite explorar canciones, filtrar por título, artista y género, gestionar el catálogo y guardar favoritas. Los datos iniciales incluyen 20 canciones y se sirven con JSON Server.

## Instalación y ejecución

Usa Node.js 24 y npm. En la raíz del proyecto ejecuta:

```bash
npm ci
npm start
```

Abre http://localhost:3000. El comando inicia Vite y JSON Server. La API está en http://localhost:5000/songs y Vite redirige las solicitudes a `/api/songs`.

También puedes iniciar los procesos por separado con `npm run server` y `npm run dev` en dos terminales.

```bash
npm run lint
npm run build
```
