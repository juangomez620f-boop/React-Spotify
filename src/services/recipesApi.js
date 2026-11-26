const API_URL = '/api/songs'

const checkResponse = async (response) => {
  if (!response.ok) {
    const error = new Error(`Error ${response.status}: ${response.statusText}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

export const getSongs = async () => {
  const response = await fetch(API_URL)
  return checkResponse(response)
}

export const getSongById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`)
  return checkResponse(response)
}

export const getLatestSongs = async (limit = 3) => {
  const response = await fetch(`${API_URL}?_sort=createdAt&_order=desc&_limit=${limit}`)
  return checkResponse(response)
}

export const createSong = async (song) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(song)
  })
  return checkResponse(response)
}

export const updateSong = async (id, song) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(song)
  })
  return checkResponse(response)
}

export const patchSong = async (id, partial) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(partial)
  })
  return checkResponse(response)
}

export const deleteSong = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
  if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`)
  return true
}
