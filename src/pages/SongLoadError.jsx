import { Link, useRouteError } from 'react-router'

const SongLoadError = () => {
  const error = useRouteError()
  const notFound = error?.status === 404
  const title = notFound ? 'Canción no encontrada' : 'No se pudo cargar la canción'

  return (
    <section className="space-y-4" role="alert">
      <title>{title + ' | React-Spotify'}</title>
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      <Link to="/songs" className="text-spotify-green underline">Volver al catálogo</Link>
    </section>
  )
}

export default SongLoadError
