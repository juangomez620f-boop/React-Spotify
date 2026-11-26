import { useState, useEffect } from 'react'
import SongCard from '../components/SongCard'
import Spinner from '../components/Spinner'
import { getSongs } from '../services/recipesApi'

const Favorites = () => {
  const [songs, setSongs] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    getSongs()
      .then((data) => mounted && setSongs(data.filter((s) => s.favorite)))
      .catch(() => mounted && setError(true))
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [])

  const handleFavoriteChange = (updatedSong) => {
    setSongs((previous) => previous.filter((song) => song.id !== updatedSong.id))
  }

  if (loading) return <Spinner />
  if (error) return <p role="alert" className="text-red-300">No se pudieron cargar las favoritas.</p>
  if (songs.length === 0) return <p className="text-spotify-muted">Aún no tienes canciones favoritas. ¡Dale al corazón en alguna!</p>

  return (
    <div>
      <title>Favoritas | React-Spotify</title>
      <h1 className="text-3xl font-bold text-white mb-6">Tus favoritas</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {songs.map((s) => (
          <SongCard key={s.id} song={s} songList={songs} onFavoriteChange={handleFavoriteChange} />
        ))}
      </div>
    </div>
  )
}

export default Favorites
