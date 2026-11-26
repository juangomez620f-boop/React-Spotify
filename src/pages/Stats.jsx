import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { FiClock, FiHeadphones, FiAward, FiArrowLeft } from 'react-icons/fi'
import { useStats } from '../hooks/useStats'
import { getSongs } from '../services/recipesApi'

const Stats = () => {
  const { stats } = useStats()
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSongs().then(data => setSongs(data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-white p-8">Calculando tus estadísticas...</p>

  // Calcular totales
  const totalPlays = Object.values(stats).reduce((acc, curr) => acc + curr.plays, 0)
  const totalMinutes = Math.floor(Object.values(stats).reduce((acc, curr) => acc + curr.timeListened, 0) / 60)

  // Encontrar la canción más escuchada
  let topSongId = null;
  let maxPlays = 0;
  Object.keys(stats).forEach(id => {
    if (stats[id].plays > maxPlays) {
      maxPlays = stats[id].plays;
      topSongId = id;
    }
  })
  const topSong = songs.find(s => s.id === topSongId)

  return (
    <div className="max-w-4xl mx-auto">
      <title>Estadísticas | React-Spotify</title>
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-black text-white">Tu resumen musical</h1>
        <Link to="/" className="text-spotify-muted hover:text-white flex items-center gap-2"><FiArrowLeft /> Volver</Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-gradient-to-br from-spotify-green to-emerald-900 rounded-xl p-8 flex items-center gap-6 shadow-lg">
          <div className="bg-black/30 p-4 rounded-full">
            <FiHeadphones size={40} className="text-white" />
          </div>
          <div>
            <p className="text-white/80 text-sm font-semibold uppercase tracking-wider">Canciones reproducidas</p>
            <p className="text-5xl font-black text-white">{totalPlays}</p>
          </div>
        </div>

        <div className="bg-spotify-card rounded-xl p-8 flex items-center gap-6 shadow-lg border border-spotify-hover">
          <div className="bg-spotify-hover p-4 rounded-full">
            <FiClock size={40} className="text-spotify-green" />
          </div>
          <div>
            <p className="text-spotify-muted text-sm font-semibold uppercase tracking-wider">Minutos escuchados</p>
            <p className="text-5xl font-black text-white">{totalMinutes}</p>
          </div>
        </div>
      </div>

      {topSong && (
        <section className="bg-spotify-card rounded-xl p-8 border border-spotify-hover relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <FiAward size={150} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <FiAward className="text-spotify-green" size={28} /> Tu canción más escuchada
          </h2>
          
          <div className="flex items-center gap-6 relative z-10">
            <img src={topSong.coverUrl} alt={topSong.title} className="w-32 h-32 rounded-lg shadow-2xl" />
            <div>
              <h3 className="text-3xl font-black text-white mb-2">{topSong.title}</h3>
              <p className="text-spotify-muted text-lg">{topSong.artist.name}</p>
              <p className="text-spotify-green font-bold mt-2">Escuchada {maxPlays} {maxPlays === 1 ? 'vez' : 'veces'}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Stats
