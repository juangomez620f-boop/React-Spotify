import { useEffect, useState } from 'react'
import SongCard from '../components/SongCard'
import Spinner from '../components/Spinner'
import { getSongs } from '../services/recipesApi'

const PAGE_SIZE = 8

const Songs = () => {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('Todos')

  const [page, setPage] = useState(1)

  useEffect(() => {
    getSongs()
      .then((data) => setSongs(data))
      .catch(() => setError('No se pudo cargar el catálogo. Comprueba que la API esté activa.'))
      .finally(() => setLoading(false))
  }, [])

  const genres = ['Todos', ...new Set(songs.map((song) => song.genre))]
  const filteredSongs = songs.filter(song => {
    const matchSearch = song.title.toLowerCase().includes(search.toLowerCase()) || 
                        song.artist.name.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === 'Todos' || song.genre === genre;
    return matchSearch && matchGenre;
  });

  const pageCount = Math.ceil(filteredSongs.length / PAGE_SIZE)
  const visibleSongs = filteredSongs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleFavoriteChange = (updatedSong) => {
    setSongs((previous) => previous.map((song) => song.id === updatedSong.id ? updatedSong : song))
  }

  return (
    <div className="pb-10">
      <title>Canciones | React-Spotify</title>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold text-white">Canciones</h1>
        
        {/* Controles de Búsqueda y Filtro */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="text" 
            placeholder="Buscar por título o artista..." 
            value={search}
            aria-label="Buscar por título o artista"
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            className="bg-[#242424] text-white px-4 py-2 rounded-full outline-none focus:ring-2 ring-spotify-green w-full sm:w-64"
          />
          <select 
            value={genre}
            aria-label="Filtrar por género"
            onChange={(e) => { setGenre(e.target.value); setPage(1) }}
            className="bg-[#242424] text-white px-4 py-2 rounded-full outline-none cursor-pointer focus:ring-2 ring-spotify-green"
          >
            {genres.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && <Spinner />}
      {error && <p role="alert" className="text-red-300">{error}</p>}
      
      {!loading && !error && filteredSongs.length === 0 && (
        <p className="text-spotify-muted text-center mt-10">No se encontraron canciones con esos filtros.</p>
      )}

      {!loading && !error && filteredSongs.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleSongs.map((s) => (
            <SongCard key={s.id} song={s} onFavoriteChange={handleFavoriteChange} songList={filteredSongs} />
          ))}
        </div>
      )}
      {!loading && !error && pageCount > 1 && (
        <nav aria-label="Paginación" className="mt-6 flex items-center justify-center gap-4 text-white">
          <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} className="disabled:opacity-40">Anterior</button>
          <span aria-live="polite">Página {page} de {pageCount}</span>
          <button type="button" disabled={page === pageCount} onClick={() => setPage(page + 1)} className="disabled:opacity-40">Siguiente</button>
        </nav>
      )}
    </div>
  )
}

export default Songs
