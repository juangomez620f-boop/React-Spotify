import { useEffect, useState } from 'react'
import SongCard from '../components/SongCard'
import Spinner from '../components/Spinner'
import { getSongs } from '../services/recipesApi'

const GENRES = ['Todos', 'Hip Hop', 'Rock', 'Rock en Español', 'Pop', 'Salsa', 'Reggaeton', 'Balada', 'Electrónica']

const Songs = () => {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('Todos')

  useEffect(() => {
    getSongs()
      .then((data) => setSongs(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  const filteredSongs = songs.filter(song => {
    const matchSearch = song.title.toLowerCase().includes(search.toLowerCase()) || 
                        song.artist.name.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === 'Todos' || song.genre === genre;
    return matchSearch && matchGenre;
  });

  return (
    <div className="pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold text-white">Canciones</h1>
        
        {/* Controles de Búsqueda y Filtro */}
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="Buscar por título o artista..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#242424] text-white px-4 py-2 rounded-full outline-none focus:ring-2 ring-spotify-green w-64"
          />
          <select 
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="bg-[#242424] text-white px-4 py-2 rounded-full outline-none cursor-pointer focus:ring-2 ring-spotify-green"
          >
            {GENRES.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && <Spinner />}
      
      {!loading && filteredSongs.length === 0 && (
        <p className="text-spotify-muted text-center mt-10">No se encontraron canciones con esos filtros.</p>
      )}

      {!loading && filteredSongs.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSongs.map((s) => (
            <SongCard key={s.id} song={s} songList={filteredSongs} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Songs
