import { NavLink } from 'react-router'
import { FiHome, FiSearch, FiHeart, FiPlusSquare, FiBarChart2 } from 'react-icons/fi'

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2 rounded-md transition font-semibold ${
    isActive ? 'bg-spotify-hover text-white' : 'text-spotify-muted hover:text-white'
  }`

const Sidebar = () => (
  <aside className="w-64 bg-black h-screen fixed left-0 top-0 p-6 flex flex-col gap-2 border-r border-[#282828]">
    
    {/* LOGO ESTILO ALCOLIRYKOZ */}
    <div className="mb-8 flex flex-col items-start pt-4">
      <div className="bg-white px-3 py-1 -rotate-2 shadow-lg border-2 border-black">
        <h1 className="text-black font-stencil text-3xl tracking-widest uppercase leading-none">
          React
        </h1>
      </div>
      <div className="bg-[#1DB954] px-4 py-1 rotate-1 shadow-lg border-2 border-black mt-1 ml-4">
        <h1 className="text-black font-stencil text-4xl tracking-widest uppercase leading-none">
          Spotify
        </h1>
      </div>
    </div>
    
    <NavLink to="/" className={linkClass} end><FiHome size={22} /> Inicio</NavLink>
    <NavLink to="/songs" className={linkClass}><FiSearch size={22} /> Canciones</NavLink>
    <NavLink to="/favorites" className={linkClass}><FiHeart size={22} /> Favoritas</NavLink>
    <NavLink to="/stats" className={linkClass}><FiBarChart2 size={22} /> Estadísticas</NavLink>
    <NavLink to="/add-song" className={linkClass}><FiPlusSquare size={22} /> Subir canción</NavLink>
  </aside>
)

export default Sidebar
