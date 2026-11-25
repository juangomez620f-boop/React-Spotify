import { useState, useEffect } from 'react'

export const useProfile = () => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('user-profile')
    return saved ? JSON.parse(saved) : {
      name: "Oyente de Alcolirykoz",
      username: "oyente_medellin",
      email: "oyente@example.com",
      avatar: "https://alcolirykoz.com/wp-content/uploads/2022/10/az-imagen-logo.png",
      plan: "Premium"
    }
  })

  const updateProfile = (newData) => {
    setProfile(prev => {
      const updated = { ...prev, ...newData }
      localStorage.setItem('user-profile', JSON.stringify(updated))
      return updated
    })
  }

  return { profile, updateProfile }
}
