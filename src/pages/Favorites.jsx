import { useState, useEffect } from 'react'
import SongCard from '../components/SongCard'
import Spinner from '../components/Spinner'
import { getSongs, patchSong } from '../services/recipesApi'

const Favorites = () => {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    getSongs()
      .then((data) => mounted && setSongs(data.filter((s) => s.favorite)))
      .catch(console.error)
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [])

  const toggleFavorite = async (song) => {
    try {
      await patchSong(song.id, { favorite: false })
      setSongs((prev) => prev.filter((s) => s.id !== song.id))
    } catch {
      alert('Error al quitar de favoritas')
    }
  }

  if (loading) return <Spinner />
  if (songs.length === 0) return <p className="text-spotify-muted">Aún no tienes canciones favoritas. ¡Dale al corazón en alguna!</p>

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Tus favoritas</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {songs.map((s) => (
          <SongCard key={s.id} song={s} onToggleFavorite={toggleFavorite} />
        ))}
      </div>
    </div>
  )
}

export default Favorites
