import { usePlayer } from '../context/playerContextState'
import { FiPlay, FiPause, FiSkipBack, FiSkipForward, FiVolume2, FiVolumeX, FiRepeat, FiShuffle } from 'react-icons/fi'

const PlayerBar = () => {
  const { 
    currentSong, isPlaying, togglePlay, progress, nextSong, prevSong, 
    volume, setVolume, repeatMode, toggleRepeat, isShuffle, toggleShuffle, seek 
  } = usePlayer()

  if (!currentSong) return null;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  const progressPercent = (progress / (currentSong.duration || 1)) * 100;

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPercent = clickX / rect.width;
    seek(newPercent * currentSong.duration);
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[90px] bg-[#181818] border-t border-[#282828] flex items-center justify-between px-4 z-50 lg:ml-64 gap-3 text-spotify-muted">
      <div className="flex items-center gap-2 flex-1 min-w-0 lg:w-[30%]">
        <img src={currentSong.coverUrl} alt="cover" className="w-9 h-9 lg:w-14 lg:h-14 rounded-md shadow-lg" />
        <div className="truncate">
          <p className="text-white text-sm font-semibold truncate">{currentSong.title}</p>
          <p className="text-xs truncate">{currentSong.artist.name}</p>
        </div>
      </div>

      <div className="flex flex-col items-center w-[55%] sm:w-[45%] lg:w-[40%] max-w-[722px]">
        <div className="flex items-center gap-2 sm:gap-6 mb-2">
          <button onClick={toggleShuffle} className={`hover:text-white cursor-pointer ${isShuffle ? 'text-spotify-green' : ''}`}>
            <FiShuffle size={16} />
          </button>
          
          <button onClick={() => prevSong()} className="hover:text-white cursor-pointer"><FiSkipBack size={20} /></button>
          
          <button onClick={togglePlay} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition text-black shadow-md">
            {isPlaying ? <FiPause size={18} /> : <FiPlay size={18} className="ml-1" />}
          </button>
          
          <button onClick={() => nextSong(false)} className="hover:text-white cursor-pointer"><FiSkipForward size={20} /></button>
          
          <button onClick={toggleRepeat} className={`hover:text-white cursor-pointer ${repeatMode !== 'none' ? 'text-spotify-green' : ''}`}>
            <FiRepeat size={16} />
          </button>
        </div>
        
        <div className="flex items-center w-full gap-2 text-xs">
          <span>{formatTime(progress)}</span>
          <div onClick={handleSeek} className="flex-1 h-1 bg-[#4d4d4d] rounded-full group cursor-pointer relative">
            <div className="h-full bg-white rounded-full group-hover:bg-spotify-green absolute top-0 left-0" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <span>{formatTime(currentSong.duration)}</span>
        </div>
      </div>

      <div className="hidden sm:flex items-center justify-end gap-3">
        <button onClick={() => setVolume(volume === 0 ? 50 : 0)} className="hover:text-white cursor-pointer">
          {volume === 0 ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
        </button>
        <input type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-24 h-1 bg-[#4d4d4d] rounded-full appearance-none cursor-pointer accent-white" />
      </div>
    </div>
  )
}

export default PlayerBar
