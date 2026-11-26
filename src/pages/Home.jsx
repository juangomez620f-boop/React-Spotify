import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Hero from '../components/Hero'
import Card from '../components/Card'
import SongCard from '../components/SongCard'
import Spinner from '../components/Spinner'
import { getLatestSongs } from '../services/recipesApi'
import { FiPlusCircle, FiHeadphones, FiTrendingUp } from 'react-icons/fi'

const Home = () => {
  const [songs, setSongs] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getLatestSongs()
      .then((data) => setSongs(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  const handleFavoriteChange = (updatedSong) => {
    setSongs((previous) => previous.map((song) => song.id === updatedSong.id ? updatedSong : song))
  }

  return (
    <div className="pb-10">
      <title>Inicio | React-Spotify</title>
      <Hero />
      
      {/* Sección de Acciones Rápidas */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* Card 1: Artistas */}
        <Link 
          to="/add-song" 
          className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#1f1f1f] to-[#121212] border border-[#282828] hover:border-spotify-green transition-all duration-300 block shadow-lg"
        >
          <Card bg="bg-transparent" className="relative flex items-center gap-3 sm:gap-6">
          <div className="absolute inset-0 bg-spotify-green opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          <div className="bg-spotify-green/20 p-4 rounded-full text-spotify-green group-hover:scale-110 transition-transform duration-300">
            <FiPlusCircle size={40} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-spotify-green transition-colors">Sube tu música</h2>
            <p className="text-spotify-muted text-sm">Agrega nuevas canciones al catálogo.</p>
          </div>
          </Card>
        </Link>

        {/* Card 2: Oyentes */}
        <Link 
          to="/songs" 
          className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#1f1f1f] to-[#121212] border border-[#282828] hover:border-white transition-all duration-300 block shadow-lg"
        >
          <Card bg="bg-transparent" className="relative flex items-center gap-3 sm:gap-6">
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
          <div className="bg-white/10 p-4 rounded-full text-white group-hover:scale-110 transition-transform duration-300">
            <FiHeadphones size={40} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Escuchar ahora</h2>
            <p className="text-spotify-muted text-sm">Explora la lista completa de canciones.</p>
          </div>
          </Card>
        </Link>
      </div>

      {/* Sección de Canciones Recientes */}
      <div className="flex items-end justify-between mb-6">
        <div className="flex items-center gap-3">
          <FiTrendingUp className="text-spotify-green" size={28} />
          <h2 className="text-3xl font-bold text-white hover:underline cursor-pointer">Recién agregadas</h2>
        </div>
        <Link to="/songs" className="text-sm font-bold text-spotify-muted hover:text-white hover:underline transition">
          Mostrar todo
        </Link>
      </div>

      {loading && <Spinner />}
      {error && <p role="alert" className="text-red-300">No se pudieron cargar las canciones recientes.</p>}
      {!loading && songs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {songs.map((s) => (
            <SongCard key={s.id} song={s} onFavoriteChange={handleFavoriteChange} songList={songs} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home
