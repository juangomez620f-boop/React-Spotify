export function validateSong(song) {
  const errors = {}
  const requiredFields = {
    title: [song.title, 'Escribe un título.'],
    album: [song.album, 'Escribe el nombre del álbum.'],
    description: [song.description, 'Escribe una descripción.'],
    name: [song.artist.name, 'Escribe el nombre del artista.'],
  }

  for (const [field, [value, message]] of Object.entries(requiredFields)) {
    if (!value?.trim()) errors[field] = message
  }

  const duration = Number(song.duration)
  if (!Number.isInteger(duration) || duration <= 0) {
    errors.duration = 'Introduce una duración en segundos mayor que cero.'
  }

  const year = Number(song.year)
  if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
    errors.year = 'Introduce un año válido.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(song.artist.email?.trim() ?? '')) {
    errors.email = 'Introduce un correo válido.'
  }

  if (song.credits?.some(({ name, role }) => !name.trim() || !role.trim())) {
    errors.credits = 'Completa el nombre y el rol de cada colaborador o elimina la fila.'
  }

  return errors
}
