import { startTransition, useOptimistic, useState } from 'react'
import { FiHeart } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { patchSong } from '../services/recipesApi'

const FavoriteButton = ({ song, onFavoriteChange }) => {
  const [isFavorite, setOptimisticFavorite] = useOptimistic(Boolean(song.favorite))
  const [savingFavorite, setSavingFavorite] = useState(false)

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
    <button type="button" aria-label="Favorita" aria-pressed={isFavorite} disabled={savingFavorite} onClick={handleToggleFavorite} className={`transition p-1 ${isFavorite ? 'text-spotify-green' : 'text-spotify-muted hover:text-white'}`}>
      <FiHeart fill={isFavorite ? 'currentColor' : 'none'} size={18} />
    </button>
  )
}

export default FavoriteButton
