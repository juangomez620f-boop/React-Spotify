import { Link } from 'react-router'
import { FiHeart, FiPlay, FiPause } from 'react-icons/fi'
import { usePlayer } from '../context/playerContextState'
import { patchSong } from '../services/recipesApi'
import { startTransition, useOptimistic, useState } from 'react'
import { toast } from 'react-toastify'

const SongCard = ({ song, songList = [], onFavoriteChange }) => {
  const { playSong, currentSong, isPlaying } = usePlayer()
  const isThisSongPlaying = currentSong?.id === song.id && isPlaying
  const [isFavorite, setOptimisticFavorite] = useOptimistic(Boolean(song.favorite))
  const [savingFavorite, setSavingFavorite] = useState(false)

  const [expanded, setExpanded] = useState(false)
  const description = song.description ?? ''
  const longDescription = description.length > 100

  const handleToggleFavorite = () => {
    const favorite = !isFavorite
    setSavingFavorite(true)

    startTransition(async () => {
      setOptimisticFavorite(favorite)
      try {
        const updatedSong = await patchSong(song.id, { favorite })
        startTransition(() => onFavoriteChange(updatedSong))
        toast.success(favorite ? 'Añadida a favoritas' : 'Quitada de favoritas')
      } catch {
        toast.error('No se pudo actualizar la canción en favoritas.')
      } finally {
        setSavingFavorite(false)
      }
    })
  }

  return (
    <div className="bg-spotify-card hover:bg-spotify-hover transition rounded-lg p-4 group cursor-pointer relative">
      <Link to={`/songs/${song.id}`} className="block relative aspect-square rounded-md mb-4 overflow-hidden shadow-lg">
        <img src={song.coverUrl || "https://placehold.co/300x300/282828/FFFFFF?text=Music"} alt={song.title} className="w-full h-full object-cover" />
      </Link>
      
      <button onClick={(e) => { e.preventDefault(); playSong(song, songList); }} className="absolute bottom-[88px] right-6 w-12 h-12 rounded-full bg-spotify-green text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition transform translate-y-2 group-hover:translate-y-0 shadow-lg pl-1 z-10">
        {isThisSongPlaying ? <FiPause fill="currentColor" size={20} /> : <FiPlay fill="currentColor" size={20} />}
      </button>

      <Link to={`/songs/${song.id}`}>
        <h3 className="text-white font-semibold truncate hover:underline">{song.title}</h3>
      </Link>
      <p className="text-spotify-muted text-sm truncate mt-1">{song.artist.name}</p>

      <div className="flex items-center justify-between mt-3 relative z-10">
        <span className="text-xs text-spotify-muted truncate">{song.genre}</span>
        <button type="button" aria-label="Favorita" aria-pressed={isFavorite} disabled={savingFavorite} onClick={handleToggleFavorite} className={`transition p-1 ${isFavorite ? 'text-spotify-green' : 'text-spotify-muted hover:text-white'}`}>
          <FiHeart fill={isFavorite ? 'currentColor' : 'none'} size={18} />
        </button>
      </div>
      {description && (
        <p className="mt-3 text-sm text-spotify-muted">
          {longDescription && !expanded ? description.slice(0, 100).trimEnd() + '…' : description}
        </p>
      )}
      {longDescription && (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="mt-2 text-sm text-spotify-green">
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      )}
    </div>
  )
}
export default SongCard
