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

Los títulos nativos de React 19 identifican la vista en la pestaña y permiten mostrar el nombre de la canción en el detalle.

## Problemas resueltos

1. Un fallo de la API se veía igual que una búsqueda sin coincidencias. El catálogo ahora muestra un aviso específico de carga fallida.
2. Quitar una canción de Favoritas cambiaba el corazón y dejaba la tarjeta en pantalla. La tarjeta ahora notifica el resultado confirmado a la vista, que actualiza su colección.
3. Los formularios dependían de los avisos del navegador. Ahora comparten reglas de validación y muestran mensajes asociados a los campos.
4. La portada tomaba los primeros registros en el orden de almacenamiento. Ahora la API ordena por fecha de creación descendente y limita el resultado a tres.

## Verificación antes de entregar

- Ejecutar `npm run lint` y `npm run build`.
- Abrir portada, catálogo, detalle y formulario.
- Probar búsqueda, filtro, paginación y quitar una favorita.
- Probar crear, editar y eliminar una canción de ejemplo.
- Mostrar al instructor la equivalencia de colaboradores para RF-11 y la paginación en el cliente para RF-14.
- Completar la lista de verificación de la guía y preparar la sustentación.
