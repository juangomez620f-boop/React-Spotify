import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'
import { getSongById, updateSong } from '../services/recipesApi'

import SongCredits from '../components/SongCredits'
import { validateSong } from '../services/validateSong'

const GENRES = ['Hip Hop', 'Rock', 'Rock en Español', 'Pop', 'Salsa', 'Reggaeton', 'Balada', 'Electrónica']

const EditSong = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(null)

  useEffect(() => {
    getSongById(id)
      .then((data) => setForm(data))
      .catch(() => toast.error('Error al cargar la canción'))
      .finally(() => setLoading(false))
  }, [id])

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleArtistChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, artist: { ...prev.artist, [name]: value } }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validateSong(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    try {
      const songToUpdate = {
        ...form,
        credits: form.credits ?? [],
        duration: Number(form.duration),
        year: Number(form.year)
      }
      await updateSong(id, songToUpdate)
      toast.success('Canción actualizada')
      navigate(`/songs/${id}`)
    } catch {
      toast.error('No se pudo actualizar')
    }
  }

  if (loading) return <p className="text-white p-8">Cargando...</p>

  if (!form) return <p role="alert" className="text-red-300">No se pudo cargar la canción.</p>

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-3xl pb-10">
      <title>Editar canción | React-Spotify</title>
      <h1 className="text-3xl font-bold text-white mb-6">Editar canción</h1>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="song-title" className="block text-sm text-spotify-muted mb-1">Título</label>
            <input id="song-title" name="title" aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? "error-title" : undefined} value={form.title} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
            {errors.title && <p id="error-title" role="alert" className="mt-1 text-sm text-red-300">{errors.title}</p>}
          </div>
          <div>
            <label htmlFor="song-album" className="block text-sm text-spotify-muted mb-1">Álbum</label>
            <input id="song-album" name="album" aria-invalid={Boolean(errors.album)} aria-describedby={errors.album ? "error-album" : undefined} value={form.album || ''} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
            {errors.album && <p id="error-album" role="alert" className="mt-1 text-sm text-red-300">{errors.album}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="song-coverUrl" className="block text-sm text-spotify-muted mb-1">URL Portada (Imagen)</label>
            <input id="song-coverUrl" name="coverUrl" value={form.coverUrl || ''} onChange={handleChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
          <div>
            <label htmlFor="song-audioUrl" className="block text-sm text-spotify-muted mb-1">URL de YouTube (Audio)</label>
            <input id="song-audioUrl" name="audioUrl" value={form.audioUrl || ''} onChange={handleChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="song-genre" className="block text-sm text-spotify-muted mb-1">Género</label>
            <select id="song-genre" name="genre" value={form.genre} onChange={handleChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none">
              {[...new Set([...GENRES, form.genre])].map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="song-duration" className="block text-sm text-spotify-muted mb-1">Duración (seg)</label>
            <input type="number" id="song-duration" name="duration" aria-invalid={Boolean(errors.duration)} aria-describedby={errors.duration ? "error-duration" : undefined} value={form.duration} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
            {errors.duration && <p id="error-duration" role="alert" className="mt-1 text-sm text-red-300">{errors.duration}</p>}
          </div>
          <div>
            <label htmlFor="song-year" className="block text-sm text-spotify-muted mb-1">Año</label>
            <input type="number" id="song-year" name="year" aria-invalid={Boolean(errors.year)} aria-describedby={errors.year ? "error-year" : undefined} value={form.year} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
            {errors.year && <p id="error-year" role="alert" className="mt-1 text-sm text-red-300">{errors.year}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="song-description" className="block text-sm text-spotify-muted mb-1">Descripción</label>
          <textarea id="song-description" name="description" aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "error-description" : undefined} value={form.description} onChange={handleChange} required rows="3" className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          {errors.description && <p id="error-description" role="alert" className="mt-1 text-sm text-red-300">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#282828]">
          <div>
            <label htmlFor="song-name" className="block text-sm text-spotify-muted mb-1">Nombre del artista</label>
            <input id="song-name" name="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "error-name" : undefined} value={form.artist.name} onChange={handleArtistChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
            {errors.name && <p id="error-name" role="alert" className="mt-1 text-sm text-red-300">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="song-email" className="block text-sm text-spotify-muted mb-1">Email</label>
            <input type="email" id="song-email" name="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "error-email" : undefined} value={form.artist.email} onChange={handleArtistChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
            {errors.email && <p id="error-email" role="alert" className="mt-1 text-sm text-red-300">{errors.email}</p>}
          </div>
        </div>
        
        <div>
          <label htmlFor="song-bio" className="block text-sm text-spotify-muted mb-1">Bio del artista (opcional)</label>
          <input id="song-bio" name="bio" value={form.artist.bio || ''} onChange={handleArtistChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
        </div>

        <SongCredits
          credits={form.credits ?? []}
          onChange={(credits) => setForm((previous) => ({ ...previous, credits }))}
        />
        {errors.credits && <p role="alert" className="text-sm text-red-300">{errors.credits}</p>}

        <button type="submit" className="bg-spotify-green text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition shadow-lg mt-4">Guardar cambios</button>
      </div>
    </form>
  )
}

export default EditSong
