import { useState, useEffect } from 'react'

export const useStats = () => {
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('spotify-stats')
    return saved ? JSON.parse(saved) : {}
  })

  const registerPlay = (songId) => {
    setStats(prev => {
      const newStats = { ...prev }
      if (!newStats[songId]) {
        newStats[songId] = { plays: 0, timeListened: 0 }
      }
      newStats[songId].plays += 1
      localStorage.setItem('spotify-stats', JSON.stringify(newStats))
      return newStats
    })
  }

  const addTime = (songId, seconds) => {
    setStats(prev => {
      const newStats = { ...prev }
      if (!newStats[songId]) newStats[songId] = { plays: 0, timeListened: 0 }
      newStats[songId].timeListened += seconds
      localStorage.setItem('spotify-stats', JSON.stringify(newStats))
      return newStats
    })
  }

  return { stats, registerPlay, addTime }
}
