import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'
import { getSongById, updateSong } from '../services/recipesApi'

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
    try {
      const songToUpdate = {
        ...form,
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

  if (loading || !form) return <p className="text-white p-8">Cargando...</p>

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl pb-10">
      <h1 className="text-3xl font-bold text-white mb-6">Editar canción</h1>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-spotify-muted mb-1">Título</label>
            <input name="title" value={form.title} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
          <div>
            <label className="block text-sm text-spotify-muted mb-1">Álbum</label>
            <input name="album" value={form.album || ''} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-spotify-muted mb-1">URL Portada (Imagen)</label>
            <input name="coverUrl" value={form.coverUrl || ''} onChange={handleChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
          <div>
            <label className="block text-sm text-spotify-muted mb-1">URL de YouTube (Audio)</label>
            <input name="audioUrl" value={form.audioUrl || ''} onChange={handleChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-spotify-muted mb-1">Género</label>
            <select name="genre" value={form.genre} onChange={handleChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none">
              {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-spotify-muted mb-1">Duración (seg)</label>
            <input type="number" name="duration" value={form.duration} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
          <div>
            <label className="block text-sm text-spotify-muted mb-1">Año</label>
            <input type="number" name="year" value={form.year} onChange={handleChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
        </div>

        <div>
          <label className="block text-sm text-spotify-muted mb-1">Descripción</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows="3" className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#282828]">
          <div>
            <label className="block text-sm text-spotify-muted mb-1">Nombre del artista</label>
            <input name="name" value={form.artist.name} onChange={handleArtistChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
          <div>
            <label className="block text-sm text-spotify-muted mb-1">Email</label>
            <input type="email" name="email" value={form.artist.email} onChange={handleArtistChange} required className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm text-spotify-muted mb-1">Bio del artista (opcional)</label>
          <input name="bio" value={form.artist.bio || ''} onChange={handleArtistChange} className="w-full bg-spotify-hover text-white px-4 py-2 rounded-md outline-none" />
        </div>

        <button type="submit" className="bg-spotify-green text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition shadow-lg mt-4">Guardar cambios</button>
      </div>
    </form>
  )
}

export default EditSong
