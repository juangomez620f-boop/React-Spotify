import { useState, useRef, useEffect } from 'react'
import { FiSearch, FiUser, FiSettings, FiLogOut, FiHeart, FiBarChart2, FiX, FiCheck } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { useProfile } from '../hooks/useProfile'

const TopBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [modalType, setModalType] = useState(null) // 'profile' | 'settings'
  const menuRef = useRef(null)
  const navigate = useNavigate()
  
  const { profile, updateProfile } = useProfile()
  
  // Estados temporales para los formularios
  const [tempProfile, setTempProfile] = useState(profile)
  const [tempSettings, setTempSettings] = useState({
    quality: 'Alta',
    volumeNormalization: true,
    autoplay: false
  })

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setIsMenuOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSaveProfile = () => {
    updateProfile(tempProfile)
    toast.success("Perfil actualizado con éxito")
    setModalType(null)
  }

  const handleSaveSettings = () => {
    localStorage.setItem('user-settings', JSON.stringify(tempSettings))
    toast.success("Configuración guardada")
    setModalType(null)
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-spotify-base/90 backdrop-blur flex items-center justify-between gap-3 px-4 sm:px-6 py-4 mb-6">
        <div className="flex items-center gap-2 bg-spotify-hover rounded-full px-4 py-2 min-w-0 w-full max-w-md group focus-within:ring-2 ring-white/20 transition-all">
          <FiSearch className="text-spotify-muted group-focus-within:text-white transition-colors" />
          <input type="search" placeholder="¿Qué quieres escuchar?" className="bg-transparent outline-none text-white placeholder:text-spotify-muted min-w-0 w-full text-sm font-medium" />
        </div>
        
        <div className="relative" ref={menuRef}>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="w-12 h-12 rounded-full bg-black border-2 border-spotify-green overflow-hidden flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            <img src={profile.avatar} alt="Perfil" className="w-full h-full object-cover" />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-[#282828] rounded-md shadow-2xl py-1 z-50 border border-[#3e3e3e]">
              <div className="px-4 py-3 border-b border-[#3e3e3e]">
                <p className="text-white text-sm font-bold">{profile.name}</p>
                <p className="text-spotify-muted text-xs">@{profile.username}</p>
              </div>
              <Link to="/favorites" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-[#3e3e3e]"><FiHeart /> Tus Me Gusta</Link>
              <Link to="/stats" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-[#3e3e3e]"><FiBarChart2 /> Estadísticas</Link>
              <button onClick={() => { setTempProfile(profile); setModalType('profile'); setIsMenuOpen(false); }} className="w-full text-left flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-[#3e3e3e]"><FiUser /> Perfil</button>
              <button onClick={() => { setModalType('settings'); setIsMenuOpen(false); }} className="w-full text-left flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-[#3e3e3e]"><FiSettings /> Configuración</button>
              <div className="border-t border-[#3e3e3e] mt-1 pt-1">
                <button onClick={() => { toast.success("Sesión cerrada"); navigate('/'); }} className="w-full text-left flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-[#3e3e3e]"><FiLogOut /> Cerrar Sesión</button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* MODAL DE PERFIL */}
      {modalType === 'profile' && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100]">
          <div className="bg-[#282828] p-8 rounded-lg shadow-2xl min-w-0 w-full max-w-md relative">
            <button onClick={() => setModalType(null)} className="absolute top-4 right-4 text-spotify-muted hover:text-white"><FiX size={24} /></button>
            <h2 className="text-2xl font-bold text-white mb-6">Editar Perfil</h2>
            
            <div className="flex flex-col items-center mb-6">
              <img src={tempProfile.avatar} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-spotify-green mb-4 object-cover" />
              <label className="text-sm text-spotify-muted mb-1">URL de la Foto de Perfil</label>
              <input type="text" value={tempProfile.avatar} onChange={(e) => setTempProfile({...tempProfile, avatar: e.target.value})} className="w-full bg-[#3e3e3e] text-white px-3 py-2 rounded text-sm outline-none" />
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-spotify-muted">Nombre</label>
                <input type="text" value={tempProfile.name} onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})} className="w-full bg-[#3e3e3e] text-white px-3 py-2 rounded mt-1 outline-none focus:ring-1 ring-spotify-green" />
              </div>
              <div>
                <label className="text-sm text-spotify-muted">Nombre de Usuario</label>
                <input type="text" value={tempProfile.username} onChange={(e) => setTempProfile({...tempProfile, username: e.target.value})} className="w-full bg-[#3e3e3e] text-white px-3 py-2 rounded mt-1 outline-none focus:ring-1 ring-spotify-green" />
              </div>
              <div>
                <label className="text-sm text-spotify-muted">Correo Electrónico</label>
                <input type="email" value={tempProfile.email} onChange={(e) => setTempProfile({...tempProfile, email: e.target.value})} className="w-full bg-[#3e3e3e] text-white px-3 py-2 rounded mt-1 outline-none focus:ring-1 ring-spotify-green" />
              </div>
            </div>

            <button onClick={handleSaveProfile} className="w-full mt-6 bg-spotify-green text-black font-bold py-3 rounded-full hover:scale-105 transition flex items-center justify-center gap-2">
              <FiCheck /> Guardar Cambios
            </button>
          </div>
        </div>
      )}

      {/* MODAL DE CONFIGURACIÓN */}
      {modalType === 'settings' && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100]">
          <div className="bg-[#282828] p-8 rounded-lg shadow-2xl min-w-0 w-full max-w-md relative">
            <button onClick={() => setModalType(null)} className="absolute top-4 right-4 text-spotify-muted hover:text-white"><FiX size={24} /></button>
            <h2 className="text-2xl font-bold text-white mb-6">Configuración</h2>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm text-white font-bold mb-2 block">Calidad de Audio</label>
                <select value={tempSettings.quality} onChange={(e) => setTempSettings({...tempSettings, quality: e.target.value})} className="w-full bg-[#3e3e3e] text-white px-3 py-2 rounded outline-none">
                  <option value="Normal">Normal (Ahorra datos)</option>
                  <option value="Alta">Alta (Recomendado)</option>
                  <option value="Muy Alta">Muy Alta (Solo Wi-Fi)</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-bold text-sm">Normalizar Volumen</p>
                  <p className="text-spotify-muted text-xs">Mantiene el mismo nivel en todas las canciones.</p>
                </div>
                <input type="checkbox" checked={tempSettings.volumeNormalization} onChange={(e) => setTempSettings({...tempSettings, volumeNormalization: e.target.checked})} className="w-5 h-5 accent-spotify-green cursor-pointer" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-bold text-sm">Reproducción Automática</p>
                  <p className="text-spotify-muted text-xs">Seguir reproduciendo al terminar la lista.</p>
                </div>
                <input type="checkbox" checked={tempSettings.autoplay} onChange={(e) => setTempSettings({...tempSettings, autoplay: e.target.checked})} className="w-5 h-5 accent-spotify-green cursor-pointer" />
              </div>
            </div>

            <button onClick={handleSaveSettings} className="w-full mt-8 bg-white text-black font-bold py-3 rounded-full hover:scale-105 transition">
              Guardar Preferencias
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default TopBar
