import { useLoaderData, Link, useNavigate } from 'react-router'
import { useState } from 'react'
import FavoriteButton from '../components/FavoriteButton'
import { toast } from 'react-toastify'
import { FiArrowLeft, FiTrash2, FiEdit, FiPlay, FiPause } from 'react-icons/fi'
import { deleteSong } from '../services/recipesApi'
import { usePlayer } from '../context/playerContextState'

const SongDetail = () => {
  const loadedSong = useLoaderData()
  const [updatedSong, setUpdatedSong] = useState(null)
  const song = updatedSong?.id === loadedSong.id ? updatedSong : loadedSong
  const navigate = useNavigate()
  const { playSong, currentSong, isPlaying } = usePlayer()
  const isThisSongPlaying = currentSong?.id === song.id && isPlaying

  const handleDelete = async () => {
    if (!window.confirm('¿Eliminar esta canción?')) return
    try {
      await deleteSong(song.id)
      toast.success('Canción eliminada')
      navigate('/songs')
    } catch {
      toast.error('No se pudo eliminar')
    }
  }

  return (
    <div className="pb-10">
      <title>{song.title + " | React-Spotify"}</title>
      <header className="bg-gradient-to-b from-spotify-green to-spotify-base rounded-xl p-5 sm:p-8 flex flex-col sm:flex-row items-start sm:items-end gap-6 mb-8 shadow-lg">
        <div className="w-48 h-48 bg-black rounded-lg shadow-2xl overflow-hidden">
          <img src={song.coverUrl || "https://placehold.co/300x300/282828/FFFFFF?text=Music"} alt={song.title} className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="text-white text-sm uppercase font-bold tracking-wider mb-2">Canción</p>
          <h1 className="text-3xl sm:text-5xl break-words font-black text-white mb-4">{song.title}</h1>
          <p className="text-white/90 font-medium">
            <span className="text-white font-bold">{song.artist?.name}</span> · {song.album} · {song.genre} · {song.year} · {song.duration} s
          </p>
        </div>
      </header>

      <div className="flex gap-4 mb-8 flex-wrap items-center">
        <Link to="/songs" className="flex items-center gap-2 text-spotify-muted hover:text-white mr-4 transition"><FiArrowLeft /> Volver</Link>
        
        <button onClick={() => playSong(song, [song])} className="flex items-center gap-2 bg-spotify-green text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition shadow-lg">
          {isThisSongPlaying ? <FiPause size={20} /> : <FiPlay size={20} />}
          {isThisSongPlaying ? 'Pausar' : 'Reproducir'}
        </button>

        <FavoriteButton key={song.id} song={song} onFavoriteChange={setUpdatedSong} />
        <Link to={`/edit-song/${song.id}`} className="flex items-center gap-2 bg-spotify-hover text-white px-5 py-3 rounded-full font-semibold hover:bg-opacity-80 transition"><FiEdit /> Editar</Link>
        <button onClick={handleDelete} className="flex items-center gap-2 bg-red-600/80 text-white px-5 py-3 rounded-full font-semibold hover:bg-red-500 transition"><FiTrash2 /> Eliminar</button>
      </div>

      <p className="text-spotify-muted mb-8 text-lg">{song.description}</p>

      <section className="bg-spotify-card p-6 rounded-lg border border-[#282828]">
        <h2 className="text-2xl font-bold text-white mb-4">Sobre el artista</h2>
        <p className="text-white mb-2 font-bold">{song.artist.name}</p>
        <p className="text-spotify-muted mb-2">{song.artist.bio}</p>
        <p className="text-spotify-muted">{song.artist.email}</p>
      </section>
      {song.credits?.length > 0 && (
        <section className="mt-6 rounded-lg bg-spotify-card p-6">
          <h2 className="mb-3 text-xl font-bold text-white">Colaboradores</h2>
          <ul className="list-disc pl-5 text-spotify-muted">
            {song.credits.map(({ name, role }, index) => (
              <li key={index}>{name} · {role}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

export default SongDetail
