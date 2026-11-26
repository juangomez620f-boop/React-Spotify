import { Link } from 'react-router'

const NotFound = () => (
  <div className="flex flex-col items-center justify-center py-24 text-center">
    <title>Página no encontrada | React-Spotify</title>
    <h1 className="text-6xl font-black text-white mb-4">404</h1>
    <p className="text-spotify-muted mb-6">No encontramos esta página.</p>
    <Link to="/" className="bg-spotify-green text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition">Volver al inicio</Link>
  </div>
)

export default NotFound
