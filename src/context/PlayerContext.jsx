import { useState, useRef, useEffect, useCallback } from 'react'
import { useStats } from '../hooks/useStats'

import { PlayerContext } from './playerContextState'

export const PlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(50)
  const [repeatMode, setRepeatMode] = useState('none') 
  const [isShuffle, setIsShuffle] = useState(false)
  
  const queueRef = useRef([]) 
  const currentIndexRef = useRef(-1)
  
  const { registerPlay, addTime } = useStats()
  const iframeRef = useRef(null)
  const intervalRef = useRef(null)

  const getVideoId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }

  const playSong = (song, songList = []) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
      return;
    }
    
    queueRef.current = songList.length > 0 ? songList : [song];
    currentIndexRef.current = queueRef.current.findIndex(s => s.id === song.id);
    
    setCurrentSong(song);
    setIsPlaying(true);
    setProgress(0);
    registerPlay(song.id);
  }

  const togglePlay = () => setIsPlaying(!isPlaying)

  const nextSong = useCallback((isAuto = false) => {
    if (queueRef.current.length === 0) return;

    if (isShuffle && isAuto) {
      let randomIdx = Math.floor(Math.random() * queueRef.current.length);
      while (queueRef.current.length > 1 && randomIdx === currentIndexRef.current) {
        randomIdx = Math.floor(Math.random() * queueRef.current.length);
      }
      currentIndexRef.current = randomIdx;
    } else {
      let nextIdx = currentIndexRef.current + 1;
      if (nextIdx >= queueRef.current.length) {
        if (repeatMode === 'all') nextIdx = 0; 
        else {
          setIsPlaying(false); 
          return;
        }
      }
      currentIndexRef.current = nextIdx;
    }
    
    const next = queueRef.current[currentIndexRef.current];
    setCurrentSong(next);
    setProgress(0);
    setIsPlaying(true);
    registerPlay(next.id);
  }, [repeatMode, isShuffle, registerPlay])

  const prevSong = useCallback(() => {
    if (queueRef.current.length === 0) return;
    let prevIdx = currentIndexRef.current - 1;
    if (prevIdx < 0) prevIdx = repeatMode === 'all' ? queueRef.current.length - 1 : 0;
    
    currentIndexRef.current = prevIdx;
    const prev = queueRef.current[prevIdx];
    setCurrentSong(prev);
    setProgress(0);
    setIsPlaying(true);
    registerPlay(prev.id);
  }, [repeatMode, registerPlay])

  const toggleRepeat = () => setRepeatMode(prev => prev === 'none' ? 'all' : prev === 'all' ? 'one' : 'none')
  const toggleShuffle = () => setIsShuffle(!isShuffle)

  const sendCommand = useCallback((func, args = '') => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
    }
  }, [])

  const seek = useCallback((seconds) => {
    sendCommand('seekTo', [seconds, true]);
    setProgress(seconds);
  }, [sendCommand])

  useEffect(() => {
    if (isPlaying) {
      sendCommand('playVideo');
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (currentSong) addTime(currentSong.id, 1);
          
          if (prev >= (currentSong?.duration || 0)) {
            if (repeatMode === 'one') {
              seek(0); 
              return 0;
            } else {
              nextSong(true); 
              return 0;
            }
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      sendCommand('pauseVideo');
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentSong, nextSong, repeatMode, addTime, seek, sendCommand]);

  useEffect(() => {
    sendCommand('setVolume', [volume]);
  }, [volume, sendCommand]);

  return (
    <PlayerContext.Provider value={{ 
      currentSong, isPlaying, playSong, togglePlay, getVideoId, progress, 
      nextSong, prevSong, volume, setVolume, repeatMode, toggleRepeat, 
      isShuffle, toggleShuffle, seek
    }}>
      {children}
      {currentSong && (
        <div style={{ display: 'none' }}>
          <iframe
            ref={iframeRef}
            src={`https://www.youtube.com/embed/${getVideoId(currentSong.audioUrl)}?enablejsapi=1&autoplay=1&origin=${window.location.origin}`}
            allow="autoplay"
          ></iframe>
        </div>
      )}
    </PlayerContext.Provider>
  )
}
