const SongCredits = ({ credits, onChange }) => (
  <fieldset className="space-y-3">
    <legend className="text-sm font-semibold text-white">Colaboradores</legend>
    {credits.map((credit, index) => (
      <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <input
          aria-label={`Nombre del colaborador ${index + 1}`}
          className="min-w-0 rounded-md bg-spotify-hover px-3 py-2 text-white"
          placeholder="Nombre"
          value={credit.name}
          onChange={(event) => onChange(credits.map((entry, i) => (
            i === index ? { ...entry, name: event.target.value } : entry
          )))}
        />
        <input
          aria-label={`Rol del colaborador ${index + 1}`}
          className="min-w-0 rounded-md bg-spotify-hover px-3 py-2 text-white"
          placeholder="Rol"
          value={credit.role}
          onChange={(event) => onChange(credits.map((entry, i) => (
            i === index ? { ...entry, role: event.target.value } : entry
          )))}
        />
        <button
          type="button"
          className="text-red-300"
          onClick={() => onChange(credits.filter((_, i) => i !== index))}
        >
          Quitar colaborador
        </button>
      </div>
    ))}
    <button
      type="button"
      className="text-spotify-green"
      onClick={() => onChange([...credits, { name: '', role: '' }])}
    >
      Añadir colaborador
    </button>
  </fieldset>
)

export default SongCredits
