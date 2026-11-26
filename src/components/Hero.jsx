import { Link } from 'react-router'
import { FiPlay } from 'react-icons/fi'

const Hero = ({
  title = 'Bienvenido a React-Spotify',
  subtitle = 'Descubre, escucha y comparte tu música favorita.'
}) => {
  return (
    <section className="relative overflow-hidden rounded-2xl mb-10 bg-gradient-to-r from-[#1DB954] to-[#118f3d] p-5 sm:p-10 md:p-14 shadow-2xl">
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 drop-shadow-lg leading-tight">
            {title}
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-medium max-w-xl drop-shadow">
            {subtitle}
          </p>
        </div>
        
        <Link 
          to="/songs" 
          className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 hover:bg-[#282828] transition-all shadow-xl"
        >
          <FiPlay size={24} className="text-spotify-green" />
          Explorar Música
        </Link>
      </div>
    </section>
  )
}

export default Hero
