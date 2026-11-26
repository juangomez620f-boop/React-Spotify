# React-Spotify

React-Spotify es un catálogo de música que hice como proyecto de clase. Puedes buscar canciones, agregarlas al catálogo y guardar las que más te gustan. La app está hecha con React 19 y Vite. JSON Server carga las 20 canciones iniciales desde `db.json`.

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

## Requisitos y decisiones

| Requisito | Implementación |
| --- | --- |
| RF-01 y RF-02 | Layout, navegación, portada, accesos rápidos y tres canciones recientes. |
| RF-03 y RF-04 | Catálogo con indicador de carga, estado vacío, error visible y descripción ampliable. El detalle usa un loader de React Router. |
| RF-05 a RF-07 | Formularios controlados para crear y editar. Confirmación antes de eliminar y avisos tras la respuesta de la API. |
| RF-08 y RF-09 | Ruta 404 y cuadrículas que se adaptan al ancho de la pantalla. |
| RF-10 y RF-14 | Búsqueda por título o artista, filtro por género y ocho resultados por página. |
| RF-11 | Equivalencia propuesta para el catálogo musical. El formulario permite añadir y quitar colaboradores con nombre y rol. Los registros anteriores admiten el campo ausente. |
| RF-12 y RF-13 | Favoritas persistentes y validación junto a los campos. |
| RT-03 y RT-05 | Actualización optimista con `useOptimistic` y títulos de documento con `<title>` en JSX. |

El catálogo filtra la colección completa antes de paginarla en el cliente. Así, la búsqueda encuentra coincidencias aunque su posición original esté en otra página. Esta decisión usa paginación en el cliente para RF-14. El parámetro `_per_page` de la guía corresponde a una versión posterior de JSON Server.

El corazón refleja la acción inmediatamente. Si el `PATCH` falla, `useOptimistic` revierte el estado y aparece un aviso. Cuando la API confirma el cambio, la vista usa el registro devuelto. En Favoritas, quitar una canción la elimina de esa vista.

Cada pantalla tiene su propio título en la pestaña del navegador. Cuando abres una canción, la pestaña muestra su nombre.

## Problemas resueltos

1. Un fallo de la API se veía igual que una búsqueda sin coincidencias. El catálogo ahora muestra un aviso específico de carga fallida.
2. Quitar una canción de Favoritas cambiaba el corazón y dejaba la tarjeta en pantalla. La tarjeta ahora notifica el resultado confirmado a la vista, que actualiza su colección.
3. Los formularios dependían de los avisos del navegador. Ahora comparten reglas de validación y muestran mensajes asociados a los campos.
4. La portada tomaba los primeros registros en el orden de almacenamiento. Ahora la API ordena por fecha de creación descendente y limita el resultado a tres.

## Lista de verificación

- [x] Portada, catálogo, búsqueda, filtro y paginación comprobados.
- [x] Detalle con loader, ruta 404 y error visible para un identificador inexistente.
- [x] Creación, edición y eliminación probadas con una canción temporal.
- [x] Vistas principales revisadas a 360, 768 y 1280 px.
- [x] Favoritas persistentes y reversión de la actualización cuando falla la API.
- [x] Validación por campo y colaboradores dinámicos.
- [x] ESLint y compilación de producción sin errores.
- [x] Catálogo inicial de 20 canciones, instrucciones y cuatro capturas.
- [ ] Confirmar con el instructor las equivalencias RF-11 y RF-14.
- [ ] Entregar el repositorio y sustentar el proyecto.

## Capturas

| Vista | Captura |
| --- | --- |
| Portada | ![Portada](docs/capturas/portada.png) |
| Catálogo | ![Catálogo](docs/capturas/catalogo.png) |
| Detalle | ![Detalle de una canción](docs/capturas/detalle.png) |
| Formulario | ![Formulario para subir una canción](docs/capturas/formulario.png) |
